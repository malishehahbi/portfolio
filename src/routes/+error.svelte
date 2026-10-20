<script lang="ts">
	import { page } from '$app/state';

	const homeHref = $derived(`/${page.data.locale ?? 'ar'}/`);
</script>

<svelte:head>
	<title>Page not found</title>
</svelte:head>

<main class="sheet error">
	<h1 class="display error__code">404</h1>
	<p class="statement error__line">This page is not on the sheet.</p>
	<a class="link error__back" href={homeHref}>Back to the work</a>
</main>

<style>
	.error {
		min-height: 70svh;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: flex-start;
		gap: 1rem;
		padding-block: 4rem;
	}

	.error__code {
		font-size: clamp(4rem, 16vw, 12rem);
	}

	.error__line {
		max-width: 20ch;
	}

	.error__back {
		font-size: var(--text-body);
		color: var(--color-ink);
	}
</style>
