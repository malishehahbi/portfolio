<script lang="ts">
	import { onMount } from 'svelte';
	import Logo from '$lib/assets/logo.svg.svelte';

	const footerNav = [
		{ label: 'Work', href: '#work' },
		{ label: 'Live grade', href: '#grade' },
		{ label: 'Toolkit', href: '#toolkit' },
		{ label: 'Since 2022', href: '#experience' },
		{ label: 'Contact', href: '#contact' }
	];

	let clock = $state('--:--');

	onMount(() => {
		const tick = () => {
			const t = new Date(Date.now() + 3 * 60 * 60 * 1000);
			clock = `${String(t.getUTCHours()).padStart(2, '0')}:${String(t.getUTCMinutes()).padStart(2, '0')}`;
		};
		tick();
		const id = window.setInterval(tick, 1000 * 20);
		return () => window.clearInterval(id);
	});
</script>

<footer class="sheet footer">
	<div class="grid12 footer__tiles">
		<div class="footer__tile footer__tile--statement">
			<p class="footer__statement">
				Copyleft 2026. Built with ihsan. No rights reserved, sharing is caring.
			</p>
			<p class="small footer__legal">
				Everything on this page is his own work unless the credits below say otherwise.
			</p>
		</div>

		<nav class="footer__tile footer__tile--nav" aria-label="Sections">
			<ul class="footer__nav">
				{#each footerNav as item (item.href)}
					<li><a class="link" href={item.href}>{item.label}</a></li>
				{/each}
			</ul>
		</nav>

		<div class="footer__tile footer__tile--place">
			<p class="footer__city">Safranbolu, Türkiye</p>
			<p class="footer__clock">{clock}</p>
		</div>

		<div class="footer__tile footer__tile--domain">
			<a class="footer__domain" href="/">mohamada.li</a>
			<p class="small">Built and hosted on GitHub Pages.</p>
		</div>

		<div class="footer__tile footer__tile--mark">
			<span class="footer__logo"><Logo /></span>
		</div>

		<a class="footer__tile footer__tile--invite" href="#contact">
			<span class="footer__invite">Let's build it</span>
			<svg class="footer__arrow" viewBox="0 0 48 48" aria-hidden="true">
				<path d="M10 38 L38 10 M16 10 H38 V32" fill="none" stroke="currentColor" stroke-width="4" />
			</svg>
		</a>
	</div>

	<p class="credits">
		Pictures and footage:
		<a href="https://commons.wikimedia.org/w/index.php?curid=1290864">“Safranbolu traditional houses”</a> by Uğur Başak,
		<a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>, via Wikimedia Commons;
		<a href="https://commons.wikimedia.org/w/index.php?curid=2386301">“Safranbolu arasta”</a> by Makalp,
		<a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>, via Wikimedia Commons;
		<a href="https://commons.wikimedia.org/w/index.php?curid=2386416">“Safranbolu general view”</a> by Makalp,
		<a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>, via Wikimedia Commons;
		<a href="https://commons.wikimedia.org/w/index.php?curid=81680751">“Safranbolu 1945”</a> by Ray Swi-hymn,
		<a href="https://creativecommons.org/licenses/by-sa/2.0/">CC BY-SA 2.0</a>, via Wikimedia Commons;
		<a href="https://commons.wikimedia.org/wiki/File:Balkan_Fires,_Earth_from_Aqua_(EOS_PM-1)_(2007-07-25).jpg">“Balkan Fires from the Aqua satellite”</a>,
		<a href="https://creativecommons.org/publicdomain/mark/1.0/">public domain</a>, via NASA;
		<a href="https://commons.wikimedia.org/wiki/File:Deforestation_central_Europe_-_Rodungen_Mitteleuropa.jpg">“Deforestation in central Europe”</a> by Alexander Gerst,
		<a href="https://creativecommons.org/licenses/by-sa/2.0">CC BY-SA 2.0</a>, via Wikimedia Commons;
		<a href="https://commons.wikimedia.org/wiki/File:Huge_smoke_rising_from_forest_fire.jpg">“Smoke rising from a forest fire”</a> by the US Fish and Wildlife Service,
		<a href="https://creativecommons.org/publicdomain/mark/1.0/">public domain</a>, via Wikimedia Commons;
		<a href="https://commons.wikimedia.org/wiki/File:Wildfire_smoke_in_Saskatoon.jpg">“Wildfire smoke in Saskatoon”</a> by Ericamack1986,
		<a href="https://creativecommons.org/publicdomain/zero/1.0/deed.en">CC0</a>, via Wikimedia Commons;
		<a href="https://commons.wikimedia.org/wiki/File:Eight_Ishihara_charts_for_testing_colour_blindness,_Europe_Wellcome_L0059165.jpg">“Eight Ishihara charts”</a>,
		<a href="https://creativecommons.org/licenses/by/4.0">CC BY 4.0</a>, via the Wellcome Collection;
		<a href="https://commons.wikimedia.org/wiki/File:Ishihara_colour_blindness_test,_London,_England,_1948_Wellcome_L0058975.jpg">“Ishihara test, London 1948”</a>,
		<a href="https://creativecommons.org/licenses/by/4.0">CC BY 4.0</a>, via the Wellcome Collection;
		<a href="https://commons.wikimedia.org/wiki/File:Wrist-oximeter.jpg">“Wrist-oximeter”</a> by UusiAjaja,
		<a href="https://creativecommons.org/publicdomain/zero/1.0/deed.en">CC0</a>, via Wikimedia Commons;
		<a href="https://commons.wikimedia.org/wiki/File:Clinical_disorders_of_the_heart_beat_-_a_handbook_for_practitioners_and_students_(1916)_(14760795354).jpg">“Clinical disorders of the heart beat” (1916)</a>,
		<a href="https://www.flickr.com/commons/usage/">no known copyright restrictions</a>, via Internet Archive Book Images;
		<a href="https://commons.wikimedia.org/w/index.php?curid=24372681">“E29 (CardioNetworks ECGpedia)”</a> by Michael Rosengarten,
		<a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>, via Wikimedia Commons;
		<a href="https://commons.wikimedia.org/wiki/File:Photoplethysmography_Beat_detection_Animation.gif">“Photoplethysmography beat detection”</a> by Peterhcharlton,
		<a href="https://creativecommons.org/licenses/by/4.0">CC BY 4.0</a>, via Wikimedia Commons;
		<a href="https://commons.wikimedia.org/wiki/File:Library_in_Old_Main_Building,_St._Cloud_State_University,_St._Cloud,_Minnesota_-_DPLA_-_167d02570408f32cbed1d975cb02d065.jpg">“Library in Old Main Building” (1897)</a>,
		<a href="https://creativecommons.org/publicdomain/mark/1.0/">public domain</a>, via Wikimedia Commons;
		<a href="https://commons.wikimedia.org/wiki/File:Female_students_study_at_the_library,_St._Cloud_State_University,_St._Cloud,_Minnesota_-_DPLA_-_77638802d8274802b64b39e280a6ecb8.jpg">“Students study at the library” (1944)</a>,
		<a href="https://creativecommons.org/publicdomain/mark/1.0/">public domain</a>, via Wikimedia Commons;
		<a href="https://www.rawpixel.com/image/5906588/photo-image-paper-book-public-domain">“Library shelves”</a>,
		<a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a>, via rawpixel;
		<a href="https://images.nasa.gov/details/art002m1200962241_Goodnight-Earth">“Goodnight Earth”</a> by NASA JSC,
		<a href="https://www.nasa.gov/nasa-brand-center/images-and-media/">public domain</a>, via the NASA Image and Video Library.
	</p>
</footer>

<style>
	.footer {
		padding-block: clamp(3rem, 5vw, 4.5rem) clamp(2rem, 3vw, 3rem);
	}

	.footer__tiles {
		gap: 8px;
		row-gap: 8px;
		margin-bottom: clamp(2rem, 4vw, 3rem);
	}

	.footer__tile {
		background: var(--color-surface);
		padding: clamp(1.1rem, 1.8vw, 1.6rem);
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 0.75rem;
		min-height: 190px;
	}

	.footer__tile--statement {
		grid-column: 1 / span 4;
	}

	.footer__tile--nav {
		grid-column: 5 / span 3;
	}

	.footer__tile--place {
		grid-column: 8 / span 2;
	}

	.footer__tile--domain {
		grid-column: 10 / span 3;
	}

	.footer__tile--mark {
		grid-column: 1 / span 8;
		background: var(--color-ink);
		align-items: center;
		justify-content: center;
		min-height: clamp(180px, 22vw, 300px);
	}

	.footer__tile--invite {
		grid-column: 9 / span 4;
		background: var(--color-accent);
		color: var(--color-accent-ink);
		text-decoration: none;
		justify-content: space-between;
		min-height: clamp(180px, 22vw, 300px);
	}

	.footer__statement {
		font-size: 1.5rem;
		line-height: 1.2;
		letter-spacing: -0.015em;
		color: var(--color-ink);
	}

	.footer__legal {
		color: var(--color-muted);
	}

	.footer__nav {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
		font-size: var(--text-body);
	}

	.footer__city {
		font-size: var(--text-body);
		color: var(--color-ink);
	}

	.footer__clock {
		font-size: 2rem;
		line-height: 1;
		letter-spacing: -0.02em;
		color: var(--color-ink);
		font-variant-numeric: tabular-nums;
	}

	.footer__domain {
		font-size: 1.25rem;
		line-height: 1.1;
		color: var(--color-ink);
		text-decoration: none;
	}

	.footer__logo {
		display: block;
		width: clamp(180px, 22vw, 290px);
		color: var(--color-bg);
	}

	.footer__logo :global(svg) {
		width: 100%;
		height: auto;
		fill: currentColor;
	}

	.footer__invite {
		font-size: 1.75rem;
		line-height: 1.1;
		letter-spacing: -0.02em;
	}

	.footer__arrow {
		width: 44px;
		height: 44px;
		align-self: flex-end;
	}

	.credits {
		font-size: var(--text-body);
		line-height: 1.5;
		color: var(--color-muted);
		max-width: 68ch;
	}

	.credits a {
		color: var(--color-ink);
	}

	@media (max-width: 900px) {
		.footer__tile--statement,
		.footer__tile--nav,
		.footer__tile--place,
		.footer__tile--domain,
		.footer__tile--mark,
		.footer__tile--invite {
			grid-column: 1 / -1;
		}

		.footer__tile {
			min-height: 0;
		}

		.footer__tile--mark,
		.footer__tile--invite {
			min-height: 200px;
		}
	}
</style>
