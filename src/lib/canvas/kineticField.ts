export const HERO_MODES = ['terrain', 'lut', 'vector'] as const;
export type HeroCanvasMode = (typeof HERO_MODES)[number];

export interface KineticInput {
	time: number;
	dt: number;
	mouseX: number; // normalized 0..1
	mouseY: number; // normalized 0..1
	mouseVx: number;
	mouseVy: number;
	mouseActive: number; // 0..1
	rippleX: number;
	rippleY: number;
	rippleAge: number;
	mode: HeroCanvasMode;
	rtl: boolean;
}

export interface KineticEngine {
	resize(width: number, height: number, dpr: number): void;
	render(input: KineticInput): void;
	dispose(): void;
}

const GRID = 36;
const COUNT = GRID * GRID; // 1,296 structured nodes

// Restrained film-calibrated LUT cube dims: 11 * 11 * 10 = 1,210 nodes
const LUT_X = 11;
const LUT_Y = 11;
const LUT_Z = 10;
const LUT_TOTAL = LUT_X * LUT_Y * LUT_Z;

// Vector document stack dims: 4 plates * 18 * 18 = 1,296 nodes
const PLATES = 4;
const PGRID = 18;
const PCELL = PGRID * PGRID;

interface NodeState {
	x: number;
	y: number;
	z: number;
	vx: number;
	vy: number;
	vz: number;
	tx: number;
	ty: number;
	tz: number;
	// Screen projections cached each frame for wireframe pass
	sx: number;
	sy: number;
	depth: number;
	heat: number;
	// Monochrome Zone System luminance (pure neutral grayscale 34..255)
	luma: number;
	activeLut: boolean;
	// Terrain grid indices
	gx: number;
	gz: number;
	// Vector stack indices
	plate: number;
	px: number;
	py: number;
}

function clamp(v: number, lo: number, hi: number): number {
	return v < lo ? lo : v > hi ? hi : v;
}

function lerp(a: number, b: number, t: number): number {
	return a + (b - a) * t;
}

function terrainHeight(nx: number, nz: number, t: number): number {
	// Layered ridge topography suggestive of Anatolian elevation bands
	const r1 = Math.sin(nx * 2.55 + t * 0.24) * Math.cos(nz * 2.1 - t * 0.18) * 0.42;
	const r2 = Math.sin((nx * 1.4 - nz * 1.85) * 1.9 + t * 0.15) * 0.28;
	const r3 = Math.cos(Math.hypot(nx - 0.18, nz + 0.15) * 3.8 - t * 0.22) * 0.22;
	const ridge = Math.exp(-Math.pow((nx + 0.22 * nz - 0.12) * 2.2, 2)) * 0.56;
	const valley = Math.exp(-Math.pow(Math.hypot(nx + 0.45, nz - 0.25) * 2.1, 2)) * -0.26;
	return r1 + r2 + r3 + ridge + valley;
}

function lutLuminance(u: number, v: number, w: number): number {
	// Pure Zone System monochrome gradient across all three lattice axes
	const lum = 0.2126 * u + 0.587 * v + 0.2004 * w;
	return Math.round(clamp(34 + lum * 221, 34, 255));
}

export function createKineticEngine(canvas: HTMLCanvasElement): KineticEngine | null {
	const ctx = canvas.getContext('2d');
	if (!ctx) return null;

	let cw = 1280;
	let ch = 800;
	let yaw = -0.52;
	let pitch = 0.54;
	let targetYaw = -0.52;
	let targetPitch = 0.54;
	let fanAmount = 1.0;
	let activeMode: HeroCanvasMode = 'terrain';
	let prevMode: HeroCanvasMode = 'terrain';
	let modeBlend = 1.0;

	const nodes: NodeState[] = new Array(COUNT);
	for (let i = 0; i < COUNT; i++) {
		const gx = i % GRID;
		const gz = Math.floor(i / GRID);
		const nx = (gx / (GRID - 1)) * 2 - 1;
		const nz = (gz / (GRID - 1)) * 2 - 1;
		const h = terrainHeight(nx, nz, 0);

		const plate = Math.floor(i / PCELL);
		const pi = i % PCELL;
		const px = pi % PGRID;
		const py = Math.floor(pi / PGRID);

		const activeLut = i < LUT_TOTAL;
		const lx = activeLut ? (i % LUT_X) / (LUT_X - 1) : 0.5;
		const ly = activeLut ? (Math.floor(i / LUT_X) % LUT_Y) / (LUT_Y - 1) : 0.5;
		const lz = activeLut ? Math.floor(i / (LUT_X * LUT_Y)) / (LUT_Z - 1) : 0.5;
		const luma = lutLuminance(lx, ly, lz);

		nodes[i] = {
			x: nx * 1.48,
			y: h * 0.65,
			z: nz * 1.48,
			vx: 0,
			vy: 0,
			vz: 0,
			tx: nx * 1.48,
			ty: h * 0.65,
			tz: nz * 1.48,
			sx: 0,
			sy: 0,
			depth: 1,
			heat: 0,
			luma,
			activeLut,
			gx,
			gz,
			plate,
			px,
			py
		};
	}

	// Pre-allocated index array for depth sorting in LUT mode
	const sortOrder = Array.from({ length: COUNT }, (_, i) => i);

	function project(
		x: number,
		y: number,
		z: number,
		cosY: number,
		sinY: number,
		cosP: number,
		sinP: number,
		fov: number,
		camDist: number,
		cx: number,
		cy: number
	): [number, number, number] {
		const rx = x * cosY - z * sinY;
		const rz = x * sinY + z * cosY;
		const ry = y * cosP - rz * sinP;
		const pz = y * sinP + rz * cosP + camDist;
		const scale = fov / Math.max(0.4, pz);
		return [cx + rx * scale, cy - ry * scale, pz];
	}

	function drawCubeEdges(
		cosY: number,
		sinY: number,
		cosP: number,
		sinP: number,
		fov: number,
		camDist: number,
		cx: number,
		cy: number
	) {
		if (!ctx) return;
		const s = 0.88;
		const corners: [number, number, number][] = [
			[-s, -s, -s],
			[s, -s, -s],
			[s, s, -s],
			[-s, s, -s],
			[-s, -s, s],
			[s, -s, s],
			[s, s, s],
			[-s, s, s]
		];
		const edges: [number, number][] = [
			[0, 1],
			[1, 2],
			[2, 3],
			[3, 0],
			[4, 5],
			[5, 6],
			[6, 7],
			[7, 4],
			[0, 4],
			[1, 5],
			[2, 6],
			[3, 7]
		];
		const pts = corners.map((c) =>
			project(c[0], c[1], c[2], cosY, sinY, cosP, sinP, fov, camDist, cx, cy)
		);
		ctx.strokeStyle = 'rgba(255, 255, 255, 0.18)';
		ctx.lineWidth = 0.9;
		ctx.beginPath();
		for (const [a, b] of edges) {
			ctx.moveTo(pts[a][0], pts[a][1]);
			ctx.lineTo(pts[b][0], pts[b][1]);
		}
		ctx.stroke();
	}

	return {
		resize(width: number, height: number, dpr: number) {
			cw = Math.max(1, width);
			ch = Math.max(1, height);
			const pw = Math.max(1, Math.floor(cw * dpr));
			const ph = Math.max(1, Math.floor(ch * dpr));
			if (canvas.width !== pw || canvas.height !== ph) {
				canvas.width = pw;
				canvas.height = ph;
			}
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		},

		render(input: KineticInput) {
			const dt = clamp(input.dt, 0.004, 0.045);
			const t = input.time;

			// Smooth wireframe crossfade when switching 3D geometries (never hard-cut)
			if (input.mode !== activeMode) {
				prevMode = activeMode;
				activeMode = input.mode;
				modeBlend = 0.0;
			}
			if (modeBlend < 1.0) {
				modeBlend = Math.min(1.0, modeBlend + dt * 3.2);
			}
			const easeBlend = 1 - Math.pow(1 - modeBlend, 3);

			// Base background: pure black (#0a0a0a)
			ctx.fillStyle = '#0a0a0a';
			ctx.fillRect(0, 0, cw, ch);

			// Asymmetric visual focal center leaving monumental bottom-start headline clear
			const rtlSign = input.rtl ? -1 : 1;
			const isCompact = cw < 768;
			const cx = isCompact ? cw * 0.5 : cw * (0.5 + 0.14 * rtlSign);
			const cy = isCompact ? ch * 0.36 : ch * 0.42;
			const scaleRef = Math.min(cw, ch);
			const fov =
				input.mode === 'lut'
					? scaleRef * (isCompact ? 1.1 : 1.05)
					: input.mode === 'vector'
						? scaleRef * (isCompact ? 1.15 : 1.12)
						: scaleRef * (isCompact ? 1.08 : 1.16);
			const camDist = input.mode === 'lut' ? 3.55 : input.mode === 'vector' ? 3.85 : 3.45;

			// Pointer target steering
			const mxCentered = (input.mouseX - 0.5) * 2;
			const myCentered = (input.mouseY - 0.5) * 2;

			if (input.mode === 'terrain') {
				targetYaw = -0.34 + mxCentered * 0.24 * input.mouseActive + Math.sin(t * 0.14) * 0.08;
				targetPitch = 0.62 - myCentered * 0.14 * input.mouseActive;
			} else if (input.mode === 'lut') {
				targetYaw = t * 0.26 + mxCentered * 0.85 * input.mouseActive;
				targetPitch = 0.38 - myCentered * 0.42 * input.mouseActive;
			} else {
				targetYaw = -0.62 + mxCentered * 0.36 * input.mouseActive + Math.sin(t * 0.18) * 0.06;
				targetPitch = 0.52 - myCentered * 0.22 * input.mouseActive;
			}

			const camEase = clamp(dt * 4.5, 0, 1);
			yaw = lerp(yaw, targetYaw, camEase);
			pitch = lerp(pitch, targetPitch, camEase);
			const targetFan =
				input.mode === 'vector' ? 1.0 + input.mouseActive * (0.45 + Math.abs(myCentered) * 0.55) : 1.0;
			fanAmount = lerp(fanAmount, targetFan, clamp(dt * 4.0, 0, 1));

			const cosY = Math.cos(yaw);
			const sinY = Math.sin(yaw);
			const cosP = Math.cos(pitch);
			const sinP = Math.sin(pitch);

			// Pointer mapped to screen pixels for spring proximity + shockwave
			const mpx = input.mouseX * cw;
			const mpy = input.mouseY * ch;
			const rpx = input.rippleX * cw;
			const rpy = input.rippleY * ch;
			const hasRipple = input.rippleAge > 0 && input.rippleAge < 2.6;
			const rippleRadius = input.rippleAge * Math.max(cw, ch) * 0.44;
			const rippleDecay = hasRipple ? Math.exp(-input.rippleAge * 1.45) : 0;

			const stiffness = input.mode === 'lut' ? 92 : 76;
			const damping = Math.pow(0.08, dt);

			// Step target positions + spring-damper physics
			for (let i = 0; i < COUNT; i++) {
				const n = nodes[i];

				if (input.mode === 'terrain') {
					const nx = (n.gx / (GRID - 1)) * 2 - 1;
					const nz = (n.gz / (GRID - 1)) * 2 - 1;
					n.tx = nx * 1.62;
					n.tz = nz * 1.42;
					n.ty = terrainHeight(nx, nz, t) * 0.58;
				} else if (input.mode === 'lut') {
					if (n.activeLut) {
						const lx = ((i % LUT_X) / (LUT_X - 1)) * 2 - 1;
						const ly = ((Math.floor(i / LUT_X) % LUT_Y) / (LUT_Y - 1)) * 2 - 1;
						const lz = (Math.floor(i / (LUT_X * LUT_Y)) / (LUT_Z - 1)) * 2 - 1;
						const breathe = 1 + Math.sin(t * 0.65 + (lx + ly + lz) * 0.8) * 0.035;
						n.tx = lx * 0.86 * breathe;
						n.ty = ly * 0.86 * breathe;
						n.tz = lz * 0.86 * breathe;
					} else {
						// Tuck extra nodes neatly onto the cube centroid spine
						n.tx = 0;
						n.ty = 0;
						n.tz = 0;
					}
				} else {
					// 4 stacked isometric vector document plates
					const u = (n.px / (PGRID - 1)) * 2 - 1;
					const v = (n.py / (PGRID - 1)) * 2 - 1;
					const gap = 0.28 * fanAmount;
					const plateY = (n.plate - (PLATES - 1) * 0.5) * gap;
					n.tx = u * 0.78;
					n.tz = v * 1.04;
					n.ty = plateY;
				}

				// Spring toward target
				const ax = (n.tx - n.x) * stiffness;
				const ay = (n.ty - n.y) * stiffness;
				const az = (n.tz - n.z) * stiffness;

				n.vx = (n.vx + ax * dt) * damping;
				n.vy = (n.vy + ay * dt) * damping;
				n.vz = (n.vz + az * dt) * damping;

				n.x += n.vx * dt;
				n.y += n.vy * dt;
				n.z += n.vz * dt;

				// Project to 2D screen space
				const [sx, sy, depth] = project(
					n.x,
					n.y,
					n.z,
					cosY,
					sinY,
					cosP,
					sinP,
					fov,
					camDist,
					cx,
					cy
				);
				n.sx = sx;
				n.sy = sy;
				n.depth = depth;

				// Interactive pointer lift / chromatic expansion + velocity wake
				const pd = Math.hypot(sx - mpx, sy - mpy);
				const hoverRadius = input.mode === 'lut' ? 175 : 210;
				let localHeat = 0;
				if (pd < hoverRadius && input.mouseActive > 0.05) {
					const inf = Math.pow(1 - pd / hoverRadius, 1.8) * input.mouseActive;
					localHeat = inf;
					if (input.mode === 'terrain') {
						n.vy += inf * 3.8 * dt * 10;
						n.vx += input.mouseVx * inf * 0.35;
					} else if (input.mode === 'lut') {
						const push = inf * 0.24;
						n.x += n.tx * push * dt * 6;
						n.y += n.ty * push * dt * 6;
						n.z += n.tz * push * dt * 6;
					} else {
						n.vy += inf * 0.85 * dt * 10;
					}
				}

				// Expanding 3D click shockwave
				if (hasRipple) {
					const rd = Math.hypot(sx - rpx, sy - rpy);
					const band = Math.abs(rd - rippleRadius);
					if (band < 75) {
						const w = (1 - band / 75) * rippleDecay;
						localHeat = Math.max(localHeat, w * 1.1);
						n.vy += Math.sin((rd - rippleRadius) * 0.08) * w * 4.5 * dt * 10;
					}
				}

				// Vector scanline sweep highlight across top plate
				if (input.mode === 'vector' && n.plate === PLATES - 1) {
					const scanZ = ((t * 0.42) % 2) * 1.0 - 1.0;
					const dScan = Math.abs(n.tz / 1.04 - scanZ);
					if (dScan < 0.09) {
						localHeat = Math.max(localHeat, (1 - dScan / 0.09) * 0.95);
					}
				}

				n.heat = lerp(n.heat, clamp(localHeat, 0, 1), clamp(dt * 9, 0, 1));
			}

			// Render subtle background architectural coordinate ticks
			ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
			ctx.lineWidth = 1;
			ctx.beginPath();
			const crossStep = 140;
			for (let gx = crossStep * 0.5; gx < cw; gx += crossStep) {
				for (let gy = crossStep * 0.5; gy < ch; gy += crossStep) {
					ctx.moveTo(gx - 4, gy);
					ctx.lineTo(gx + 4, gy);
					ctx.moveTo(gx, gy - 4);
					ctx.lineTo(gx, gy + 4);
				}
			}
			ctx.stroke();

			// Render mode-specific wireframes & vertex clouds with smooth blend on switch
			function drawModeLayer(layerMode: HeroCanvasMode, layerAlpha: number) {
				if (layerAlpha <= 0.01) return;
				ctx!.save();
				ctx!.globalAlpha = layerAlpha;

				if (layerMode === 'terrain') {
					for (let row = 0; row < GRID; row++) {
						const isMajor = row % 6 === 0;
						ctx!.beginPath();
						for (let col = 0; col < GRID; col++) {
							const n = nodes[row * GRID + col];
							if (col === 0) ctx!.moveTo(n.sx, n.sy);
							else ctx!.lineTo(n.sx, n.sy);
						}
						ctx!.strokeStyle = isMajor ? 'rgba(255, 255, 255, 0.26)' : 'rgba(255, 255, 255, 0.09)';
						ctx!.lineWidth = isMajor ? 0.9 : 0.6;
						ctx!.stroke();
					}

					for (let col = 0; col < GRID; col += 2) {
						const isMajor = col % 6 === 0;
						ctx!.beginPath();
						for (let row = 0; row < GRID; row++) {
							const n = nodes[row * GRID + col];
							if (row === 0) ctx!.moveTo(n.sx, n.sy);
							else ctx!.lineTo(n.sx, n.sy);
						}
						ctx!.strokeStyle = isMajor ? 'rgba(255, 255, 255, 0.18)' : 'rgba(255, 255, 255, 0.05)';
						ctx!.lineWidth = 0.6;
						ctx!.stroke();
					}

					for (let i = 0; i < COUNT; i++) {
						const n = nodes[i];
						const elev = clamp((n.y + 0.35) / 0.85, 0, 1);
						const hot = clamp(n.heat * 1.15 + Math.max(0, elev - 0.72) * 0.9, 0, 1);
						if (hot > 0.08) {
							ctx!.fillStyle = `rgba(255, 255, 255, ${(0.32 + hot * 0.68).toFixed(3)})`;
							const r = 1.2 + hot * 2.2;
							ctx!.fillRect(n.sx - r * 0.5, n.sy - r * 0.5, r, r);
						} else if (n.gx % 2 === 0 && n.gz % 2 === 0) {
							const alpha = (0.14 + elev * 0.28).toFixed(3);
							ctx!.fillStyle = `rgba(255, 255, 255, ${alpha})`;
							ctx!.fillRect(n.sx - 0.75, n.sy - 0.75, 1.5, 1.5);
						}
					}
				} else if (layerMode === 'lut') {
					drawCubeEdges(cosY, sinY, cosP, sinP, fov, camDist, cx, cy);
					sortOrder.sort((a, b) => nodes[b].depth - nodes[a].depth);

					for (let k = 0; k < COUNT; k++) {
						const n = nodes[sortOrder[k]];
						if (!n.activeLut) continue;
						const size = clamp((7.5 / n.depth) * (1 + n.heat * 1.2), 1.3, 6.2);
						const alpha = clamp(1.38 - n.depth * 0.22 + n.heat * 0.25, 0.24, 0.98);
						if (n.heat > 0.5) {
							ctx!.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
						} else {
							ctx!.fillStyle = `rgba(${n.luma}, ${n.luma}, ${n.luma}, ${alpha.toFixed(3)})`;
						}
						ctx!.fillRect(n.sx - size * 0.5, n.sy - size * 0.5, size, size);
					}
				} else {
					for (let pl = 0; pl < PLATES; pl++) {
						const baseIdx = pl * PCELL;
						const isTop = pl === PLATES - 1;
						const edgeAlpha = isTop ? 0.56 : 0.14 + pl * 0.08;

						const c0 = nodes[baseIdx];
						const c1 = nodes[baseIdx + (PGRID - 1)];
						const c2 = nodes[baseIdx + (PGRID - 1) * PGRID + (PGRID - 1)];
						const c3 = nodes[baseIdx + (PGRID - 1) * PGRID];

						ctx!.beginPath();
						ctx!.moveTo(c0.sx, c0.sy);
						ctx!.lineTo(c1.sx, c1.sy);
						ctx!.lineTo(c2.sx, c2.sy);
						ctx!.lineTo(c3.sx, c3.sy);
						ctx!.closePath();
						ctx!.fillStyle = isTop ? 'rgba(20, 20, 20, 0.78)' : 'rgba(10, 10, 10, 0.48)';
						ctx!.fill();
						ctx!.strokeStyle = isTop
							? 'rgba(255, 255, 255, 0.56)'
							: `rgba(255, 255, 255, ${edgeAlpha.toFixed(3)})`;
						ctx!.lineWidth = isTop ? 1.1 : 0.7;
						ctx!.stroke();

						for (let py = 2; py < PGRID - 1; py += 2) {
							ctx!.beginPath();
							const left = nodes[baseIdx + py * PGRID + 2];
							const mid = nodes[baseIdx + py * PGRID + (py === 2 ? 10 : PGRID - 3)];
							ctx!.moveTo(left.sx, left.sy);
							ctx!.lineTo(mid.sx, mid.sy);
							ctx!.strokeStyle = isTop
								? left.heat > 0.25
									? 'rgba(255, 255, 255, 0.92)'
									: 'rgba(255, 255, 255, 0.24)'
								: 'rgba(255, 255, 255, 0.08)';
							ctx!.lineWidth = py === 2 && isTop ? 1.6 : 0.7;
							ctx!.stroke();
						}

						for (let pi = 0; pi < PCELL; pi++) {
							const n = nodes[baseIdx + pi];
							const isCorner =
								(n.px === 0 || n.px === PGRID - 1) && (n.py === 0 || n.py === PGRID - 1);
							if (n.heat > 0.14) {
								ctx!.fillStyle = `rgba(255, 255, 255, ${(0.35 + n.heat * 0.65).toFixed(3)})`;
								ctx!.fillRect(n.sx - 1.5, n.sy - 1.5, 3, 3);
							} else if (isCorner && isTop) {
								ctx!.fillStyle = '#ffffff';
								ctx!.fillRect(n.sx - 2, n.sy - 2, 4, 4);
							} else if (isTop && n.px % 3 === 0 && n.py % 3 === 0) {
								ctx!.fillStyle = 'rgba(255, 255, 255, 0.18)';
								ctx!.fillRect(n.sx - 0.75, n.sy - 0.75, 1.5, 1.5);
							}
						}
					}
				}
				ctx!.restore();
			}

			if (easeBlend < 0.995 && prevMode !== input.mode) {
				drawModeLayer(prevMode, 1 - easeBlend);
			}
			drawModeLayer(input.mode, easeBlend);

			// Calm editorial vignette on text side & bottom so giant display type reads cleanly
			const textSideGrad = ctx.createLinearGradient(
				input.rtl ? cw : 0,
				0,
				input.rtl ? 0 : cw,
				0
			);
			textSideGrad.addColorStop(0, 'rgba(10, 10, 10, 0.78)');
			textSideGrad.addColorStop(0.42, 'rgba(10, 10, 10, 0.24)');
			textSideGrad.addColorStop(1, 'rgba(10, 10, 10, 0.05)');
			ctx.fillStyle = textSideGrad;
			ctx.fillRect(0, 0, cw, ch);

			const bottomGrad = ctx.createLinearGradient(0, ch * 0.52, 0, ch);
			bottomGrad.addColorStop(0, 'rgba(10, 10, 10, 0)');
			bottomGrad.addColorStop(0.65, 'rgba(10, 10, 10, 0.62)');
			bottomGrad.addColorStop(1, 'rgba(10, 10, 10, 0.96)');
			ctx.fillStyle = bottomGrad;
			ctx.fillRect(0, ch * 0.52, cw, ch * 0.48);
		},

		dispose() {
			// Nothing to release for Canvas 2D
		}
	};
}
