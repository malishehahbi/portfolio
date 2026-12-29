<script lang="ts">
	import { onMount } from 'svelte';
	import {
		createKineticEngine,
		type HeroCanvasMode,
		type KineticEngine
	} from '$lib/canvas/kineticField';

	let {
		mode = 'terrain',
		paused = false,
		rtl = false
	}: {
		mode?: HeroCanvasMode;
		paused?: boolean;
		rtl?: boolean;
	} = $props();

	let canvasEl: HTMLCanvasElement | undefined = $state();
	let engine: KineticEngine | null = null;

	let mouseX = 0.66;
	let mouseY = 0.42;
	let prevMouseX = 0.66;
	let prevMouseY = 0.42;
	let mouseVx = 0;
	let mouseVy = 0;
	let mouseActive = 0.28;
	let targetActive = 0.28;

	let rippleX = 0.64;
	let rippleY = 0.42;
	let rippleAge = 99;

	let elapsed = 0;
	let lastTs = 0;
	let rafId = 0;
	let inView = true;
	let tabVisible = true;
	let prefersReduced = false;

	function renderOnce(dt = 0.016) {
		engine?.render({
			time: elapsed,
			dt,
			mouseX,
			mouseY,
			mouseVx,
			mouseVy,
			mouseActive,
			rippleX,
			rippleY,
			rippleAge,
			mode,
			rtl
		});
	}

	function shouldAnimate() {
		return !paused && !prefersReduced && inView && tabVisible;
	}

	function startLoop() {
		if (rafId || !shouldAnimate()) return;
		lastTs = performance.now();
		rafId = requestAnimationFrame(tick);
	}

	function stopLoop() {
		if (rafId) {
			cancelAnimationFrame(rafId);
			rafId = 0;
		}
	}

	function tick(now: number) {
		rafId = 0;
		if (!engine) return;

		const dt = Math.min(0.045, Math.max(0.004, (now - lastTs) / 1000));
		lastTs = now;

		if (!paused && !prefersReduced) {
			elapsed += dt;
			if (rippleAge < 3.5) rippleAge += dt;
		}

		mouseVx = (mouseX - prevMouseX) / Math.max(0.01, dt * 60);
		mouseVy = (mouseY - prevMouseY) / Math.max(0.01, dt * 60);
		prevMouseX = mouseX;
		prevMouseY = mouseY;
		mouseActive += (targetActive - mouseActive) * Math.min(1, dt * 4.5);

		renderOnce(dt);

		if (shouldAnimate()) {
			rafId = requestAnimationFrame(tick);
		}
	}

	$effect(() => {
		// Re-trigger morph / direction update
		void mode;
		void rtl;
		if (prefersReduced || paused) {
			// Run several settling frames instantaneously when motion is paused/reduced
			for (let s = 0; s < 14; s++) renderOnce(0.04);
		} else {
			startLoop();
		}
	});

	$effect(() => {
		if (paused) {
			stopLoop();
			renderOnce(0.016);
		} else if (shouldAnimate()) {
			startLoop();
		}
	});

	onMount(() => {
		const el = canvasEl;
		if (!el) return;

		const host = el.parentElement ?? el;
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		prefersReduced = mq.matches;

		engine = createKineticEngine(el);
		if (!engine) return;

		const handleResize = () => {
			const rect = host.getBoundingClientRect();
			const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
			engine?.resize(rect.width, rect.height, dpr);
			renderOnce(0.016);
		};

		const ro = new ResizeObserver(handleResize);
		ro.observe(host);
		handleResize();

		const io = new IntersectionObserver(
			(entries) => {
				inView = entries.some((entry) => entry.isIntersecting);
				if (inView) startLoop();
				else stopLoop();
			},
			{ threshold: 0.02 }
		);
		io.observe(host);

		const onPointerMove = (e: PointerEvent) => {
			if (e.pointerType === 'touch') return;
			const rect = host.getBoundingClientRect();
			if (rect.width === 0 || rect.height === 0) return;
			mouseX = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
			mouseY = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
			targetActive = 1.0;
			if (prefersReduced || paused) {
				mouseActive = 0.65;
				renderOnce(0.016);
			}
		};

		const onPointerLeave = () => {
			targetActive = 0.24;
		};

		const onPointerDown = (e: PointerEvent) => {
			const target = e.target as HTMLElement | null;
			if (target && target.closest('a, button, input, textarea, label')) return;
			const rect = host.getBoundingClientRect();
			if (rect.width === 0 || rect.height === 0) return;
			rippleX = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
			rippleY = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
			rippleAge = 0.001;
			if (!paused && !prefersReduced) startLoop();
		};

		const onVisibility = () => {
			tabVisible = document.visibilityState === 'visible';
			if (tabVisible) startLoop();
			else stopLoop();
		};

		const onReducedChange = (e: MediaQueryListEvent) => {
			prefersReduced = e.matches;
			if (prefersReduced) {
				stopLoop();
				renderOnce(0.016);
			} else {
				startLoop();
			}
		};

		host.addEventListener('pointermove', onPointerMove, { passive: true });
		host.addEventListener('pointerleave', onPointerLeave, { passive: true });
		host.addEventListener('pointerdown', onPointerDown, { passive: true });
		document.addEventListener('visibilitychange', onVisibility);
		mq.addEventListener('change', onReducedChange);

		renderOnce(0.016);
		startLoop();

		return () => {
			stopLoop();
			ro.disconnect();
			io.disconnect();
			host.removeEventListener('pointermove', onPointerMove);
			host.removeEventListener('pointerleave', onPointerLeave);
			host.removeEventListener('pointerdown', onPointerDown);
			document.removeEventListener('visibilitychange', onVisibility);
			mq.removeEventListener('change', onReducedChange);
			engine?.dispose();
			engine = null;
		};
	});
</script>

<canvas
	bind:this={canvasEl}
	class="pointer-events-none absolute inset-0 block h-full w-full"
	aria-hidden="true"
></canvas>
