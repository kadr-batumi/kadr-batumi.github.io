/* Render manually curated public customer reviews from the same-origin JSON.
   Do not fetch Google or expose third-party credentials. Links remain usable on failure. */
(() => {
  const list = document.querySelector('.kadr-reviews .reviews-list');
  if (!list) return;
  const locale = document.documentElement.lang || 'ru';
  const starLabels = {ru:'Оценка: {n} из 5',en:'Rating: {n} out of 5',ka:'შეფასება: {n} / 5'};
  const dateLocale = {ru:'ru-RU',en:'en-GB',ka:'ka-GE'}[locale] || locale;
  const create = (tag, cls, text) => {
    const el = document.createElement(tag);
    el.className = cls;
    if (text !== undefined) el.textContent = text;
    return el;
  };
  const valid = r => r && typeof r.author === 'string' && r.author.trim() &&
    Number.isInteger(r.rating) && r.rating >= 1 && r.rating <= 5 &&
    typeof r.text === 'string' && typeof r.month === 'string' &&
    /^\d{4}-(0[1-9]|1[0-2])$/.test(r.month);
  fetch('/reviews.json', {cache:'no-cache', credentials:'same-origin'})
    .then(response => { if (!response.ok) throw new Error('Reviews unavailable'); return response.json(); })
    .then(data => {
      if (!Array.isArray(data.reviews)) return;
      const fragment = document.createDocumentFragment();
      data.reviews.filter(valid).forEach(r => {
        const card = create('li','review-card');
        const header = create('div','review-header');
        const initials = r.author.trim().split(/\s+/u).slice(0,2).map(s => Array.from(s)[0]).join('').toUpperCase();
        const initial = create('span','review-initial',initials);
        initial.setAttribute('aria-hidden','true');
        const person = create('div','review-person');
        const author = create('span','review-name',r.author);
        author.dir = 'auto';
        const date = create('time','review-date', new Intl.DateTimeFormat(dateLocale,{month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(r.month+'-01T00:00:00Z')));
        date.dateTime = r.month;
        person.append(author,date);
        header.append(initial,person);
        const stars = create('span','review-stars','★'.repeat(r.rating)+'☆'.repeat(5-r.rating));
        stars.setAttribute('role','img');
        stars.setAttribute('aria-label',(starLabels[locale] || starLabels.en).replace('{n}',String(r.rating)));
        card.append(header,stars);
        if (r.text.trim()) {
          const quote = create('p','review-text',r.text);
          if (typeof r.lang === 'string') quote.lang = r.lang;
          quote.dir = 'auto';
          card.append(quote);
        }
        fragment.append(card);
      });
      if (!fragment.childNodes.length) return;
      list.replaceChildren(fragment);
      list.hidden = false;
      if (matchMedia('(max-width:650px)').matches) list.tabIndex = 0;
      const media = matchMedia('(max-width:650px)');
      const sync = () => { if (media.matches) list.tabIndex = 0; else list.removeAttribute('tabindex'); };
      if (media.addEventListener) media.addEventListener('change',sync);
      else if (media.addListener) media.addListener(sync);
    })
    .catch(() => { /* Keep the two Google links available. */ });
})();
