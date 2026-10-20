<script lang="ts">
	import { onMount } from 'svelte';

	const turnstileSiteKey = '0x4AAAAAADRDoJdDuWnPdBZ9';

	let turnstileVerified = $state(false);

	onMount(() => {
		const win = window as Window & {
			onTurnstileSuccess?: (token?: string) => void;
			onTurnstileExpired?: () => void;
			onTurnstileError?: () => void;
		};
		const syncTurnstileState = () => {
			const response = document.querySelector<HTMLInputElement>('input[name="cf-turnstile-response"]');
			turnstileVerified = Boolean(response?.value);
		};

		win.onTurnstileSuccess = (token) => {
			turnstileVerified = Boolean(token);
			syncTurnstileState();
		};
		win.onTurnstileExpired = () => {
			turnstileVerified = false;
		};
		win.onTurnstileError = () => {
			turnstileVerified = false;
		};

		const intervalId = window.setInterval(syncTurnstileState, 300);

		return () => {
			window.clearInterval(intervalId);
			delete win.onTurnstileSuccess;
			delete win.onTurnstileExpired;
			delete win.onTurnstileError;
		};
	});

	function handleContactSubmit(e: SubmitEvent) {
		if (!turnstileVerified) {
			e.preventDefault();
		}
	}
</script>

<svelte:head>
	<script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer></script>
</svelte:head>

<section class="sheet contact" id="contact" data-reveal>
	<div class="grid12">
		<div class="contact__intro">
			<h2 class="head contact__title">Contact</h2>
			<p class="statement contact__sentence">
				Tell me what you want to measure, read or ship.
			</p>
			<p class="body">
				I read every message and answer with what I would actually build, including the parts I would
				cut.
			</p>
		</div>

		<form
			class="contact__form"
			action="https://submit-form.com/Zh4ADGaga"
			method="POST"
			onsubmit={handleContactSubmit}
		>
			<div class="contact__row">
				<div class="contact__field">
					<label class="label" for="name">Your name</label>
					<input
						id="name"
						name="name"
						class="field"
						placeholder="Enter name"
						type="text"
						autocomplete="name"
						required
					/>
				</div>
				<div class="contact__field">
					<label class="label" for="email">Your email</label>
					<input
						id="email"
						name="email"
						class="field"
						placeholder="Enter email"
						type="email"
						autocomplete="email"
						required
					/>
				</div>
			</div>
			<div class="contact__field">
				<label class="label" for="message">Message</label>
				<textarea
					id="message"
					name="message"
					class="field contact__textarea"
					placeholder="Describe the mission"
					rows="5"
					required
				></textarea>
			</div>

			{#if turnstileSiteKey}
				<div class="contact__turnstile">
					<div
						class="cf-turnstile"
						data-sitekey={turnstileSiteKey}
						data-callback="onTurnstileSuccess"
						data-expired-callback="onTurnstileExpired"
						data-error-callback="onTurnstileError"
						data-response-field="true"
						data-response-field-name="cf-turnstile-response"
						data-theme="dark"
					></div>
				</div>
			{/if}

			<button class="button contact__submit" type="submit" disabled={!turnstileVerified}>
				Send message
			</button>
		</form>

		<div class="contact__elsewhere">
			<img
				class="contact__photo"
				src="/media/safranbolu-arasta.jpg"
				alt="The old copper bazaar street of Safranbolu"
				width="600"
				height="400"
				loading="lazy"
				decoding="async"
			/>
			<p class="contact__question">Elsewhere</p>
			<ul class="contact__links">
				<li><a class="link" href="https://github.com/malishehahbi" target="_blank" rel="noreferrer">GitHub</a></li>
				<li>
					<a class="link" href="https://www.linkedin.com/in/mohamad-ali-alchihabi-205120309/" target="_blank" rel="noreferrer">
						LinkedIn
					</a>
				</li>
				<li><a class="link" href="https://github.com/malishehahbi/portfolio" target="_blank" rel="noreferrer">Source of this site</a></li>
				<li><a class="link" href="/Senior_Project_Report.pdf">Senior project report, PDF</a></li>
			</ul>
			<p class="small contact__where">Safranbolu, Karabük, Türkiye</p>
		</div>
	</div>
</section>

<style>
	.contact {
		padding-block: var(--section-gap);
	}

	.contact__intro {
		grid-column: 1 / span 4;
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.contact__title {
		font-size: 1.75rem;
		line-height: 1.05;
		letter-spacing: -0.02em;
	}

	.contact__sentence {
		max-width: 16ch;
	}

	.contact__form {
		grid-column: 5 / span 5;
		display: flex;
		flex-direction: column;
		gap: 1.1rem;
	}

	.contact__row {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: var(--gutter);
	}

	.contact__field {
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
	}

	.contact__textarea {
		resize: vertical;
		min-height: 8.5rem;
	}

	.contact__turnstile {
		min-height: 68px;
	}

	.contact__submit {
		align-self: flex-start;
	}

	.contact__submit:disabled {
		cursor: not-allowed;
		opacity: 0.45;
	}

	.contact__elsewhere {
		grid-column: 10 / -1;
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
		align-items: flex-start;
	}

	.contact__photo {
		width: 100%;
		aspect-ratio: 3 / 2;
		object-fit: cover;
		background: var(--color-surface);
	}

	.contact__question {
		font-size: var(--text-body);
		color: var(--color-ink);
	}

	.contact__links {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
		font-size: var(--text-body);
	}

	.contact__where {
		margin-top: 0.35rem;
	}

	@media (max-width: 1000px) {
		.contact__intro {
			grid-column: 1 / -1;
			margin-bottom: 2rem;
		}

		.contact__form {
			grid-column: 1 / span 7;
		}

		.contact__elsewhere {
			grid-column: 8 / -1;
		}
	}

	@media (max-width: 700px) {
		.contact__form,
		.contact__elsewhere {
			grid-column: 1 / -1;
		}

		.contact__elsewhere {
			margin-top: 2rem;
		}

		.contact__row {
			grid-template-columns: 1fr;
		}
	}
</style>
