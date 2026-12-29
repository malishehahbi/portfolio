<script lang="ts">
	import { onDestroy } from 'svelte';

	type ProjectId =
		| 'wildfire'
		| 'fastpdf'
		| 'diwan'
		| 'argo'
		| 'foldora'
		| 'lutof'
		| 'novaijournal'
		| 'livecss';
	type FireLayerId = 'viirs' | 'landcover' | 'moisture' | 'precip';
	type PdfTabId = 'browser' | 'node';
	type FoldoraLayoutId = 'classic' | 'sidebar' | 'cards';
	type LutPresetId = 'warm' | 'rec709' | 'cool';

	// Decoupled click expansion vs hover preview (zero layout jump on hover)
	let activeProject = $state<ProjectId>('wildfire');
	let hoverProject = $state<ProjectId | null>(null);
	let hoverTimer: ReturnType<typeof setTimeout> | null = null;

	let activeFireLayer = $state<FireLayerId>('viirs');
	let activePdfTab = $state<PdfTabId>('browser');
	let activeFoldoraLayout = $state<FoldoraLayoutId>('sidebar');
	let lutPreset = $state<LutPresetId>('warm');
	let lutSplit = $state(58);

	const displayedProject = $derived(hoverProject ?? activeProject);

	function scheduleHoverPreview(id: ProjectId) {
		if (hoverTimer) clearTimeout(hoverTimer);
		hoverTimer = setTimeout(() => {
			hoverProject = id;
		}, 90);
	}

	function clearHoverPreview() {
		if (hoverTimer) {
			clearTimeout(hoverTimer);
			hoverTimer = null;
		}
		hoverProject = null;
	}

	onDestroy(() => {
		if (hoverTimer) clearTimeout(hoverTimer);
	});

	const projects: {
		id: ProjectId;
		num: string;
		title: string;
		meta: string;
		description: string;
		stack: string;
		linkLabel?: string;
		linkHref?: string;
	}[] = [
		{
			id: 'wildfire',
			num: '01',
			title: 'Forest Fire Prediction & Emergency Management System',
			meta: 'Graduation project, 2026',
			description:
				'Wildfire risk prediction platform for Türkiye built with NASA FIRMS/VIIRS detections and Google Earth Engine data. Pairs a balanced 30,000-record dataset and Random Forest classifier with a Flask REST API, interactive historical map dashboard, and LLM decision-support assistant.',
			stack: 'Python · Random Forest · Flask REST API · Google Earth Engine · NASA FIRMS · LLM',
			linkLabel: 'Read graduation report (PDF)',
			linkHref: '/Senior_Project_Report.pdf'
		},
		{
			id: 'fastpdf',
			num: '02',
			title: 'FastPDF',
			meta: 'Open source, Present',
			description:
				'Pure Rust PDF engine compiled to WebAssembly running in browsers and Node.js through one shared API. Targets rendering, text selection, search, annotations, bookmarks, forms, and metadata without framework lock-in across React, Vue, Svelte, or Angular.',
			stack: 'Rust · WebAssembly · Node.js · Framework-agnostic API'
		},
		{
			id: 'diwan',
			num: '03',
			title: 'Diwan',
			meta: 'neorw · Desktop reader, v0.2.0',
			description:
				'Local-first desktop reader streaming 500 MB+ PDFs, live Markdown notes with slash menus, math and Mermaid diagrams, and EPUB books. Includes 7 eye-comfort page tints, up to 8 split panes, a built-in print studio (booklet, N-up, poster tiling), 6 offline OPUS-MT translation pairs, and standard PDF annotations.',
			stack: 'Tauri 2 · Rust · Svelte 5 · CodeMirror 6 · OPUS-MT',
			linkLabel: 'Open diwan.neorw.com',
			linkHref: 'https://diwan.neorw.com'
		},
		{
			id: 'argo',
			num: '04',
			title: 'Argo',
			meta: 'neorw · RTL text engine',
			description:
				'Lightweight desktop utility on the Microsoft Store powered by HarfBuzz BiDi shaping to fix broken Arabic, Persian, and Urdu text in Affinity Designer and design apps. Provides a system-wide clipboard watcher, global hotkeys, fixed-width wrapping, and Lam-Alef ligature handling.',
			stack: 'HarfBuzz BiDi · Windows · Microsoft Store · Arabic / Persian / Urdu',
			linkLabel: 'Open argo.neorw.com',
			linkHref: 'https://argo.neorw.com'
		},
		{
			id: 'foldora',
			num: '05',
			title: 'Foldora',
			meta: 'neorw · Embeddable file libraries',
			description:
				'Turns external HTTPS links across Google Drive, Notion, Dropbox, Figma, and GitHub into structured, searchable file libraries embedded with one auto-synced iframe snippet. Offers four layouts (Classic, Sidebar, Cards, Flat), custom themes, and privacy-first analytics.',
			stack: 'SvelteKit · External HTTPS links · Embeddable iframe · Analytics',
			linkLabel: 'Open foldora.app',
			linkHref: 'https://foldora.app'
		},
		{
			id: 'lutof',
			num: '06',
			title: 'Lutof',
			meta: 'neorw · 3D LUT color studio',
			description:
				'Desktop 3D LUT and OpenColorIO color grading studio for inspecting and comparing .cube files, ACEScct to Rec.709 pipelines, and real-time GPU scopes including RGB parade and luma waveforms.',
			stack: 'OpenColorIO · 65³ CUBE · ACEScct · Rec.709 · GPU scopes',
			linkLabel: 'Open lutof.app',
			linkHref: 'https://lutof.app'
		},
		{
			id: 'novaijournal',
			num: '07',
			title: 'NovaiJournal',
			meta: 'Poltem Akademi, 2026',
			description:
				'Multi-tenant academic journal publishing and peer-review platform covering submission, review, editorial decisions, and publication, engineered with the software team at Poltem Akademi.',
			stack: 'React · TypeScript · Node.js/Express · Supabase',
			linkLabel: 'Open novaijournal.com',
			linkHref: 'https://novaijournal.com'
		},
		{
			id: 'livecss',
			num: '08',
			title: 'LiveCSS & WordPress Systems',
			meta: 'Internship & independent, 2017 to Present',
			description:
				'Contributed to LiveCSS (WordPress/Bricks plugin) during an engineering internship at RISEXELLENCE YAZILIM, alongside custom client websites and plugin concepts for animation, media/CDN workflows, and text rendering.',
			stack: 'PHP · JavaScript · CSS · Bricks Builder · Elementor Pro · ACF'
		}
	];

	const fireLayers: {
		id: FireLayerId;
		label: string;
		source: string;
		detail: string;
	}[] = [
		{
			id: 'viirs',
			label: 'VIIRS',
			source: 'NASA FIRMS / VIIRS',
			detail: 'Balanced ignition points paired with negative non-fire samples across Türkiye.'
		},
		{
			id: 'landcover',
			label: 'Land cover',
			source: 'Google Earth Engine',
			detail:
				'Vegetation class separation across forest, shrubland, agricultural borders, and bare ground.'
		},
		{
			id: 'moisture',
			label: 'Soil moisture',
			source: 'Google Earth Engine',
			detail: 'Seasonal surface drying features linked directly to ignition probability.'
		},
		{
			id: 'precip',
			label: 'Precipitation',
			source: 'Multi-source weather',
			detail:
				'Rainfall deficit, temperature, and humidity fused into the real-time Flask feature service.'
		}
	];

	const activeLayerData = $derived(
		fireLayers.find((layer) => layer.id === activeFireLayer) ?? fireLayers[0]
	);

	const lutPresets: {
		id: LutPresetId;
		label: string;
		domain: string;
		gradient: string;
		curve: string;
	}[] = [
		{
			id: 'warm',
			label: 'Warm film',
			domain: '0.064 to 0.940',
			gradient: 'linear-gradient(90deg, #0a0a0a 0%, #3a3a3a 36%, #9a9a9a 68%, #f2f2f2 100%)',
			curve: 'M 0 74 C 68 58, 140 18, 240 8'
		},
		{
			id: 'rec709',
			label: 'Rec.709',
			domain: '0.000 to 1.000',
			gradient: 'linear-gradient(90deg, #141414 0%, #585858 42%, #a2a2a2 74%, #eaeaea 100%)',
			curve: 'M 0 76 C 80 50, 160 28, 240 4'
		},
		{
			id: 'cool',
			label: 'Cool tungsten',
			domain: '0.000 to 1.000',
			gradient: 'linear-gradient(90deg, #1f1f1f 0%, #4d4d4d 40%, #8e8e8e 74%, #d6d6d6 100%)',
			curve: 'M 0 70 C 76 48, 152 24, 240 12'
		}
	];

	const activeLut = $derived(lutPresets.find((p) => p.id === lutPreset) ?? lutPresets[0]);

	const foldoraLayouts: { id: FoldoraLayoutId; label: string }[] = [
		{ id: 'classic', label: 'Classic' },
		{ id: 'sidebar', label: 'Sidebar' },
		{ id: 'cards', label: 'Cards' }
	];

	const foldoraSnippet = `<iframe src="https://foldora.app/embed/client-portal"
  width="100%" height="560"
  style="border:0;" loading="lazy"></iframe>`;

	const fastPdfCodeBrowser = `import { FastPdf } from '@fastpdf/core';

const doc = await FastPdf.open(buffer);
const page = await doc.renderPage(0, { scale: 1.5 });
const hits = await doc.search('WebAssembly');`;

	const fastPdfCodeNode = `import { readFile } from 'node:fs/promises';
import { FastPdf } from '@fastpdf/core';

const bytes = await readFile('./paper.pdf');
const doc = await FastPdf.open(bytes);
console.log(doc.metadata(), doc.bookmarks());`;
</script>

<section
	id="projects"
	class="border-b border-[var(--paper-line)] bg-[var(--paper)] py-20 text-[var(--paper-text)] md:py-28 lg:py-32"
>
	<div class="site-wrap">
		<div
			class="mb-12 flex flex-col justify-between gap-4 border-b border-[var(--paper-line-strong)] pb-8 md:mb-16 md:flex-row md:items-end"
		>
			<h2
				class="font-display text-[clamp(2.5rem,6vw,4.75rem)] font-medium leading-[0.96] tracking-[-0.04em] text-[var(--paper-text)]"
			>
				Selected work
			</h2>
			<span class="font-mono-tech text-[13px] text-[var(--paper-muted)]" dir="ltr">01 / 08</span>
		</div>

		<div class="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
			<!-- Left/Start: Razor-sharp Architectural Index (smooth CSS Grid dossier accordion) -->
			<div
				class="divide-y divide-[var(--paper-line)] border-b border-[var(--paper-line)] antialiased lg:col-span-7"
				onmouseleave={clearHoverPreview}
				role="list"
			>
				{#each projects as project}
					{@const isExpanded = activeProject === project.id}
					{@const isPreviewed = displayedProject === project.id}
					<article
						class="py-6 transition-colors duration-150 md:py-7"
						onmouseenter={() => scheduleHoverPreview(project.id)}
					>
						<button
							type="button"
							data-project-btn={project.id}
							aria-expanded={isExpanded}
							onclick={() => {
								activeProject = project.id;
								hoverProject = null;
							}}
							class={[
								'flex w-full cursor-pointer items-center justify-between gap-4 text-start',
								isExpanded ? 'plus-open' : ''
							]}
						>
							<div class="flex items-baseline gap-4 md:gap-6">
								<span
									class={[
										'font-mono-tech shrink-0 text-[13px] transition-colors duration-150',
										isPreviewed ? 'font-medium text-[var(--paper-text)]' : 'text-[var(--paper-muted)]'
									]}
									dir="ltr"
								>
									{project.num}
								</span>
								<div>
									<h3
										class={[
											'font-display text-[clamp(1.25rem,2.3vw,2rem)] font-medium leading-[1.15] tracking-[-0.025em] transition-colors duration-150',
											isPreviewed
												? 'text-[var(--paper-text)]'
												: 'text-[var(--paper-secondary)] hover:text-[var(--paper-text)]'
										]}
									>
										{project.title}
									</h3>
									<p class="font-mono-tech mt-1 text-[12px] text-[var(--paper-muted)]">
										{project.meta}
									</p>
								</div>
							</div>

							<!-- Dual-hairline SVG cross that rotates smoothly into minus -->
							<svg
								class={[
									'h-3.5 w-3.5 shrink-0 transition-colors duration-150',
									isExpanded ? 'text-[var(--paper-text)]' : 'text-[var(--paper-muted)]'
								]}
								viewBox="0 0 14 14"
								fill="none"
								stroke="currentColor"
								stroke-width="1.35"
								aria-hidden="true"
							>
								<line x1="1" y1="7" x2="13" y2="7" />
								<line class="plus-vert" x1="7" y1="1" x2="7" y2="13" />
							</svg>
						</button>

						<div class="dossier-grid" data-open={isExpanded}>
							<div class="dossier-clip">
								<div class="dossier-inner pt-4 ps-8 md:ps-11" inert={!isExpanded}>
									<p class="max-w-[58ch] text-[16px] leading-relaxed text-[var(--paper-secondary)]">
										{project.description}
									</p>
									<p
										class="font-mono-tech mt-4 text-[12px] leading-relaxed text-[var(--paper-muted)]"
										dir="ltr"
									>
										{project.stack}
									</p>
									{#if project.linkHref && project.linkLabel}
										<a
											href={project.linkHref}
											target="_blank"
											rel="noopener noreferrer"
											class="link-editorial mt-4 inline-flex text-[14px] font-medium text-[var(--paper-text)]"
										>
											<span>{project.linkLabel}</span>
											<span class="text-[var(--paper-text)]" aria-hidden="true">↗</span>
										</a>
									{/if}
								</div>
							</div>
						</div>
					</article>
				{/each}
			</div>

			<!-- Right/End: Sticky High-Contrast Pure Black Specimen Plate (fixed min-height prevents layout jump) -->
			<aside
				class="flex min-h-[660px] flex-col border border-[var(--paper-text)] bg-[var(--ink-bg)] p-6 text-[var(--ink-text)] md:p-8 lg:sticky lg:top-24 lg:col-span-5 lg:min-h-[660px]"
				aria-live="polite"
			>
				{#key displayedProject}
					<div class="specimen-reveal">
						<div
							class="mb-6 flex items-center justify-between border-b border-[var(--ink-line)] pb-4"
						>
							<span class="font-mono-tech text-[12px] text-[var(--ink-muted)]" dir="ltr">
								SPECIMEN / {projects.find((p) => p.id === displayedProject)?.num}
							</span>
							<span class="font-mono-tech text-[12px] text-[var(--ink-text)]" dir="ltr">
								{displayedProject.toUpperCase()}
							</span>
						</div>

						{#if displayedProject === 'wildfire'}
							<div class="flex flex-col gap-6">
								<dl
									class="divide-y divide-[var(--ink-line)] border-y border-[var(--ink-line)] text-[14px]"
								>
									<div class="flex items-center justify-between py-2.5">
										<dt class="text-[var(--ink-secondary)]">Dataset size</dt>
										<dd class="font-mono-tech text-[var(--ink-text)]" dir="ltr">30,000 records</dd>
									</div>
									<div class="flex items-center justify-between py-2.5">
										<dt class="text-[var(--ink-secondary)]">Test accuracy</dt>
										<dd class="font-mono-tech text-[var(--ink-text)]" dir="ltr">86.35%</dd>
									</div>
									<div class="flex items-center justify-between py-2.5">
										<dt class="text-[var(--ink-secondary)]">Fire recall</dt>
										<dd class="font-mono-tech font-medium text-[var(--ink-text)]" dir="ltr">
											89.82%
										</dd>
									</div>
									<div class="flex items-center justify-between py-2.5">
										<dt class="text-[var(--ink-secondary)]">F1-score</dt>
										<dd class="font-mono-tech text-[var(--ink-text)]" dir="ltr">86.80%</dd>
									</div>
									<div class="flex items-center justify-between py-2.5">
										<dt class="text-[var(--ink-secondary)]">ROC-AUC</dt>
										<dd class="font-mono-tech text-[var(--ink-text)]" dir="ltr">0.9396</dd>
									</div>
								</dl>

								<div class="border border-[var(--ink-line)] bg-[var(--ink-surface)] p-4">
									<div
										class="font-mono-tech mb-2 flex justify-between text-[11px] text-[var(--ink-muted)]"
										dir="ltr"
									>
										<span>ROC CURVE</span>
										<span>AUC 0.9396</span>
									</div>
									<svg viewBox="0 0 240 110" class="h-[110px] w-full" aria-hidden="true">
										<line
											x1="0"
											y1="108"
											x2="240"
											y2="2"
											stroke="rgba(255,255,255,0.18)"
											stroke-dasharray="3 3"
											stroke-width="1"
										/>
										<path
											class="roc-path-draw"
											d="M 0 108 C 6 42, 22 14, 72 8 C 122 3, 182 2, 240 2"
											fill="none"
											stroke="var(--ink-text)"
											stroke-width="2"
										/>
										<circle class="roc-dot-pop" cx="24" cy="24" r="3.5" fill="var(--ink-text)" />
									</svg>
								</div>

								<div>
									<div
										class="flex flex-wrap gap-x-4 gap-y-2 border-b border-[var(--ink-line)] pb-3"
										role="group"
										aria-label="Environmental data layers"
									>
										{#each fireLayers as layer}
											<button
												type="button"
												aria-pressed={activeFireLayer === layer.id}
												onclick={() => (activeFireLayer = layer.id)}
												class={[
													'font-mono-tech cursor-pointer border-b pb-0.5 text-[12px] transition-colors duration-200',
													activeFireLayer === layer.id
														? 'border-[var(--ink-text)] text-[var(--ink-text)]'
														: 'border-transparent text-[var(--ink-muted)] hover:text-[var(--ink-text)]'
												]}
											>
												{layer.label}
											</button>
										{/each}
									</div>
									{#key activeFireLayer}
										<div class="specimen-reveal">
											<p class="font-mono-tech mt-3 text-[12px] text-[var(--ink-text)]" dir="ltr">
												{activeLayerData.source}
											</p>
											<p class="mt-1.5 text-[14px] leading-relaxed text-[var(--ink-secondary)]">
												{activeLayerData.detail}
											</p>
										</div>
									{/key}
								</div>
							</div>
						{:else if displayedProject === 'fastpdf'}
							<div class="flex flex-col gap-5">
								<div
									class="flex gap-5 border-b border-[var(--ink-line)] pb-3"
									role="tablist"
									aria-label="FastPDF runtime examples"
								>
									<button
										type="button"
										role="tab"
										aria-selected={activePdfTab === 'browser'}
										onclick={() => (activePdfTab = 'browser')}
										class={[
											'font-mono-tech cursor-pointer border-b pb-0.5 text-[12px] transition-colors duration-200',
											activePdfTab === 'browser'
												? 'border-[var(--ink-text)] text-[var(--ink-text)]'
												: 'border-transparent text-[var(--ink-muted)] hover:text-[var(--ink-text)]'
										]}
									>
										Browser (WASM)
									</button>
									<button
										type="button"
										role="tab"
										aria-selected={activePdfTab === 'node'}
										onclick={() => (activePdfTab = 'node')}
										class={[
											'font-mono-tech cursor-pointer border-b pb-0.5 text-[12px] transition-colors duration-200',
											activePdfTab === 'node'
												? 'border-[var(--ink-text)] text-[var(--ink-text)]'
												: 'border-transparent text-[var(--ink-muted)] hover:text-[var(--ink-text)]'
										]}
									>
										Node.js
									</button>
								</div>

								{#key activePdfTab}
									<div
										dir="ltr"
										class="specimen-reveal overflow-x-auto border border-[var(--ink-line)] bg-[var(--ink-surface)] p-4 text-left"
									>
										<pre class="font-mono-tech m-0 text-[12.5px] leading-[1.7] text-[var(--ink-text)]"><code>{activePdfTab === 'browser' ? fastPdfCodeBrowser : fastPdfCodeNode}</code></pre>
									</div>
								{/key}

								<dl
									class="grid grid-cols-2 gap-x-4 gap-y-2 border-t border-[var(--ink-line)] pt-4 text-[13px]"
								>
									<div class="text-[var(--ink-secondary)]">Rendering</div>
									<div class="text-[var(--ink-secondary)]">Text selection</div>
									<div class="text-[var(--ink-secondary)]">Full-text search</div>
									<div class="text-[var(--ink-secondary)]">Annotations</div>
									<div class="text-[var(--ink-secondary)]">Bookmarks</div>
									<div class="text-[var(--ink-secondary)]">Forms &amp; metadata</div>
								</dl>
							</div>
						{:else if displayedProject === 'diwan'}
							<div class="flex flex-col gap-5">
								<div class="border-b border-[var(--ink-line)] pb-4">
									<div class="font-mono-tech text-[12px] text-[var(--ink-muted)]" dir="ltr">
										diwan.neorw.com
									</div>
									<div class="mt-1 text-[18px] font-medium text-[var(--ink-text)]">
										Desktop reader, v0.2.0
									</div>
								</div>
								<dl
									class="divide-y divide-[var(--ink-line)] border-b border-[var(--ink-line)] text-[14px]"
								>
									<div class="flex items-center justify-between py-2.5">
										<dt class="text-[var(--ink-secondary)]">Formats</dt>
										<dd class="font-mono-tech text-[var(--ink-text)]" dir="ltr">
											PDF · Markdown · EPUB
										</dd>
									</div>
									<div class="flex items-center justify-between py-2.5">
										<dt class="text-[var(--ink-secondary)]">Scale</dt>
										<dd class="font-mono-tech text-[var(--ink-text)]" dir="ltr">
											500 MB+ PDFs · 8 panes
										</dd>
									</div>
									<div class="flex items-center justify-between py-2.5">
										<dt class="text-[var(--ink-secondary)]">Offline translation</dt>
										<dd class="font-mono-tech text-[var(--ink-text)]" dir="ltr">
											6 OPUS-MT pairs
										</dd>
									</div>
									<div class="flex items-center justify-between py-2.5">
										<dt class="text-[var(--ink-secondary)]">Print studio</dt>
										<dd class="font-mono-tech text-[var(--ink-text)]">Booklet · N-up · Poster</dd>
									</div>
									<div class="flex items-center justify-between py-2.5">
										<dt class="text-[var(--ink-secondary)]">Telemetry</dt>
										<dd class="font-mono-tech font-medium text-[var(--ink-text)]">Zero</dd>
									</div>
								</dl>
								<div class="border-s-2 border-[var(--ink-text)] bg-[var(--ink-surface)] p-4">
									<p class="text-[14px] leading-relaxed text-[var(--ink-secondary)]">
										Highlights, notes, ink, and shapes are written directly into the PDF file so
										every annotation opens in standard readers.
									</p>
								</div>
							</div>
						{:else if displayedProject === 'argo'}
							<div class="flex flex-col gap-5">
								<div class="border-b border-[var(--ink-line)] pb-4">
									<div class="font-mono-tech text-[12px] text-[var(--ink-muted)]" dir="ltr">
										argo.neorw.com
									</div>
									<div class="mt-1 text-[18px] font-medium text-[var(--ink-text)]">
										HarfBuzz RTL shaping bridge
									</div>
								</div>

								<div class="divide-y divide-[var(--ink-line)] border border-[var(--ink-line)] bg-[var(--ink-surface)]">
									<div class="p-4">
										<div class="font-mono-tech mb-1.5 text-[11px] text-[var(--ink-muted)]">
											Broken (disconnected)
										</div>
										<div dir="ltr" class="text-[20px] tracking-widest text-[var(--ink-muted)]">
											ت ص م ي م  أ د و ا ت  س ر ي ع ة
										</div>
									</div>
									<div class="p-4">
										<div class="font-mono-tech mb-1.5 text-[11px] text-[var(--ink-text)]">
											Shaped (HarfBuzz BiDi)
										</div>
										<div dir="rtl" class="text-[22px] font-medium text-[var(--ink-text)]">
											تصميم أدوات سريعة
										</div>
									</div>
								</div>

								<dl
									class="divide-y divide-[var(--ink-line)] border-y border-[var(--ink-line)] text-[14px]"
								>
									<div class="flex items-center justify-between py-2.5">
										<dt class="text-[var(--ink-secondary)]">Engine</dt>
										<dd class="font-mono-tech text-[var(--ink-text)]" dir="ltr">HarfBuzz BiDi</dd>
									</div>
									<div class="flex items-center justify-between py-2.5">
										<dt class="text-[var(--ink-secondary)]">Workflow</dt>
										<dd class="font-mono-tech text-[var(--ink-text)]">Clipboard · Hotkeys</dd>
									</div>
									<div class="flex items-center justify-between py-2.5">
										<dt class="text-[var(--ink-secondary)]">Wrapping</dt>
										<dd class="font-mono-tech text-[var(--ink-text)]">Fixed-width line breaks</dd>
									</div>
									<div class="flex items-center justify-between py-2.5">
										<dt class="text-[var(--ink-secondary)]">Distribution</dt>
										<dd class="font-mono-tech text-[var(--ink-text)]">Windows · Microsoft Store</dd>
									</div>
								</dl>
							</div>
						{:else if displayedProject === 'foldora'}
							<div class="flex flex-col gap-5">
								<div class="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--ink-line)] pb-3">
									<div class="flex gap-4" role="group" aria-label="Foldora layout modes">
										{#each foldoraLayouts as layout}
											<button
												type="button"
												aria-pressed={activeFoldoraLayout === layout.id}
												onclick={() => (activeFoldoraLayout = layout.id)}
												class={[
													'font-mono-tech cursor-pointer border-b pb-0.5 text-[12px] transition-colors duration-200',
													activeFoldoraLayout === layout.id
														? 'border-[var(--ink-text)] text-[var(--ink-text)]'
														: 'border-transparent text-[var(--ink-muted)] hover:text-[var(--ink-text)]'
												]}
											>
												{layout.label}
											</button>
										{/each}
									</div>
									<span class="font-mono-tech text-[11px] text-[var(--ink-muted)]" dir="ltr">
										foldora.app
									</span>
								</div>

								{#key activeFoldoraLayout}
									<div
										dir="ltr"
										class="specimen-reveal border border-[var(--ink-line)] bg-[var(--ink-surface)] p-4 text-left"
									>
										{#if activeFoldoraLayout === 'sidebar'}
											<div class="grid grid-cols-[120px_1fr] gap-4 font-mono-tech text-[12px]">
												<div class="flex flex-col gap-2 border-r border-[var(--ink-line)] pr-3 text-[var(--ink-muted)]">
													<span class="text-[var(--ink-text)]">▾ studio-kit/</span>
													<span class="pl-3">brand/</span>
													<span class="pl-3">decks/</span>
												</div>
												<div class="flex flex-col gap-2 text-[var(--ink-secondary)]">
													<div class="text-[var(--ink-text)]">brand-guidelines.pdf</div>
													<div>logo-vectors.zip</div>
													<div>release-deck.pdf</div>
												</div>
											</div>
										{:else if activeFoldoraLayout === 'cards'}
											<div class="grid grid-cols-2 gap-2 font-mono-tech text-[12px]">
												<div class="border border-[var(--ink-line)] p-2.5 text-[var(--ink-text)]">
													studio-kit/
												</div>
												<div class="border border-[var(--ink-line)] p-2.5 text-[var(--ink-secondary)]">
													brand-guidelines.pdf
												</div>
												<div class="border border-[var(--ink-line)] p-2.5 text-[var(--ink-secondary)]">
													decks/
												</div>
												<div class="border border-[var(--ink-line)] p-2.5 text-[var(--ink-secondary)]">
													logo-vectors.zip
												</div>
											</div>
										{:else}
											<ul class="divide-y divide-[var(--ink-line)] font-mono-tech text-[12px]">
												<li class="py-1.5 text-[var(--ink-text)]">▾ studio-kit/</li>
												<li class="py-1.5 pl-4 text-[var(--ink-secondary)]">brand-guidelines.pdf</li>
												<li class="py-1.5 pl-4 text-[var(--ink-secondary)]">decks/release-deck.pdf</li>
											</ul>
										{/if}
									</div>
								{/key}

								<div
									dir="ltr"
									class="overflow-x-auto border border-[var(--ink-line)] bg-[var(--ink-surface)] p-4 text-left"
								>
									<pre class="font-mono-tech m-0 text-[11.5px] leading-[1.7] text-[var(--ink-secondary)]"><code>{foldoraSnippet}</code></pre>
								</div>
							</div>
						{:else if displayedProject === 'lutof'}
							<div class="flex flex-col gap-5">
								<div
									class="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--ink-line)] pb-3"
								>
									<div class="flex flex-wrap gap-4" role="group" aria-label="LUT presets">
										{#each lutPresets as preset}
											<button
												type="button"
												aria-pressed={lutPreset === preset.id}
												onclick={() => (lutPreset = preset.id)}
												class={[
													'font-mono-tech cursor-pointer border-b pb-0.5 text-[12px] transition-colors duration-200',
													lutPreset === preset.id
														? 'border-[var(--ink-text)] text-[var(--ink-text)]'
														: 'border-transparent text-[var(--ink-muted)] hover:text-[var(--ink-text)]'
												]}
											>
												{preset.label}
											</button>
										{/each}
									</div>
									<span class="font-mono-tech text-[11px] text-[var(--ink-muted)]" dir="ltr">
										{activeLut.domain}
									</span>
								</div>

								<div
									class="relative h-28 w-full overflow-hidden border border-[var(--ink-line)]"
									dir="ltr"
								>
									<div
										class="absolute inset-0"
										style="background: linear-gradient(90deg, #161616 0%, #5e5e5e 42%, #9a9a9a 74%, #d6d6d6 100%);"
									></div>
									<div
										class="absolute inset-0 transition-[background] duration-200"
										style="background: {activeLut.gradient}; clip-path: inset(0 {100 - lutSplit}% 0 0);"
									></div>
									<div
										class="absolute inset-y-0 w-[2px] bg-[var(--ink-text)]"
										style="left: {lutSplit}%;"
										aria-hidden="true"
									></div>
									<span
										class="font-mono-tech absolute start-2 top-2 bg-[var(--ink-bg)]/80 px-1.5 py-0.5 text-[11px] text-[var(--ink-text)]"
									>
										LUT
									</span>
									<span
										class="font-mono-tech absolute end-2 top-2 bg-[var(--ink-bg)]/80 px-1.5 py-0.5 text-[11px] text-[var(--ink-secondary)]"
									>
										LOG
									</span>
								</div>

								<div class="flex items-center gap-4">
									<label
										for="lut-split-range"
										class="font-mono-tech text-[12px] text-[var(--ink-muted)]"
									>
										Split
									</label>
									<input
										id="lut-split-range"
										type="range"
										min="0"
										max="100"
										bind:value={lutSplit}
										class="h-[2px] w-full cursor-pointer appearance-none bg-[var(--ink-line-strong)] accent-[var(--ink-text)]"
									/>
									<span
										class="font-mono-tech w-10 text-end text-[12px] text-[var(--ink-text)]"
										dir="ltr"
									>
										{lutSplit}%
									</span>
								</div>

								<svg
									viewBox="0 0 240 80"
									class="h-[80px] w-full border border-[var(--ink-line)] bg-[var(--ink-surface)] p-2"
									aria-hidden="true"
								>
									<line
										x1="0"
										y1="78"
										x2="240"
										y2="2"
										stroke="rgba(255,255,255,0.2)"
										stroke-width="1"
									/>
									<path
										d={activeLut.curve}
										fill="none"
										stroke="var(--ink-text)"
										stroke-width="2"
										style="transition: d 240ms var(--ease-out-expo);"
									/>
								</svg>

								<p class="font-mono-tech border-t border-[var(--ink-line)] pt-3 text-[12px] text-[var(--ink-muted)]" dir="ltr">
									OpenColorIO · 65³ CUBE · ACEScct · RGB parade &amp; luma waveform
								</p>
							</div>
						{:else if displayedProject === 'novaijournal'}
							<div class="flex flex-col gap-5">
								<div class="border-b border-[var(--ink-line)] pb-4">
									<div class="font-mono-tech text-[12px] text-[var(--ink-muted)]" dir="ltr">
										novaijournal.com
									</div>
									<div class="mt-1 text-[18px] font-medium text-[var(--ink-text)]">
										Multi-tenant publishing workflow
									</div>
								</div>
								<ol
									class="divide-y divide-[var(--ink-line)] border-b border-[var(--ink-line)] text-[14px]"
								>
									<li class="flex items-center justify-between py-3">
										<span class="text-[var(--ink-text)]">Manuscript submission</span>
										<span class="font-mono-tech text-[12px] text-[var(--ink-muted)]" dir="ltr">
											01
										</span>
									</li>
									<li class="flex items-center justify-between py-3">
										<span class="text-[var(--ink-text)]">Peer review assignments</span>
										<span class="font-mono-tech text-[12px] text-[var(--ink-muted)]" dir="ltr">
											02
										</span>
									</li>
									<li class="flex items-center justify-between py-3">
										<span class="text-[var(--ink-text)]">Editorial decisions</span>
										<span class="font-mono-tech text-[12px] text-[var(--ink-muted)]" dir="ltr">
											03
										</span>
									</li>
									<li class="flex items-center justify-between py-3">
										<span class="text-[var(--ink-text)]">Journal publication</span>
										<span
											class="font-mono-tech text-[12px] font-medium text-[var(--ink-text)]"
											dir="ltr"
										>
											04
										</span>
									</li>
								</ol>
								<p class="font-mono-tech text-[12px] text-[var(--ink-muted)]" dir="ltr">
									React · TypeScript · Node.js/Express · Supabase
								</p>
							</div>
						{:else}
							<dl
								class="divide-y divide-[var(--ink-line)] border-y border-[var(--ink-line)] text-[14px]"
							>
								<div class="py-3">
									<dt class="font-medium text-[var(--ink-text)]">LiveCSS plugin</dt>
									<dd class="font-mono-tech mt-1 text-[12px] text-[var(--ink-muted)]" dir="ltr">
										RISEXELLENCE YAZILIM · 2025 · PHP / JS / Bricks
									</dd>
								</div>
								<div class="py-3">
									<dt class="font-medium text-[var(--ink-text)]">
										Client websites &amp; data structures
									</dt>
									<dd class="font-mono-tech mt-1 text-[12px] text-[var(--ink-muted)]" dir="ltr">
										Bricks Builder · Elementor Pro · ACF
									</dd>
								</div>
								<div class="py-3">
									<dt class="font-medium text-[var(--ink-text)]">Custom extension concepts</dt>
									<dd class="font-mono-tech mt-1 text-[12px] text-[var(--ink-muted)]">
										Animation, media/CDN workflows, text rendering
									</dd>
								</div>
							</dl>
						{/if}
					</div>
				{/key}
			</aside>
		</div>
	</div>
</section>
