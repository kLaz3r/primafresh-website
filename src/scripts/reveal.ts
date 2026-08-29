import { animate, inView } from 'motion';

type Variant = 'up' | 'down' | 'left' | 'right' | 'fade' | 'scale';

const VARIANTS: Record<Variant, Record<string, number[]>> = {
	up: { opacity: [0, 1], y: [24, 0] },
	down: { opacity: [0, 1], y: [-24, 0] },
	left: { opacity: [0, 1], x: [24, 0] },
	right: { opacity: [0, 1], x: [-24, 0] },
	fade: { opacity: [0, 1] },
	scale: { opacity: [0, 1], scale: [0.96, 1] },
};

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const reveal = (el: HTMLElement, variant: Variant, delay: number) => {
	animate(el, VARIANTS[variant] ?? VARIANTS.up, {
		duration: 0.6,
		ease: 'easeOut',
		delay,
	});
};

for (const el of document.querySelectorAll<HTMLElement>('[data-animate]')) {
	const variant = (el.dataset.animate ?? 'up') as Variant;
	const delay = Number.parseFloat(el.dataset.animateDelay ?? '0');

	if (reduceMotion) {
		el.style.opacity = '1';
		el.style.transform = 'none';
		continue;
	}

	inView(
		el,
		() => reveal(el, variant, delay),
		{ amount: 0.15, once: true }
	);
}
