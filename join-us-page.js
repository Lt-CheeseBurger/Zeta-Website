/* Join Us: renders the job openings (from careers-data.js) into the desktop and mobile layouts. */
(() => {
    const data = window.ZETA_CAREERS;
    const design = document.getElementById('design');
    const desktopRoot = document.getElementById('careers-desktop');
    const mobileRoot = document.getElementById('careers-mobile');
    if (!data || !desktopRoot || !mobileRoot)
        return;
    const SVG_PIN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s7-5.7 7-11a7 7 0 1 0-14 0c0 5.3 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>';
    const SVG_SHARE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 10.5l6.8-4M8.6 13.5l6.8 4"/></svg>';

    function el(tag, className, text) {
        const node = document.createElement(tag);
        if (className)
            node.className = className;
        if (text !== undefined)
            node.textContent = text;
        return node;
    }

    function listOf(tag, items) {
        const list = el(tag);
        items.forEach(text => list.append(el('li', '', text)));
        return list;
    }

    // Desktop sits on a fixed-height canvas, so its height is refreshed whenever the content changes.
    const DESKTOP_TOP = 650, BOTTOM_GAP = 100;
    function fit() {
        const tail = Number(design.dataset.footerTail || 0);
        design.style.height = DESKTOP_TOP + desktopRoot.offsetHeight + BOTTOM_GAP + tail + 'px';
        if (typeof resize === 'function')
            resize();
    }

    async function share(job, button) {
        const url = location.href.split('#')[0] + '#role-' + job.id;
        const label = button.querySelector('span');
        const original = label.textContent;
        const done = message => {
            label.textContent = message;
            setTimeout(() => label.textContent = original, 2000);
        };
        try {
            if (navigator.share) {
                await navigator.share({ title: job.title + ' | ZETA', text: job.title + ' at Zeta Integrated Solutions', url });
                return;
            }
            await navigator.clipboard.writeText(url);
            done('Link copied');
        }
        catch (error) {
            if (error && error.name === 'AbortError')
                return;
            window.prompt('Copy this link to share the role:', url);
        }
    }

    function mount(root) {
        const wanted = location.hash.startsWith('#role-') ? data.jobs.find(j => '#role-' + j.id === location.hash) : null;
        let openId = wanted ? wanted.id : data.jobs[0].id;
        const uid = root.id;
        root.append(el('p', 'careers-eyebrow', 'Apply now // Active positions'));
        const title = el('h2', 'careers-title', 'Current ');
        title.append(el('em', '', 'job openings'));
        root.append(title);
        const channels = el('p', 'careers-channels', 'Looking for the right fit? You can also find our openings and get in touch with us through ');
        (data.channels || []).forEach((c, i, all) => {
            const link = el('a', '', c.name);
            link.href = c.url;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            channels.append(link);
            channels.append(i < all.length - 2 ? ', ' : i === all.length - 2 ? ' and ' : '.');
        });
        root.append(channels);
        const panel = el('div', 'careers-list');
        panel.id = uid + '-panel';
                root.append(panel);

        function renderJob(job) {
            const open = job.id === openId;
            const item = el('article', 'job' + (open ? ' is-open' : ''));
            item.dataset.job = job.id;
            const head = el('button', 'job-head');
            head.type = 'button';
            head.setAttribute('aria-expanded', String(open));
            head.setAttribute('aria-controls', uid + '-' + job.id);
            head.append(el('span', 'job-toggle', open ? '\u2212' : '+'), el('span', 'job-name', job.title));
            head.append(el('span', 'job-place', job.shortLocation || job.location));
            head.append(el('span', 'job-state', 'Expanded'), el('span', 'job-chevron'));
            head.querySelector('.job-toggle').setAttribute('aria-hidden', 'true');
            head.querySelector('.job-chevron').setAttribute('aria-hidden', 'true');
            head.addEventListener('click', () => {
                openId = open ? null : job.id;
                renderList();
                const again = panel.querySelector(`[data-job="${job.id}"] .job-head`);
                if (again)
                    again.focus({ preventScroll: true });
            });
            item.append(head);
            if (open) {
                const body = el('div', 'job-body');
                body.id = uid + '-' + job.id;
                const loc = el('p', 'job-loc');
                loc.innerHTML = SVG_PIN;
                loc.append(el('span', '', job.location));
                body.append(loc);
                body.append(el('h3', '', 'Responsibility:'), listOf('ol', job.responsibilities));
                body.append(el('h3', '', 'Requirements:'), listOf('ul', job.requirements));
                const actions = el('div', 'job-actions');
                const shareButton = el('button', 'careers-btn');
                shareButton.type = 'button';
                shareButton.innerHTML = SVG_SHARE;
                shareButton.append(el('span', '', 'Share Role'));
                shareButton.addEventListener('click', () => share(job, shareButton));
                actions.append(shareButton);
                body.append(actions);
                item.append(body);
            }
            return item;
        }

        function renderList() {
            panel.replaceChildren();
            const jobs = data.jobs;
            if (!jobs.length) {
                const empty = el('p', 'careers-empty', 'There are no open positions right now. You are welcome to send your CV to ');
                const mail = el('a', '', data.applyEmail);
                mail.href = 'mailto:' + data.applyEmail;
                empty.append(mail, ' and we will keep it on file.');
                panel.append(empty);
            }
            else
                jobs.forEach(job => panel.append(renderJob(job)));
            fit();
        }

        renderList();
        return { panel, wanted };
    }

    const desktop = mount(desktopRoot);
    const mobile = mount(mobileRoot);
    if (desktop.wanted) {
        const visible = matchMedia('(max-width:1000px)').matches ? mobile : desktop;
        requestAnimationFrame(() => visible.panel.querySelector('.job.is-open')?.scrollIntoView({ block: 'center' }));
    }
    addEventListener('resize', fit);
})();
