<script lang="ts">
	type Item = { label: string; note: string };
	type Group = { name: string; items: Item[] };

	const toolkitGroups: Group[] = [
		{
			name: 'Web',
			items: [
				{ label: 'React / Next.js', note: 'Product front ends, server rendering, routing' },
				{ label: 'TypeScript', note: 'Types across the whole stack, not just the edges' },
				{ label: 'SvelteKit', note: 'The stack this site is built on' },
				{ label: 'WebGL / Three.js', note: 'Real-time graphics in the browser' }
			]
		},
		{
			name: 'Backend',
			items: [
				{ label: 'Node.js', note: 'APIs, queues, build tooling' },
				{ label: 'PostgreSQL', note: 'Relational data with constraints worth keeping' },
				{ label: 'Redis', note: 'Caching and job state' },
				{ label: 'Python', note: 'Data work and model glue' }
			]
		},
		{
			name: 'Tools',
			items: [
				{ label: 'Docker', note: 'Environments that run the same on every machine' },
				{ label: 'Git / CI/CD', note: 'Builds and deploys on every push' },
				{ label: 'Figma Arch', note: 'Interface architecture, worked out with the design' },
				{ label: 'Terraform', note: 'Infrastructure described as code' }
			]
		},
		{
			name: 'Interests',
			items: [
				{ label: 'AI-assisted products', note: 'Software that does the first reading for you' },
				{ label: 'Fintech & infrastructure', note: 'Systems other people have to depend on' },
				{ label: 'Color science & imaging', note: 'Colour treated as a measurable thing' },
				{ label: 'SaaS systems', note: 'Products that outlive the launch' },
				{ label: 'UX engineering', note: 'The craft between the two disciplines' }
			]
		}
	];

	let active = $state<Item | null>(null);
</script>

<section class="sheet toolkit" id="toolkit" data-reveal>
	<div class="grid12 toolkit__top">
		<h2 class="toolkit__title">Toolkit</h2>
		<p class="toolkit__note" aria-live="polite">
			{active ? active.note : 'Everything here is in daily use.'}
		</p>
	</div>

	<div class="grid12 toolkit__cols">
		{#each toolkitGroups as group, gi (group.name)}
			<div class="toolkit__col toolkit__col--{gi}">
				<p class="toolkit__group">{group.name}</p>
				<ul class="toolkit__list">
					{#each group.items as item (item.label)}
						<li>
							<button
								type="button"
								class="toolkit__item"
								class:is-active={active?.label === item.label}
								onmouseenter={() => (active = item)}
								onfocus={() => (active = item)}
								onmouseleave={() => (active = null)}
								onblur={() => (active = null)}
							>
								{item.label}
							</button>
						</li>
					{/each}
				</ul>
			</div>
		{/each}
	</div>

	<figure class="toolkit__band">
		<img
			src="/media/safranbolu-arasta.jpg"
			alt="The Safranbolu arasta, the old copper bazaar street, with the workshops still trading"
			width="1920"
			height="640"
			loading="lazy"
			decoding="async"
		/>
	</figure>
</section>

<style>
	.toolkit {
		padding-block: var(--section-gap);
	}

	.toolkit__top {
		align-items: baseline;
		row-gap: 1rem;
		margin-bottom: clamp(2rem, 4vw, 3.25rem);
	}

	.toolkit__title {
		grid-column: 1 / span 4;
		font-size: 1.75rem;
		line-height: 1.05;
		letter-spacing: -0.02em;
		font-weight: 400;
	}

	.toolkit__note {
		grid-column: 8 / -1;
		font-size: var(--text-body);
		color: var(--color-muted);
		min-height: 1.5em;
	}

	.toolkit__cols {
		row-gap: 2.5rem;
	}

	.toolkit__col {
		grid-column: span 3;
	}

	.toolkit__group {
		font-size: var(--text-body);
		color: var(--color-ink);
		margin-bottom: 0.9rem;
	}

	.toolkit__list {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
	}

	.toolkit__item {
		background: none;
		border: 0;
		padding: 0;
		font: inherit;
		font-size: var(--text-body);
		line-height: 1.35;
		color: var(--color-muted);
		text-align: start;
		cursor: default;
		transition: color var(--t-hover) ease;
		text-decoration: underline;
		text-decoration-color: transparent;
		text-underline-offset: 0.2em;
		text-decoration-thickness: 0.07em;
	}

	.toolkit__item:hover,
	.toolkit__item:focus-visible,
	.toolkit__item.is-active {
		color: var(--color-ink);
		text-decoration-color: currentColor;
	}

	.toolkit__band {
		margin: clamp(2.5rem, 5vw, 4.5rem) calc(-1 * var(--margin)) 0;
	}

	.toolkit__band img {
		width: 100%;
		height: clamp(220px, 26vw, 360px);
		object-fit: cover;
		object-position: 50% 55%;
		background: var(--color-surface);
	}

	@media (max-width: 900px) {
		.toolkit__title {
			grid-column: 1 / span 6;
		}

		.toolkit__note {
			grid-column: 7 / -1;
		}

		.toolkit__col {
			grid-column: span 6;
		}
	}

	@media (max-width: 560px) {
		.toolkit__title,
		.toolkit__note {
			grid-column: 1 / -1;
		}

		.toolkit__col {
			grid-column: span 6;
		}

		.toolkit__list {
			gap: 0.35rem;
		}
	}
</style>
