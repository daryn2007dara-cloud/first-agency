// Находим все числа на странице
const counters = document.querySelectorAll('.about-stat-number');

// Функция: считает от 0 до нужного числа
function animateCounter(el) {
  const target = Number(el.dataset.target); // берём число из data-target
  const duration = 1500;                    // сколько длится анимация (мс)
  const startTime = performance.now();

  function update(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    el.textContent = Math.floor(progress * target);

    if (progress < 1) {
      requestAnimationFrame(update); // продолжаем, пока не дошли до конца
    }
  }

  requestAnimationFrame(update);
}

// Наблюдатель: запускает счёт, когда число появилось на экране
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      observer.unobserve(entry.target); // чтобы не запускать второй раз
    }
  });
}, { threshold: 0.5 });

counters.forEach((counter) => observer.observe(counter));
// ПОЯВЛЕНИЕ БЛОКОВ ПРИ ПРОКРУТКЕ
const revealItems = document.querySelectorAll('.about-reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('about-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealItems.forEach((item) => revealObserver.observe(item));