(() => {
    const student = document.getElementById('studentImage');
    const card = document.querySelector('.contact-card');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;

    // Smooth, rAF-throttled subtle parallax on desktop pointer devices
    if (student && card && !reduceMotion && finePointer) {
        let rafId = null;
        let targetX = 0;
        let targetY = 0;

        const applyMotion = () => {
            rafId = null;
            student.style.setProperty('--move-x', `${(targetX * -12).toFixed(2)}px`);
            student.style.setProperty('--move-y', `${(targetY * -7).toFixed(2)}px`);
            card.style.setProperty('--card-x', `${(targetX * -2.6).toFixed(2)}deg`);
            card.style.setProperty('--card-y', `${(targetY * 1.8).toFixed(2)}deg`);
        };

        window.addEventListener('pointermove', (event) => {
            if (event.pointerType && event.pointerType !== 'mouse') return;
            targetX = event.clientX / window.innerWidth - 0.5;
            targetY = event.clientY / window.innerHeight - 0.5;
            if (!rafId) rafId = window.requestAnimationFrame(applyMotion);
        }, { passive: true });

        document.addEventListener('mouseleave', () => {
            targetX = 0;
            targetY = 0;
            if (!rafId) rafId = window.requestAnimationFrame(applyMotion);
        });
    }

    // One-click copy for phone numbers & email with accessible toast feedback
    const toast = document.getElementById('copyToast');
    const copyButtons = document.querySelectorAll('.copy-btn[data-copy]');
    let toastTimer = null;

    const showToast = (message) => {
        if (!toast) return;
        toast.textContent = message;
        toast.hidden = false;
        window.requestAnimationFrame(() => toast.classList.add('is-visible'));

        window.clearTimeout(toastTimer);
        toastTimer = window.setTimeout(() => {
            toast.classList.remove('is-visible');
            window.setTimeout(() => {
                if (!toast.classList.contains('is-visible')) toast.hidden = true;
            }, 220);
        }, 2200);
    };

    const copyText = async (value) => {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(value);
            return;
        }
        const helper = document.createElement('textarea');
        helper.value = value;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        document.body.removeChild(helper);
    };

    copyButtons.forEach((button) => {
        button.addEventListener('click', async () => {
            const value = button.dataset.copy;
            const label = button.dataset.label || value;
            if (!value) return;

            try {
                await copyText(value);
                button.classList.add('copied');
                showToast(`Copied ${label}`);
                window.setTimeout(() => button.classList.remove('copied'), 1800);
            } catch {
                showToast(`Could not copy ${label}`);
            }
        });
    });
})();
