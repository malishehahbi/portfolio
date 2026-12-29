<script lang="ts">
	import { onMount } from 'svelte';

	let sectionEl: HTMLElement | undefined = $state();
	let portraitEl: HTMLElement | undefined = $state();
	let portraitSeen = $state(true);
	let progress = $state(1);

	const statement =
		'I build software that stays clear six months after shipping: academic publishing systems, Rust and WebAssembly engines, and local-first desktop tools.';
	const words = $derived(statement.split(/\s+/).filter(Boolean));

	function wordOpacity(idx: number): number {
		const start = (idx / words.length) * 0.68;
		const span = 0.24;
		const t = Math.min(1, Math.max(0, (progress - start) / span));
		return 0.26 + t * 0.74;
	}

	onMount(() => {
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		if (mq.matches || !sectionEl) {
			progress = 1;
			return;
		}

		let raf = 0;
		const compute = () => {
			raf = 0;
			if (!sectionEl) return;
			const rect = sectionEl.getBoundingClientRect();
			const vh = window.innerHeight || 900;
			const startY = vh * 0.9;
			const endY = vh * 0.35;
			progress = Math.min(1, Math.max(0, (startY - rect.top) / Math.max(1, startY - endY)));
		};

		const onScroll = () => {
			if (!raf) raf = requestAnimationFrame(compute);
		};

		compute();
		window.addEventListener('scroll', onScroll, { passive: true });
		window.addEventListener('resize', onScroll, { passive: true });

		let io: IntersectionObserver | undefined;
		if (portraitEl) {
			portraitSeen = false;
			io = new IntersectionObserver(
				(entries) => {
					if (entries.some((e) => e.isIntersecting)) {
						portraitSeen = true;
						io?.disconnect();
					}
				},
				{ threshold: 0.2 }
			);
			io.observe(portraitEl);
		}

		return () => {
			if (raf) cancelAnimationFrame(raf);
			io?.disconnect();
			window.removeEventListener('scroll', onScroll);
			window.removeEventListener('resize', onScroll);
		};
	});
</script>

<section
	bind:this={sectionEl}
	class="border-b border-[var(--ink-line)] bg-[var(--ink-bg)] py-24 text-[var(--ink-text)] md:py-32 lg:py-40"
	aria-label="Engineering statement"
>
	<div class="site-wrap">
		<p
			class="font-display max-w-[24ch] text-[clamp(2rem,5vw,4.25rem)] font-medium leading-[1.1] tracking-[-0.035em]"
		>
			{#each words as word, idx}
				<span
					style="color: rgba(255, 255, 255, {wordOpacity(idx).toFixed(3)}); transition: color 120ms linear;"
				>
					{word}{' '}
				</span>
			{/each}
		</p>

		<div class="mt-16 grid grid-cols-1 gap-10 border-t border-[var(--ink-line)] pt-14 lg:mt-24 lg:grid-cols-12 lg:items-start lg:gap-14">
			<div class="lg:col-span-5">
				<div
					bind:this={portraitEl}
					class="group aspect-[4/5] w-full max-w-[440px] overflow-hidden border border-[var(--ink-line-strong)] bg-[var(--ink-surface)]"
				>
					<img
						src="/personal.png"
						alt="Mohamad Ali Alchihabi portrait"
						width="880"
						height="1100"
						loading="lazy"
						decoding="async"
						data-seen={portraitSeen}
						class="portrait-settle media-zoom h-full w-full object-cover object-top grayscale contrast-[1.08]"
					/>
				</div>
			</div>

			<div class="flex flex-col justify-between gap-10 lg:col-span-7">
				<p class="max-w-[54ch] text-[clamp(1.0625rem,1.8vw,1.35rem)] leading-[1.55] text-[var(--ink-secondary)]">
					Currently on the software engineering team at Poltem Akademi building academic publishing
					infrastructure, while running neorw (neorw.com), an independent studio shipping
					single-purpose desktop and web tools including Diwan, Argo, Lutof, Foldora, BarDesk, and
					WooKit, alongside an open-source Rust and WebAssembly PDF engine and a Türkiye-wide
					wildfire risk prediction system.
				</p>

				<dl class="divide-y divide-[var(--ink-line)] border-y border-[var(--ink-line)] text-[15px]">
					<div class="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3 sm:gap-4">
						<dt class="font-mono-tech text-[12px] text-[var(--ink-muted)]">Studio</dt>
						<dd class="flex flex-wrap items-baseline gap-x-4 gap-y-1 text-[var(--ink-text)] sm:col-span-2">
							<a
								href="https://neorw.com"
								target="_blank"
								rel="noopener noreferrer"
								class="link-editorial font-mono-tech text-[13px] font-medium text-[var(--ink-text)]"
								dir="ltr"
							>
								<span>neorw.com</span>
								<span aria-hidden="true">↗</span>
							</a>
							<span class="text-[14px] text-[var(--ink-secondary)]" dir="ltr">
								Diwan · Argo · Lutof · Foldora · BarDesk · WooKit
							</span>
						</dd>
					</div>
					<div class="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3 sm:gap-4">
						<dt class="font-mono-tech text-[12px] text-[var(--ink-muted)]">Location</dt>
						<dd class="text-[var(--ink-text)] sm:col-span-2">Karabük, Türkiye</dd>
					</div>
					<div class="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3 sm:gap-4">
						<dt class="font-mono-tech text-[12px] text-[var(--ink-muted)]">Current role</dt>
						<dd class="text-[var(--ink-text)] sm:col-span-2">Software Engineer, Poltem Akademi (2026 to Present)</dd>
					</div>
					<div class="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3 sm:gap-4">
						<dt class="font-mono-tech text-[12px] text-[var(--ink-muted)]">Languages</dt>
						<dd class="text-[var(--ink-text)] sm:col-span-2">Arabic (Native) · Turkish (Very good) · English (B2)</dd>
					</div>
				</dl>
			</div>
		</div>
	</div>
</section>
