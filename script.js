/* Basic helpers */
const $ = (sel, el = document) => el.querySelector(sel);
const $$ = (sel, el = document) => Array.from(el.querySelectorAll(sel));

/* Sticky nav toggle for mobile */
const navToggle = $('.nav-toggle');
const navMenu = $('.nav-menu');
if (navToggle) {
  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    navMenu.classList.toggle('show');
  });
}

/* Dynamic year in footer */
$('#year').textContent = new Date().getFullYear();

/* Exit intent modal */
const exitModal = $('#exitModal');
const closeModalBtn = exitModal?.querySelector('.modal-close');
let exitShown = false;

function showExitModal() {
  if (exitShown) return;
  exitShown = true;
  exitModal?.classList.add('show');
  exitModal?.setAttribute('aria-hidden', 'false');
}
function hideExitModal() {
  exitModal?.classList.remove('show');
  exitModal?.setAttribute('aria-hidden', 'true');
}
closeModalBtn?.addEventListener('click', hideExitModal);
document.addEventListener('mouseleave', (e) => {
  if (e.clientY <= 0) showExitModal();
});

/* Store Locator (sample data) */
const stores = [
  { name: 'Desi Market', city: 'Karachi', zip: '74200', address: 'Main Rd, Karachi', flavors: ['ice-cream-soda','orange'] },
  { name: 'Community Grocer', city: 'Lahore', zip: '54000', address: 'Mall Rd, Lahore', flavors: ['lychee','raspberry','ice-cream-soda'] },
  { name: 'Global Foods', city: 'Dubai', zip: '00000', address: 'Al Fahidi, Dubai', flavors: ['lychee','orange'] },
  { name: 'South Asian Mart', city: 'Queens', zip: '11368', address: 'Roosevelt Ave, Queens, NY', flavors: ['ice-cream-soda','lychee'] },
  { name: 'Taste of Home', city: 'Chicago', zip: '60616', address: 'Chinatown, Chicago', flavors: ['orange','raspberry'] },
];

const searchInput = $('#searchInput');
const searchBtn = $('#searchBtn');
const resultsList = $('#resultsList');
const noResults = $('#noResults');

function renderResults(items) {
  resultsList.innerHTML = '';
  if (!items.length) {
    noResults.classList.remove('hidden');
    return;
  }
  noResults.classList.add('hidden');

  items.forEach(store => {
    const li = document.createElement('li');
    li.innerHTML = `
      <strong>${store.name}</strong>
      <span>${store.address} — ${store.city} (${store.zip})</span>
      <small>Flavors: ${store.flavors.map(f => f.replace(/-/g,' ')).join(', ')}</small>
      <div style="display:flex;gap:.5rem;margin-top:.25rem;">
        #contactCall to Confirm</a>
        #requestPakolaRequest More Locations</a>
      </div>
    `;
    resultsList.appendChild(li);
  });
}

function searchStores(q) {
  const query = q.trim().toLowerCase();
  const matches = stores.filter(s =>
    s.city.toLowerCase().includes(query) ||
    s.zip.toLowerCase().includes(query)
  );
  renderResults(matches);
  track('store_search', { query, matches: matches.length });
}

searchBtn?.addEventListener('click', () => searchStores(searchInput.value));
searchInput?.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    searchStores(searchInput.value);
  }
});

/* Flavor Quiz */
const startQuizBtn = $('#startQuiz');
startQuizBtn?.addEventListener('click', () => {
  const sweet = confirm('Do you prefer sweeter flavors? (OK = Yes, Cancel = No)');
  const citrus = !sweet && confirm('Do you like citrusy flavors? (OK = Yes, Cancel = No)');
  let result = 'Ice Cream Soda';

  if (sweet) {
    result = 'Lychee';
  } else if (citrus) {
    result = 'Orange';
  } else {
    result = 'Raspberry';
  }

  alert(`Your flavor match: ${result}!`);
  track('quiz_complete', { result });
});

/* Forms — simple client-side handling (replace with backend or form action) */
function handleForm(id, eventName) {
  const form = $(id);
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    console.log(`${eventName} submitted`, data);
    track(eventName, data);
    alert('Thanks! Your submission was received.');
    form.reset();
  });
}
handleForm('#distributorForm', 'distributor_inquiry');
handleForm('#recipeForm', 'recipe_submission');
handleForm('#requestForm', 'request_location');
handleForm('#contactForm', 'contact_message');

/* Basic analytics stub */
function track(event, payload = {}) {
  // Replace this with your analytics vendor (GA4, Plausible, etc.)
  console.log('TRACK', event, payload);
}
