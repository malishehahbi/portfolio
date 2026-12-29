<script lang="ts">
	import { onMount } from 'svelte';
	import Header from '$lib/components/Header.svelte';
	import Hero from '$lib/components/Hero.svelte';
	import ProjectsSection from '$lib/components/ProjectsSection.svelte';
	import EditorialMoment from '$lib/components/EditorialMoment.svelte';
	import CapabilitiesSection from '$lib/components/CapabilitiesSection.svelte';
	import ExperienceSection from '$lib/components/ExperienceSection.svelte';
	import ContactSection from '$lib/components/ContactSection.svelte';
	import Footer from '$lib/components/Footer.svelte';

	let { data } = $props();

	let activeSection = $state('');

	const pageTitle = 'Mohamad Ali Alchihabi: Computer Engineer & Software Developer';
	const pageDescription =
		'Portfolio of Mohamad Ali Alchihabi: Software Engineer at Poltem Akademi building academic publishing platforms, Rust/WebAssembly engines, local-first desktop tools, and geospatial ML systems.';

	onMount(() => {
		const sectionIds = ['projects', 'capabilities', 'experience', 'contact'];
		const elements = sectionIds
			.map((id) => document.getElementById(id))
			.filter((el): el is HTMLElement => Boolean(el));

		if (!elements.length) return;

		const ratios = new Map<string, number>();
		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
				}

				let bestId = '';
				let bestRatio = 0;
				for (const [id, ratio] of ratios.entries()) {
					if (ratio > bestRatio) {
						bestRatio = ratio;
						bestId = id;
					}
				}
				if (bestId) {
					activeSection = bestId;
				}
			},
			{
				rootMargin: '-25% 0px -45% 0px',
				threshold: [0, 0.15, 0.35, 0.6]
			}
		);

		for (const el of elements) observer.observe(el);

		return () => {
			observer.disconnect();
		};
	});
</script>

<svelte:head>
	<title>{pageTitle}</title>
	<meta name="description" content={pageDescription} />
	<meta property="og:title" content={pageTitle} />
	<meta property="og:description" content={pageDescription} />
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://mohamada.li{data.canonicalPath}" />
	<meta name="twitter:card" content="summary_large_image" />
	<script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer></script>
</svelte:head>

<Header locale={data.locale} {activeSection} />

<main id="main-content">
	<Hero dir={data.dir as 'ltr' | 'rtl'} />
	<ProjectsSection />
	<EditorialMoment />
	<CapabilitiesSection />
	<ExperienceSection />
	<ContactSection />
</main>

<Footer />
