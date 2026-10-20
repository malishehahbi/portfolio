<script lang="ts">
	type Frame = { src: string; alt: string; title: string };

	const heroFrames: Frame[] = [
		{
			src: '/media/deforestation-iss.jpg',
			alt: 'Europe seen from the International Space Station, with wide brown scars of cleared forest',
			title: 'Wildfire Prediction System'
		},
		{
			src: '/media/safranbolu-houses.jpg',
			alt: 'Safranbolu seen from the hillside: white plaster houses under red tile roofs',
			title: 'Lutof'
		},
		{
			src: '/media/wrist-oximeter.jpg',
			alt: 'A pulse oximeter clipped to a finger and strapped to a wrist',
			title: 'PPG Vision'
		},
		{
			src: '/media/library-1897.jpg',
			alt: 'The reading room of a university library in 1897, with long tables and shelves of books',
			title: 'lkwano'
		}
	];

	const heroBuilds = [
		'Fire risk read from orbit',
		'Colour graded from a camera',
		'Pulse measured through a lens',
		'Course files, in one library'
	];

	const heroWhereabouts = [
		'Safranbolu, Karabük, Türkiye',
		'Computer engineering at Karabük University',
		'Freelance and shipping since 2022'
	];
</script>

<section class="sheet hero">
	<h1 class="display hero__name" data-stagger style="--i: 0">Mohamad Ali</h1>

	<div class="grid12 band">
		<p class="band__lead" data-stagger style="--i: 1">
			Computer engineer and independent builder in Türkiye. I make tools that read a signal and show it.
		</p>

		<div class="band__action" data-stagger style="--i: 2">
			<a class="button" href="#work">See the work</a>
		</div>

		<div class="band__col band__col--a" data-stagger style="--i: 3">
			<p class="band__title">What I build</p>
			<ul class="band__list">
				{#each heroBuilds as item (item)}
					<li>{item}</li>
				{/each}
			</ul>
		</div>

		<div class="band__col band__col--b" data-stagger style="--i: 4">
			<p class="band__title">Where and when</p>
			<ul class="band__list">
				{#each heroWhereabouts as item (item)}
					<li>{item}</li>
				{/each}
			</ul>
		</div>

		<div class="band__col band__col--c" data-stagger style="--i: 5">
			<p class="band__title">Elsewhere</p>
			<ul class="band__list band__list--links">
				<li><a class="link" href="https://github.com/malishehahbi" target="_blank" rel="noreferrer">GitHub</a></li>
				<li>
					<a class="link" href="https://www.linkedin.com/in/mohamad-ali-alchihabi-205120309/" target="_blank" rel="noreferrer">
						LinkedIn
					</a>
				</li>
				<li><a class="link" href="/Senior_Project_Report.pdf">Senior project report, PDF</a></li>
			</ul>
		</div>
	</div>

	<div class="grid12 sheetrow" data-stagger style="--i: 6">
		{#each heroFrames as frame (frame.src)}
			<figure class="sheetrow__cell">
				<figcaption class="sheetrow__title">{frame.title}</figcaption>
				<div class="frame">
					<img src={frame.src} alt={frame.alt} width="1200" height="800" loading="eager" decoding="async" />
				</div>
			</figure>
		{/each}
	</div>
</section>

<style>
	.hero {
		padding-top: clamp(1.5rem, 4vw, 3.5rem);
		padding-bottom: var(--section-gap);
	}

	.hero__name {
		margin-bottom: clamp(1.25rem, 2.4vw, 2.25rem);
	}

	.band {
		row-gap: 2.5rem;
		padding-bottom: clamp(2.5rem, 5vw, 4rem);
	}

	.band__lead {
		grid-column: 1 / span 7;
		grid-row: 1;
		font-size: var(--text-lead);
		line-height: 1.32;
		letter-spacing: -0.012em;
		color: var(--color-ink);
		max-width: 52ch;
	}

	.band__action {
		grid-column: 10 / -1;
		grid-row: 1;
	}

	.band__col {
		grid-row: 2;
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
		align-items: flex-start;
	}

	.band__col--a {
		grid-column: 1 / span 4;
	}

	.band__col--b {
		grid-column: 5 / span 4;
	}

	.band__col--c {
		grid-column: 9 / -1;
	}

	.band__title {
		font-size: var(--text-body);
		color: var(--color-muted);
	}

	.band__list {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
		font-size: var(--text-body);
		line-height: 1.4;
		color: var(--color-ink);
	}

	.band__list--links {
		gap: 0.5rem;
	}

	.sheetrow {
		row-gap: 1rem;
	}

	.sheetrow__cell {
		grid-column: span 3;
		margin: 0;
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
	}

	.sheetrow__title {
		font-size: var(--text-body);
		line-height: 1.3;
		color: var(--color-ink);
	}

	@media (max-width: 1100px) {
		.band__lead {
			grid-column: 1 / span 8;
		}

		.band__col--a,
		.band__col--b {
			grid-column: span 4;
		}

		.band__col--c {
			grid-column: 9 / -1;
		}
	}

	@media (max-width: 760px) {
		.band__lead {
			grid-column: 1 / -1;
			grid-row: auto;
			max-width: none;
		}

		.band__action {
			grid-column: 1 / -1;
			grid-row: auto;
		}

		.band__col--a,
		.band__col--b {
			grid-column: span 6;
			grid-row: auto;
		}

		.band__col--c {
			grid-column: 1 / -1;
			grid-row: auto;
		}

		.sheetrow__cell {
			grid-column: span 6;
		}
	}

	@media (max-width: 480px) {
		.sheetrow__cell {
			grid-column: span 12;
		}
	}
</style>
