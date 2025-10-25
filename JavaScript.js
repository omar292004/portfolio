/* ---------- NAV TOGGLE ---------- */
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');

navToggle && navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
});

/* ---------- ACTIVE NAV LINK ON SCROLL ---------- */
const navLinkEls = document.querySelectorAll('.nav-link');
const sections = Array.from(document.querySelectorAll('section[id]'));

function onScrollActive() {
    const y = window.scrollY + 120;
    sections.forEach(sec => {
        const top = sec.offsetTop;
        const height = sec.offsetHeight;
        const id = sec.getAttribute('id');
        const link = document.querySelector(`.nav-link[href="#${id}"]`);
        if (y >= top && y < top + height) {
            link && link.classList.add('active');
        } else {
            link && link.classList.remove('active');
        }
    });
}
window.addEventListener('scroll', onScrollActive);
onScrollActive();

/* ---------- SCROLL REVEAL USING INTERSECTION OBSERVER (stagger) ---------- */
const animated = document.querySelectorAll('.animate');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // stagger children if exist
            const children = entry.target.querySelectorAll('.project-card, .skill, .testimonial, .avatar, .card-body');
            if (children.length) {
                children.forEach((ch, i) => {
                    ch.style.transition = `all .5s cubic-bezier(.2,.9,.3,1) ${i * 120}ms`;
                    ch.classList.add('show');
                });
            }
            entry.target.classList.add('show');
            // once shown, unobserve to avoid repeated triggers
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

animated.forEach(a => observer.observe(a));

/* ---------- TESTIMONIAL ROTATOR ---------- */
(function testimonialRotator() {
    const tests = document.querySelectorAll('.testimonial');
    if (!tests.length) return;
    let idx = 0;
    setInterval(() => {
        tests[idx].classList.remove('active');
        idx = (idx + 1) % tests.length;
        tests[idx].classList.add('active');
    }, 4500);
})();

/* ---------- SIMPLE CONTACT FORM HANDLING ---------- */
const form = document.getElementById('contact-form');
const formMsg = document.getElementById('form-msg');

if (form) {
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        const name = form.name.value.trim();
        const email = form.email.value.trim();
        const message = form.message.value.trim();

        if (!name || !email || !message) {
            formMsg.textContent = 'Please fill all fields.';
            return;
        }
        // Basic email check
        const re = /\S+@\S+\.\S+/;
        if (!re.test(email)) {
            formMsg.textContent = 'Please enter a valid email.';
            return;
        }

        // Try to send using mailto - simplest client-only fallback (replace with real backend later)
        const subject = encodeURIComponent(`Portfolio message from ${name}`);
        const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
        const mailto = `mailto:info@wdgroup.com?subject=${subject}&body=${body}`;

        // attempt to open mail client
        window.location.href = mailto;
        formMsg.textContent = 'Opening your mail client...';
        form.reset();
    });
}
