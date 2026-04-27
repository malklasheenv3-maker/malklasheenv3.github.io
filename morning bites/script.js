
// =======malak========
document.addEventListener('DOMContentLoaded', () => {

  // 1) Theme(dark/light)
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
  }

  window.toggleTheme = function() {
    const isDark = document.body.classList.toggle("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }

  // 2) Navigation
  const barsBtn = document.getElementById('barsMenuBtn');
  const navOverlay = document.getElementById('navOverlay');
  const closeNavBtn = document.getElementById('closeNavBtn');

  function openMenu() { navOverlay.classList.add('active'); }
  function closeMenu() { navOverlay.classList.remove('active'); }

  window.openMenu = openMenu; 
  if (closeNavBtn) closeNavBtn.addEventListener('click', closeMenu);
  if (navOverlay) navOverlay.addEventListener('click', (e) => {
    if (e.target === navOverlay) closeMenu();
  });

  // 3) Order buttons
  const allOrderBtns = document.querySelectorAll('.order-now-btn, .order-card-btn');
  allOrderBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      window.location.href = '/delivery';
    });
  });

});

//=========reservation form validation=========
  
const form = document.getElementById('reservationForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Reservation confirmed! We will contact you soon.');
    form.reset();
  });
}