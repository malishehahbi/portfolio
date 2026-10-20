<script lang="ts">
	import { goto } from '$app/navigation';
	import { page } from '$app/state';

	type Locale = 'en' | 'ar';

	let { locale = 'en' }: { locale?: Locale } = $props();

	const toggleOptions: Locale[] = ['en', 'ar'];
	const toggleNames: Record<Locale, string> = { en: 'English', ar: 'العربية' };
	const storageKey = 'preferred-locale';

	function switchLocale(next: Locale) {
		if (next === locale) return;

		localStorage.setItem(storageKey, next);

		const url = new URL(page.url);
		const segments = url.pathname.split('/').filter(Boolean);

		if (segments[0] === 'en' || segments[0] === 'ar') {
			segments[0] = next;
		} else {
			segments.unshift(next);
		}

		goto(`/${segments.join('/')}${url.search}${url.hash}`, {
			keepFocus: true,
			noScroll: true
		});
	}
</script>

<div class="toggle" role="group" aria-label="Language">
	{#each toggleOptions as option (option)}
		<button
			type="button"
			class="toggle__option"
			class:is-current={locale === option}
			aria-pressed={locale === option}
			aria-label={toggleNames[option]}
			onclick={() => switchLocale(option)}
		>
			{option.toUpperCase()}
		</button>
	{/each}
</div>

<style>
	.toggle {
		display: inline-flex;
		gap: 0.85rem;
		align-items: baseline;
	}

	.toggle__option {
		background: none;
		border: 0;
		padding: 0.35rem 0;
		font: inherit;
		font-size: var(--text-small);
		letter-spacing: 0.04em;
		color: var(--color-muted);
		cursor: pointer;
		text-decoration: underline;
		text-decoration-color: transparent;
		text-underline-offset: 0.2em;
		text-decoration-thickness: 0.07em;
		transition: color var(--t-hover) ease, text-decoration-color var(--t-hover) ease;
	}

	.toggle__option.is-current {
		color: var(--color-ink);
		text-decoration-color: currentColor;
	}

	@media (hover: hover) and (pointer: fine) {
		.toggle__option:hover {
			color: var(--color-ink);
			text-decoration-color: currentColor;
		}
	}
</style>
