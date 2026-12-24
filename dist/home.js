const english = {
  skip: 'Skip to content',
  topline: 'CARBALLO · SATURDAY 26 DECEMBER 2026',
  home: 'Maxibasket Day · Home',
  brand: 'DAY OF',
  navigation: 'Main navigation',
  nav_schedule: 'Schedule',
  nav_signup: 'Registration',
  nav_contact: 'Contact',
  language: 'Choose language',
  hero_alt: 'Historic photograph of a Carballo basketball team',
  hero_eyebrow: 'Maxibasket Day · Carballo',
  hero_title: 'A morning of basketball.<br /><span>Then, drinks together.</span>',
  hero_copy: 'Join us on Saturday 26 December at Parga Pondal Sports Hall to play, reconnect and raise a glass.',
  signup_button: 'Register on the Xiria website',
  hero_deadline: 'Individual registration · €5 · Until Thursday 24 December',
  facts: 'Event details',
  fact_date: 'Saturday 26 December',
  fact_date_detail: '2026 · Welcome at 9:45',
  fact_venue: 'Parga Pondal Sports Hall',
  fact_price: '€5 per person',
  fact_price_detail: 'Includes water + a drink at the vermouth session',
  schedule_label: 'Saturday 26 · Parga Pondal',
  schedule_title: 'The morning’s plan.',
  schedule_copy: 'Basketball and time together afterwards. Here is the schedule:',
  schedule_details: 'View schedule and teams',
  arrival: 'Welcome',
  games: 'Games begin',
  vermouth: 'Vermouth session + “prize” giving at A Bombonera',
  venue_label: '13:30 · Vermouth session',
  venue_copy: 'We round off the day with a vermouth session and “prize” giving. Registration includes one drink.',
  venue_website: 'Visit the A Bombonera website',
  signup_label: 'Individual registration',
  signup_title: 'You sign up. We put the teams together.',
  signup_copy: 'Register on the Xiria website until Thursday 24 December.',
  step_signup: 'Complete your individual registration on the Xiria website.',
  step_friends: 'When registering, you can mention players you would like to team up with. We will try to accommodate your preferences.',
  step_teams: 'On Friday 25 December, we will put the teams and fixtures together.',
  signup_card: 'Cost and registration',
  price_label: 'Per person',
  price_included: 'Includes water + one drink at the vermouth session.',
  signup_deadline: 'Registration deadline: Thursday 24 December.',
  teams_note: '<strong>Teams of 7 players (±1).</strong> Teams will have between 6 and 8 players, depending on registrations.',
  contact_label: 'Contact',
  contact_title: 'Any questions?',
  contact_copy: 'Get in touch with the organisers.',
  organiser: 'Organised by <a href="https://www.escolabasketxiria.com/" target="_blank" rel="noopener noreferrer">Escola Basket Xiria</a>',
  footer_date: 'Carballo · 26 December 2026',
  archive: 'Previous version · information about the earlier format'
};

// Keep the initial Galician HTML as the source for this language and for no-JS visits.
const translatedElements = [];
for (const attribute of ['data-i18n', 'data-i18n-alt', 'data-i18n-aria-label']) {
  document.querySelectorAll(`[${attribute}]`).forEach((element) => {
    const targetAttribute = attribute === 'data-i18n-alt' ? 'alt'
      : attribute === 'data-i18n-aria-label' ? 'aria-label' : null;
    const html = !targetAttribute && element.hasAttribute('data-i18n-html');
    const original = targetAttribute ? element.getAttribute(targetAttribute)
      : html ? element.innerHTML : element.textContent;
    translatedElements.push({ element, key: element.getAttribute(attribute), targetAttribute, html, original });
  });
}
const originalTitle = document.title;
const description = document.querySelector('meta[name="description"]');
const originalDescription = description?.content;

function setLanguage(requestedLanguage, remember = true) {
  const language = requestedLanguage === 'en' ? 'en' : 'gl';
  for (const { element, key, targetAttribute, html, original } of translatedElements) {
    const value = language === 'en' ? english[key] ?? original : original;
    if (targetAttribute) element.setAttribute(targetAttribute, value);
    else if (html) element.innerHTML = value;
    else element.textContent = value;
  }
  document.documentElement.lang = language;
  document.title = language === 'en' ? 'Maxibasket Day · Carballo 2026' : originalTitle;
  if (description) description.content = language === 'en'
    ? 'Maxibasket Day · 26 December 2026 at Parga Pondal Sports Hall. Individual registration until Thursday 24: €5, including water and a drink.'
    : originalDescription;
  document.querySelectorAll('[data-language]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.language === language));
  });
  if (remember) {
    try { localStorage.setItem('maxibasket-language', language); } catch { /* Storage may be disabled. */ }
  }
}

let storedLanguage;
try { storedLanguage = localStorage.getItem('maxibasket-language'); } catch { /* Use browser language. */ }
const browserLanguage = (navigator.languages?.[0] || navigator.language || '').toLowerCase().split('-')[0];
const localLanguages = new Set(['gl', 'es', 'ca', 'eu', '']);
const detectedLanguage = localLanguages.has(browserLanguage) ? 'gl' : 'en';
setLanguage(['gl', 'en'].includes(storedLanguage) ? storedLanguage : detectedLanguage, false);
document.querySelectorAll('[data-language]').forEach((button) => {
  button.addEventListener('click', () => setLanguage(button.dataset.language));
});
