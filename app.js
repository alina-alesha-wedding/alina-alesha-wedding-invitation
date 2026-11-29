(() => {
  const grid = document.querySelector('#calendar-grid');
  const weekdays = ['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'вс'];
  weekdays.forEach(label => {
    const el = document.createElement('span'); el.className = 'weekday'; el.textContent = label; grid.append(el);
  });
  const firstDay = (new Date(2027, 4, 1).getDay() + 6) % 7;
  for (let i = 0; i < firstDay; i++) { const blank = document.createElement('span'); blank.className = 'day empty'; blank.setAttribute('aria-hidden', 'true'); grid.append(blank); }
  for (let day = 1; day <= 31; day++) {
    const cell = document.createElement('span'); cell.className = `day${day === 15 ? ' event-day' : ''}`; cell.textContent = day;
    if (day === 15) { cell.setAttribute('aria-label', '15 мая, день свадьбы'); cell.setAttribute('aria-current', 'date'); }
    grid.append(cell);
  }

  // Paste the Apps Script Web App URL ending in /exec after deployment.
  const RSVP_ENDPOINT = 'https://script.google.com/macros/s/AKfycbzh4GbjFvsZSMvNkLpuh-fWiGvDgc4gLEmzeDPySwh1Pl7_1dv6bfypWBvf88dFTtvq/exec';
  const form = document.querySelector('#rsvp-form');
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const message = document.querySelector('#form-message');
    const data = Object.fromEntries(new FormData(form).entries());
    if (!data.name?.trim() || !data.attendance) { message.textContent = 'Пожалуйста, укажите имя и выберите ответ.'; return; }
    if (!RSVP_ENDPOINT) {
      message.textContent = `Спасибо, ${data.name.trim()}! Форма пока работает в демонстрационном режиме: ответ не сохранён.`;
      return;
    }
    try {
      const body = new URLSearchParams({ name: data.name.trim(), attendance: data.attendance, website: data.website || '' });
      // Apps Script does not provide browser CORS headers for Web App responses;
      // a simple form-encoded no-cors request lets guests submit without a preflight.
      await fetch(RSVP_ENDPOINT, { method: 'POST', mode: 'no-cors', body });
      message.textContent = 'Спасибо! Ваш ответ отправлен.';
      form.reset();
    } catch {
      message.textContent = 'Не удалось отправить ответ. Попробуйте ещё раз позже.';
    }
  });
})();
