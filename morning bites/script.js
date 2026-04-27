// ============================================================
// script.js — Morning Bites
// بيشتغل على كل الصفحات:
//   index.html, Menu.html, offers.html, reservation.html,
//   delivery.html, about.html, contact.html, gallery.html
// ============================================================


document.addEventListener('DOMContentLoaded', () => {
  // ---- كل الكود الجوه هنا بيشتغل بعد ما الصفحة تتحمل كاملاً ----


  // ============================================================
  // 1) DARK / LIGHT THEME
  //    بيشتغل على كل الصفحات
  //    بيحفظ اختيار الـ theme في localStorage عشان يفضل محفوظ
  //    حتى لو الصفحة اتعملت refresh أو اتفتحت صفحة جديدة
  // ============================================================

  // لو كان الـ user اختار dark قبل كده نطبّقه فوراً
  if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark');
    // نغيّر أيقونة الزرار لتدل على الوضع الحالي
    const btn = document.querySelector('.theme-btn');
    if (btn) btn.textContent = '☀️';
  }

  // toggleTheme — بتُستدعى من onclick="toggleTheme()" في الهيدر
  window.toggleTheme = function () {
    const isDark = document.body.classList.toggle('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');

    // تغيير أيقونة الزرار حسب الوضع
    const btn = document.querySelector('.theme-btn');
    if (btn) btn.textContent = isDark ? '☀️' : '🌙';
  };


  // ============================================================
  // 2) NAVIGATION OVERLAY (القائمة الجانبية)
  //    بتشتغل على كل الصفحات
  //    بتفتح/تقفل عن طريق إضافة/إزالة class="active"
  //    على عنصر #navOverlay
  // ============================================================

  const navOverlay = document.getElementById('navOverlay');
  const closeNavBtn = document.getElementById('closeNavBtn');

  // openMenu — بتُستدعى من onclick="openMenu()" على زرار ☰
  function openMenu() {
    if (navOverlay) navOverlay.classList.add('active');
  }

  // closeMenu — بتُستدعى من زرار × أو لما تضغط على الخلفية
  function closeMenu() {
    if (navOverlay) navOverlay.classList.remove('active');
  }

  // نخلّيهم global عشان الـ onclick في الـ HTML يلاقيهم
  window.openMenu = openMenu;
  window.closeMenu = closeMenu;

  // زرار × في القائمة الجانبية
  if (closeNavBtn) {
    closeNavBtn.addEventListener('click', closeMenu);
  }

  // الضغط على الخلفية الداكنة (خارج اللوحة) يقفل القائمة
  if (navOverlay) {
    navOverlay.addEventListener('click', (e) => {
      // نتأكد إن الضغطة كانت على الـ overlay نفسه مش على اللوحة
      if (e.target === navOverlay) closeMenu();
    });
  }

  // إغلاق القائمة بضغط Escape من الكيبورد
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });


  // ============================================================
  // 3) ORDER BUTTONS
  //    بتشتغل على كل الصفحات
  //    بتوجّه أي زرار بكلاس order-now-btn أو order-card-btn
  //    لصفحة الـ delivery
  // ============================================================

  const allOrderBtns = document.querySelectorAll('.order-now-btn, .order-card-btn');
  allOrderBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      window.location.href = 'delivery.html';
    });
  });


  // ============================================================
  // 4) RESERVATION FORM
  //    بتشتغل على reservation.html فقط
  //    بتمنع الـ default submit وتعرض رسالة تأكيد وتـ reset الفورم
  // ============================================================

  const reservationForm = document.getElementById('reservationForm');
  if (reservationForm) {
    reservationForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('✅ Reservation confirmed! We will contact you soon.');
      reservationForm.reset();
    });
  }

});


// ============================================================
// 5) TOAST NOTIFICATION
//    بتشتغل على contact.html فقط
//    بتُستدعى من onsubmit="showToast(event)" في فورم الـ contact
//    بتظهر رسالة نجاح خضراء لمدة 3 ثواني ثم تختفي
// ============================================================

function showToast(event) {
  // نمنع الفورم من الـ submit الفعلي (reload للصفحة)
  event.preventDefault();

  const toast = document.getElementById('toast');
  if (!toast) return;

  // نظهر الـ toast
  toast.classList.add('show');

  // بعد 3 ثواني نخفيه تلقائياً
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);

  // نـ reset الفورم بعد الإرسال
  event.target.reset();
}