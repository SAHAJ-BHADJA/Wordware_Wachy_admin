const btn = document.getElementById('cta-button') as HTMLButtonElement | null;
const year = document.getElementById('year');

if (year) {
  year.textContent = String(new Date().getFullYear());
}

btn?.addEventListener('click', () => {
  const target = document.getElementById('features');
  if (!target) return;
  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
});
