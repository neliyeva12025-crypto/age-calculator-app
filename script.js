const form = document.getElementById('age-form');

const dayInput = document.getElementById('day');
const monthInput = document.getElementById('month');
const yearInput = document.getElementById('year');

const yearsOutput = document.getElementById('years');
const monthsOutput = document.getElementById('months');
const daysOutput = document.getElementById('days');

function showError(input, message) {
  const field = input.closest('.field');
  field.classList.add('invalid');
  field.querySelector('.error-message').textContent = message;
}

function clearErrors() {
  document.querySelectorAll('.field').forEach((field) => {
    field.classList.remove('invalid');
    field.querySelector('.error-message').textContent = '';
  });
}

function makeUTCDate(year, month, day) {
  const date = new Date(0);
  date.setUTCHours(0, 0, 0, 0);
  date.setUTCFullYear(year, month - 1, day);
  return date;
}

function calculateAge(day, month, year) {
  const now = new Date();
  const today = makeUTCDate(
    now.getFullYear(),
    now.getMonth() + 1,
    now.getDate()
  );
  const birthDate = makeUTCDate(year, month, day);

  let years = today.getUTCFullYear() - birthDate.getUTCFullYear();
  let months = today.getUTCMonth() - birthDate.getUTCMonth();
  let days = today.getUTCDate() - birthDate.getUTCDate();

  if (days < 0) {
    months -= 1;
    const previousMonthLastDay = makeUTCDate(
      today.getUTCFullYear(),
      today.getUTCMonth() + 1,
      0
    ).getUTCDate();
    days += previousMonthLastDay;
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  return { years, months, days };
}

form.addEventListener('submit', function (event) {
  event.preventDefault();
  clearErrors();

  const dayValue = dayInput.value.trim();
  const monthValue = monthInput.value.trim();
  const yearValue = yearInput.value.trim();

  const day = Number(dayValue);
  const month = Number(monthValue);
  const year = Number(yearValue);
  const currentYear = new Date().getFullYear();
  let hasError = false;

  if (dayValue === '') {
    showError(dayInput, 'This field is required');
    hasError = true;
  } else if (!Number.isInteger(day) || day < 1 || day > 31) {
    showError(dayInput, 'Must be a valid day');
    hasError = true;
  }

  if (monthValue === '') {
    showError(monthInput, 'This field is required');
    hasError = true;
  } else if (!Number.isInteger(month) || month < 1 || month > 12) {
    showError(monthInput, 'Must be a valid month');
    hasError = true;
  }

  if (yearValue === '') {
    showError(yearInput, 'This field is required');
    hasError = true;
  } else if (!Number.isInteger(year) || year < 1 || year > currentYear) {
    showError(yearInput, 'Must be in the past');
    hasError = true;
  }

  if (hasError) return;

  const enteredDate = makeUTCDate(year, month, day);
  if (
    enteredDate.getUTCFullYear() !== year ||
    enteredDate.getUTCMonth() !== month - 1 ||
    enteredDate.getUTCDate() !== day
  ) {
    showError(dayInput, 'Must be a valid date');
    return;
  }

  const now = new Date();
  const today = makeUTCDate(now.getFullYear(), now.getMonth() + 1, now.getDate());
  if (enteredDate > today) {
    showError(yearInput, 'Date cannot be in the future');
    return;
  }

  const age = calculateAge(day, month, year);
  yearsOutput.textContent = age.years;
  monthsOutput.textContent = age.months;
  daysOutput.textContent = age.days;
});
