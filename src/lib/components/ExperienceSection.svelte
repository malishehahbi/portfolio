<script lang="ts">
	const experiences: {
		period: string;
		role: string;
		org: string;
		orgHref?: string;
		summary: string;
	}[] = [
		{
			period: '2026–',
			role: 'Software Engineer',
			org: 'Poltem Akademi',
			summary:
				'Software engineer on the team building novaijournal.com, a multi-tenant academic journal publishing and peer-review platform covering submission, review, editorial decisions, and publication (React, TypeScript, Node.js/Express, Supabase). Developed the Poltem Akademi website and conducted R&D for the Poltem Anket platform.'
		},
		{
			period: 'Present',
			role: 'Founder & Engineer',
			org: 'neorw',
			orgHref: 'https://neorw.com',
			summary:
				'Independent software studio shipping single-purpose desktop and web tools: Diwan, Argo, Lutof, and Foldora, alongside pipeline releases BarDesk (native barcode studio with AI MCP server) and WooKit (headless SvelteKit WooCommerce storefront engine).'
		},
		{
			period: '2025',
			role: 'WordPress Plugin Developer (Internship)',
			org: 'RISEXELLENCE YAZILIM',
			summary:
				'Contributed to LiveCSS, a WordPress and Bricks-focused plugin, during an engineering internship. Applied PHP, JavaScript, CSS, and WordPress plugin practices to editor workflows.'
		},
		{
			period: '2017–',
			role: 'Web Development & WordPress',
			org: 'Independent',
			summary:
				'Designed and shipped WordPress websites and custom solutions combining frontend implementation, visual design, CMS configuration, and performance tuning. Built sites with Bricks Builder and Elementor Pro using custom HTML, CSS, JavaScript, PHP, and plugin concepts for animation, media/CDN workflows, and text rendering.'
		}
	];

	const training = [
		'WordPress Web Development Expert Course',
		'Oracle SQL Programming (Oracle Academy)',
		'Oracle Database Design (Oracle Academy)',
		'English (Karabük University, B2)'
	];
</script>

<section
	id="experience"
	class="border-b border-[var(--paper-line)] bg-[var(--paper)] py-20 text-[var(--paper-text)] md:py-28 lg:py-32"
>
	<div class="site-wrap">
		<div class="mb-12 flex flex-col justify-between gap-4 border-b border-[var(--paper-line-strong)] pb-8 md:flex-row md:items-end">
			<h2
				class="font-display text-[clamp(2.25rem,5vw,4rem)] font-medium leading-[1] tracking-[-0.035em]"
			>
				Experience
			</h2>
			<a
				href="/Mohamad_Ali_Alchihabi_CV_2026.pdf"
				target="_blank"
				rel="noopener noreferrer"
				class="link-editorial font-mono-tech text-[13px] font-medium text-[var(--paper-text)]"
			>
				<span>Download 2026 CV (PDF)</span>
				<span class="text-[var(--paper-text)]" aria-hidden="true">↗</span>
			</a>
		</div>

		<div class="divide-y divide-[var(--paper-line)] border-b border-[var(--paper-line)]">
			{#each experiences as exp}
				<article class="grid grid-cols-1 gap-4 py-8 lg:grid-cols-12 lg:items-baseline lg:gap-8">
					<div class="font-mono-tech text-[clamp(1.25rem,2.4vw,1.75rem)] font-medium tracking-[-0.02em] text-[var(--paper-text)] lg:col-span-3" dir="ltr">
						{exp.period}
					</div>
					<div class="lg:col-span-4">
						<h3 class="font-display text-[22px] font-medium leading-tight tracking-[-0.02em] text-[var(--paper-text)]">
							{exp.role}
						</h3>
						{#if exp.orgHref}
							<a
								href={exp.orgHref}
								target="_blank"
								rel="noopener noreferrer"
								class="link-editorial mt-1 inline-flex text-[14px] font-medium text-[var(--paper-text)]"
								dir="ltr"
							>
								<span>{exp.org}</span>
								<span aria-hidden="true">↗</span>
							</a>
						{:else}
							<p class="mt-1 text-[14px] font-medium text-[var(--paper-secondary)]">{exp.org}</p>
						{/if}
					</div>
					<p class="max-w-[54ch] text-[15px] leading-relaxed text-[var(--paper-secondary)] lg:col-span-5">
						{exp.summary}
					</p>
				</article>
			{/each}
		</div>

		<!-- Education, Training & Languages Colophon -->
		<div
			id="education"
			class="mt-16 grid grid-cols-1 gap-10 md:grid-cols-3 lg:gap-12"
		>
			<div>
				<h3 class="font-mono-tech mb-4 text-[12px] text-[var(--paper-muted)]">Education</h3>
				<div class="font-mono-tech text-[13px] text-[var(--paper-muted)]" dir="ltr">2023 to 2027</div>
				<h4 class="font-display mt-1.5 text-[22px] font-medium tracking-[-0.02em] text-[var(--paper-text)]">
					B.Sc. Computer Engineering
				</h4>
				<p class="mt-1 text-[15px] text-[var(--paper-secondary)]">Karabük University, Türkiye</p>
			</div>

			<div>
				<h3 class="font-mono-tech mb-4 text-[12px] text-[var(--paper-muted)]">Additional training</h3>
				<ul class="divide-y divide-[var(--paper-line)] border-y border-[var(--paper-line)] text-[14px] text-[var(--paper-secondary)]">
					{#each training as item}
						<li class="py-2.5">{item}</li>
					{/each}
				</ul>
			</div>

			<div>
				<h3 class="font-mono-tech mb-4 text-[12px] text-[var(--paper-muted)]">Languages</h3>
				<dl class="divide-y divide-[var(--paper-line)] border-y border-[var(--paper-line)] text-[14px]">
					<div class="flex items-baseline justify-between gap-4 py-2.5">
						<dt class="font-medium text-[var(--paper-text)]">Arabic</dt>
						<dd class="text-[var(--paper-secondary)]">Native</dd>
					</div>
					<div class="flex items-baseline justify-between gap-4 py-2.5">
						<dt class="font-medium text-[var(--paper-text)]">Turkish</dt>
						<dd class="text-[var(--paper-secondary)]">Very good written &amp; spoken</dd>
					</div>
					<div class="flex items-baseline justify-between gap-4 py-2.5">
						<dt class="font-medium text-[var(--paper-text)]">English</dt>
						<dd class="font-mono-tech text-[var(--paper-secondary)]" dir="ltr">B2</dd>
					</div>
				</dl>
			</div>
		</div>
	</div>
</section>
