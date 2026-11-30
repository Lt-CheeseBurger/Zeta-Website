(() => {
    const frame = document.getElementById('frame');
    const target = document.getElementById('application');
    const apply = document.querySelector('a[href="#application"]');
    if (!apply)
        return;
    apply.addEventListener('click', (event) => {
        event.preventDefault();
        frame.scrollTop = 0;
        const sticky = document.querySelector('.mobile-nav');
        const offset = sticky.getBoundingClientRect().height + 20;
        const top = Math.max(0, window.scrollY + target.getBoundingClientRect().top - offset);
        window.scrollTo({ top, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    });
})();
