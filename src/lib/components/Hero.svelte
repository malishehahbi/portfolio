<script lang="ts">
	import { onMount } from 'svelte';
	import HeroCanvas from '$lib/components/HeroCanvas.svelte';
	import type { HeroCanvasMode } from '$lib/canvas/kineticField';

	let {
		dir = 'ltr'
	}: {
		dir?: 'ltr' | 'rtl';
	} = $props();

	let canvasMode = $state<HeroCanvasMode>('terrain');
	let canvasPaused = $state(false);

	let modeGroupEl: HTMLElement | undefined = $state();
	let modeBtnEls = $state<Record<HeroCanvasMode, HTMLButtonElement | undefined>>({
		terrain: undefined,
		lut: undefined,
		vector: undefined
	});
	let railLeft = $state(0);
	let railWidth = $state(0);
	let railReady = $state(false);

	const modeOptions: { id: HeroCanvasMode; num: string; label: string }[] = [
		{ id: 'terrain', num: '01', label: 'Terrain' },
		{ id: 'lut', num: '02', label: 'LUT Cube' },
		{ id: 'vector', num: '03', label: 'Vector' }
	];

	function measureModeRail() {
		if (!modeGroupEl) return;
		const btn = modeBtnEls[canvasMode];
		if (!btn) return;
		const gRect = modeGroupEl.getBoundingClientRect();
		const bRect = btn.getBoundingClientRect();
		if (gRect.width === 0) return;
		railLeft = bRect.left - gRect.left;
		railWidth = bRect.width;
		railReady = true;
	}

	$effect(() => {
		void canvasMode;
		void dir;
		measureModeRail();
	});

	onMount(() => {
		if (!modeGroupEl) return;
		const ro = new ResizeObserver(() => measureModeRail());
		ro.observe(modeGroupEl);
		window.addEventListener('resize', measureModeRail, { passive: true });
		measureModeRail();
		return () => {
			ro.disconnect();
			window.removeEventListener('resize', measureModeRail);
		};
	});
</script>

<section
	class="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[var(--ink-bg)] pt-[var(--nav-h)] text-[var(--ink-text)]"
	aria-labelledby="hero-heading"
>
	<HeroCanvas mode={canvasMode} paused={canvasPaused} rtl={dir === 'rtl'} />

	<div class="site-wrap relative z-10 flex flex-1 flex-col justify-between py-6 md:py-8">
		<!-- Top Hairline Metadata Row (rule draws inline-start -> inline-end) -->
		<div
			class="hero-rule-draw flex items-start justify-between gap-6 pb-5"
			style="--hero-delay: 40ms"
		>
			<div
				class="hero-fade flex flex-col gap-1 text-[13px] leading-snug sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4 sm:gap-y-1"
				style="--hero-delay: 60ms"
			>
				<span class="font-medium text-[var(--ink-text)]">Software Engineer, Poltem Akademi</span>
				<span class="hidden text-[var(--ink-muted)] sm:inline" aria-hidden="true">/</span>
				<a
					href="https://neorw.com"
					target="_blank"
					rel="noopener noreferrer"
					class="link-editorial text-[var(--ink-secondary)] hover:text-[var(--ink-text)]"
				>
					<span>Founder, neorw</span>
					<span aria-hidden="true">↗</span>
				</a>
				<span class="hidden text-[var(--ink-muted)] sm:inline" aria-hidden="true">/</span>
				<span class="font-mono-tech text-[12px] text-[var(--ink-secondary)]">Karabük, Türkiye</span>
			</div>

			<div
				class="hero-shutter group h-20 w-16 shrink-0 overflow-hidden border border-[var(--ink-line-strong)] bg-[var(--ink-surface)] sm:h-24 sm:w-20"
			>
				<img
					src="/personal.png"
					alt="Mohamad Ali Alchihabi"
					width="160"
					height="192"
					loading="eager"
					decoding="async"
					class="hero-shutter-img media-zoom h-full w-full object-cover object-top grayscale contrast-[1.08]"
				/>
			</div>
		</div>

		<!-- Monumental Lower Editorial Lockup -->
		<div class="mt-auto flex flex-col gap-8 pt-24 md:pt-32">
			<h1
				id="hero-heading"
				class="font-display text-[clamp(3.15rem,9.8vw,8.75rem)] font-medium leading-[0.89] tracking-[-0.045em] text-[var(--ink-text)]"
			>
				<span class="hero-mask-clip">
					<span class="hero-mask-line" style="--hero-delay: 80ms">Mohamad Ali</span>
				</span>
				<span class="hero-mask-clip">
					<span class="hero-mask-line text-[var(--ink-secondary)]" style="--hero-delay: 170ms">
						Alchihabi
					</span>
				</span>
			</h1>

			<!-- Bottom Full-Width Architectural Bar (rule draws inline-start -> inline-end) -->
			<div
				class="hero-rule-draw hero-rule-top grid grid-cols-1 gap-6 pt-5 lg:grid-cols-12 lg:items-end"
				style="--hero-delay: 240ms"
			>
				<p
					class="hero-fade max-w-[52ch] text-[15px] leading-relaxed text-[var(--ink-secondary)] md:text-[16px] lg:col-span-6"
					style="--hero-delay: 260ms"
				>
					Computer Engineer building multi-tenant academic publishing platforms, Rust and
					WebAssembly engines, local-first desktop tools, and wildfire ML systems.
				</p>

				<div
					class="hero-fade flex flex-wrap items-center justify-between gap-5 lg:col-span-6 lg:justify-end"
					style="--hero-delay: 320ms"
				>
					<!-- Interactive 3D Canvas Switcher with shared-element sliding rail -->
					<div
						bind:this={modeGroupEl}
						class="relative flex flex-wrap items-center gap-x-5 gap-y-2 pb-1"
						role="group"
						aria-label="Hero 3D canvas geometry"
					>
						{#each modeOptions as opt}
							<button
								bind:this={modeBtnEls[opt.id]}
								type="button"
								data-hero-mode={opt.id}
								aria-pressed={canvasMode === opt.id}
								onclick={() => (canvasMode = opt.id)}
								class={[
									'font-mono-tech inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 text-[12px] transition-colors duration-150',
									canvasMode === opt.id
										? 'text-[var(--ink-text)]'
										: 'text-[var(--ink-muted)] hover:text-[var(--ink-text)]'
								]}
							>
								<span
									class={canvasMode === opt.id ? 'text-[var(--ink-text)]' : 'text-[var(--ink-muted)]'}
									dir="ltr"
								>
									{opt.num}
								</span>
								<span>{opt.label}</span>
							</button>
						{/each}

						<span
							class="sliding-rail"
							aria-hidden="true"
							style="transform: translate3d({railLeft}px, 0, 0) scaleX({railWidth}); opacity: {railReady ? 1 : 0};"
						></span>
					</div>

					<div class="flex items-center gap-4">
						<button
							type="button"
							class="relative inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-[var(--ink-line-strong)] bg-transparent text-[var(--ink-secondary)] transition-colors duration-150 hover:border-[var(--ink-text)] hover:text-[var(--ink-text)]"
							aria-pressed={canvasPaused}
							aria-label={canvasPaused ? 'Resume 3D canvas animation' : 'Pause 3D canvas animation'}
							onclick={() => (canvasPaused = !canvasPaused)}
						>
							<svg
								class={[
									'absolute h-3 w-3 transition-all duration-150',
									canvasPaused ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
								]}
								viewBox="0 0 16 16"
								fill="currentColor"
								aria-hidden="true"
							>
								<path d="M4 2.5v11l9-5.5-9-5.5z" />
							</svg>
							<svg
								class={[
									'absolute h-3 w-3 transition-all duration-150',
									canvasPaused ? 'scale-75 opacity-0' : 'scale-100 opacity-100'
								]}
								viewBox="0 0 16 16"
								fill="currentColor"
								aria-hidden="true"
							>
								<path d="M3.5 2.5h3v11h-3v-11zm6 0h3v11h-3v-11z" />
							</svg>
						</button>

						<a
							href="#projects"
							class="link-editorial font-mono-tech min-h-[36px] text-[12px] font-medium text-[var(--ink-text)]"
						>
							<span>View work</span>
							<span class="text-[var(--ink-secondary)]" aria-hidden="true">↓</span>
						</a>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>
