<script lang="ts">
	import favicon from '$lib/assets/favicon.svg';
	import '../app.css';

	let { children, data } = $props();

	$effect(() => {
		document.documentElement.lang = data.locale;
		document.documentElement.dir = data.dir;
	});
</script>

<svelte:head>
	<link rel="icon" type="image/svg+xml" href={favicon} />
	<link rel="canonical" href={data.canonicalPath} />
	{#each data.alternateLinks as alternate}
		<link rel="alternate" hreflang={alternate.locale} href={alternate.path} />
	{/each}
	<link rel="alternate" hreflang="x-default" href="/ar/" />
</svelte:head>

{@render children()}
