<script lang="ts">
	import { onMount } from 'svelte';

	const turnstileSiteKey = '0x4AAAAAADRDoJdDuWnPdBZ9';

	let turnstileVerified = $state(false);
	let copiedEmail = $state(false);
	let submitNotice = $state('');

	onMount(() => {
		const win = window as Window & {
			onTurnstileSuccess?: (token?: string) => void;
			onTurnstileExpired?: () => void;
			onTurnstileError?: () => void;
		};

		const syncTurnstileState = () => {
			const response = document.querySelector<HTMLInputElement>(
				'input[name="cf-turnstile-response"]'
			);
			turnstileVerified = Boolean(response?.value);
			if (turnstileVerified) submitNotice = '';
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

		const intervalId = window.setInterval(syncTurnstileState, 350);

		return () => {
			window.clearInterval(intervalId);
			delete win.onTurnstileSuccess;
			delete win.onTurnstileExpired;
			delete win.onTurnstileError;
		};
	});

	function handleSubmit(e: SubmitEvent) {
		if (!turnstileVerified) {
			e.preventDefault();
			submitNotice = 'Complete the verification check before sending your message.';
		}
	}

	async function copyEmail() {
		try {
			await navigator.clipboard.writeText('me@mohamada.li');
			copiedEmail = true;
			setTimeout(() => {
				copiedEmail = false;
			}, 1800);
		} catch {
			copiedEmail = false;
		}
	}
</script>

<section id="contact" class="bg-[var(--ink-bg)] py-20 text-[var(--ink-text)] md:py-28 lg:py-32">
	<div class="site-wrap">
		<div class="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
			<div class="flex flex-col justify-between gap-10 lg:col-span-5">
				<div>
					<h2
						class="font-display text-[clamp(2.75rem,6vw,5.25rem)] font-medium leading-[0.94] tracking-[-0.04em]"
					>
						Get in touch
					</h2>
					<p class="mt-5 max-w-[40ch] text-[16px] leading-relaxed text-[var(--ink-secondary)]">
						Available for software engineering roles, web and systems projects, and technical
						collaborations.
					</p>
				</div>

				<div class="divide-y divide-[var(--ink-line)] border-y border-[var(--ink-line)]">
					<div class="flex items-center justify-between gap-4 py-4">
						<div>
							<div class="font-mono-tech text-[11px] text-[var(--ink-muted)]">Email</div>
							<a
								href="mailto:me@mohamada.li"
								dir="ltr"
								class="font-display text-[20px] font-medium tracking-[-0.02em] text-[var(--ink-text)] transition-colors hover:text-[var(--ink-secondary)]"
							>
								me@mohamada.li
							</a>
						</div>
						<button
							type="button"
							onclick={copyEmail}
							class="font-mono-tech inline-flex min-h-[38px] min-w-[78px] cursor-pointer items-center justify-center gap-1.5 border border-[var(--ink-line-strong)] px-3 text-[12px] text-[var(--ink-secondary)] transition-colors duration-150 hover:border-[var(--ink-text)] hover:text-[var(--ink-text)]"
							aria-label="Copy email address"
							aria-live="polite"
						>
							{#if copiedEmail}
								<svg
									class="h-3.5 w-3.5 text-[var(--ink-text)]"
									viewBox="0 0 16 16"
									fill="none"
									stroke="currentColor"
									stroke-width="1.8"
									aria-hidden="true"
								>
									<path
										class="check-draw"
										d="M3 8.5l3 3 7-7"
										stroke-linecap="round"
										stroke-linejoin="round"
									/>
								</svg>
								<span class="text-[var(--ink-text)]">Copied</span>
							{:else}
								<span>Copy</span>
							{/if}
						</button>
					</div>

					<div class="py-4">
						<div class="font-mono-tech text-[11px] text-[var(--ink-muted)]">Phone</div>
						<a
							href="tel:+905550004380"
							dir="ltr"
							class="font-mono-tech mt-1 inline-block text-[15px] text-[var(--ink-text)] transition-colors hover:text-[var(--ink-secondary)]"
						>
							+90 555 000 43 80
						</a>
					</div>

					<div class="py-4">
						<div class="font-mono-tech text-[11px] text-[var(--ink-muted)]">Location</div>
						<div class="mt-1 text-[15px] text-[var(--ink-text)]">Karabük, Türkiye</div>
					</div>
				</div>
			</div>

			<!-- Unboxed Architectural Underline Form -->
			<div class="lg:col-span-7 lg:pt-4">
				<form
					class="grid grid-cols-1 gap-8 sm:grid-cols-2"
					action="https://submit-form.com/Zh4ADGaga"
					method="POST"
					onsubmit={handleSubmit}
				>
					<div class="field-wrap border-b border-[var(--ink-line-strong)] pb-2">
						<label
							for="contact-name"
							class="font-mono-tech mb-2 block text-[12px] text-[var(--ink-muted)]"
						>
							Your name
						</label>
						<input
							id="contact-name"
							name="name"
							type="text"
							autocomplete="name"
							required
							placeholder="Full name"
							class="min-h-[48px] w-full border-none bg-transparent px-0 text-[18px] text-[var(--ink-text)] placeholder:text-[var(--ink-muted)]/60 focus:ring-0"
						/>
						<span class="field-line" aria-hidden="true"></span>
					</div>

					<div class="field-wrap border-b border-[var(--ink-line-strong)] pb-2">
						<label
							for="contact-email"
							class="font-mono-tech mb-2 block text-[12px] text-[var(--ink-muted)]"
						>
							Email address
						</label>
						<input
							id="contact-email"
							name="email"
							type="email"
							autocomplete="email"
							required
							dir="ltr"
							placeholder="name@company.com"
							class="min-h-[48px] w-full border-none bg-transparent px-0 text-[18px] text-[var(--ink-text)] placeholder:text-[var(--ink-muted)]/60 focus:ring-0"
						/>
						<span class="field-line" aria-hidden="true"></span>
					</div>

					<div class="field-wrap border-b border-[var(--ink-line-strong)] pb-2 sm:col-span-2">
						<label
							for="contact-message"
							class="font-mono-tech mb-2 block text-[12px] text-[var(--ink-muted)]"
						>
							Message
						</label>
						<textarea
							id="contact-message"
							name="message"
							rows="4"
							required
							placeholder="Share details about the role, project scope, or timeline."
							class="w-full resize-y border-none bg-transparent px-0 py-2 text-[18px] leading-relaxed text-[var(--ink-text)] placeholder:text-[var(--ink-muted)]/60 focus:ring-0"
						></textarea>
						<span class="field-line" aria-hidden="true"></span>
					</div>

					{#if turnstileSiteKey}
						<div class="sm:col-span-2">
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

					<div class="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
						<button
							type="submit"
							class="btn-block w-full sm:w-auto"
							disabled={!turnstileVerified}
						>
							<span class="btn-inner">
								<span>Send message</span>
								<svg
									class="m-arrow h-4 w-4"
									viewBox="0 0 16 16"
									fill="none"
									stroke="currentColor"
									stroke-width="1.6"
									aria-hidden="true"
								>
									<path d="M3 8h10M9 4l4 4-4 4" stroke-linecap="round" stroke-linejoin="round" />
								</svg>
							</span>
						</button>

						<p class="font-mono-tech text-[12px] text-[var(--ink-muted)]" role="status">
							{#if submitNotice}
								{submitNotice}
							{:else}
								Direct replies via email.
							{/if}
						</p>
					</div>
				</form>
			</div>
		</div>
	</div>
</section>
