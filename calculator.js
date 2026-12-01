// Находим ползунок и число рядом с ним
const serviceInputs = document.querySelectorAll('.calc-service-input');
const timeInputs = document.querySelectorAll('.calc-time-input');
const budgetSlider = document.getElementById('calc-budget');
const budgetOutput = document.getElementById('calc-budget-output');
const totalOutput = document.getElementById('calc-total');
// Анимация итоговой суммы

let shownTotal = 0;
let animationId;

function animateTotal(target) {
  cancelAnimationFrame(animationId);
  const start = shownTotal;
  const duration = 500;
  const startTime = performance.now();

  function update(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const value = Math.round(start + (target - start) * progress);

    totalOutput.textContent = value.toLocaleString('en-US');
    shownTotal = value;

    if (progress < 1) {
      animationId = requestAnimationFrame(update);
    }
  }

    animationId = requestAnimationFrame(update);
}
// Главная функция: считает итоговую сумму
function calculateTotal() {
  const breakdown = document.getElementById('calc-breakdown');
  breakdown.innerHTML = ''; // очищаем список

  // Функция: добавляет одну строку в список
  function addRow(name, value) {
    const li = document.createElement('li');
    li.innerHTML = '<span>' + name + '</span><span>' + value + '</span>';
    breakdown.appendChild(li);
  }

  // 1. Услуги
  let servicesSum = 0;
  let servicesCount = 0;
  serviceInputs.forEach((input) => {
    if (input.checked) {
      const price = Number(input.dataset.price);
      const name = input.closest('.calc-service')
        .querySelector('.calc-service-name').textContent;
      servicesSum += price;
      servicesCount++;
      addRow(name, '$' + price.toLocaleString('en-US'));
    }
  });

  // 2. Бюджет
  const budget = Number(budgetSlider.value);
  if (budget > 0) {
    addRow('Ad budget', '$' + budget.toLocaleString('en-US'));
  }

  // 3. Срок
  let multiplier = 1;
  timeInputs.forEach((input) => {
    if (input.checked) {
      multiplier = Number(input.dataset.multiplier);
      const timeName = input.closest('.calc-time')
        .querySelector('.calc-time-name').textContent;
      addRow('Timeline (' + timeName + ')', '×' + multiplier);
    }
  });

  // 4. Итог
   let total = (servicesSum + budget) * multiplier;

  // Скидка 10% за 3 и более услуги
  if (servicesCount >= 3) {
    const discount = Math.round(total * 0.1);
    total = total - discount;
    addRow('Bundle discount (-10%)', '-$' + discount.toLocaleString('en-US'));
    breakdown.lastChild.classList.add('calc-discount-row');
  }

  animateTotal(Math.round(total));
}

// Двигаем ползунок: обновляем число рядом с ним и пересчитываем
budgetSlider.addEventListener('input', () => {
  budgetOutput.textContent = Number(budgetSlider.value).toLocaleString('en-US');
  calculateTotal();
});

// Пересчитываем при клике на услугу
serviceInputs.forEach((input) => {
  input.addEventListener('change', calculateTotal);
});

// Пересчитываем при выборе срока
timeInputs.forEach((input) => {
  input.addEventListener('change', calculateTotal);
});

// Считаем один раз при загрузке страницы
calculateTotal();