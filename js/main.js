const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const revealSelector = [
    '.menu-pill',
    '.menu-title-clean',
    '.menu-desc-clean',
    '.menu-card-clean',
    '.brand-eyebrow',
    '.brand-main-title',
    '.brand-statement-card',
    '.brand-point-label',
    '.store-info'
].join(', ');

const revealItems = Array.from(document.querySelectorAll(revealSelector));

if (!prefersReducedMotion && revealItems.length) {
    revealItems.forEach((item) => item.classList.add('reveal-on-scroll'));

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            });
        },
        {
            threshold: 0.16,
            rootMargin: '0px 0px -10% 0px'
        }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
} else {
    revealItems.forEach((item) => {
        item.classList.add('reveal-on-scroll');
        item.classList.add('is-visible');
    });
}