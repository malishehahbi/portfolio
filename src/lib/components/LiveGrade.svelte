<script lang="ts">
	import LutBoard from './LutBoard.svelte';

	const gradeFacts = [
		'Lutof compares .cube LUTs side by side, in the browser.',
		'The grade runs on the GPU: a 17-cube .cube file, interpolated per pixel.',
		'The frame is Safranbolu, photographed from the ridge above the old quarter.'
	];
</script>

<section class="sheet grade" id="grade" data-reveal>
	<LutBoard
		photo="/media/safranbolu-houses.jpg"
		lutUrl="/luts/safranbolu-teal-amber.cube"
		facts={gradeFacts}
	/>

	<div class="grid12 grade__foot">
		<p class="body grade__note">
			Lutof is the tool this page borrows from. The file it reads is a real .cube 3D LUT, parsed in the
			browser and applied to every pixel with trilinear interpolation on the GPU. Drag the strength and
			the town changes temperature.
		</p>
		<p class="small grade__credit">
			Safranbolu traditional houses by Uğur Başak, CC BY-SA 3.0, via Wikimedia Commons.
		</p>
	</div>
</section>

<style>
	.grade {
		padding-block: var(--section-gap);
	}

	.grade__foot {
		row-gap: 1rem;
		margin-top: clamp(1.5rem, 2.5vw, 2.25rem);
	}

	.grade__note {
		grid-column: 1 / span 7;
	}

	.grade__credit {
		grid-column: 9 / -1;
		text-align: end;
	}

	@media (max-width: 900px) {
		.grade__note,
		.grade__credit {
			grid-column: 1 / -1;
			text-align: start;
		}
	}
</style>
