<script lang="ts">
	type Frame = {
		src: string;
		alt: string;
		kind?: 'image' | 'video';
		poster?: string;
		invert?: boolean;
	};

	type Project = {
		name: string;
		kind: string;
		stack: string;
		body: string;
		caption: string;
		link?: { label: string; href: string };
		frames: Frame[];
	};

	const workProjects: Project[] = [
		{
			name: 'Wildfire Prediction System',
			kind: 'Remote sensing and machine learning',
			stack: 'Machine Learning, Remote Sensing, Environmental AI, Prediction Systems',
			body: 'An AI-assisted environmental monitoring platform designed to predict wildfire risks using satellite imagery, weather patterns, and real-time sensor analysis.',
			caption: 'Frames: fire and smoke over forest, from orbit and from the ground.',
			frames: [
				{
					src: '/media/forest-fire-smoke.jpg',
					alt: 'A column of smoke rising from a forest fire'
				},
				{
					src: '/media/earth-limb-loop.mp4',
					alt: '',
					kind: 'video',
					poster: '/media/earth-limb-poster.jpg'
				},
				{
					src: '/media/deforestation-iss.jpg',
					alt: 'Europe photographed from the International Space Station, with wide brown scars of cleared forest'
				},
				{
					src: '/media/balkan-fires.jpg',
					alt: 'Fire burning across the Balkan peninsula, seen from the Aqua satellite'
				},
				{
					src: '/media/wildfire-smoke-in-saskatoon.jpg',
					alt: 'Wildfire smoke spreading across the sky over a city'
				}
			]
		},
		{
			name: 'Lutof',
			kind: 'Colour grading',
			stack: 'TypeScript, WebGL, WASM, Color Science',
			body: 'A web-based LUT comparison and color grading toolkit focused on cinematic workflows, real-time previews, and professional color transformation pipelines.',
			caption: 'Frames: Safranbolu, and the colour plates he grades.',
			link: { label: 'Grade a frame yourself', href: '#grade' },
			frames: [
				{
					src: '/media/ishihara-london.jpg',
					alt: 'An Ishihara colour blindness test plate displayed on a wall in London, 1948'
				},
				{
					src: '/media/safranbolu-houses.jpg',
					alt: 'Safranbolu seen from the hillside: white plaster houses under red tile roofs'
				},
				{
					src: '/media/safranbolu-arasta.jpg',
					alt: 'The Safranbolu arasta, the old copper bazaar street, with its workshops'
				},
				{
					src: '/media/ishihara-charts.jpg',
					alt: 'Eight Ishihara colour plates for testing colour blindness, printed between 1917 and 1959'
				}
			]
		},
		{
			name: 'PPG Vision',
			kind: 'Computer vision',
			stack: 'Computer Vision, AI, Signal Processing',
			body: 'A camera-based photoplethysmography system that analyzes subtle visual signals to generate health-related biometric insights.',
			caption: 'Frames: pulse measurement, and a beat-detection trace.',
			frames: [
				{
					src: '/media/e29-cardionetworks-ecgpedia.jpg',
					alt: 'An electrocardiogram trace with the intervals marked, from the ECGpedia collection'
				},
				{
					src: '/media/wrist-oximeter.jpg',
					alt: 'A pulse oximeter clipped to a finger and strapped to a wrist'
				},
				{
					src: '/media/photoplethysmography-beat-detection-animation.gif',
					alt: 'A photoplethysmography trace, with one beat picked out in red',
					invert: true
				},
				{
					src: '/media/heart-beat-handbook.jpg',
					alt: 'A 1916 handbook of disorders of the heart beat, open to a plate of pulse traces'
				}
			]
		},
		{
			name: 'lkwano',
			kind: 'Educational tools',
			stack: 'SvelteKit, Minimalism, Educational Tools',
			body: 'A structured academic library system built for university students to access organized course files, PDFs, and materials through a clean web interface.',
			caption: 'Frames: university reading rooms, 1897 and 1944.',
			frames: [
				{
					src: '/media/library-students-1944.jpg',
					alt: 'Female students studying at a university library in 1944'
				},
				{
					src: '/media/library-1897.jpg',
					alt: 'The reading room of a university library in 1897, with long tables and shelves of books'
				},
				{
					src: '/media/free-library-shelves-many-books.webp',
					alt: 'Rows of books on open library shelves'
				}
			]
		}
	];
</script>

<section class="sheet work" id="work">
	<h2 class="head work__title" data-reveal>Four instruments</h2>

	{#each workProjects as project (project.name)}
		<article class="run" data-reveal>
			<div class="grid12 run__head">
				<h3 class="run__name">{project.name}</h3>
				<p class="run__kind">{project.kind}</p>
				<p class="run__stack">{project.stack}</p>
			</div>

			<div class="strip">
				{#each project.frames as frame, i (frame.src + i)}
					<div class="strip__item" class:strip__item--slide={i === 1} class:strip__item--invert={frame.invert}>
						{#if frame.kind === 'video'}
							<video
								autoplay
								muted
								loop
								playsinline
								preload="metadata"
								poster={frame.poster}
								width="1280"
								height="720"
								aria-hidden="true"
							>
								<source src={frame.src} type="video/mp4" />
							</video>
						{:else}
							<img src={frame.src} alt={frame.alt} width="1200" height="800" loading="lazy" decoding="async" />
						{/if}
					</div>
				{/each}
			</div>

			<div class="grid12 run__foot">
				<div class="run__about">
					<p class="body">{project.body}</p>
					{#if project.link}
						<a class="link run__link" href={project.link.href}>{project.link.label}</a>
					{/if}
				</div>
				<p class="small run__caption">{project.caption}</p>
			</div>
		</article>
	{/each}
</section>

<style>
	.work {
		padding-block: var(--section-gap);
	}

	.work__title {
		margin-bottom: clamp(3rem, 6vw, 5.5rem);
	}

	.run {
		margin-bottom: clamp(4rem, 8vw, 7.5rem);
	}

	.run:last-child {
		margin-bottom: 0;
	}

	.run__head {
		align-items: baseline;
		row-gap: 0.6rem;
		margin-bottom: 1.1rem;
	}

	.run__name {
		grid-column: 1 / span 5;
		font-size: var(--text-lead);
		line-height: 1.12;
		letter-spacing: -0.018em;
	}

	.run__kind {
		grid-column: 6 / span 3;
		font-size: var(--text-body);
		color: var(--color-muted);
	}

	.run__stack {
		grid-column: 9 / -1;
		font-size: var(--text-small);
		color: var(--color-muted);
		text-align: end;
	}

	.strip {
		display: flex;
		gap: var(--gutter);
		align-items: stretch;
		overflow-x: auto;
		scroll-snap-type: x proximity;
		scrollbar-width: none;
		padding-inline: var(--margin);
	}

	.strip::-webkit-scrollbar {
		display: none;
	}

	.strip__item {
		position: relative;
		flex: 0 0 13%;
		overflow: clip;
		background: var(--color-surface);
		min-height: 150px;
	}

	.strip__item img,
	.strip__item video {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.strip__item--slide {
		flex: 0 0 73%;
		aspect-ratio: 3 / 2;
		scroll-snap-align: center;
	}

	.strip__item--invert img {
		filter: invert(1);
	}

	.run__foot {
		row-gap: 1rem;
		margin-top: 1.4rem;
		padding-top: 1.1rem;
	}

	.run__about {
		grid-column: 1 / span 7;
	}

	.run__link {
		display: inline-block;
		margin-top: 0.8rem;
		font-size: var(--text-body);
		color: var(--color-ink);
	}

	.run__caption {
		grid-column: 9 / -1;
		text-align: end;
	}

	@media (max-width: 900px) {
		.run__name {
			grid-column: 1 / span 7;
		}

		.run__kind {
			grid-column: 8 / -1;
			text-align: end;
		}

		.run__stack {
			grid-column: 1 / -1;
			text-align: start;
		}

		.run__about {
			grid-column: 1 / -1;
		}

		.run__caption {
			grid-column: 1 / -1;
			text-align: start;
		}

		.strip__item--slide {
			flex: 0 0 78%;
		}
	}

	@media (max-width: 900px) {
		.strip {
			display: grid;
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: 8px;
			overflow: visible;
			padding-inline: 0;
		}

		.strip__item {
			flex: none;
			aspect-ratio: 3 / 2;
			min-height: 0;
		}

		.strip__item--slide {
			grid-column: 1 / -1;
			flex: none;
		}
	}
</style>
