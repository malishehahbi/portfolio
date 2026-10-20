/** Adds `is-in` to anything marked for a reveal, once, when it enters the viewport. */
export function initReveals(root: ParentNode = document) {
	const targets = root.querySelectorAll('[data-reveal], [data-stagger], [data-line]');
	if (!targets.length) return;

	if (!('IntersectionObserver' in window)) {
		targets.forEach((el) => el.classList.add('is-in'));
		return;
	}

	const io = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (!entry.isIntersecting) continue;
				entry.target.classList.add('is-in');
				io.unobserve(entry.target);
			}
		},
		{ rootMargin: '0px 0px -10% 0px', threshold: 0.08 }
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
