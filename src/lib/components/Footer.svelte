<script lang="ts">
	import Logo from '$lib/assets/logo.svg.svelte';
</script>

<footer class="border-t border-[var(--ink-line)] bg-[var(--ink-bg)] py-14 text-[var(--ink-text)] md:py-20">
	<div class="site-wrap flex flex-col gap-12">
		<div class="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
			<div class="flex flex-col gap-4">
				<div class="flex items-center gap-3">
					<Logo class="h-6 w-auto" />
					<span class="font-display text-[clamp(1.25rem,2.4vw,1.75rem)] font-medium tracking-[-0.03em]">
						Mohamad Ali Alchihabi
					</span>
				</div>
				<p class="max-w-[44ch] text-[14px] leading-relaxed text-[var(--ink-secondary)]">
					Computer Engineer and software developer based in Karabük, Türkiye.
				</p>
			</div>

			<nav class="flex flex-wrap items-center gap-x-8 gap-y-2 text-[14px]" aria-label="Footer links">
				<a
					class="link-editorial min-h-[44px] text-[var(--ink-secondary)] hover:text-[var(--ink-text)]"
					href="https://neorw.com"
					target="_blank"
					rel="noopener noreferrer"
					dir="ltr"
				>
					neorw.com
				</a>
				<a
					class="link-editorial min-h-[44px] text-[var(--ink-secondary)] hover:text-[var(--ink-text)]"
					href="https://github.com/malishehahbi"
					target="_blank"
					rel="noopener noreferrer"
				>
					GitHub
				</a>
				<a
					class="link-editorial min-h-[44px] text-[var(--ink-secondary)] hover:text-[var(--ink-text)]"
					href="https://www.linkedin.com/in/mohamad-ali-alchihabi-205120309/"
					target="_blank"
					rel="noopener noreferrer"
				>
					LinkedIn
				</a>
				<a
					class="link-editorial min-h-[44px] text-[var(--ink-secondary)] hover:text-[var(--ink-text)]"
					href="https://github.com/malishehahbi/portfolio"
					target="_blank"
					rel="noopener noreferrer"
				>
					Source
				</a>
				<a
					class="link-editorial min-h-[44px] text-[var(--ink-secondary)] hover:text-[var(--ink-text)]"
					href="/Mohamad_Ali_Alchihabi_CV_2026.pdf"
					target="_blank"
					rel="noopener noreferrer"
				>
					2026 CV (PDF)
				</a>
				<a
					class="link-editorial min-h-[44px] text-[var(--ink-secondary)] hover:text-[var(--ink-text)]"
					href="/Senior_Project_Report.pdf"
					target="_blank"
					rel="noopener noreferrer"
				>
					Graduation report
				</a>
			</nav>
		</div>

		<div
			class="flex flex-col justify-between gap-3 border-t border-[var(--ink-line)] pt-6 text-[13px] text-[var(--ink-muted)] sm:flex-row sm:items-center"
		>
			<p>Copyleft 2026 · Built with Ihsan · Sharing is caring.</p>
			<a
				href="mailto:me@mohamada.li"
				dir="ltr"
				class="font-mono-tech text-[12px] text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-text)]"
			>
				me@mohamada.li
			</a>
		</div>
	</div>
</footer>
