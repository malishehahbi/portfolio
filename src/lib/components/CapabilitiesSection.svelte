<script lang="ts">
	const domains = [
		{
			title: 'Programming',
			list: 'Rust · C · C++ · Java · Python · PHP · JavaScript · TypeScript · HTML · CSS · SQL'
		},
		{
			title: 'Web development',
			list: 'SvelteKit · Svelte 5 · React · Node.js · WordPress · Bricks Builder · Custom Plugins · ACF · Tailwind CSS · shadcn-svelte'
		},
		{
			title: 'Desktop & systems',
			list: 'Tauri 2 · Rust · WebAssembly · PDF / EPUB processing · CodeMirror 6'
		},
		{
			title: 'Backend & infrastructure',
			list: 'Flask · REST APIs · Supabase · Appwrite · Cloudflare Workers · Nginx · PHP-FPM · Docker · Linux · MySQL / MariaDB · HestiaCP · CloudPanel · Cloudflare'
		},
		{
			title: 'Data & AI',
			list: 'Machine Learning · Random Forest · Data preprocessing · Feature engineering · OpenCV · Google Earth Engine · LLM integration · Offline translation (OPUS-MT)'
		}
	];

	const foundations = [
		'Object-Oriented Programming',
		'Data Structures & Algorithms',
		'Operating Systems',
		'Computer Networks',
		'Computer Architecture',
		'Database Design',
		'Digital Logic',
		'Mobile Development'
	];
</script>

<section
	id="capabilities"
	class="border-b border-[var(--paper-line)] bg-[var(--paper)] py-20 text-[var(--paper-text)] md:py-28 lg:py-32"
>
	<div class="site-wrap">
		<div class="mb-12 grid grid-cols-1 gap-4 border-b border-[var(--paper-line-strong)] pb-8 lg:grid-cols-12 lg:items-end">
			<h2
				class="font-display text-[clamp(2.25rem,5vw,4rem)] font-medium leading-[1] tracking-[-0.035em] lg:col-span-6"
			>
				Capabilities
			</h2>
			<p class="max-w-[52ch] text-[16px] leading-relaxed text-[var(--paper-secondary)] lg:col-span-6 lg:justify-self-end">
				Full-stack web delivery, systems software in Rust and WebAssembly, Linux server
				administration, and applied geospatial machine learning.
			</p>
		</div>

		<dl class="divide-y divide-[var(--paper-line)] border-b border-[var(--paper-line)]">
			{#each domains as domain}
				<div class="grid grid-cols-1 gap-3 py-7 lg:grid-cols-12 lg:items-baseline lg:gap-8">
					<dt class="font-display text-[20px] font-medium tracking-[-0.015em] text-[var(--paper-text)] lg:col-span-4">
						{domain.title}
					</dt>
					<dd class="font-mono-tech text-[14px] leading-[1.7] text-[var(--paper-secondary)] lg:col-span-8" dir="ltr">
						{domain.list}
					</dd>
				</div>
			{/each}
		</dl>

		<div class="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-8">
			<h3 class="font-mono-tech text-[12px] text-[var(--paper-muted)] lg:col-span-4">
				Computer engineering foundations
			</h3>
			<ul class="grid grid-cols-1 gap-x-8 gap-y-2.5 text-[15px] text-[var(--paper-secondary)] sm:grid-cols-2 lg:col-span-8">
				{#each foundations as topic}
					<li>{topic}</li>
				{/each}
			</ul>
		</div>
	</div>
</section>
