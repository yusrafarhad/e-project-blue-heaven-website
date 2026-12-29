'use strict';
// =====================================================
// INTRO SPLASH (realistic shoreline animation on first open)
// =====================================================
(function () {
  const splash = document.getElementById('introSplash');
  if (!splash) return;

  // intro sirf pehli dafa; refresh par dobara loading nahi
  try {
    if (sessionStorage.getItem('blueHeavenIntroSeen')) {
      splash.remove();
      window.__introDone = true;
      return;
    }
    sessionStorage.setItem('blueHeavenIntroSeen', '1');
  } catch {}

  const root = document.documentElement;

  if (root.classList.contains('skip-intro')) {
    splash.remove();
    root.classList.remove('intro-playing');
    window.__introDone = true;
    return;
  }

  const title = document.getElementById('introTitle');
  if (title) {
    [...(title.dataset.text || '')].forEach((ch, i) => {
      const span = document.createElement('span');
      span.textContent = ch === ' ' ? '\u00A0' : ch;
      span.style.setProperty('--i', i);
      title.appendChild(span);
    });
  }

  window.scrollTo(0, 0);

  let finished = false;

  function endIntro() {
    if (finished) return;
    finished = true;

    root.classList.remove('intro-playing');
    splash.classList.add('is-leaving');
    setTimeout(() => splash.remove(), 1500);

    window.__introDone = true;
    document.dispatchEvent(new Event('introDone'));
  }

  document.getElementById('introSkip')?.addEventListener('click', endIntro);
  setTimeout(endIntro, 3200);
})();

// =====================================================
// BLUE HEAVEN BEACH DATA
// zone: Asia, Europe, Americas, Oceania, Indian Ocean
// =====================================================
const beaches = [{
    id: 'trunk-bay',
    name: 'Trunk Bay',
    country: 'U.S. Virgin Islands',
    location: 'St. John, Caribbean',
    zone: 'Americas',
    season: 'December–April',
    type: 'White-sand tropical beach',
    activities: 'Snorkelling, swimming, photography',
    highlight: 'Underwater snorkelling trail and clear turquoise water.',
    description: 'A celebrated Caribbean beach known for pale sand, turquoise water and scenic island surroundings.',
    lat: 18.3536,
    lng: -64.7649,
    image: 'assets/zone1.jpg'
  },
  {
    id: 'cathedral-cove',
    name: 'Cathedral Cove',
    country: 'New Zealand',
    location: 'Coromandel Peninsula',
    zone: 'Oceania',
    season: 'November–March',
    type: 'Coastal cove',
    activities: 'Coastal walks, swimming, photography',
    highlight: 'A natural rock arch and beautiful coastal scenery.',
    description: 'A scenic cove known for its distinctive rock arch and walking tracks.',
    lat: -36.8308,
    lng: 175.7902,
    image: 'assets/zone2.jpg'
  },
  {
    id: 'railay',
    name: 'Railay Beach',
    country: 'Thailand',
    location: 'Krabi Province',
    zone: 'Asia',
    season: 'November–April',
    type: 'Limestone coastline',
    activities: 'Kayaking, climbing, swimming',
    highlight: 'Limestone cliffs and dramatic coastal views.',
    description: 'A peninsula area with striking limestone formations and sandy bays.',
    lat: 8.0117,
    lng: 98.8377,
    image: 'assets/zone3.jpg'
  },
  {
    id: 'navagio',
    name: 'Navagio Beach',
    country: 'Greece',
    location: 'Zakynthos, Ionian Islands',
    zone: 'Europe',
    season: 'May–October',
    type: 'Cove beach',
    activities: 'Sightseeing, photography, boat tours',
    highlight: 'A dramatic cove framed by steep cliffs.',
    description: 'A famous Ionian Sea cove admired for its blue water and surrounding cliffs.',
    lat: 37.8595,
    lng: 20.6244,
    image: 'assets/zone4.jpg'
  },
  {
    id: 'clifton',
    name: 'Clifton Beach',
    country: 'Pakistan',
    location: 'Karachi, Sindh',
    zone: 'Asia',
    season: 'October–March',
    type: 'Urban sandy beach',
    activities: 'Horse rides, camel rides, sunset views',
    highlight: 'A well-known Karachi coastline and sunset spot.',
    description: 'A popular urban beach along the Arabian Sea in Karachi.',
    lat: 24.8138,
    lng: 67.0251,
    image: 'assets/zone5.jpg'
  },
  {
    id: 'maya-bay',
    name: 'Maya Bay',
    country: 'Thailand',
    location: 'Phi Phi Leh, Krabi',
    zone: 'Indian Ocean',
    season: 'November–April',
    type: 'Island bay',
    activities: 'Sightseeing, swimming where permitted, photography',
    highlight: 'A sheltered bay surrounded by tall limestone cliffs.',
    description: 'A well-known bay on Phi Phi Leh. Access and swimming rules can change for conservation.',
    lat: 7.6780,
    lng: 98.7661,
    image: 'assets/zone6.jpg'
  },
  {
    id: 'grace-bay',
    name: 'Grace Bay',
    country: 'Turks and Caicos',
    location: 'Providenciales',
    zone: 'Americas',
    season: 'December–April',
    type: 'White-sand beach',
    activities: 'Snorkelling, paddleboarding, swimming',
    highlight: 'Long pale sands and clear water.',
    description: 'A long Caribbean beach with soft sand and inviting coastal scenery.',
    lat: 21.7970,
    lng: -72.1700,
    image: 'assets/zone7.jpg'
  },
  {
    id: 'waikiki',
    name: 'Waikiki Beach',
    country: 'United States',
    location: 'Honolulu, Hawaii',
    zone: 'Oceania',
    season: 'April–October',
    type: 'City beach',
    activities: 'Surfing lessons, swimming, sunset walks',
    highlight: 'Iconic city shoreline with views of Diamond Head.',
    description: 'A lively Honolulu shoreline with an urban beachfront and surf culture.',
    lat: 21.2767,
    lng: -157.8278,
    image: 'assets/zone8.jpg'
  },
  {
    id: 'bondi',
    name: 'Bondi Beach',
    country: 'Australia',
    location: 'Sydney, New South Wales',
    zone: 'Oceania',
    season: 'September–April',
    type: 'Surf beach',
    activities: 'Surfing, coastal walks, swimming',

    
    highlight: 'A famous crescent-shaped beach and coastal walk.',
    description: 'A well-known Sydney beach with a scenic coastal walking route.',
    lat: -33.8915,
    lng: 151.2767,
    image: 'assets/zone9.jpg'
  },
  {
    id: 'whitehaven',
    name: 'Whitehaven Beach',
    country: 'Australia',
    location: 'Whitsunday Island, Queensland',
    zone: 'Oceania',
    season: 'May–October',
    type: 'Island beach',
    activities: 'Boat trips, photography, swimming',
    highlight: 'Bright silica sand and swirling blue water.',
    description: 'A striking Whitsundays beach known for its pale silica sand.',
    lat: -20.2825,
    lng: 149.0380,
    image: 'assets/zone10.jpg'
  },
  {
    id: 'anse-lazio',
    name: 'Anse Lazio',
    country: 'Seychelles',
    location: 'Praslin Island',
    zone: 'Indian Ocean',
    season: 'April–May, October–November',
    type: 'Tropical beach',
    activities: 'Swimming, snorkelling, photography',
    highlight: 'Granite boulders and clear Indian Ocean water.',
    description: 'A scenic Praslin beach with granite formations and lush greenery.',
    lat: -4.3067,
    lng: 55.7089,
    image: 'assets/zone11.jpg'
  },
  {
    id: 'nacpan',
    name: 'Nacpan Beach',
    country: 'Philippines',
    location: 'El Nido, Palawan',
    zone: 'Indian Ocean',
    season: 'December–May',
    type: 'Long sandy beach',
    activities: 'Swimming, walking, photography',
    highlight: 'A long stretch of sand lined with palms.',
    description: 'A spacious Palawan shoreline with a relaxed atmosphere.',
    lat: 11.3260,
    lng: 119.4000,
    image: 'assets/zone12.jpg'
  },
  {
    id: 'copacabana',
    name: 'Copacabana Beach',
    country: 'Brazil',
    location: 'Rio de Janeiro',
    zone: 'Americas',
    season: 'December–March',
    type: 'Urban beach',
    activities: 'Beach sports, walking, people-watching',
    highlight: 'A sweeping city beach beside Rio’s waterfront.',
    description: 'A celebrated Rio shoreline with a broad promenade.',
    lat: -22.9711,
    lng: -43.1822,
    image: 'assets/zone13.jpg'
  },
  {
    id: 'ipanema',
    name: 'Ipanema Beach',
    country: 'Brazil',
    location: 'Rio de Janeiro',
    zone: 'Americas',
    season: 'December–March',
    type: 'Urban beach',
    activities: 'Surfing, beach sports, sunset views',
    highlight: 'Mountain-backed shoreline and lively neighbourhood.',
    description: 'A popular Rio beach known for its scenic setting.',
    lat: -22.9868,
    lng: -43.2045,
    image: 'assets/zone14.jpg'
  },
  {
    id: 'ses-illetes',
    name: 'Ses Illetes',
    country: 'Spain',
    location: 'Formentera, Balearic Islands',
    zone: 'Europe',
    season: 'May–October',
    type: 'Mediterranean beach',
    activities: 'Swimming, sailing, photography',
    highlight: 'Pale sand and shallow Mediterranean water.',
    description: 'A beautiful Formentera beach with clear shallow water.',
    lat: 38.7510,
    lng: 1.4300,
    image: 'assets/zone15.jpg'
  },
  {
    id: 'la-concha',
    name: 'La Concha Beach',
    country: 'Spain',
    location: 'San Sebastián',
    zone: 'Europe',
    season: 'June–September',
    type: 'City beach',
    activities: 'Swimming, promenade walks, kayaking',
    highlight: 'A graceful bay in the heart of San Sebastián.',
    description: 'A city beach set in a sheltered bay with a curved promenade.',
    lat: 43.3167,
    lng: -1.9812,
    image: 'assets/zone16.jpg'
  },
  {
    id: 'kelingking',
    name: 'Kelingking Beach',
    country: 'Indonesia',
    location: 'Nusa Penida, Bali',
    zone: 'Indian Ocean',
    season: 'April–October',
    type: 'Cliffside beach',
    activities: 'Viewpoint visits, photography',
    highlight: 'A dramatic headland shaped like a T-rex.',
    description: 'A striking coastal viewpoint on Nusa Penida.',
    lat: -8.7500,
    lng: 115.5330,
    image: 'assets/zone17.jpg'
  },
  {
    id: 'pink-beach',
    name: 'Pink Beach',
    country: 'Indonesia',
    location: 'Komodo National Park',
    zone: 'Asia',
    season: 'April–November',
    type: 'Pink-sand beach',
    activities: 'Snorkelling, boat trips, photography',
    highlight: 'Naturally pink-toned sand and marine scenery.',
    description: 'A distinctive beach in Komodo National Park.',
    lat: -8.6850,
    lng: 119.5000,
    image: 'assets/zone18.jpg'
  },
  {
    id: 'elafonissi',
    name: 'Elafonissi Beach',
    country: 'Greece',
    location: 'Crete',
    zone: 'Europe',
    season: 'May–October',
    type: 'Lagoon beach',
    activities: 'Wading, swimming, nature photography',
    highlight: 'Shallow lagoon water and pink-tinted sand.',
    description: 'A shallow lagoon and beach area on Crete.',
    lat: 35.2710,
    lng: 23.5410,
    image: 'assets/zone19.jpg'
  },
  {
    id: 'seven-mile',
    name: 'Seven Mile Beach',
    country: 'Cayman Islands',
    location: 'Grand Cayman',
    zone: 'Americas',
    season: 'December–April',
    type: 'Caribbean beach',
    activities: 'Snorkelling, swimming, paddleboarding',
    highlight: 'A long stretch of soft sand and clear water.',
    description: 'A popular Grand Cayman shoreline with broad coastal views.',
    lat: 19.3133,
    lng: -81.2546,
    image: 'assets/zone20.jpg'
  },
  {
    id: 'bavaro',
    name: 'Bavaro Beach',
    country: 'Dominican Republic',
    location: 'Punta Cana',
    zone: 'Americas',
    season: 'December–April',
    type: 'Tropical beach',
    activities: 'Swimming, sailing, snorkelling',
    highlight: 'Palm-lined sand and Caribbean water.',
    description: 'A long palm-fringed shoreline in the Punta Cana area.',
    lat: 18.6650,
    lng: -68.4000,
    image: 'assets/zone21.jpg'
  },
  {
    id: 'pasir-timbul',
    name: 'Pasir Timbul',
    country: 'Indonesia',
    location: 'Raja Ampat, West Papua',
    zone: 'Asia',
    season: 'October–April',
    type: 'Sandbar',
    activities: 'Boat trips, photography, swimming in safe conditions',
    highlight: 'A small white sandbar appearing with the tides.',
    description: 'A scenic sandbar in Raja Ampat. Its appearance depends on tides.',
    lat: -0.5000,
    lng: 130.5000,
    image: 'assets/zone22.jpg'
  },
  {
    id: 'agonda',
    name: 'Agonda Beach',
    country: 'India',
    location: 'Goa',
    zone: 'Indian Ocean',
    season: 'November–February',
    type: 'Coastal beach',
    activities: 'Walking, swimming where safe, local sightseeing',
    highlight: 'A quieter coastal escape in Goa.',
    description: 'A Goa coastal destination. Check local access and sea conditions.',
    lat: 15.2993,
    lng: 73.9100,
    image: 'assets/zone23.jpg'
  },
  {
    id: 'hawkes',
    name: 'Hawke’s Bay Beach',
    country: 'Pakistan',
    location: 'Karachi, Sindh',
    zone: 'Asia',
    season: 'October–March',
    type: 'Natural sandy beach',
    activities: 'Coastal views, picnics, photography',
    highlight: 'A natural coastline west of Karachi.',
    description: 'A coastal area near Karachi. Check local advisories and swimming safety.',
    lat: 24.8500,
    lng: 66.8500,
    image: 'assets/zone24.jpg'
  },
  {
    id: 'Turtle',
    name: 'Turtle Beach',
    country: 'Pakistan',
    location: 'Karachi, Sindh',
    zone: 'Asia',
    season: 'October–March',
    type: 'Natural sandy beach',
    activities: 'Coastal views, picnics, photography',
    highlight: 'A natural coastline west of Karachi.',
    description: 'A coastal area near Karachi. Check local advisories and swimming safety.',
    lat: 24.8500,
    lng: 66.8500,
    image: 'assets/gallery9.jpg'
  },
  {
    id: 'Manora',
    name: 'Manora Beach',
    country: 'Pakistan',
    location: 'Karachi, Sindh',
    zone: 'Asia',
    season: 'October–March',
    type: 'Natural sandy beach',
    activities: 'Coastal views, picnics, photography',
    highlight: 'A natural coastline west of Karachi.',
    description: 'A coastal area near Karachi. Check local advisories and swimming safety.',
    lat: 24.8500,
    lng: 66.8500,
    image: 'assets/gallery1.jpg'
  }
];


// HTML ELEMENTS
const beachCards = document.getElementById('beachCards');
const beachSearch = document.getElementById('beachSearch');
const zoneButtons = [...document.querySelectorAll('.zone-filter')];
const favouritesPanel = document.getElementById('favouritesPanel');
const showFavouritesBtn = document.getElementById('showFavourites');

// SETTINGS
const PAGE_SIZE = 6;
let activeZone = 'All';
let searchTerm = '';
let favouritesOnly = false;
let visibleCount = PAGE_SIZE;
let selectedCompare = [];
let mapInstance = null;
let toastTimer;

// LOCAL STORAGE
const safeRead = (key, fallback = []) => {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return Array.isArray(value) ? value : fallback;
  } catch {
    return fallback;
  }
};

const saveList = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    showToast('Browser storage is unavailable.');
  }
};

let favourites = safeRead('blueHeavenFavourites');

// TOAST MESSAGE
function showToast(message) {
  const toast = document.getElementById('toastMessage');
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add('visible');

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 2600);
}

const totalEl = document.getElementById('totalBeaches');
if (totalEl) totalEl.textContent = beaches.length;

// small counters (favourites + compare)
function updateCounts() {
  const favCount = document.getElementById('favouriteCount');
  if (favCount) favCount.textContent = favourites.length;

  const compareCount = document.getElementById('compareCount');
  if (compareCount) compareCount.textContent = selectedCompare.length;
}

// FILTER BEACHES
function filteredBeaches() {
  return beaches.filter(beach => {
    const zoneMatch = activeZone === 'All' || beach.zone === activeZone;

    const haystack =
      `${beach.name} ${beach.country} ${beach.location} ${beach.zone} ${beach.activities} ${beach.type}`
      .toLowerCase();

    return zoneMatch &&
      haystack.includes(searchTerm) &&
      (!favouritesOnly || favourites.includes(beach.id));
  });
}

// BEACH CARD DESIGN
function beachCardMarkup(beach) {
  const saved = favourites.includes(beach.id);
  const compared = selectedCompare.includes(beach.id);

  return `
    <div class="col-md-6 col-lg-4 beach-item">
      <article class="beach-card enhanced-beach-card">

        <div class="beach-image-wrap">
          <img src="${beach.image || ''}"
            alt="${beach.name}, ${beach.country}" loading="lazy" decoding="async">

          <span class="beach-zone-tag">${beach.zone.toUpperCase()}</span>

          <button class="favourite-button ${saved ? 'is-saved' : ''}"
            type="button"
            data-favourite="${beach.id}"
            aria-label="${saved ? 'Remove' : 'Add'} ${beach.name} ${saved ? 'from' : 'to'} favourites"
            aria-pressed="${saved}">
            ${saved ? '♥' : '♡'}
          </button>
        </div>

        <div class="beach-info">
          <span>${beach.type.toUpperCase()}</span>
          <h3>${beach.name}</h3>
          <p>${beach.location}, ${beach.country}</p>

          <div class="beach-card-actions">
            <button class="details-button" type="button" data-details="${beach.id}">
              View Details ↗
            </button>

            <label class="compare-check">
              <input type="checkbox" data-compare="${beach.id}"
                ${compared ? 'checked' : ''}
                ${selectedCompare.length >= 3 && !compared ? 'disabled' : ''}>
              Compare
            </label>
          </div>
        </div>
      </article>
    </div>
  `;
}

// DISPLAY BEACHES
function renderBeaches() {
  if (!beachCards) return;

  const matches = filteredBeaches();
  const shown = matches.slice(0, visibleCount);

  beachCards.innerHTML = shown.length ?
    shown.map(beachCardMarkup).join('') :
    `
      <div class="col-12">
        <div class="empty-state">
          <span>⌕</span>
          <h3>No beaches found</h3>
          <p>Try another beach name or clear your filters.</p>
          <button class="btn btn-deep rounded-pill" type="button" id="emptyReset">
            Clear filters
          </button>
        </div>
      </div>
    `;

  const summary = document.getElementById('resultsSummary');
  if (summary) {
    summary.textContent =
      `Showing ${shown.length} of ${matches.length} ${matches.length === beaches.length ? '' : 'matching '}beaches`;
  }

  const more = document.getElementById('showMoreBeaches');
  if (more) {
    const remaining = Math.max(matches.length - visibleCount, 0);
    more.hidden = remaining === 0;
    more.textContent = `Show More Beaches (${remaining} remaining) ↓`;
  }

  updateCounts();

  document.getElementById('emptyReset')
    ?.addEventListener('click', resetBeachFilters);
}

// My Favourites toggle (on/off) aur panel + button sync
function setFavouritesMode(on) {
  favouritesOnly = on;

  if (showFavouritesBtn) {
    showFavouritesBtn.classList.toggle('active', on);
    showFavouritesBtn.setAttribute('aria-pressed', String(on));
  }

  if (favouritesPanel) {
    favouritesPanel.hidden = !on;
    if (on) renderFavourites();
  }
}

function setActiveZoneButton(zone) {
  zoneButtons.forEach(btn => {
    const active = btn.dataset.zone === zone;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}

// RESET FILTERS
function resetBeachFilters() {
  activeZone = 'All';
  searchTerm = '';
  visibleCount = PAGE_SIZE;

  if (beachSearch) beachSearch.value = '';

  setActiveZoneButton('All');
  setFavouritesMode(false);
  renderBeaches();
}

// ZONE FILTER BUTTONS
zoneButtons.forEach(button => {
  button.addEventListener('click', () => {
    activeZone = button.dataset.zone;
    visibleCount = PAGE_SIZE;
    setActiveZoneButton(activeZone);
    setFavouritesMode(false);
    renderBeaches();
  });
});

// SEARCH (PERF: wait 150ms after typing stops)
let searchTimer;
beachSearch?.addEventListener('input', () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => {
    searchTerm = beachSearch.value.trim().toLowerCase();
    visibleCount = PAGE_SIZE;
    setFavouritesMode(false);
    renderBeaches();
  }, 150);
});

// CLEAR SEARCH
document.getElementById('clearSearch')?.addEventListener('click', () => {
  clearTimeout(searchTimer);
  if (beachSearch) beachSearch.value = '';
  searchTerm = '';
  visibleCount = PAGE_SIZE;
  renderBeaches();
  beachSearch?.focus();
});

// RESET FILTER BUTTON
document.getElementById('resetBeachFilters')
  ?.addEventListener('click', resetBeachFilters);

// SHOW MORE
document.getElementById('showMoreBeaches')
  ?.addEventListener('click', () => {
    visibleCount += PAGE_SIZE;
    renderBeaches();
  });

// =====================================================
// MY FAVOURITE BEACHES
// =====================================================

function syncFavouriteButtons(id) {
  const beach = beaches.find(b => b.id === id);
  const saved = favourites.includes(id);

  document.querySelectorAll(`.beach-card [data-favourite="${id}"]`).forEach(btn => {
    btn.classList.toggle('is-saved', saved);
    btn.textContent = saved ? '♥' : '♡';
    btn.setAttribute('aria-pressed', String(saved));
    if (beach) {
      btn.setAttribute('aria-label',
        `${saved ? 'Remove' : 'Add'} ${beach.name} ${saved ? 'from' : 'to'} favourites`);
    }
  });
}

function toggleFavourite(id) {
  favourites = favourites.includes(id) ?
    favourites.filter(item => item !== id) : [...favourites, id];

  saveList('blueHeavenFavourites', favourites);

  if (favouritesOnly) {
    renderBeaches();
  } else {
    syncFavouriteButtons(id);
    updateCounts();
  }
  renderFavourites();

  showToast(
    favourites.includes(id) ?
    'Added to My Favourites' :
    'Removed from My Favourites'
  );
}

// OPEN / CLOSE FAVOURITES (toggle)
showFavouritesBtn?.addEventListener('click', () => {
  if (favouritesOnly) {
    setFavouritesMode(false);
    renderBeaches();
    return;
  }

  activeZone = 'All';
  searchTerm = '';
  if (beachSearch) beachSearch.value = '';
  visibleCount = PAGE_SIZE;
  setActiveZoneButton('All');

  setFavouritesMode(true);
  renderBeaches();

  favouritesPanel?.scrollIntoView({
    behavior: 'smooth',
    block: 'nearest'
  });
});

document.getElementById('closeFavourites')
  ?.addEventListener('click', () => {
    setFavouritesMode(false);
    renderBeaches();
  });

// DISPLAY FAVOURITES
function renderFavourites() {
  const list = document.getElementById('favouritesList');
  if (!list) return;

  const items = beaches.filter(b => favourites.includes(b.id));

  list.innerHTML = items.length ?
    items.map(b => `
      <div class="favourite-row">
        <img src="${b.image || ''}" alt="${b.name}" loading="lazy" decoding="async">

        <div>
          <strong>${b.name}</strong>
          <span>${b.location}, ${b.country}</span>
        </div>

        <button type="button" data-details="${b.id}">Details</button>

        <button type="button" data-favourite="${b.id}" aria-label="Remove ${b.name}">♥</button>
      </div>
    `).join('') :
    `
      <p class="empty-note">
        You have not saved any beaches yet.
        Tap the heart on a beach card to add one.
      </p>
    `;
}

// =====================================================
// BEACH DETAILS POPUP
// =====================================================

const beachModalElement = document.getElementById('beachModal');

const beachModal = beachModalElement && window.bootstrap ?
  new bootstrap.Modal(beachModalElement) :
  null;

function openBeachDetails(id) {
  const beach = beaches.find(b => b.id === id);
  if (!beach) return;

  const body = document.getElementById('beachModalBody');
  if (!body) return;

  body.innerHTML = `
    <img class="modal-beach-image" src="${beach.image || ''}" alt="${beach.name}" decoding="async">

    <span class="eyebrow">${beach.zone.toUpperCase()} · ${beach.country.toUpperCase()}</span>

    <h2 id="beachModalTitle">${beach.name}</h2>

    <p class="modal-location">⌖ ${beach.location}, ${beach.country}</p>

    <p>${beach.description}</p>

    <div class="detail-facts">
      <div><span>BEST VISITING SEASON</span><strong>${beach.season}</strong></div>
      <div><span>BEACH TYPE</span><strong>${beach.type}</strong></div>
      <div><span>HIGHLIGHTS</span><strong>${beach.highlight}</strong></div>
      <div><span>ACTIVITIES</span><strong>${beach.activities}</strong></div>
    </div>

    <div class="modal-actions">
      <button type="button" class="btn btn-deep rounded-pill" data-favourite="${beach.id}">
        ${favourites.includes(beach.id) ? '♥ Saved to Favourites' : '♡ Save to Favourites'}
      </button>

      <a class="btn btn-outline-deep rounded-pill"
        href="https://www.openstreetmap.org/?mlat=${beach.lat}&mlon=${beach.lng}#map=12/${beach.lat}/${beach.lng}"
        target="_blank" rel="noopener noreferrer">
        Open Map ↗
      </a>
    </div>
  `;

  beachModal?.show();
}

// =====================================================
// COMPARE BEACHES
// =====================================================
function syncCompareControls() {
  document.querySelectorAll('[data-compare]').forEach(box => {
    const on = selectedCompare.includes(box.dataset.compare);
    box.checked = on;
    box.disabled = selectedCompare.length >= 3 && !on;
  });
  updateCounts();
}

function toggleCompare(id, checked) {
  if (checked) {
    if (selectedCompare.length >= 3) {
      showToast('You can compare up to 3 beaches.');
      syncCompareControls();
      return;
    }
    if (!selectedCompare.includes(id)) selectedCompare.push(id);
  } else {
    selectedCompare = selectedCompare.filter(item => item !== id);
  }

  syncCompareControls();
  renderComparison();
}

// DISPLAY COMPARISON AS A VISUAL CHART 
const beachScores = {
  'trunk-bay':     { beauty: 94, swimming: 95, adventure: 78, peace: 82, photo: 92 },
  'cathedral-cove':{ beauty: 93, swimming: 82, adventure: 80, peace: 88, photo: 95 },
  'railay':        { beauty: 95, swimming: 88, adventure: 92, peace: 76, photo: 96 },
  'navagio':       { beauty: 97, swimming: 78, adventure: 72, peace: 80, photo: 99 },
  'clifton':       { beauty: 72, swimming: 64, adventure: 70, peace: 58, photo: 84 },
  'maya-bay':      { beauty: 98, swimming: 80, adventure: 74, peace: 82, photo: 99 },
  'grace-bay':     { beauty: 94, swimming: 96, adventure: 68, peace: 90, photo: 92 },
  'waikiki':       { beauty: 82, swimming: 88, adventure: 90, peace: 50, photo: 86 },
  'bondi':         { beauty: 85, swimming: 90, adventure: 94, peace: 55, photo: 88 },
  'whitehaven':    { beauty: 99, swimming: 92, adventure: 70, peace: 95, photo: 98 },
  'anse-lazio':    { beauty: 96, swimming: 93, adventure: 72, peace: 91, photo: 95 },
  'nacpan':        { beauty: 90, swimming: 89, adventure: 66, peace: 93, photo: 90 },
  'copacabana':    { beauty: 84, swimming: 82, adventure: 88, peace: 48, photo: 87 },
  'ipanema':       { beauty: 86, swimming: 84, adventure: 90, peace: 52, photo: 89 },
  'ses-illetes':   { beauty: 95, swimming: 94, adventure: 64, peace: 89, photo: 93 },
  'la-concha':     { beauty: 88, swimming: 90, adventure: 74, peace: 70, photo: 88 },
  'kelingking':    { beauty: 97, swimming: 55, adventure: 86, peace: 78, photo: 99 },
  'pink-beach':    { beauty: 94, swimming: 90, adventure: 82, peace: 85, photo: 96 },
  'elafonissi':    { beauty: 93, swimming: 91, adventure: 62, peace: 88, photo: 94 },
  'seven-mile':    { beauty: 92, swimming: 94, adventure: 76, peace: 84, photo: 90 },
  'bavaro':        { beauty: 91, swimming: 92, adventure: 78, peace: 80, photo: 89 },
  'pasir-timbul':  { beauty: 95, swimming: 84, adventure: 80, peace: 94, photo: 97 },
  'agonda':        { beauty: 84, swimming: 78, adventure: 64, peace: 92, photo: 85 },
  'hawkes':        { beauty: 80, swimming: 62, adventure: 66, peace: 86, photo: 88 }
};

const compareColors = ['#0F4C5C', '#C6A15B', '#2A9D8F'];
const compareCategories = [
  ['beauty', '🌊 Beauty'],
  ['swimming', '🏊 Swimming'],
  ['adventure', '🧗 Adventure'],
  ['peace', '🧘 Peace'],
  ['photo', '📸 Photography']
];

function renderComparison() {
  const target = document.getElementById('comparisonContent');
  if (!target) return;

  const items = selectedCompare
    .map(id => beaches.find(b => b.id === id))
    .filter(Boolean);

  if (!items.length) {
    target.innerHTML = `
      <p class="empty-note">
        No beaches selected yet. Select two or three beaches to compare.
      </p>
    `;
    return;
  }

  const data = items.map((beach, i) => {
    const scores = beachScores[beach.id] ||
      { beauty: 80, swimming: 80, adventure: 80, peace: 80, photo: 80 };
    const total = Math.round(
      Object.values(scores).reduce((sum, n) => sum + n, 0) / 5
    );
    return { beach, scores, total, color: compareColors[i] };
  });

  const winner = [...data].sort((a, b) => b.total - a.total)[0];
  const bestFor = key =>
    [...data].sort((a, b) => b.scores[key] - a.scores[key])[0];

  target.innerHTML = `
    <div class="compare-chart">

      <div class="compare-cards">
        ${data.map(d => `
          <article class="compare-card ${d === winner && data.length > 1 ? 'is-winner' : ''}"
                   style="--c:${d.color}">
            ${d === winner && data.length > 1 ? '<span class="winner-badge">🏆 Winner</span>' : ''}
            <button type="button" class="compare-remove" data-remove-compare="${d.beach.id}"
                    aria-label="Remove ${d.beach.name}">×</button>
            <img src="${d.beach.image}" alt="${d.beach.name}"
                 onerror="this.src='${FALLBACK_IMG}'">
            <h4>${d.beach.name}</h4>
            <p>${d.beach.country} · ${d.beach.season}</p>
            <div class="compare-total"><strong>${d.total}</strong><span>/100</span></div>
          </article>
        `).join('')}
      </div>

      ${data.length < 2 ? `
        <p class="empty-note">Select one more beach to see the chart and my final opinion.</p>
      ` : `
        ${compareCategories.map(([key, label]) => `
          <div class="chart-row">
            <h5>${label}</h5>
            ${data.map(d => `
              <div class="bar-line">
                <span class="bar-name">${d.beach.name}</span>
                <div class="bar-track">
                  <div class="bar-fill" style="--w:${d.scores[key]}%;background:${d.color}"></div>
                </div>
                <b>${d.scores[key]}</b>
              </div>
            `).join('')}
          </div>
        `).join('')}

        <div class="my-opinion">
          <h4>💭 My Opinion</h4>
          <p>If I had to choose just <strong>one beach</strong>, my vote would go to
             <strong>${winner.beach.name}</strong> (${winner.total}/100).
             Overall, it is the most balanced choice, especially for
             ${winner.beach.highlight.charAt(0).toLowerCase() + winner.beach.highlight.slice(1)}</p>
          <ul>
            <li>🏊 Best for swimming: <strong>${bestFor('swimming').beach.name}</strong></li>
            <li>🧗 Best for adventure: <strong>${bestFor('adventure').beach.name}</strong></li>
            <li>🧘 Best for peace and quiet: <strong>${bestFor('peace').beach.name}</strong></li>
            <li>📸 Best for photos: <strong>${bestFor('photo').beach.name}</strong></li>
          </ul>
        </div>
      `}

      <button class="text-button clear-compare" id="clearCompare" type="button">
        Clear comparison
      </button>
    </div>
  `;
}

// OPEN / CLOSE COMPARISON PANEL
function openCompare() {
  const backdrop = document.getElementById('compareBackdrop');
  const drawer = document.getElementById('compareDrawer');
  if (!backdrop || !drawer) return;

  backdrop.hidden = false;
  drawer.classList.add('open');
  drawer.setAttribute('aria-hidden', 'false');

  renderComparison();
}

function closeCompare() {
  const backdrop = document.getElementById('compareBackdrop');
  const drawer = document.getElementById('compareDrawer');
  if (!backdrop || !drawer) return;

  drawer.classList.remove('open');
  drawer.setAttribute('aria-hidden', 'true');
  backdrop.hidden = true;
}

document.getElementById('showCompare')?.addEventListener('click', openCompare);
document.getElementById('closeCompare')?.addEventListener('click', closeCompare);
document.getElementById('compareBackdrop')?.addEventListener('click', closeCompare);

// =====================================================
// GALLERY LIGHTBOX 
// =====================================================


const galleryAlbums = {
  'sea-sand': [{
      src: 'assets/gallery1.jpg',
      caption: 'Sandy beach and blue sea'
    },

    {
      src: 'assets/sea-sand-2.jpg',
      caption: 'Golden sand and clear water'
    },

    {
      src: 'assets/sea-sand-3.jpg',
      caption: 'Quiet morning shore'
    },

    {
      src: 'assets/sea-sand-4.jpg',
      caption: 'Footprints in the sand'
    }
  ],

  'coastal-escape': [{
      src: 'assets/gallery2.jpg',
      caption: 'Coastal town by the bay'
    },
    {
      src: 'assets/coastal-escape.jpg',
      caption: 'Sunset on the coast'
    },
    {
      src: 'assets/coastal-escape2.jpg',
      caption: 'Harbour view'
    },
    {
      src: 'assets/coastal-escape3.jpg',
      caption: 'Seaside walk'
    }
  ],
  'coastal-views': [{
      src: 'assets/gallery3.jpg',
      caption: 'Shallow turquoise water'
    },
    {
      src: 'assets/coastal-views.jpg',
      caption: 'Cliffs above the sea'
    },
    {
      src: 'assets/coastal-views2.jpg',
      caption: 'Green hills by the coast'
    },
    {
      src: 'assets/coastal-views3.jpg',
      caption: 'Viewpoint over the bay'
    }
  ],
  'island-life': [{
      src: 'assets/gallery4.jpg',
      caption: 'Waves meeting the shore'
    },
    {
      src: 'assets/island-life-2.jpg',
      caption: 'Palm trees and white sand'
    },
    {
      src: 'assets/island-life-3.jpg',
      caption: 'Tropical island bay'
    },
    {
      src: 'assets/island-life-4.jpg',
      caption: 'Clear lagoon'
    }
  ],
  'open-sea': [{
      src: 'assets/gallery5.jpg',
      caption: 'Turquoise lagoon and palms'
    },
    {
      src: 'assets/open-sea-2.jpg',
      caption: 'Rolling ocean waves'
    },
    {
      src: 'assets/open-sea-3.jpg',
      caption: 'Endless blue horizon'
    },
    {
      src: 'assets/open-sea-4.jpg',
      caption: 'Waves at sunrise'
    }
  ],
  'coastal-towns': [{
      src: 'assets/gallery6.jpg',
      caption: 'Evening on the shore'
    },
    {
      src: 'assets/coastal-towns-2.jpg',
      caption: 'Colourful seaside houses'
    },
    {
      src: 'assets/coastal-towns-3.jpg',
      caption: 'Old harbour town'
    },
    {
      src: 'assets/coastal-towns-4.jpg',
      caption: 'Narrow streets by the sea'
    }
  ],
  'nature': [{
      src: 'assets/gallery7.jpg',
      caption: 'Palms and granite rocks'
    },
    {
      src: 'assets/nature-2.jpg',
      caption: 'Mountains meeting the sea'
    },
    {
      src: 'assets/nature-3.jpg',
      caption: 'Forest by the coast'
    },
    {
      src: 'assets/nature-4.jpg',
      caption: 'Hidden cove'
    }
  ],
  'ocean-life': [{
      src: 'assets/gallery8.jpg',
      caption: 'Limestone cliffs and boats'
    },
    {
      src: 'assets/ocean-life-2.jpg',
      caption: 'Soft blue waves'
    },
    {
      src: 'assets/ocean-life-3.jpg',
      caption: 'Sea foam on the sand'
    },
    {
      src: 'assets/ocean-life-4.jpg',
      caption: 'Calm morning tide'
    }
  ]
};

const galleryButtons = [...document.querySelectorAll('.gallery-preview-card')];
const lightboxEl = document.getElementById('galleryLightbox');

let currentAlbum = [];
let galleryIndex = 0;
let lastFocusedBeforeLightbox = null;

function showGalleryImage(index) {
  if (!currentAlbum.length) return;

  galleryIndex = (index + currentAlbum.length) % currentAlbum.length;
  const item = currentAlbum[galleryIndex];

  const image = document.getElementById('lightboxImage');
  const caption = document.getElementById('lightboxCaption');

  if (image) {
    image.dataset.fallback = '';
    image.src = item.src;
    image.alt = item.caption;
  }

  if (caption) {
    caption.textContent = `${item.caption}  (${galleryIndex + 1} / ${currentAlbum.length})`;
  }
}

function openLightbox(albumKey, startIndex = 0) {
  const album = galleryAlbums[albumKey];
  if (!lightboxEl || !album || !album.length) return;

  currentAlbum = album;
  lastFocusedBeforeLightbox = document.activeElement;

  showGalleryImage(startIndex);
  lightboxEl.hidden = false;
  document.body.classList.add('lightbox-open');

  document.getElementById('lightboxClose')?.focus();
}

function closeLightbox() {
  if (!lightboxEl || lightboxEl.hidden) return;

  lightboxEl.hidden = true;
  document.body.classList.remove('lightbox-open');

  if (lastFocusedBeforeLightbox && document.contains(lastFocusedBeforeLightbox)) {
    lastFocusedBeforeLightbox.focus();
  }
  lastFocusedBeforeLightbox = null;
}


galleryButtons.forEach(button => {
  button.addEventListener('click', () => openLightbox(button.dataset.album));
});

document.getElementById('lightboxClose')?.addEventListener('click', closeLightbox);
document.getElementById('lightboxPrev')?.addEventListener('click', () => showGalleryImage(galleryIndex - 1));
document.getElementById('lightboxNext')?.addEventListener('click', () => showGalleryImage(galleryIndex + 1));

lightboxEl?.addEventListener('click', event => {
  if (event.target === lightboxEl) closeLightbox();
});

// =====================================================
// INTERACTIVE BEACH MAP
// =====================================================

function initBeachMap() {
  if (mapInstance) return;

  const mapElement = document.getElementById('beachMap');
  if (!mapElement || typeof L === 'undefined') return;

  mapInstance = L.map(mapElement, {
    scrollWheelZoom: false
  }).setView([15, 10], 2);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 18
  }).addTo(mapInstance);

  beaches.forEach(beach => {
    if (!Number.isFinite(beach.lat) || !Number.isFinite(beach.lng)) return;

    const marker = L.marker([beach.lat, beach.lng]).addTo(mapInstance);

    marker.bindPopup(`
      <strong>${beach.name}</strong><br>
      ${beach.country}<br>
      <button class="map-details-button" type="button" data-map-details="${beach.id}">
        View beach details
      </button>
    `);

    marker.on('popupopen', () => {
      const button = document.querySelector(`[data-map-details="${beach.id}"]`);
      button?.addEventListener('click', () => openBeachDetails(beach.id), {
        once: true
      });
    });
  });

  setTimeout(() => mapInstance.invalidateSize(), 250);
}

// =====================================================
// NAVBAR
// =====================================================

const nav = document.querySelector('.site-nav');
const navLinks = [...document.querySelectorAll('.site-nav .nav-link')];

const backTop = document.getElementById('backToTop');
let scrollTicking = false;
let navScrolled = null;
let topVisible = null;

function onScroll() {
  if (scrollTicking) return;
  scrollTicking = true;

  requestAnimationFrame(() => {
    const y = window.scrollY;

    // PERF: class tabhi badlo jab state sach mein badle
    const scrolled = y > 40;
    if (scrolled !== navScrolled) {
      navScrolled = scrolled;
      nav?.classList.toggle('scrolled', scrolled);
    }

    const showTop = y > 500;
    if (showTop !== topVisible) {
      topVisible = showTop;
      backTop?.classList.toggle('visible', showTop);
    }

    scrollTicking = false;
  });
}

window.addEventListener('scroll', onScroll, {
  passive: true
});
onScroll();

backTop?.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navLinks.forEach(item => item.classList.remove('active'));
    link.classList.add('active');

    const menu = document.getElementById('mainNav');
    if (menu && menu.classList.contains('show') && window.bootstrap) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});


const sections = [...document.querySelectorAll('header[id], section[id]')];

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      const active = navLinks.find(link =>
        link.getAttribute('href') === `#${entry.target.id}`
      );

      if (active) {
        navLinks.forEach(link => link.classList.toggle('active', link === active));
      }
    });
  }, {
    rootMargin: '-30% 0px -60% 0px'
  });

  sections.forEach(section => observer.observe(section));
}

// =====================================================
// FORM VALIDATION (feedback + query)
// =====================================================


const NAME_RE = /^\p{L}[\p{L}\p{M}\s.'’-]*$/u;
const EMAIL_RE = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)*\.[A-Za-z]{2,}$/;

function nameRule(raw) {
  const v = raw.replace(/\s+/g, ' ').trim();
  if (!v) return 'Please enter your name.';
  if (v.length < 2) return 'Name must be at least 2 characters.';
  if (v.length > 60) return 'Name must be 60 characters or fewer.';
  if (!NAME_RE.test(v)) return 'Your name can only contain letters. Numbers and symbols are not allowed (spaces, . \' and - are fine).';
  return '';
}

function emailRule(raw) {
  const v = raw.trim();
  if (!v) return 'Please enter your email address.';
  if (v.length > 254) return 'Email address is too long.';
  const local = v.split('@')[0];
  if (/\s/.test(v) || !EMAIL_RE.test(v) || v.includes('..') ||
    local.startsWith('.') || local.endsWith('.')) {
    return 'Enter a valid email, like name@example.com.';
  }
  return '';
}

function textRule(label, min, max) {
  return raw => {
    const v = raw.trim();
    if (!v) return `Please write your ${label}.`;
    if (v.length < min) return `Please write at least ${min} characters (${v.length}/${min}).`;
    if (v.length > max) return `Please keep it under ${max} characters.`;
    if (!/[\p{L}\p{N}]/u.test(v)) return 'Please use real words, not only symbols.';
    if (new Set(v.toLowerCase().replace(/\s/g, '')).size < 3) return 'Please write a meaningful message.';
    return '';
  };
}

const FIELD_RULES = {
  feedbackName: nameRule,
  queryName: nameRule,
  feedbackEmail: emailRule,
  queryEmail: emailRule,
  feedbackRating: v => (v ? '' : 'Please choose a rating.'),
  feedbackMessage: textRule('feedback', 10, 1000),
  querySubject: textRule('subject', 3, 100),
  queryMessage: textRule('question', 10, 1500)
};

const POPUP_FIELDS = ['feedbackName', 'queryName'];
const isPopupField = field => POPUP_FIELDS.includes(field.id);

function validateField(field, touched = true) {
  const rule = FIELD_RULES[field.id];
  if (!rule) return true;

  const message = rule(field.value);
  const errorEl = document.getElementById(`${field.id}Error`);
  const showInline = !isPopupField(field) && touched && !!message;

  field.classList.toggle('is-invalid', touched && !!message);
  field.classList.toggle('is-valid', touched && !message && field.value.trim() !== '');
  field.setAttribute('aria-invalid', touched && message ? 'true' : 'false');

  if (errorEl) {
    errorEl.textContent = showInline ? message : '';
    errorEl.hidden = !showInline;
  }
  return !message;
}

function ensureValidationModal() {
  let el = document.getElementById('validationModal');
  if (el) return el;

  el = document.createElement('div');
  el.className = 'modal fade';
  el.id = 'validationModal';
  el.tabIndex = -1;
  el.setAttribute('aria-labelledby', 'validationTitle');
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = `
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content popup-card">
        <div class="popup-icon popup-icon-error">!</div>
        <h3 id="validationTitle">Please check your name</h3>
        <p id="validationText"></p>
        <div class="popup-actions">
          <button type="button" class="btn btn-deep rounded-pill" data-bs-dismiss="modal">Okay, I will fix it</button>
        </div>
      </div>
    </div>`;
  document.body.appendChild(el);
  return el;
}

function showValidationPopup(title, message, field) {
  if (!window.bootstrap) {
    alert(message); 
    field?.focus();
    return;
  }

  const el = ensureValidationModal();
  el.querySelector('#validationTitle').textContent = title;
  el.querySelector('#validationText').textContent = message;

  // popup band hone par wapas usi field par le jao
  el.addEventListener('hidden.bs.modal', () => field?.focus(), {
    once: true
  });
  bootstrap.Modal.getOrCreateInstance(el).show();
}

function updateCharCount(field) {
  const counter = document.getElementById(`${field.id}Count`);
  if (!counter) return;
  const max = Number(field.getAttribute('maxlength')) || 0;
  const len = field.value.length;
  counter.textContent = `${len} / ${max}`;
  counter.classList.toggle('is-near', max && len >= max * 0.9);
}

function setupFormValidation(form) {
  form.setAttribute('novalidate', '');

  const fields = [...form.querySelectorAll('input, select, textarea')]
    .filter(f => FIELD_RULES[f.id]);

  fields.forEach(field => {
    // helpful keyboard / autofill hints
    if (field.type === 'email') {
      field.setAttribute('autocomplete', 'email');
      field.setAttribute('inputmode', 'email');
      field.setAttribute('autocapitalize', 'none');
      field.setAttribute('spellcheck', 'false');
    }
    if (field.name === 'name') field.setAttribute('autocomplete', 'name');

    const errorEl = document.createElement('small');
    errorEl.className = 'field-error';
    errorEl.id = `${field.id}Error`;
    errorEl.hidden = true;
    field.setAttribute('aria-describedby', errorEl.id);
    field.insertAdjacentElement('afterend', errorEl);

    // character counter for long text boxes
    if (field.tagName === 'TEXTAREA') {
      const counter = document.createElement('small');
      counter.className = 'char-count';
      counter.id = `${field.id}Count`;
      counter.setAttribute('aria-hidden', 'true');
      field.insertAdjacentElement('afterend', counter);
      updateCharCount(field);
    }

    let touched = false;

    field.addEventListener('blur', () => {
      if (isPopupField(field)) return; // naam submit par check hota hai
      touched = true;
      validateField(field);
    });

    field.addEventListener('input', () => {
      updateCharCount(field);
      if (isPopupField(field)) {
        // sirf laal border hatao jab galti theek ho jaye
        if (field.classList.contains('is-invalid')) validateField(field);
        return;
      }
      if (touched || field.classList.contains('is-invalid')) validateField(field);
    });

    field.addEventListener('change', () => {
      if (isPopupField(field)) return;
      touched = true;
      validateField(field);
    });

    field._markTouched = () => {
      touched = true;
    };
    field._resetTouched = () => {
      touched = false;
    };
  });
}

function validateForm(form) {
  let firstInvalid = null;
  let popup = null;

  form.querySelectorAll('input, select, textarea').forEach(field => {
    const rule = FIELD_RULES[field.id];
    if (!rule) return;

    field._markTouched?.();
    if (validateField(field)) return;

    if (!firstInvalid) firstInvalid = field;
    if (isPopupField(field) && !popup) {
      popup = {
        field,
        message: rule(field.value)
      };
    }
  });

  if (popup) {
    showValidationPopup('Please check your name', popup.message, popup.field);
    return false;
  }
  if (firstInvalid) {
    firstInvalid.focus();
    return false;
  }
  return true;
}

function resetFormValidation(form) {
  form.querySelectorAll('input, select, textarea').forEach(field => {
    if (!FIELD_RULES[field.id]) return;
    field._resetTouched?.();
    field.classList.remove('is-invalid', 'is-valid');
    field.setAttribute('aria-invalid', 'false');
    const errorEl = document.getElementById(`${field.id}Error`);
    if (errorEl) {
      errorEl.textContent = '';
      errorEl.hidden = true;
    }
    updateCharCount(field);
  });
}

// =====================================================
// FEEDBACK AND QUERY FORMS 
// =====================================================
function handleLocalForm(formId, statusId, storageKey, popupText) {
  const form = document.getElementById(formId);
  if (!form) return;

  setupFormValidation(form);

  const status = document.getElementById(statusId);
  let lastSubmit = 0;

  form.addEventListener('submit', event => {
    event.preventDefault();

    // double click / double Enter se do baar save na ho
    const now = Date.now();
    if (now - lastSubmit < 1500) return;

    if (!validateForm(form)) {
      if (status) {
        status.textContent = 'Please fix the highlighted fields and try again.';
        status.classList.add('is-error');
      }
      return;
    }
    lastSubmit = now;

 
    const entry = {
      submittedAt: new Date().toISOString()
    };
    new FormData(form).forEach((value, key) => {
      entry[key] = String(value).replace(/\s+/g, ' ').trim();
    });
    // message wali fields mein new-lines rehne do
    form.querySelectorAll('textarea').forEach(t => {
      entry[t.name] = t.value.replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim();
    });

    const existing = safeRead(storageKey);
    existing.push(entry);
    while (existing.length > 100) existing.shift(); // storage bharta na rahe
    saveList(storageKey, existing);

    if (status) {
      status.textContent = '';
      status.classList.remove('is-error');
    }

    // Thank you popup
    const firstName = (entry.name || '').split(' ')[0];
    document.getElementById('thankYouTitle').textContent =
      firstName ? `Thank you, ${firstName}!` : 'Thank you!';
    document.getElementById('thankYouText').textContent = popupText;
    bootstrap.Modal.getOrCreateInstance(document.getElementById('thankYouModal')).show();

    form.reset();
    resetFormValidation(form);
  });
}

handleLocalForm(
  'feedbackForm', 'feedbackMessageStatus', 'blueHeavenFeedback',
  'Thank you for your valuable feedback. It helps us make Blue Heaven better.'
);

handleLocalForm(
  'queryForm', 'queryMessageStatus', 'blueHeavenQueries',
  'Thank you for your query. We have received it and will look into it soon.'
);

// =====================================================
// GLOBAL CLICK EVENTS
// =====================================================

document.addEventListener('click', event => {

  // FAVOURITE BUTTON
  const favourite = event.target.closest('[data-favourite]');

  if (favourite) {
    const id = favourite.dataset.favourite;
    toggleFavourite(id);

    // modal ke andar wala button update karo
    if (beachModalElement?.classList.contains('show')) {
      const button = document.querySelector('#beachModalBody [data-favourite]');
      if (button) {
        button.textContent = favourites.includes(id) ?
          '♥ Saved to Favourites' :
          '♡ Save to Favourites';
      }
    }
    return;
  }

  // BEACH DETAILS BUTTON
  const details = event.target.closest('[data-details]');
  if (details) {
    openBeachDetails(details.dataset.details);
    return;
  }

  // REMOVE FROM COMPARISON
  const remove = event.target.closest('[data-remove-compare]');
  if (remove) {
    selectedCompare = selectedCompare.filter(id => id !== remove.dataset.removeCompare);
    syncCompareControls();
    renderComparison();
    return;
  }

  // CLEAR COMPARISON
  if (event.target.closest('#clearCompare')) {
    selectedCompare = [];
    syncCompareControls();
    renderComparison();
  }
});

// COMPARE CHECKBOX
document.addEventListener('change', event => {
  const checkbox = event.target.closest('[data-compare]');
  if (checkbox) toggleCompare(checkbox.dataset.compare, checkbox.checked);
});

// =====================================================
// KEYBOARD CONTROLS
// =====================================================

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    closeLightbox();
    closeCompare();
  }

  if (lightboxEl && !lightboxEl.hidden) {
    if (event.key === 'ArrowRight') showGalleryImage(galleryIndex + 1);
    if (event.key === 'ArrowLeft') showGalleryImage(galleryIndex - 1);
  }
});

// =====================================================
// INITIALIZE
// =====================================================

const yearElement = document.getElementById('year');
if (yearElement) yearElement.textContent = new Date().getFullYear();

renderBeaches();
renderFavourites();

// PERF: map ko tab load karo jab user uske qareeb pahunche
(function lazyMap() {
  const mapElement = document.getElementById('beachMap');
  if (!mapElement) return;

  if ('IntersectionObserver' in window) {
    const mapObserver = new IntersectionObserver((entries, obs) => {
      if (entries.some(e => e.isIntersecting)) {
        initBeachMap();
        obs.disconnect();
      }
    }, {
      rootMargin: '500px 0px'
    });
    mapObserver.observe(mapElement);
  } else {
    initBeachMap();
  }
})();

// =====================================================
// LOCATION PERMISSION 
// =====================================================

let userMarker = null;

function showLocationPopup() {
  try {
    if (localStorage.getItem('blueHeavenLocationAsked')) return;
  } catch {}

  const el = document.getElementById('locationModal');
  if (!el || !window.bootstrap) return;
  bootstrap.Modal.getOrCreateInstance(el).show();
}

function rememberLocationAnswer() {
  try {
    localStorage.setItem('blueHeavenLocationAsked', '1');
  } catch {}
}

function requestUserLocation() {
  if (!navigator.geolocation) {
    showToast('Your browser does not support location.');
    return;
  }

  navigator.geolocation.getCurrentPosition(
    pos => {
      const {
        latitude,
        longitude
      } = pos.coords;

      initBeachMap(); 

      if (mapInstance) {
        mapInstance.setView([latitude, longitude], 6);
        if (userMarker) userMarker.remove();
        userMarker = L.circleMarker([latitude, longitude], {
          radius: 9,
          color: '#fff',
          weight: 3,
          fillColor: '#2A9D8F',
          fillOpacity: 1
        }).addTo(mapInstance).bindPopup('You are here').openPopup();
      }
      showToast('Location enabled. Map updated.');
    },
    () => showToast('Location permission was denied.'), {
      enableHighAccuracy: false,
      timeout: 10000
    }
  );
}

document.getElementById('locationAllow')?.addEventListener('click', () => {
  rememberLocationAnswer();
  bootstrap.Modal.getInstance(document.getElementById('locationModal'))?.hide();
  requestUserLocation();
});

document.getElementById('locationDeny')?.addEventListener('click', () => {
  rememberLocationAnswer();
  bootstrap.Modal.getInstance(document.getElementById('locationModal'))?.hide();
});

function scheduleLocationPopup() {
  setTimeout(showLocationPopup, 1600);
}

if (window.__introDone) {
  scheduleLocationPopup();
} else {
  document.addEventListener('introDone', scheduleLocationPopup, {
    once: true
  });
}

// =====================================================
// HERO VIDEO
// =====================================================
(function () {
  const video = document.querySelector('.hero-video');
  if (!video) return;

  const small = window.matchMedia('(max-width: 767px)').matches;
  const saveData = navigator.connection && navigator.connection.saveData;

  if (small || saveData) {
    video.pause();
    video.removeAttribute('autoplay');
    video.querySelectorAll('source').forEach(s => s.remove());
    video.load();
    video.style.display = 'none';
    return;
  }

  // video tab load karo jab browser free ho, page pehle khul jaye
  const startVideo = () => {
    video.querySelectorAll('source[data-src]').forEach(s => {
      s.src = s.dataset.src;
      s.removeAttribute('data-src');
    });
    video.load();
    video.play().catch(() => {});
  };
  if ('requestIdleCallback' in window) requestIdleCallback(startVideo, { timeout: 2500 });
  else setTimeout(startVideo, 1200);

  if ('IntersectionObserver' in window) {
    let inView = true;

    const videoObserver = new IntersectionObserver(entries => {
      inView = entries[0].isIntersecting;
      if (inView && !document.hidden) video.play().catch(() => {});
      else video.pause();
    }, {
      threshold: 0.05
    });

    videoObserver.observe(video);

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) video.pause();
      else if (inView) video.play().catch(() => {});
    });
  }
})();

// =====================================================
// DARK / LIGHT MODE
// =====================================================
const themeToggle = document.getElementById('themeToggle');

function applyTheme(theme) {
  const root = document.documentElement;
  root.setAttribute('data-theme', theme);
  root.setAttribute('data-bs-theme', theme);

  if (themeToggle) {
    themeToggle.textContent = theme === 'dark' ? '☀' : '☾';
    themeToggle.setAttribute('aria-label',
      theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  }
}

applyTheme(document.documentElement.getAttribute('data-theme') || 'light');

themeToggle?.addEventListener('click', () => {
  const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  try {
    localStorage.setItem('blueHeavenTheme', next);
  } catch {}
});

/* =========================================
   BLUE HEAVEN - KEYBOARD SHORTCUTS
========================================= */

document.addEventListener("keydown", function (event) {

    const key = event.key.toLowerCase();

    // Check if user is typing
    const active = document.activeElement;

    const isTyping =
        active.tagName === "INPUT" ||
        active.tagName === "TEXTAREA" ||
        active.tagName === "SELECT" ||
        active.isContentEditable;

    // Ctrl + K = Focus beach search
    if (event.ctrlKey && key === "k") {
        event.preventDefault();

        const search = document.getElementById("beachSearch");

        if (search) {
            search.focus();
        }

        return;
    }

    // Don't run normal shortcuts while typing
    if (isTyping || event.ctrlKey || event.altKey || event.metaKey) {
        return;
    }

    // Section navigation shortcuts
    const shortcuts = {
        "h": "#home",
        "z": "#zones",
        "g": "#gallery",
        "m": "#map",
        "t": "#travel",
        "f": "#feedback",
        "q": "#queries",
        "a": "#about-details",
        "c": "#contact"
    };

    if (shortcuts[key]) {
        const section = document.querySelector(shortcuts[key]);

        if (section) {
            event.preventDefault();

            section.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    }

    // Escape = Close open popup or modal
    if (event.key === "Escape") {

        // Close gallery lightbox
        const lightbox = document.getElementById("galleryLightbox");

        if (lightbox && !lightbox.hidden) {
            const closeButton = document.getElementById("lightboxClose");

            if (closeButton) closeButton.click();
        }

        // Close Bootstrap modal
        const openModal = document.querySelector(".modal.show");

        if (openModal) {
            const closeButton = openModal.querySelector(".btn-close");

            if (closeButton) {
                closeButton.click();
            }
        }
    }

    // Home = Scroll to top
    if (event.key === "Home") {
        event.preventDefault();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }

    // End = Scroll to bottom
    if (event.key === "End") {
        event.preventDefault();

        window.scrollTo({
            top: document.documentElement.scrollHeight,
            behavior: "smooth"
        });
    }

    // Left Arrow = Previous gallery image
    if (event.key === "ArrowLeft") {

        const lightbox = document.getElementById("galleryLightbox");

        if (lightbox && !lightbox.hidden) {
            document.getElementById("lightboxPrev")?.click();
        }
    }

    // Right Arrow = Next gallery image
    if (event.key === "ArrowRight") {

        const lightbox = document.getElementById("galleryLightbox");

        if (lightbox && !lightbox.hidden) {
            document.getElementById("lightboxNext")?.click();
        }
    }

});
