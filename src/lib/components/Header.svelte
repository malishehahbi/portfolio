<script lang="ts">
	import { onMount } from 'svelte';
	import Logo from '$lib/assets/logo.svg.svelte';
	import LanguageToggle from '$lib/LanguageToggle.svelte';

	let {
		locale = 'en',
		activeSection = ''
	}: {
		locale?: 'en' | 'ar';
		activeSection?: string;
	} = $props();

	let mobileOpen = $state(false);
	let hoveredId = $state<string | null>(null);
	let navEl: HTMLElement | undefined = $state();
	let linkEls = $state<Record<string, HTMLAnchorElement | undefined>>({});
	let railLeft = $state(0);
	let railWidth = $state(0);
	let railVisible = $state(false);

	const navItems = [
		{ id: 'projects', label: 'Work' },
		{ id: 'capabilities', label: 'Capabilities' },
		{ id: 'experience', label: 'Experience' },
		{ id: 'contact', label: 'Contact' }
	];

	const homeHref = $derived(`/${locale}/`);
	const targetNavId = $derived(hoveredId ?? (activeSection || null));

	function measureRail() {
		if (!navEl || !targetNavId) {
			railVisible = false;
			return;
		}
		const link = linkEls[targetNavId];
		if (!link) {
			railVisible = false;
			return;
		}
		const navRect = navEl.getBoundingClientRect();
		const linkRect = link.getBoundingClientRect();
		if (navRect.width === 0) {
			railVisible = false;
			return;
		}
		railLeft = linkRect.left - navRect.left;
		railWidth = linkRect.width;
		railVisible = true;
	}

	$effect(() => {
		void targetNavId;
		void locale;
		measureRail();
	});

	onMount(() => {
		if (!navEl) return;
		const ro = new ResizeObserver(() => measureRail());
		ro.observe(navEl);
		window.addEventListener('resize', measureRail, { passive: true });
		measureRail();
		return () => {
			ro.disconnect();
			window.removeEventListener('resize', measureRail);
		};
	});

	function closeMenu() {
		mobileOpen = false;
	}

	function handleKeydown(e: KeyboardEvent) {
		if (e.key === 'Escape' && mobileOpen) {
			mobileOpen = false;
		}
	}
</script>

<svelte:window onkeydown={handleKeydown} />

<header
	class="fixed inset-x-0 top-0 z-40 h-[var(--nav-h)] border-b border-[var(--ink-line)] bg-[var(--ink-bg)]"
>
	<div class="site-wrap flex h-full items-center justify-between gap-4">
		<a href="#main-content" class="skip-link">Skip to content</a>

		<a
			href={homeHref}
			class="flex items-center gap-2.5 text-[var(--ink-text)] transition-opacity duration-150 hover:opacity-75"
			aria-label="Mohamad Ali home"
		>
			<Logo class="h-5 w-auto" />
			<span class="hidden text-[14px] font-medium tracking-[-0.015em] sm:inline">Mohamad Ali</span>
		</a>

		<nav
			bind:this={navEl}
			class="relative hidden h-full items-center gap-8 lg:flex"
			aria-label="Primary navigation"
			onmouseleave={() => (hoveredId = null)}
		>
			{#each navItems as item}
				<a
					bind:this={linkEls[item.id]}
					href="#{item.id}"
					onmouseenter={() => (hoveredId = item.id)}
					onfocus={() => (hoveredId = item.id)}
					onblur={() => (hoveredId = null)}
					class={[
						'relative inline-flex items-center py-2 text-[13px] font-medium whitespace-nowrap transition-colors duration-150',
						activeSection === item.id || hoveredId === item.id
							? 'text-[var(--ink-text)]'
							: 'text-[var(--ink-secondary)] hover:text-[var(--ink-text)]'
					]}
					aria-current={activeSection === item.id ? 'location' : undefined}
				>
					<span>{item.label}</span>
				</a>
			{/each}

			<span
				class="sliding-rail"
				aria-hidden="true"
				style="transform: translate3d({railLeft}px, 0, 0) scaleX({railWidth}); opacity: {railVisible ? 1 : 0};"
			></span>
		</nav>

		<div class="flex items-center gap-5">
			<div class="hidden sm:block">
				<LanguageToggle {locale} compact />
			</div>

			<a
				href="/Mohamad_Ali_Alchihabi_CV_2026.pdf"
				target="_blank"
				rel="noopener noreferrer"
				class="link-editorial font-mono-tech hidden text-[12px] font-medium text-[var(--ink-text)] md:inline-flex"
			>
				<span>CV</span>
				<span class="text-[var(--ink-secondary)]" aria-hidden="true">↗</span>
			</a>

			<button
				type="button"
				class="font-mono-tech inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-end text-[12px] font-medium tracking-wide text-[var(--ink-text)] uppercase transition-opacity duration-150 hover:opacity-75 lg:hidden"
				aria-expanded={mobileOpen}
				aria-controls="mobile-nav"
				aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
				onclick={() => (mobileOpen = !mobileOpen)}
			>
				{mobileOpen ? 'Close' : 'Menu'}
			</button>
		</div>
	</div>
</header>

<div
	id="mobile-nav"
	data-open={mobileOpen}
	inert={!mobileOpen}
	class="mobile-sheet fixed inset-0 top-[var(--nav-h)] z-30 flex flex-col justify-between bg-[var(--ink-bg)] px-5 py-8 lg:hidden"
	role="dialog"
	aria-modal="true"
	aria-label="Mobile navigation"
>
	<nav class="flex flex-col divide-y divide-[var(--ink-line)] border-y border-[var(--ink-line)]">
		{#each navItems as item, idx}
			<a
				href="#{item.id}"
				style="--stagger: {idx * 40}ms"
				class="mobile-link flex min-h-[72px] items-baseline justify-between py-4 text-[30px] font-medium leading-none tracking-[-0.03em] text-[var(--ink-text)]"
				onclick={closeMenu}
			>
				<span>{item.label}</span>
				<span class="font-mono-tech text-[12px] text-[var(--ink-muted)]" dir="ltr">0{idx + 1}</span>
			</a>
		{/each}
	</nav>

	<div class="mobile-link flex flex-col gap-5 pt-6" style="--stagger: 120ms">
		<div class="flex items-center justify-between border-b border-[var(--ink-line)] pb-4">
			<span class="font-mono-tech text-[12px] text-[var(--ink-muted)]">Language</span>
			<LanguageToggle {locale} />
		</div>
		<a
			href="/Mohamad_Ali_Alchihabi_CV_2026.pdf"
			target="_blank"
			rel="noopener noreferrer"
			class="btn-block w-full"
			onclick={closeMenu}
		>
			<span class="btn-inner">
				<span>Download 2026 CV</span>
				<span aria-hidden="true">↗</span>
			</span>
		</a>
	</div>
</div>
