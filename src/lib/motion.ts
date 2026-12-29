/** Adds `is-in` to anything marked for a reveal, once, when it enters the viewport. */
export function initReveals(root: ParentNode = document) {
	const targets = Array.from(root.querySelectorAll('[data-reveal], [data-stagger], [data-line]'));
	if (!targets.length) return;

	const reveal = (el: Element) => el.classList.add('is-in');

	// A scroll pass as well as the observer: a section taller than the screen, or a page
	// jumped past it, must never be left hidden.
	const sweep = () => {
		for (const el of targets) {
			if (el.classList.contains('is-in')) continue;
			const r = el.getBoundingClientRect();
			if (r.top < window.innerHeight * 0.95) reveal(el);
		}
	};

	sweep();
	window.addEventListener('scroll', sweep, { passive: true });
	window.addEventListener('resize', sweep, { passive: true });

	if (!('IntersectionObserver' in window)) {
		targets.forEach(reveal);
		return;
	}

	const io = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (!entry.isIntersecting) continue;
				reveal(entry.target);
				io.unobserve(entry.target);
			}
		},
		{ rootMargin: '0px 0px -8% 0px', threshold: 0.01 }
	);

	targets.forEach((el) => io.observe(el));
}

/** Plays a decorative loop only while it is on screen, and never under reduced motion. */
export function initVideo(root: ParentNode = document) {
	const clips = Array.from(root.querySelectorAll<HTMLVideoElement>('video[autoplay]'));
	if (!clips.length) return;

	const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
	const inView = new Set<HTMLVideoElement>();

	const sync = (clip: HTMLVideoElement) => {
		if (calm.matches) return;
		if (inView.has(clip)) clip.play().catch(() => {});
		else clip.pause();
	};

	const settle = () => {
		for (const clip of clips) {
			if (calm.matches) {
				clip.removeAttribute('autoplay');
				clip.pause();
				clip.load();
			} else {
				sync(clip);
			}
		}
	};

	const watch = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				const clip = entry.target as HTMLVideoElement;
				if (entry.isIntersecting) inView.add(clip);
				else inView.delete(clip);
				sync(clip);
			}
		},
		{ threshold: 0.2 }
	);

	clips.forEach((clip) => watch.observe(clip));
	settle();
	calm.addEventListener('change', settle);
}
