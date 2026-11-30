(() => {
    const frame = document.getElementById('frame');
    const target = document.getElementById('work');
    document.querySelectorAll('a[href="#work"]').forEach(link => link.addEventListener('click', event => {
        event.preventDefault();
        frame.scrollTop = 0;
        const offset = document.querySelector('.mobile-nav').getBoundingClientRect().height + 20;
        const top = Math.max(0, window.scrollY + target.getBoundingClientRect().top - offset);
        window.scrollTo({ top, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    }));
})();
