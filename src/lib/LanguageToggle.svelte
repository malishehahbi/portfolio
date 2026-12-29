<script lang="ts">
	import { goto } from '$app/navigation';
	import { page } from '$app/state';

	type Locale = 'en' | 'ar';

	let {
		locale = 'ar',
		compact = false
	}: {
		locale?: Locale;
		compact?: boolean;
	} = $props();

	const storageKey = 'preferred-locale';

	function switchLocale(nextLocale: Locale) {
		if (nextLocale === locale) return;

		localStorage.setItem(storageKey, nextLocale);

		const url = new URL(page.url);
		const segments = url.pathname.split('/').filter(Boolean);

		if (segments[0] === 'en' || segments[0] === 'ar') {
			segments[0] = nextLocale;
		} else {
			segments.unshift(nextLocale);
		}

		goto(`/${segments.join('/')}/${url.search}${url.hash}`.replace(/\/+/g, '/'), {
			keepFocus: true,
			noScroll: true
		});
	}
</script>

<div
	class="font-mono-tech inline-flex items-center gap-1.5 text-[12px] tracking-wide"
	role="group"
	aria-label="Language"
>
	<button
		type="button"
		aria-pressed={locale === 'en'}
		onclick={() => switchLocale('en')}
		class={[
			'cursor-pointer transition-colors duration-150',
			compact ? 'py-2 px-1' : 'min-h-[44px] min-w-[44px] px-2',
			locale === 'en'
				? 'font-medium text-[var(--ink-text)] underline decoration-[var(--ink-text)] decoration-1 underline-offset-4'
				: 'text-[var(--ink-muted)] hover:text-[var(--ink-text)]'
		]}
	>
		EN
	</button>
	<span class="text-[var(--ink-muted)]/60" aria-hidden="true">/</span>
	<button
		type="button"
		aria-pressed={locale === 'ar'}
		onclick={() => switchLocale('ar')}
		class={[
			'cursor-pointer transition-colors duration-150',
			compact ? 'py-2 px-1' : 'min-h-[44px] min-w-[44px] px-2',
			locale === 'ar'
				? 'font-medium text-[var(--ink-text)] underline decoration-[var(--ink-text)] decoration-1 underline-offset-4'
				: 'text-[var(--ink-muted)] hover:text-[var(--ink-text)]'
		]}
	>
		AR
	</button>
</div>
