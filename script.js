const cursor = document.querySelector('.cursor');
const revealItems = document.querySelectorAll('.reveal');
const interactive = document.querySelectorAll('a, button, .blog-card, .feature-item');

if (cursor) {
  window.addEventListener('mousemove', (event) => {
    cursor.style.left = `${event.clientX}px`;
    cursor.style.top = `${event.clientY}px`;
  });
}

interactive.forEach((item) => {
  item.addEventListener('mouseenter', () => cursor && cursor.classList.add('hover'));
  item.addEventListener('mouseleave', () => cursor && cursor.classList.remove('hover'));
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.2 }
);

revealItems.forEach((item) => observer.observe(item));
