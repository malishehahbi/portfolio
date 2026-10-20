<script lang="ts">
	const aboutFacts = [
		{ label: 'Where', value: 'Safranbolu, Karabük, Türkiye' },
		{ label: 'Studying', value: 'Computer engineering at Karabük University' },
		{ label: 'Working', value: 'Freelance and remote, since 2022' }
	];
</script>

<section class="sheet about" id="about" data-reveal>
	<div class="grid12 about__top">
		<h2 class="head about__head">How I work</h2>

		<dl class="about__facts">
			{#each aboutFacts as fact (fact.label)}
				<div class="about__fact">
					<dt>{fact.label}</dt>
					<dd>{fact.value}</dd>
				</div>
			{/each}
			<figure class="about__photo">
				<img
					src="/media/safranbolu-1945.jpg"
					alt="Safranbolu in 1945, the old quarter of the town before the war"
					width="1200"
					height="800"
					loading="lazy"
					decoding="async"
				/>
				<figcaption class="small">Safranbolu, 1945.</figcaption>
			</figure>
		</dl>
	</div>

	<div class="grid12">
		<div class="about__body">
			<p class="statement">
				<img
					class="about__portrait"
					src="/personal.png"
					alt="Mohamad Ali, photographed in profile indoors"
					width="480"
					height="640"
					loading="lazy"
					decoding="async"
				/>
				Most of my work starts from curiosity: understanding a thing deeply enough to rebuild it in a
				simpler, more usable form.
			</p>
			<p class="body about__paragraph">
				I build modern web products, experimental tools and systems around AI, fintech, visual workflows
				and developer experience. Not everything needs to become a massive framework or an
				overengineered system. Sometimes the best solution is the one that stays understandable six
				months later, performs well, and lets people focus on what they actually want to do.
			</p>
		</div>
	</div>
</section>

<style>
	.about {
		padding-block: var(--section-gap);
	}

	.about__top {
		align-items: start;
		row-gap: 2rem;
		margin-bottom: clamp(1.75rem, 3vw, 2.75rem);
	}

	.about__head {
		grid-column: 1 / span 6;
	}

	.about__facts {
		grid-column: 9 / -1;
		margin: 0;
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
	}

	.about__fact dt {
		font-size: var(--text-small);
		color: var(--color-muted);
		margin-bottom: 0.15rem;
	}

	.about__fact dd {
		margin: 0;
		font-size: var(--text-body);
		line-height: 1.4;
		color: var(--color-ink);
	}

	.about__photo {
		margin: 0.5rem 0 0;
	}

	.about__photo img {
		width: 100%;
		aspect-ratio: 3 / 2;
		object-fit: cover;
		background: var(--color-surface);
	}

	.about__photo figcaption {
		margin-top: 0.5rem;
	}

	.about__body {
		grid-column: 1 / span 9;
	}

	.about__portrait {
		float: left;
		width: 4.2em;
		height: 4.2em;
		object-fit: cover;
		object-position: 50% 28%;
		margin: 0.12em 0.55em 0 0;
		background: var(--color-surface);
	}

	.about__paragraph {
		margin-top: 1.1em;
	}

	@media (max-width: 900px) {
		.about__head {
			grid-column: 1 / -1;
		}

		.about__facts {
			grid-column: 1 / -1;
			flex-direction: row;
			flex-wrap: wrap;
			gap: 1.25rem 2.5rem;
		}

		.about__body {
			grid-column: 1 / -1;
		}
	}
</style>
