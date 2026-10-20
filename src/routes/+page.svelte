<svelte:head>
	<title>Mohamad Ali</title>
	<link rel="canonical" href="/ar/" />
	<script>
		{
			const supportedLocales = new Set(['en', 'ar']);
			const savedLocale = localStorage.getItem('preferred-locale');
			const browserLocale = navigator.language.toLowerCase().startsWith('ar') ? 'ar' : 'en';
			const locale = supportedLocales.has(savedLocale) ? savedLocale : browserLocale;
			document.documentElement.lang = locale;
			document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
			location.replace(`/${locale}/`);
		}
	</script>
	<noscript>
		<meta http-equiv="refresh" content="0; url=/ar/" />
	</noscript>
</svelte:head>

<main class="sheet redirect">
	<h1 class="display redirect__name">Mohamad Ali</h1>
	<a class="link redirect__enter" href="/en/">Enter</a>
</main>

<style>
	.redirect {
		min-height: 100svh;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: flex-start;
		gap: 1rem;
		padding-block: 4rem;
	}

	.redirect__enter {
		font-size: var(--text-body);
		color: var(--color-ink);
	}
</style>
