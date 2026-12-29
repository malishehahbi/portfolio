<script lang="ts">
	import { page } from '$app/state';

	const homeHref = $derived(`/${page.data.locale ?? 'ar'}/`);
</script>

<svelte:head>
	<title>404: Page not found</title>
</svelte:head>

<main class="min-h-screen bg-[var(--ink-bg)] px-6 text-[var(--ink-text)]">
	<section class="flex min-h-screen flex-col items-center justify-center gap-5 text-center">
		<p class="font-mono-tech text-[13px] text-[var(--ink-secondary)]" dir="ltr">404</p>
		<h1 class="font-display text-3xl font-medium tracking-[-0.035em] sm:text-5xl">
			Page not found
		</h1>
		<p class="max-w-[40ch] text-[15px] text-[var(--ink-secondary)]">
			This path does not exist on the site.
		</p>
		<a class="btn-outline mt-2" href={homeHref}>Back to home</a>
	</section>
</main>
