<script lang="ts">
	type Row = {
		name: string;
		place: string;
		period: string;
		note: string;
		current: boolean;
	};

	const timelineGroups: { name: string; rows: Row[] }[] = [
		{
			name: 'Work',
			rows: [
				{
					name: 'Independent software engineer',
					place: 'Freelance / Remote',
					period: '2022 — present',
					note: 'Building websites, tools, templates and internal systems for clients. Mostly WordPress ecosystems, frontend work, and product-shaped web experiences.',
					current: true
				},
				{
					name: 'Exploring AI and tech infrastructure',
					place: 'Tech Monolith Inc.',
					period: 'Ongoing',
					note: 'Computer vision, environmental prediction systems, realtime rendering and imaging workflows.',
					current: true
				}
			]
		},
		{
			name: 'Study',
			rows: [
				{
					name: 'Computer engineering',
					place: 'Karabük University',
					period: '2022 — present',
					note: 'Software architecture, distributed systems, and the parts of the job that only show up once you have shipped something.',
					current: true
				}
			]
		}
	];
</script>

<section class="sheet timeline" id="experience" data-reveal>
	<div class="grid12">
		<div class="timeline__intro">
			<h2 class="timeline__title">Since 2022</h2>
			<p class="body">
				Three things running at once: a degree, a freelance practice, and a set of projects that do not
				fit in either.
			</p>
			<figure class="timeline__photo">
				<img
					src="/media/safranbolu-general.jpg"
					alt="A wide view over the red tile roofs of Safranbolu"
					width="1200"
					height="800"
					loading="lazy"
					decoding="async"
				/>
				<figcaption class="small">Safranbolu, where it all happens.</figcaption>
			</figure>
		</div>

		<div class="timeline__list">
			{#each timelineGroups as group (group.name)}
				<div class="timeline__group">
					<p class="timeline__groupname">{group.name}</p>
					<ul class="timeline__rows">
						{#each group.rows as row (row.name)}
							<li class="timeline__row">
								<span class="timeline__mark" class:is-current={row.current} aria-hidden="true"></span>
								<div class="timeline__what">
									<p class="timeline__name">{row.name}</p>
									<p class="timeline__place">{row.place}</p>
									<p class="timeline__note">{row.note}</p>
								</div>
								<p class="timeline__period">{row.period}</p>
							</li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>
	</div>
</section>

<style>
	.timeline {
		padding-block: var(--section-gap);
	}

	.timeline__intro {
		grid-column: 1 / span 4;
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.timeline__title {
		font-size: 1.75rem;
		line-height: 1.05;
		letter-spacing: -0.02em;
		font-weight: 400;
	}

	.timeline__photo {
		margin: 0.5rem 0 0;
	}

	.timeline__photo img {
		width: 100%;
		aspect-ratio: 3 / 2;
		object-fit: cover;
		background: var(--color-surface);
	}

	.timeline__photo figcaption {
		margin-top: 0.5rem;
	}

	.timeline__list {
		grid-column: 6 / -1;
	}

	.timeline__group + .timeline__group {
		margin-top: 2.75rem;
	}

	.timeline__groupname {
		font-size: var(--text-body);
		color: var(--color-muted);
		margin-bottom: 0.9rem;
	}

	.timeline__rows {
		list-style: none;
		margin: 0;
		padding: 0;
	}

	.timeline__row {
		display: grid;
		grid-template-columns: 16px 1fr auto;
		gap: 0 0.6rem;
		align-items: start;
		padding-block: 0.9rem;
	}

	.timeline__row + .timeline__row {
		border-top: 0;
		margin-top: 0.4rem;
	}

	.timeline__mark {
		width: 12px;
		height: 12px;
		margin-top: 0.35rem;
		border-radius: 50%;
		background: transparent;
		box-shadow: inset 0 0 0 2px var(--color-muted);
	}

	.timeline__mark.is-current {
		background: var(--color-accent);
		box-shadow: none;
	}

	.timeline__name {
		font-size: var(--text-body);
		color: var(--color-ink);
		line-height: 1.35;
	}

	.timeline__place {
		font-size: var(--text-small);
		color: var(--color-muted);
		margin-top: 0.15rem;
	}

	.timeline__note {
		font-size: var(--text-small);
		color: var(--color-muted);
		margin-top: 0.55rem;
		max-width: 52ch;
	}

	.timeline__period {
		font-size: var(--text-small);
		color: var(--color-muted);
		font-variant-numeric: tabular-nums;
		white-space: nowrap;
		padding-top: 0.2rem;
	}

	@media (max-width: 900px) {
		.timeline__intro {
			grid-column: 1 / -1;
			margin-bottom: 2.5rem;
		}

		.timeline__list {
			grid-column: 1 / -1;
		}
	}
</style>
