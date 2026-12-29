<svelte:head>
	<title>Mohamad Ali Alchihabi: Computer Engineer</title>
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

<main class="min-h-screen bg-[var(--ink-bg)] px-6 text-[var(--ink-text)]">
	<section class="flex min-h-screen flex-col items-center justify-center gap-6 text-center">
		<h1 class="font-display text-4xl font-medium tracking-[-0.035em]">Mohamad Ali Alchihabi</h1>
		<a class="btn-outline" href="/ar/">Enter</a>
	</section>
</main>
