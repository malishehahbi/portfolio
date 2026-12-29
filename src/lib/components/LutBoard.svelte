<script lang="ts">
	import { onMount } from 'svelte';
	import { parseCube, channelCurve, type Lut3D } from '$lib/lut';

	type Props = {
		photo: string;
		lutUrl: string;
		facts: string[];
	};

	let { photo, lutUrl, facts }: Props = $props();

	let narrow = $state(false);
	const cols = $derived(narrow ? 3 : 6);
	const rows = $derived(narrow ? 6 : 4);

	/** Flat tiles: the heading, three facts and the control. Never two adjacent. */
	const desktopFlat = [
		{ col: 0, row: 0, kind: 'head' },
		{ col: 2, row: 0, kind: 'fact' },
		{ col: 4, row: 1, kind: 'fact' },
		{ col: 1, row: 3, kind: 'fact' },
		{ col: 3, row: 2, kind: 'control' }
	];
	const narrowFlat = [{ col: 0, row: 0, kind: 'head' }];

	const boardFlat = $derived(narrow ? narrowFlat : desktopFlat);
	const flatKind = $derived((col: number, row: number) => boardFlat.find((f) => f.col === col && f.row === row)?.kind);
	const factSlots = $derived(boardFlat.filter((f) => f.kind === 'fact'));

	let board = $state<HTMLDivElement | null>(null);
	let canvas = $state<HTMLCanvasElement | null>(null);
	let strength = $state(100);
	let curve = $state<number[]>([]);
	let live = $state(false);
	let render: (() => void) | null = null;

	const VERT = `#version 300 es
in vec2 aPos;
out vec2 vUv;
uniform vec4 uRect;
void main() {
  vUv = mix(uRect.xy, uRect.zw, aPos * 0.5 + 0.5);
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

	const FRAG = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D uPhoto;
uniform sampler3D uLut;
uniform float uAmount;
void main() {
  vec3 c = texture(uPhoto, vUv).rgb;
  vec3 graded = texture(uLut, clamp(c, 0.0, 1.0)).rgb;
  outColor = vec4(mix(c, graded, uAmount), 1.0);
}`;

	function compile(gl: WebGL2RenderingContext, type: number, src: string) {
		const sh = gl.createShader(type)!;
		gl.shaderSource(sh, src);
		gl.compileShader(sh);
		if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
			throw new Error(gl.getShaderInfoLog(sh) ?? 'shader failed');
		}
		return sh;
	}

	function draw(
		gl: WebGL2RenderingContext,
		program: WebGLProgram,
		canvasEl: HTMLCanvasElement,
		boardEl: HTMLDivElement,
		photoTex: WebGLTexture,
		lutTex: WebGLTexture,
		amount: number,
		cellCols: number,
		cellRows: number
	) {
		const dpr = Math.min(2, window.devicePixelRatio || 1);
		const cw = boardEl.clientWidth;
		const ch = boardEl.clientHeight;
		if (!cw || !ch) return;

		const pw = Math.round(cw * dpr);
		const ph = Math.round(ch * dpr);
		if (canvasEl.width !== pw || canvasEl.height !== ph) {
			canvasEl.width = pw;
			canvasEl.height = ph;
		}

		const base = boardEl.getBoundingClientRect();
		gl.viewport(0, 0, pw, ph);
		gl.clearColor(0x10 / 255, 0x0f / 255, 0x0d / 255, 1);
		gl.clear(gl.COLOR_BUFFER_BIT);
		gl.useProgram(program);
		gl.activeTexture(gl.TEXTURE0);
		gl.bindTexture(gl.TEXTURE_2D, photoTex);
		gl.activeTexture(gl.TEXTURE1);
		gl.bindTexture(gl.TEXTURE_3D, lutTex);
		gl.uniform1i(gl.getUniformLocation(program, 'uPhoto'), 0);
		gl.uniform1i(gl.getUniformLocation(program, 'uLut'), 1);
		gl.uniform1f(gl.getUniformLocation(program, 'uAmount'), amount);

		const rectLoc = gl.getUniformLocation(program, 'uRect');
		for (const cell of Array.from({ length: cellCols * cellRows }, (_, i) => ({
			col: i % cellCols,
			row: Math.floor(i / cellCols)
		}))) {
			if (flatKind(cell.col, cell.row)) continue;
			const el = boardEl.querySelector<HTMLElement>(`[data-cell="${cell.col}-${cell.row}"]`);
			if (!el) continue;
			const r = el.getBoundingClientRect();
			if (r.width < 2 || r.height < 2) continue;
			const x = (r.left - base.left) * dpr;
			const y = (base.bottom - r.bottom) * dpr;
			gl.viewport(x, y, r.width * dpr, r.height * dpr);
			gl.uniform4f(
				rectLoc,
				cell.col / cellCols,
				cell.row / cellRows,
				(cell.col + 1) / cellCols,
				(cell.row + 1) / cellRows
			);
			gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
		}
	}

	onMount(() => {
		let disposed = false;
		let observer: ResizeObserver | null = null;

		const query = window.matchMedia('(max-width: 700px)');
		narrow = query.matches;
		const onQuery = (e: MediaQueryListEvent) => {
			narrow = e.matches;
		};
		query.addEventListener('change', onQuery);

		const boot = async () => {
			const canvasEl = canvas;
			const boardEl = board;
			if (!canvasEl || !boardEl) return;

			const gl = canvasEl.getContext('webgl2', { antialias: false, alpha: false });
			if (!gl) return;

			const [lutText, img] = await Promise.all([
				fetch(lutUrl).then((r) => r.text()),
				new Promise<HTMLImageElement>((resolve, reject) => {
					const i = new Image();
					i.onload = () => resolve(i);
					i.onerror = reject;
					i.src = photo;
				})
			]);
			if (disposed) return;

			const lut: Lut3D = parseCube(lutText);
			const r = channelCurve(lut, 0);
			const g = channelCurve(lut, 1);
			const b = channelCurve(lut, 2);
			curve = r.map((v, i) => (v + g[i] + b[i]) / 3);

			const prog = gl.createProgram()!;
			gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
			gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG));
			gl.linkProgram(prog);
			if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;

			const quad = gl.createBuffer();
			gl.bindBuffer(gl.ARRAY_BUFFER, quad);
			gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
			const loc = gl.getAttribLocation(prog, 'aPos');
			gl.enableVertexAttribArray(loc);
			gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

			const photoTex = gl.createTexture()!;
			gl.bindTexture(gl.TEXTURE_2D, photoTex);
			gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
			gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
			gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

			const lutTex = gl.createTexture()!;
			gl.bindTexture(gl.TEXTURE_3D, lutTex);
			gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
			gl.texImage3D(gl.TEXTURE_3D, 0, gl.RGBA8, lut.size, lut.size, lut.size, 0, gl.RGBA, gl.UNSIGNED_BYTE, lut.data);
			gl.texParameteri(gl.TEXTURE_3D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
			gl.texParameteri(gl.TEXTURE_3D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
			gl.texParameteri(gl.TEXTURE_3D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
			gl.texParameteri(gl.TEXTURE_3D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
			gl.texParameteri(gl.TEXTURE_3D, gl.TEXTURE_WRAP_R, gl.CLAMP_TO_EDGE);

			live = true;
			render = () => draw(gl, prog, canvasEl, boardEl, photoTex, lutTex, strength / 100, cols, rows);
			render();

			observer = new ResizeObserver(() => render?.());
			observer.observe(boardEl);
		};

		boot().catch(() => {
			live = false;
		});

		return () => {
			disposed = true;
			observer?.disconnect();
			query.removeEventListener('change', onQuery);
			render = null;
		};
	});

	$effect(() => {
		void strength;
		void cols;
		void rows;
		render?.();
	});

	function onStrength(event: Event) {
		strength = Number((event.currentTarget as HTMLInputElement).value);
	}

	const curvePath = $derived(
		curve.length
			? curve
					.map((v, i) => {
						const x = (i / (curve.length - 1)) * 100;
						const y = 100 - v * 100;
						return `${i === 0 ? 'M' : 'L'}${x.toFixed(2)},${y.toFixed(2)}`;
					})
					.join(' ')
			: ''
	);
</script>

<div
	class="board"
	class:is-narrow={narrow}
	bind:this={board}
	class:is-live={live}
	style="--board-photo: url('{photo}')"
>
	<canvas class="board__canvas" bind:this={canvas} aria-hidden="true"></canvas>

	{#each Array.from({ length: cols * rows }, (_, i) => ({ col: i % cols, row: Math.floor(i / cols) })) as cell (cell.col + '-' + cell.row)}
		{@const kind = flatKind(cell.col, cell.row)}
		{#if kind === 'head'}
			<div class="board__tile board__tile--flat" data-cell="{cell.col}-{cell.row}" data-flat="head">
				<div class="board__text">
					<h2 class="board__heading">Grade it yourself</h2>
				</div>
			</div>
		{:else if kind === 'fact'}
			{@const slot = factSlots.findIndex((f) => f.col === cell.col && f.row === cell.row)}
			<div class="board__tile board__tile--flat" data-cell="{cell.col}-{cell.row}" data-flat="fact">
				<div class="board__text board__text--fact">
					<p>{facts[slot] ?? ''}</p>
				</div>
			</div>
		{:else if kind === 'control'}
			<div class="board__tile board__tile--flat board__tile--accent" data-cell="{cell.col}-{cell.row}" data-flat="control">
				<div class="board__text">
					<label class="label" for="lut-strength">Strength</label>
					<svg class="board__curve" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
						<line x1="0" y1="100" x2="100" y2="0" class="board__curve-ref" />
						{#if curvePath}<path d={curvePath} class="board__curve-line" />{/if}
					</svg>
					<input
						id="lut-strength"
						type="range"
						min="0"
						max="100"
						value={strength}
						oninput={onStrength}
						class="board__range"
					/>
					<p class="board__note">Enable JavaScript to grade the frame.</p>
				</div>
			</div>
		{:else}
			<div
				class="board__tile"
				data-cell="{cell.col}-{cell.row}"
				style="background-position: {(cell.col / (cols - 1)) * 100}% {(cell.row / (rows - 1)) * 100}%"
			></div>
		{/if}
	{/each}
</div>

{#if narrow}
	<ul class="board__facts">
		{#each facts as fact (fact)}
			<li>{fact}</li>
		{/each}
	</ul>
	<div class="board__control">
		<label class="label" for="lut-strength-mobile">Strength</label>
		<svg class="board__curve" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
			<line x1="0" y1="100" x2="100" y2="0" class="board__curve-ref" />
			{#if curvePath}<path d={curvePath} class="board__curve-line" />{/if}
		</svg>
		<input
			id="lut-strength-mobile"
			type="range"
			min="0"
			max="100"
			value={strength}
			oninput={onStrength}
			class="board__range board__range--dark"
		/>
	</div>
{/if}

<style>
	.board {
		position: relative;
		display: grid;
		grid-template-columns: repeat(6, minmax(0, 1fr));
		grid-template-rows: repeat(4, minmax(0, 1fr));
		gap: 8px;
		aspect-ratio: 3 / 2;
	}

	.board.is-narrow {
		grid-template-columns: repeat(3, minmax(0, 1fr));
		grid-template-rows: repeat(6, minmax(0, 1fr));
		aspect-ratio: 3 / 4;
	}

	.board__canvas {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		z-index: 0;
	}

	.board__tile {
		position: relative;
		z-index: 1;
		background-color: var(--color-surface);
		background-image: var(--board-photo);
		background-repeat: no-repeat;
		background-size: 600% 400%;
	}

	.board.is-narrow .board__tile {
		background-size: 300% 600%;
	}

	.board.is-live .board__tile:not([data-flat]) {
		background-image: none;
	}

	.board__tile--flat {
		background-image: none;
		display: flex;
	}

	.board__tile--accent {
		background-color: var(--color-accent);
	}

	.board__text {
		padding: clamp(0.85rem, 1.3vw, 1.35rem);
		display: flex;
		flex-direction: column;
		justify-content: center;
		gap: 0.45rem;
		width: 100%;
		min-width: 0;
		overflow-wrap: anywhere;
	}

	.board__heading {
		font-size: var(--text-lead);
		line-height: 1.04;
		letter-spacing: -0.025em;
		font-weight: 400;
		text-wrap: balance;
	}

	.board__text--fact p {
		font-size: var(--text-body);
		line-height: 1.35;
		color: var(--color-ink);
		text-wrap: pretty;
	}

	.board__control {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		margin-top: 1rem;
		background: var(--color-accent);
		padding: 1rem;
	}

	.board__facts {
		list-style: none;
		margin: 1.25rem 0 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
		font-size: var(--text-body);
		line-height: 1.4;
		color: var(--color-ink);
	}

	.board__curve {
		width: 100%;
		height: 54px;
		overflow: visible;
	}

	.board__curve-ref {
		stroke: color-mix(in oklab, var(--color-accent-ink) 30%, transparent);
		stroke-width: 1;
		vector-effect: non-scaling-stroke;
	}

	.board__curve-line {
		fill: none;
		stroke: var(--color-accent-ink);
		stroke-width: 1.6;
		vector-effect: non-scaling-stroke;
	}

	.board__range {
		-webkit-appearance: none;
		appearance: none;
		width: 100%;
		height: 22px;
		background: transparent;
		cursor: pointer;
	}

	.board__range::-webkit-slider-runnable-track {
		height: 4px;
		background: color-mix(in oklab, var(--color-accent-ink) 30%, transparent);
	}

	.board__range::-webkit-slider-thumb {
		-webkit-appearance: none;
		appearance: none;
		width: 16px;
		height: 16px;
		margin-top: -6px;
		background: var(--color-accent-ink);
		border: 0;
		border-radius: 0;
	}

	.board__range::-moz-range-track {
		height: 4px;
		background: color-mix(in oklab, var(--color-accent-ink) 30%, transparent);
	}

	.board__range::-moz-range-thumb {
		width: 16px;
		height: 16px;
		background: var(--color-accent-ink);
		border: 0;
		border-radius: 0;
	}

	.board__note {
		font-size: var(--text-small);
		color: color-mix(in oklab, var(--color-accent-ink) 72%, transparent);
	}

	:global(html.js) .board__note {
		display: none;
	}

	:global(html:not(.js)) .board__range {
		display: none;
	}
</style>
