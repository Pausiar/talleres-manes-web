// Hero: la foto real se revela bajo el cursor sobre la ilustración
const heroVisual = document.getElementById('heroVisual');
if (heroVisual) {
    heroVisual.addEventListener('mousemove', (e) => {
        const rect = heroVisual.getBoundingClientRect();
        heroVisual.style.setProperty('--x', `${e.clientX - rect.left}px`);
        heroVisual.style.setProperty('--y', `${e.clientY - rect.top}px`);
        heroVisual.style.setProperty('--r', '150px');
    });
    heroVisual.addEventListener('mouseleave', () => heroVisual.style.setProperty('--r', '0px'));
}

// Menú móvil
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');
navToggle.addEventListener('click', () => {
    const open = mainNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open);
});
mainNav.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
        mainNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', false);
    }
});

// Enlace activo según la sección visible
const navLinks = [...mainNav.querySelectorAll('a[href^="#"]')];
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`));
    });
}, { rootMargin: '-45% 0px -50% 0px' });
navLinks.forEach((a) => {
    const section = document.querySelector(a.getAttribute('href'));
    if (section) observer.observe(section);
});

// Formulario de cita: abre WhatsApp con los datos
const dateInput = document.getElementById('date');
dateInput.min = new Date().toISOString().split('T')[0];

document.getElementById('bookingForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.target;
    const lines = [
        'Hola, me gustaría solicitar una cita:',
        '',
        `Nombre: ${f.name.value}`,
        `Teléfono: ${f.phone.value}`,
        `Email: ${f.email.value}`,
        `Servicio: ${f.service.value}`,
        `Fecha preferida: ${f.date.value}`,
    ];
    if (f.message.value) lines.push(`Mensaje: ${f.message.value}`);
    window.open(`https://wa.me/34964591212?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
    f.reset();
});
