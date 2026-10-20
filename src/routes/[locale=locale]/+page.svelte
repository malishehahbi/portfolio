<script lang="ts">
	import { onMount } from 'svelte';
	import Header from '$lib/components/Header.svelte';
	import Hero from '$lib/components/Hero.svelte';
	import About from '$lib/components/About.svelte';
	import Work from '$lib/components/Work.svelte';
	import LiveGrade from '$lib/components/LiveGrade.svelte';
	import Toolkit from '$lib/components/Toolkit.svelte';
	import Timeline from '$lib/components/Timeline.svelte';
	import Contact from '$lib/components/Contact.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import { initReveals, initVideo } from '$lib/motion';

	let { data } = $props();

	onMount(() => {
		initReveals();
		initVideo();
	});
</script>

<svelte:head>
	<title>Mohamad Ali — computer engineer and independent builder</title>
	<meta
		name="description"
		content="Mohamad Ali is a computer engineering student and independent software engineer in Safranbolu, Türkiye. He builds tools that turn satellite heat, camera colour and a live pulse into something you can read."
	/>
</svelte:head>

<Header locale={data.locale} />

<main>
	<Hero />
	<About />
	<Work />
	<LiveGrade />
	<Toolkit />
	<Timeline />
	<Contact />
</main>

<Footer />
