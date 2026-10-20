<script lang="ts">
	import Logo from '$lib/assets/logo.svg.svelte';
	import LanguageToggle from '$lib/LanguageToggle.svelte';

	let { locale = 'en' }: { locale?: 'en' | 'ar' } = $props();
</script>

<header class="sheet">
	<div class="grid12 header__row">
		<a class="header__mark" href="/{locale}" aria-label="Mohamad Ali, home">
			<Logo />
		</a>
		<div class="header__right">
			<LanguageToggle {locale} />
		</div>
	</div>
</header>

<style>
	.header__row {
		align-items: center;
		min-height: 72px;
		padding-block: 0.75rem;
	}

	.header__mark {
		display: inline-flex;
		align-items: center;
		color: var(--color-ink);
		text-decoration: none;
		height: 30px;
	}

	.header__mark :global(svg) {
		height: 100%;
		width: auto;
		fill: currentColor;
	}

	.header__right {
		grid-column: 11 / -1;
		display: flex;
		justify-content: flex-end;
	}

	@media (max-width: 900px) {
		.header__right {
			grid-column: 9 / -1;
		}
	}
</style>
