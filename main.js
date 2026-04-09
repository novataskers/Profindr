/* =====================================================
   PROFINDR — Full Functional JS
   Cayman Islands Edition — 800+ Professionals
   Mobile-Optimized + Smart AI Agent
   ===================================================== */

// ---- Mistral API Config ----
const MISTRAL_API_KEY = 'qeY0I9pz8OdbbyOO0N1cUwiC6ecdZpO1';
const MISTRAL_API_URL = 'https://api.mistral.ai/v1/chat/completions';

// ---- Cayman Islands Locations ----
const caymanLocations = [
  { name:'George Town, Grand Cayman', lat:19.2866, lng:-81.3744 },
  { name:'West Bay, Grand Cayman', lat:19.3734, lng:-81.4079 },
  { name:'Bodden Town, Grand Cayman', lat:19.2808, lng:-81.2568 },
  { name:'East End, Grand Cayman', lat:19.3034, lng:-81.1094 },
  { name:'North Side, Grand Cayman', lat:19.3530, lng:-81.2017 },
  { name:'Savannah, Grand Cayman', lat:19.2955, lng:-81.3272 },
  { name:'Prospect, Grand Cayman', lat:19.2896, lng:-81.3394 },
  { name:'Red Bay, Grand Cayman', lat:19.2984, lng:-81.3567 },
  { name:'Seven Mile Beach, Grand Cayman', lat:19.3502, lng:-81.3932 },
  { name:'Camana Bay, Grand Cayman', lat:19.3331, lng:-81.3780 },
  { name:'South Sound, Grand Cayman', lat:19.2830, lng:-81.3650 },
  { name:'Newlands, Grand Cayman', lat:19.2910, lng:-81.3480 },
  { name:'Spotts, Grand Cayman', lat:19.2850, lng:-81.3100 },
  { name:'Breakers, Grand Cayman', lat:19.2790, lng:-81.2900 },
  { name:'Cayman Brac', lat:19.7170, lng:-79.8030 },
  { name:'Little Cayman', lat:19.6600, lng:-80.0560 },
  { name:'Rum Point, Grand Cayman', lat:19.3670, lng:-81.1700 },
  { name:'Frank Sound, Grand Cayman', lat:19.3100, lng:-81.2100 },
  { name:'Lower Valley, Grand Cayman', lat:19.2980, lng:-81.2400 },
  { name:'Snug Harbour, Grand Cayman', lat:19.3300, lng:-81.3900 },
];

// ---- Professional Generator (800 total — 100 per trade) ----
const professionals = (function() {
  const fn = [
    'Aaron','Adam','Adrian','Alex','Andrew','Anthony','Barry','Ben','Brandon','Brian',
    'Calvin','Cameron','Carl','Carlos','Charles','Chris','Clayton','Colin','Craig','Curtis',
    'Dale','Daniel','David','Dean','Dennis','Derek','Desmond','Donald','Douglas','Dwight',
    'Earl','Edward','Eric','Evan','Floyd','Frank','Gary','George','Gerald','Gordon',
    'Grant','Harold','Henry','Howard','Ivan','Jack','James','Jason','Jeffrey','Jerome',
    'Joel','John','Jonathan','Joseph','Joshua','Julian','Justin','Keith','Kenneth','Kevin',
    'Kirk','Lance','Larry','Leonard','Lloyd','Marcus','Mark','Martin','Matthew','Maurice',
    'Maxwell','Michael','Miguel','Nathan','Neil','Nicholas','Oliver','Oscar','Patrick','Paul',
    'Peter','Philip','Preston','Ralph','Raymond','Ricardo','Richard','Robert','Rodney','Roger',
    'Ronald','Russell','Ryan','Samuel','Scott','Sean','Shane','Simon','Stanley','Stephen'
  ];
  const ln = [
    'Anderson','Baker','Bodden','Brown','Bush','Campbell','Carter','Clark','Coleman','Collins',
    'Cooper','Davis','Dixon','Ebanks','Edwards','Evans','Ferguson','Fisher','Foster','Garcia',
    'Gordon','Grant','Green','Hall','Hamilton','Harris','Henderson','Hill','Howard','Hunter',
    'Hurlston','Jackson','James','Johnson','Jones','Kelly','King','Lawrence','Lee','Lewis',
    'Martin','Martinez','McLaughlin','Miller','Mitchell','Moore','Morgan','Morris','Murphy','Nelson',
    'Palmer','Parker','Patterson','Peterson','Phillips','Powell','Price','Rankine','Reed','Reid',
    'Richards','Rivers','Robinson','Rodriguez','Ross','Russell','Scott','Shaw','Simpson','Smith',
    'Stewart','Taylor','Thomas','Thompson','Tibbetts','Turner','Walker','Watler','Watson','Webb',
    'Whittaker','White','Williams','Wilson','Wood','Wright','Young','Bennett','Burke','Chapman',
    'Douglas','Fleming','Gilbert','Hart','Jarvis','Knox','Lambert','Monroe','Nash','Owens'
  ];
  const adj = [
    'Island','Caribbean','Tropical','Reef','Coral','Blue','Crystal','Ocean','Coastal','Marine',
    'Premier','Elite','Pro','Master','Expert','Supreme','Royal','Grand','Prime','Superior',
    'Swift','Reliable','Trusted','Certified','Professional','Quality','First','Top','Peak','Apex',
    'Crown','Diamond','Golden','Platinum','Sterling','Classic','Modern','Advanced','Complete','Total'
  ];
  const compound = [
    'AquaFlow','BlueReef','CoralStar','TideMaster','WavePoint','SeaBreeze','PalmView','SunCoast','OceanPro','TropicStar',
    'ReefPoint','IsleView','BayFront','CoastPro','ShoreView','HarborPro','LagoonStar','MarinePro','DolphinBay','StarFish',
    'IronClad','StoneArch','SteelCore','BrightStar','SwiftPro','QuickFix','FastTrack','SureHand','TrueBlue','DeepBlue',
    'GreenIsle','WindWard','NorthStar','SouthBay','EastPoint','WestShore','GoldKey','SilverLine','BronzeStar','RedStar'
  ];

  const trades = [
    { trade:'Plumber', biz:['Plumbing','Plumbing Services','Plumbing Co.','Pipe & Drain','Water Works','Plumbing Solutions','Plumbing Ltd.','Drain Pros','Plumbing Experts','Flow Services'] },
    { trade:'Electrician', biz:['Electric','Electrical Services','Electric Co.','Power Solutions','Wiring Pros','Electrical Ltd.','Electric Works','Spark Services','Volt Electric','Power Systems'] },
    { trade:'General Contractor', biz:['Construction','Builders','Building Co.','Renovations','Construction Ltd.','Building Solutions','Contractors','Build Pros','Development Co.','Construction Group'] },
    { trade:'Realtor', biz:['Real Estate','Realty','Properties','Estate Agents','Realty Group','Real Estate Co.','Property Solutions','Estate Pros','Realty Ltd.','Property Group'] },
    { trade:'Roofer', biz:['Roofing','Roofing Services','Roofing Co.','Roof & Gutters','Roofing Solutions','Roofing Ltd.','Roof Pros','Roofing Experts','Roof Masters','Roofing Group'] },
    { trade:'HVAC Technician', biz:['HVAC','Air Conditioning','Climate Control','HVAC Services','Cooling Solutions','HVAC Co.','AC Pros','HVAC Ltd.','Air Systems','Climate Pros'] },
    { trade:'Painter', biz:['Painting','Painting Services','Paint Co.','Painting Solutions','Decorators','Painting Ltd.','Paint Pros','Painting Experts','Color Works','Paint Masters'] },
    { trade:'Landscaper', biz:['Landscaping','Garden Services','Lawn Care','Landscaping Co.','Gardens','Grounds Pros','Landscaping Ltd.','Green Spaces','Garden Works','Landscape Design'] },
  ];

  const pros = [];
  let id = 1;

  trades.forEach((tc, ti) => {
    for (let i = 0; i < 100; i++) {
      const gi = Math.floor(i / 5);
      const pi = i % 5;
      const loc = caymanLocations[i % caymanLocations.length];
      let name;

      switch(pi) {
        case 0: name = `${fn[(gi + ti * 7) % fn.length]}'s ${tc.biz[gi % tc.biz.length]}`; break;
        case 1: name = `${adj[(gi + ti * 5) % adj.length]} ${tc.biz[(gi + 3) % tc.biz.length]}`; break;
        case 2: name = `${fn[(gi + 25 + ti * 3) % fn.length]} ${ln[(gi + ti * 4) % ln.length]} ${tc.biz[(gi + 5) % tc.biz.length]}`; break;
        case 3: name = `${loc.name.split(',')[0]} ${tc.biz[(gi + 7) % tc.biz.length]}`; break;
        case 4: name = `${compound[(gi + ti * 6) % compound.length]} ${tc.biz[(gi + 1) % tc.biz.length]}`; break;
      }

      const pArea = 345;
      const pPfx = 600 + Math.floor(id / 10) % 100;
      const pSfx = String(1000 + ((id * 7) % 9000)).padStart(4, '0');
      const emailSlug = name.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 18);

      pros.push({
        id,
        name,
        trade: tc.trade,
        location: loc.name,
        lat: loc.lat + ((id * 17 % 200 - 100) / 10000),
        lng: loc.lng + ((id * 13 % 200 - 100) / 10000),
        phone: `(${pArea}) ${pPfx}-${pSfx}`,
        email: `contact@${emailSlug}.ky`,
        jobs: 15 + ((id * 37) % 285),
        years: 1 + ((id * 11) % 25),
        verified: ((id * 23) % 10) > 3
      });
      id++;
    }
  });

  return pros;
})();

// ---- Derived data ----
const serviceTypes = [...new Set(professionals.map(p => p.trade))];
const allLocations = [...new Set(professionals.map(p => p.location))];

// ---- State ----
let currentUser = JSON.parse(localStorage.getItem('pf_user') || 'null');
let userLocation = JSON.parse(localStorage.getItem('pf_location') || 'null');
let chatOpen = false;
let chatHistory = [];

// =====================================================
// DISTANCE / PROXIMITY UTILITIES
// =====================================================
function haversineDistance(lat1, lng1, lat2, lng2) {
  const R = 6371; // Earth's radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLng/2) * Math.sin(dLng/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}

function formatDistance(km) {
  if (km < 0.5) return '📍 Very nearby';
  if (km < 1) return `📍 ~${Math.round(km * 10) / 10} km away`;
  if (km < 5) return `📍 ~${Math.round(km)} km away`;
  if (km < 20) return `📍 ~${Math.round(km)} km away`;
  return `📍 ~${Math.round(km)} km away`;
}

// Map free-text address/location to the nearest known Cayman location
function mapToNearestLocation(text) {
  const lower = text.toLowerCase().trim();
  
  // Direct area name matching first
  const areaKeywords = {
    'george town': caymanLocations.find(l => l.name.includes('George Town')),
    'georgetown': caymanLocations.find(l => l.name.includes('George Town')),
    'west bay': caymanLocations.find(l => l.name.includes('West Bay')),
    'westbay': caymanLocations.find(l => l.name.includes('West Bay')),
    'bodden town': caymanLocations.find(l => l.name.includes('Bodden Town')),
    'east end': caymanLocations.find(l => l.name.includes('East End')),
    'north side': caymanLocations.find(l => l.name.includes('North Side')),
    'savannah': caymanLocations.find(l => l.name.includes('Savannah')),
    'prospect': caymanLocations.find(l => l.name.includes('Prospect')),
    'red bay': caymanLocations.find(l => l.name.includes('Red Bay')),
    'seven mile': caymanLocations.find(l => l.name.includes('Seven Mile')),
    '7 mile': caymanLocations.find(l => l.name.includes('Seven Mile')),
    'camana bay': caymanLocations.find(l => l.name.includes('Camana Bay')),
    'south sound': caymanLocations.find(l => l.name.includes('South Sound')),
    'newlands': caymanLocations.find(l => l.name.includes('Newlands')),
    'spotts': caymanLocations.find(l => l.name.includes('Spotts')),
    'breakers': caymanLocations.find(l => l.name.includes('Breakers')),
    'cayman brac': caymanLocations.find(l => l.name.includes('Cayman Brac')),
    'brac': caymanLocations.find(l => l.name.includes('Cayman Brac')),
    'little cayman': caymanLocations.find(l => l.name.includes('Little Cayman')),
    'rum point': caymanLocations.find(l => l.name.includes('Rum Point')),
    'frank sound': caymanLocations.find(l => l.name.includes('Frank Sound')),
    'lower valley': caymanLocations.find(l => l.name.includes('Lower Valley')),
    'snug harbour': caymanLocations.find(l => l.name.includes('Snug Harbour')),
    'snug harbor': caymanLocations.find(l => l.name.includes('Snug Harbour')),
    'grand cayman': caymanLocations.find(l => l.name.includes('George Town')),
    'cayman islands': caymanLocations.find(l => l.name.includes('George Town')),
    'cayman': caymanLocations.find(l => l.name.includes('George Town')),
  };

  // Check for keyword matches
  for (const [keyword, loc] of Object.entries(areaKeywords)) {
    if (lower.includes(keyword) && loc) {
      return loc;
    }
  }

  // Street / landmark fallbacks — map common landmarks to areas
  const landmarks = {
    'airport': caymanLocations.find(l => l.name.includes('George Town')),
    'hospital': caymanLocations.find(l => l.name.includes('George Town')),
    'health city': caymanLocations.find(l => l.name.includes('East End')),
    'governor': caymanLocations.find(l => l.name.includes('George Town')),
    'kirk': caymanLocations.find(l => l.name.includes('George Town')),
    'foster': caymanLocations.find(l => l.name.includes('George Town')),
    'harbour drive': caymanLocations.find(l => l.name.includes('George Town')),
    'shedden road': caymanLocations.find(l => l.name.includes('George Town')),
    'eastern avenue': caymanLocations.find(l => l.name.includes('George Town')),
    'elgin avenue': caymanLocations.find(l => l.name.includes('George Town')),
    'smith road': caymanLocations.find(l => l.name.includes('George Town')),
    'walkers road': caymanLocations.find(l => l.name.includes('George Town')),
    'west bay road': caymanLocations.find(l => l.name.includes('Seven Mile Beach')),
    'esterley tibbetts': caymanLocations.find(l => l.name.includes('Camana Bay')),
    'linford pierson': caymanLocations.find(l => l.name.includes('Red Bay')),
    'shamrock road': caymanLocations.find(l => l.name.includes('Savannah')),
    'marina': caymanLocations.find(l => l.name.includes('Camana Bay')),
    'ritz': caymanLocations.find(l => l.name.includes('Seven Mile Beach')),
    'marriott': caymanLocations.find(l => l.name.includes('Seven Mile Beach')),
    'kimpton': caymanLocations.find(l => l.name.includes('Seven Mile Beach')),
    'westin': caymanLocations.find(l => l.name.includes('Seven Mile Beach')),
    'palm heights': caymanLocations.find(l => l.name.includes('Seven Mile Beach')),
    'dart': caymanLocations.find(l => l.name.includes('Camana Bay')),
    'stingray city': caymanLocations.find(l => l.name.includes('North Side')),
    'botanical': caymanLocations.find(l => l.name.includes('North Side')),
    'turtle farm': caymanLocations.find(l => l.name.includes('West Bay')),
    'turtle centre': caymanLocations.find(l => l.name.includes('West Bay')),
    'pedro st james': caymanLocations.find(l => l.name.includes('Savannah')),
    'pedro castle': caymanLocations.find(l => l.name.includes('Savannah')),
  };

  for (const [landmark, loc] of Object.entries(landmarks)) {
    if (lower.includes(landmark) && loc) {
      return loc;
    }
  }

  // Default to George Town if nothing matches
  return caymanLocations[0];
}

// Sort professionals by distance from a reference point
function sortByProximity(pros, refLat, refLng) {
  return pros.map(p => ({
    ...p,
    distance: haversineDistance(refLat, refLng, p.lat, p.lng)
  })).sort((a, b) => a.distance - b.distance);
}

// =====================================================
// AUTH SYSTEM
// =====================================================
function isLoggedIn() { return currentUser !== null; }

function requireAuth(action) {
  if (!isLoggedIn()) {
    showToast('Please log in to ' + action, 'error');
    openModal('loginModal');
    return false;
  }
  return true;
}

function signup(email, password, name) {
  if (!email || !password || !name) return { ok: false, msg: 'All fields are required' };
  const users = JSON.parse(localStorage.getItem('pf_users') || '[]');
  if (users.find(u => u.email === email)) return { ok: false, msg: 'Email already registered' };
  const user = { email, password, name, id: Date.now() };
  users.push(user);
  localStorage.setItem('pf_users', JSON.stringify(users));
  currentUser = { email, name, id: user.id };
  localStorage.setItem('pf_user', JSON.stringify(currentUser));
  updateAuthUI();
  return { ok: true };
}

function login(email, password) {
  if (!email || !password) return { ok: false, msg: 'Email and password required' };
  const users = JSON.parse(localStorage.getItem('pf_users') || '[]');
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) return { ok: false, msg: 'Invalid email or password' };
  currentUser = { email: user.email, name: user.name, id: user.id };
  localStorage.setItem('pf_user', JSON.stringify(currentUser));
  updateAuthUI();
  return { ok: true };
}

function logout() {
  currentUser = null;
  localStorage.removeItem('pf_user');
  chatHistory = [];
  updateAuthUI();
  showToast('Logged out', 'success');
}

function updateAuthUI() {
  const guestEls = document.querySelectorAll('.auth-guest');
  const userEls = document.querySelectorAll('.auth-user');
  const nameEls = document.querySelectorAll('.auth-user-name');

  if (isLoggedIn()) {
    guestEls.forEach(e => e.style.display = 'none');
    userEls.forEach(e => e.style.display = 'flex');
    nameEls.forEach(e => e.textContent = currentUser.name.split(' ')[0]);
    const gate = document.getElementById('aiAuthGate');
    const content = document.getElementById('aiChatContent');
    if (gate) gate.style.display = 'none';
    if (content) content.style.display = 'flex';
  } else {
    guestEls.forEach(e => e.style.display = 'flex');
    userEls.forEach(e => e.style.display = 'none');
    const gate = document.getElementById('aiAuthGate');
    const content = document.getElementById('aiChatContent');
    if (gate) gate.style.display = 'flex';
    if (content) content.style.display = 'none';
  }
}

// =====================================================
// DARK / LIGHT MODE
// =====================================================
function initTheme() {
  const saved = localStorage.getItem('pf_theme');
  if (saved) {
    document.documentElement.setAttribute('data-theme', saved);
  } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
  updateThemeIcon();
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('pf_theme', next);
  updateThemeIcon();
}

function updateThemeIcon() {
  const btn = document.getElementById('themeToggle');
  if (!btn) return;
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  btn.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
}

// =====================================================
// GEOLOCATION
// =====================================================
function detectLocation() {
  if (!navigator.geolocation) {
    showToast('Geolocation not supported', 'error');
    return;
  }
  showToast('Detecting your location...', 'success');

  navigator.geolocation.getCurrentPosition(
    async (pos) => {
      const { latitude, longitude } = pos.coords;
      try {
        const res = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`);
        const data = await res.json();
        const city = data.address?.city || data.address?.town || data.address?.county || 'Unknown';
        const state = data.address?.state || data.address?.country || '';
        const locationStr = state ? `${city}, ${state}` : city;
        userLocation = { lat: latitude, lng: longitude, city: locationStr };
        localStorage.setItem('pf_location', JSON.stringify(userLocation));

        const locInput = document.getElementById('searchLocation');
        if (locInput) locInput.value = locationStr;
        const locDisplay = document.getElementById('locationDisplay');
        if (locDisplay) locDisplay.textContent = `📍 ${locationStr}`;
        showToast(`Location: ${locationStr}`, 'success');
      } catch (e) {
        userLocation = { lat: latitude, lng: longitude, city: 'Grand Cayman' };
        localStorage.setItem('pf_location', JSON.stringify(userLocation));
        showToast('Location detected', 'success');
      }
    },
    () => showToast('Location permission denied', 'error'),
    { timeout: 10000 }
  );
}

// =====================================================
// SEARCH (No auth required)
// =====================================================
function performSearch() {
  const service = document.getElementById('searchService')?.value.trim().toLowerCase() || '';
  const location = document.getElementById('searchLocation')?.value.trim().toLowerCase() || '';

  if (!service && !location) {
    showToast('Enter a service or location to search', 'error');
    return;
  }

  hideAllSuggestions();

  let results = [...professionals];

  if (service) {
    results = results.filter(p =>
      p.trade.toLowerCase().includes(service) ||
      p.name.toLowerCase().includes(service)
    );
  }

  if (location) {
    results = results.filter(p =>
      p.location.toLowerCase().includes(location)
    );
  }

  results.sort((a, b) => b.jobs - a.jobs);
  displaySearchResults(results, service, location);
}

function displaySearchResults(results, service, location) {
  const container = document.getElementById('searchResults');
  if (!container) return;
  const query = [service, location].filter(Boolean).join(' in ');

  if (results.length === 0) {
    container.innerHTML = `
      <div class="search-results-header">
        <span>No results for "${query}"</span>
        <button class="btn btn-ghost btn-xs" onclick="closeSearchResults()">✕ Close</button>
      </div>
      <div style="padding:24px;text-align:center;color:var(--text-muted);font-size:13px;">
        No professionals found. Try a different search term or location.
      </div>`;
  } else {
    let html = `
      <div class="search-results-header">
        <span><strong>${results.length}</strong> results for "${query}"</span>
        <button class="btn btn-ghost btn-xs" onclick="closeSearchResults()">✕ Close</button>
      </div>`;

    results.slice(0, 12).forEach(p => {
      html += `
        <div class="search-result-item">
          <div class="search-result-info">
            <div class="search-result-name">${p.verified ? '✅ ' : ''}${p.name}</div>
            <div class="search-result-detail">${p.trade} · ${p.location} · ${p.jobs} jobs · ${p.years} yrs</div>
          </div>
          <div class="search-result-actions">
            <a href="tel:${p.phone}" class="ai-contact-btn call"><i class="fas fa-phone"></i> Call</a>
            <a href="mailto:${p.email}" class="ai-contact-btn email"><i class="fas fa-envelope"></i> Email</a>
          </div>
        </div>`;
    });

    if (results.length > 12) {
      html += `<div style="padding:12px 16px;text-align:center;font-size:12px;color:var(--text-muted);border-top:1px solid var(--border);">Showing 12 of ${results.length} results</div>`;
    }
    container.innerHTML = html;
  }
  container.classList.add('active');
}

function closeSearchResults() {
  document.getElementById('searchResults')?.classList.remove('active');
}

// =====================================================
// SEARCH AUTOCOMPLETE / SUGGESTIONS — FIXED: one at a time
// =====================================================
let activeSuggestionId = null;

function showServiceSuggestions() {
  // Hide the other dropdown first
  hideSuggestions('locationSuggestions');
  activeSuggestionId = 'serviceSuggestions';

  const input = document.getElementById('searchService');
  const dropdown = document.getElementById('serviceSuggestions');
  if (!input || !dropdown) return;

  const val = input.value.trim().toLowerCase();
  let html = '';

  if (val.length === 0) {
    serviceTypes.forEach(type => {
      const count = professionals.filter(p => p.trade === type).length;
      html += `<div class="search-suggestion-item" data-value="${type}">
        <i class="fas fa-briefcase"></i><span>${type}</span>
        <span class="suggestion-meta">${count} pros</span>
      </div>`;
    });
  } else {
    const matchingTrades = serviceTypes.filter(t => t.toLowerCase().includes(val));
    matchingTrades.forEach(type => {
      const count = professionals.filter(p => p.trade === type).length;
      html += `<div class="search-suggestion-item" data-value="${type}">
        <i class="fas fa-briefcase"></i><span>${highlightMatch(type, val)}</span>
        <span class="suggestion-meta">${count} pros</span>
      </div>`;
    });
    const matchingPros = professionals
      .filter(p => p.name.toLowerCase().includes(val))
      .slice(0, 6);
    matchingPros.forEach(p => {
      html += `<div class="search-suggestion-item" data-value="${escapeAttr(p.name)}">
        <i class="fas fa-user"></i><span>${highlightMatch(p.name, val)}</span>
        <span class="suggestion-meta">${p.trade}</span>
      </div>`;
    });
  }

  if (!html) html = '<div class="search-suggestion-item search-suggestion-empty"><i class="fas fa-search"></i><span>No matches found</span></div>';
  dropdown.innerHTML = html;
  dropdown.classList.add('active');
}

function showLocationSuggestions() {
  // Hide the other dropdown first
  hideSuggestions('serviceSuggestions');
  activeSuggestionId = 'locationSuggestions';

  const input = document.getElementById('searchLocation');
  const dropdown = document.getElementById('locationSuggestions');
  if (!input || !dropdown) return;

  const val = input.value.trim().toLowerCase();
  const matchingLocs = val.length === 0 ? allLocations : allLocations.filter(l => l.toLowerCase().includes(val));

  let html = '';
  matchingLocs.forEach(loc => {
    const count = professionals.filter(p => p.location === loc).length;
    html += `<div class="search-suggestion-item" data-value="${escapeAttr(loc)}">
      <i class="fas fa-location-dot"></i><span>${val ? highlightMatch(loc, val) : loc}</span>
      <span class="suggestion-meta">${count} pros</span>
    </div>`;
  });

  if (!html) html = '<div class="search-suggestion-item search-suggestion-empty"><i class="fas fa-location-dot"></i><span>No locations found</span></div>';
  dropdown.innerHTML = html;
  dropdown.classList.add('active');
}

function highlightMatch(text, query) {
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return text;
  return text.substring(0, idx) + '<strong>' + text.substring(idx, idx + query.length) + '</strong>' + text.substring(idx + query.length);
}

function escapeAttr(str) { return str.replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }
function hideSuggestions(id) { document.getElementById(id)?.classList.remove('active'); }
function hideAllSuggestions() {
  hideSuggestions('serviceSuggestions');
  hideSuggestions('locationSuggestions');
  activeSuggestionId = null;
}

// =====================================================
// AI CHAT — MISTRAL + ENHANCED LOCATION-AWARE SEARCH
// =====================================================
function toggleChat() {
  chatOpen = !chatOpen;
  document.getElementById('aiChat')?.classList.toggle('open', chatOpen);
  document.getElementById('aiToggle')?.classList.toggle('active', chatOpen);
  const icon = document.querySelector('#aiToggle i');
  if (icon) icon.className = chatOpen ? 'fas fa-times' : 'fas fa-robot';
  if (chatOpen && isLoggedIn()) document.getElementById('aiInput')?.focus();
}

function aiSuggestion(text) {
  if (!requireAuth('use AI assistant')) return;
  const input = document.getElementById('aiInput');
  if (input) input.value = text;
  sendAiMessage();
}

function sendAiMessage() {
  if (!requireAuth('use AI assistant')) return;
  const input = document.getElementById('aiInput');
  const text = input?.value.trim();
  if (!text) return;

  addChatMsg(text, 'user');
  if (input) input.value = '';
  showTyping();

  chatHistory.push({ role: 'user', content: text });
  if (chatHistory.length > 20) chatHistory = chatHistory.slice(-20);

  callMistralAI();
}

function addChatMsg(text, type) {
  const messages = document.getElementById('aiMessages');
  if (!messages) return;
  const msg = document.createElement('div');
  msg.className = `ai-msg ${type}`;
  msg.innerHTML = text;
  messages.appendChild(msg);
  messages.scrollTop = messages.scrollHeight;
}

function addBotHTML(html) {
  const messages = document.getElementById('aiMessages');
  if (!messages) return;
  const msg = document.createElement('div');
  msg.className = 'ai-msg bot';
  msg.innerHTML = html;
  messages.appendChild(msg);
  messages.scrollTop = messages.scrollHeight;
}

function showTyping() {
  const messages = document.getElementById('aiMessages');
  if (!messages) return;
  const el = document.createElement('div');
  el.className = 'typing-indicator';
  el.id = 'typingIndicator';
  el.innerHTML = '<span></span><span></span><span></span>';
  messages.appendChild(el);
  messages.scrollTop = messages.scrollHeight;
}

function removeTyping() {
  document.getElementById('typingIndicator')?.remove();
}

async function callMistralAI() {
  const locationInfo = userLocation
    ? `User's detected location: ${userLocation.city} (lat:${userLocation.lat}, lng:${userLocation.lng}).`
    : 'User location is not yet detected.';

  const systemPrompt = `You are ProFindr AI, a helpful and friendly assistant for finding service professionals in the Cayman Islands.

DATABASE INFO:
- 800+ verified professionals across 8 categories
- Categories: Plumber, Electrician, General Contractor, Realtor, Roofer, HVAC Technician, Painter, Landscaper
- Each category has 100 professionals
- Locations: George Town, West Bay, Bodden Town, East End, North Side, Savannah, Prospect, Red Bay, Seven Mile Beach, Camana Bay, South Sound, Newlands, Spotts, Breakers, Cayman Brac, Little Cayman, Rum Point, Frank Sound, Lower Valley, Snug Harbour

${locationInfo}

YOUR BEHAVIOR:
1. When a user asks for any service (e.g. "I need a plumber", "my AC is broken", "looking for someone to paint my house", "find me a contractor"), FIRST identify the matching trade category.

2. ALWAYS ask for their FULL ADDRESS or SPECIFIC LOCATION in the Cayman Islands. Be friendly and specific:
   "Sure! To find the best professionals near you, could you share your full address or area? For example: 'Smith Road, George Town' or 'West Bay Road near the Ritz-Carlton' or just your neighborhood like 'Seven Mile Beach'."

3. Once you know BOTH the service type AND their location/address, output this EXACT search command:
   <SEARCH>{"trade":"[exact trade name from list]","location":"[the full address or area the user provided]"}</SEARCH>
   After the search tag, add a brief friendly message like "Here are the top professionals I found near your location!"

4. Map common requests to trades:
   - pipes/drains/water leak/toilet/faucet/sink/sewage/bathroom plumbing → Plumber
   - wiring/electrical/power/lights/outlets/circuit/breaker/panel → Electrician
   - renovation/remodel/build/construction/addition/deck/drywall/framing → General Contractor
   - buy/sell/rent house/property/apartment/condo/land/real estate → Realtor
   - roof/leak from ceiling/shingles/gutters/tiles → Roofer
   - AC/air conditioning/heating/cooling/ventilation/HVAC/fan/duct → HVAC Technician
   - paint/painting/walls/interior color/exterior paint/stain → Painter
   - lawn/garden/yard/trees/landscaping/hedge/grass/mulch/irrigation → Landscaper

5. If the user provides location but not service, ask what service they need.
6. If user says "near me" and their location is detected, use it. If not detected, ask for their address.
7. Keep responses SHORT — 1-3 sentences max.
8. For general questions (not service requests), answer helpfully and briefly about the Cayman Islands or ProFindr.
9. You can also search by trade only: <SEARCH>{"trade":"[trade]","location":""}</SEARCH>
10. NEVER list professionals yourself — ALWAYS use the <SEARCH> tag so the system displays them with real contact info.
11. If someone says something very general like "I need help" or "I have a problem", ask what KIND of help or problem to identify the right trade.
12. Be conversational and warm. Use emojis sparingly.`;

  try {
    const res = await fetch(MISTRAL_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${MISTRAL_API_KEY}`
      },
      body: JSON.stringify({
        model: 'mistral-small-latest',
        messages: [
          { role: 'system', content: systemPrompt },
          ...chatHistory
        ],
        max_tokens: 500,
        temperature: 0.3
      })
    });

    removeTyping();

    if (!res.ok) {
      console.error('Mistral API error:', await res.text());
      addBotHTML('Sorry, I encountered an error. Please try again.');
      return;
    }

    const data = await res.json();
    const reply = data.choices?.[0]?.message?.content || 'No response received.';

    chatHistory.push({ role: 'assistant', content: reply });
    if (chatHistory.length > 20) chatHistory = chatHistory.slice(-20);

    // Check for SEARCH command
    const searchMatch = reply.match(/<SEARCH>\s*([\s\S]*?)\s*<\/SEARCH>/);

    if (searchMatch) {
      try {
        const params = JSON.parse(searchMatch[1]);
        const textPart = reply.replace(/<SEARCH>[\s\S]*?<\/SEARCH>/, '').trim();

        // ---- ENHANCED LOCAL DATABASE SEARCH WITH PROXIMITY ----
        let results = [...professionals];
        
        // Filter by trade
        if (params.trade) {
          results = results.filter(p => p.trade.toLowerCase().includes(params.trade.toLowerCase()));
        }

        // Location-aware proximity sorting
        let refLat = null, refLng = null;
        let locationLabel = '';

        if (params.location && params.location.trim()) {
          const mappedLoc = mapToNearestLocation(params.location);
          refLat = mappedLoc.lat;
          refLng = mappedLoc.lng;
          locationLabel = mappedLoc.name;

          // First, try to filter to professionals in the same area
          const sameArea = results.filter(p => 
            p.location.toLowerCase().includes(mappedLoc.name.split(',')[0].toLowerCase())
          );

          if (sameArea.length >= 3) {
            // If we have enough results in the exact area, use them but sort by proximity
            results = sortByProximity(sameArea, refLat, refLng);
          } else {
            // Otherwise, sort all results by proximity
            results = sortByProximity(results, refLat, refLng);
          }
        } else if (userLocation) {
          // Use detected user location
          refLat = userLocation.lat;
          refLng = userLocation.lng;
          results = sortByProximity(results, refLat, refLng);
        } else {
          results.sort((a, b) => b.jobs - a.jobs);
        }

        const topResults = results.slice(0, 8);

        let html = textPart ? `${textPart}<br><br>` : '';

        if (topResults.length === 0) {
          html += `<div style="padding:8px;text-align:center;color:var(--text-muted);font-size:12px;">No professionals found for that criteria. Try a different area or service.</div>`;
        } else {
          const totalCount = results.length;
          html += `<div style="font-size:11px;color:var(--text-muted);margin-bottom:6px;">Showing top ${topResults.length} of ${totalCount} professionals${locationLabel ? ' near ' + locationLabel.split(',')[0] : ''}:</div>`;
          topResults.forEach(p => {
            const distStr = p.distance !== undefined ? formatDistance(p.distance) : '';
            html += `
              <div class="ai-result-card">
                <div class="ai-result-name">${p.verified ? '✅ ' : ''}${p.name}</div>
                ${distStr ? `<div class="ai-result-distance">${distStr}</div>` : ''}
                <div class="ai-result-detail">📍 ${p.location} · ${p.jobs} jobs · ${p.years} yrs exp</div>
                <div class="ai-contact-actions">
                  <a href="tel:${p.phone}" class="ai-contact-btn call"><i class="fas fa-phone"></i> ${p.phone}</a>
                  <a href="mailto:${p.email}" class="ai-contact-btn email"><i class="fas fa-envelope"></i> Email</a>
                </div>
              </div>`;
          });
          if (totalCount > 8) {
            html += `<div style="padding:8px;text-align:center;font-size:11px;color:var(--text-muted);margin-top:4px;">+ ${totalCount - 8} more professionals available. Refine your search for better results.</div>`;
          }
        }
        addBotHTML(html);
      } catch (e) {
        console.error('Search parse error:', e);
        addBotHTML(reply.replace(/<SEARCH>[\s\S]*?<\/SEARCH>/, ''));
      }
    } else {
      // Check for old-style RESULTS tag (backward compat)
      const resultsMatch = reply.match(/<RESULTS>\s*([\s\S]*?)\s*<\/RESULTS>/);
      if (resultsMatch) {
        addBotHTML(reply.replace(/<RESULTS>[\s\S]*?<\/RESULTS>/, ''));
      } else {
        addBotHTML(reply);
      }
    }

  } catch (err) {
    removeTyping();
    console.error('Fetch error:', err);
    addBotHTML('Connection error. Please check your internet and try again.');
  }
}

// =====================================================
// UI HELPERS
// =====================================================
function showToast(message, type = 'success') {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  const icon = type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle';
  toast.className = `toast ${type}`;
  toast.innerHTML = `<i class="fas ${icon}"></i> ${message}`;
  toast.classList.add('visible');
  clearTimeout(toast._timeout);
  toast._timeout = setTimeout(() => toast.classList.remove('visible'), 3000);
}

function openModal(id) {
  document.getElementById(id)?.classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeModal(id) {
  document.getElementById(id)?.classList.remove('active');
  document.body.style.overflow = '';
}
document.addEventListener('click', e => {
  if (e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('active');
    document.body.style.overflow = '';
  }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.active').forEach(m => m.classList.remove('active'));
    document.body.style.overflow = '';
  }
});

function toggleMobileMenu() {
  const nav = document.getElementById('mobileNav');
  nav?.classList.toggle('active');
  document.body.style.overflow = nav?.classList.contains('active') ? 'hidden' : '';
}

function switchTab(el) {
  document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  const cards = document.querySelectorAll('.listing-card');
  cards.forEach((c, i) => {
    c.style.opacity = '0';
    c.style.transform = 'translateY(12px)';
    setTimeout(() => {
      c.style.transition = 'all 0.3s cubic-bezier(0.16,1,0.3,1)';
      c.style.opacity = '1';
      c.style.transform = 'translateY(0)';
    }, i * 50);
  });
}

function searchCategory(cat) {
  document.getElementById('searchService').value = cat;
  document.getElementById('searchLocation').value = '';
  performSearch();
  document.getElementById('searchBar')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// =====================================================
// FORM HANDLERS
// =====================================================
function handleSignup(e) {
  e.preventDefault();
  const name = document.getElementById('signupName')?.value;
  const email = document.getElementById('signupEmail')?.value;
  const password = document.getElementById('signupPassword')?.value;
  const errEl = document.getElementById('signupError');
  const result = signup(email, password, name);
  if (result.ok) { closeModal('signupModal'); showToast(`Welcome, ${name}!`, 'success'); }
  else if (errEl) { errEl.textContent = result.msg; errEl.classList.add('visible'); }
}

function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('loginEmail')?.value;
  const password = document.getElementById('loginPassword')?.value;
  const errEl = document.getElementById('loginError');
  const result = login(email, password);
  if (result.ok) { closeModal('loginModal'); showToast('Welcome back!', 'success'); }
  else if (errEl) { errEl.textContent = result.msg; errEl.classList.add('visible'); }
}

function handlePostJob(e) {
  e.preventDefault();
  if (!requireAuth('post a job')) return;
  closeModal('postJobModal');
  showToast('Job posted successfully!', 'success');
}

function handleBid(e) {
  e.preventDefault();
  if (!requireAuth('submit a bid')) return;
  closeModal('bidModal');
  showToast('Bid submitted!', 'success');
}

// =====================================================
// INIT
// =====================================================
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  updateAuthUI();

  // Header scroll
  window.addEventListener('scroll', () => {
    document.getElementById('header')?.classList.toggle('scrolled', window.scrollY > 20);
  });

  // Scroll animations
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const t = document.querySelector(a.getAttribute('href'));
      if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth' }); }
    });
  });

  // Search
  document.getElementById('searchBtn')?.addEventListener('click', performSearch);
  document.getElementById('searchService')?.addEventListener('keydown', e => { if (e.key === 'Enter') { hideAllSuggestions(); performSearch(); } });
  document.getElementById('searchLocation')?.addEventListener('keydown', e => { if (e.key === 'Enter') { hideAllSuggestions(); performSearch(); } });

  // Autocomplete — show suggestions on focus/input, hide the OTHER dropdown
  const serviceInput = document.getElementById('searchService');
  const locationInput = document.getElementById('searchLocation');
  if (serviceInput) {
    serviceInput.addEventListener('input', showServiceSuggestions);
    serviceInput.addEventListener('focus', showServiceSuggestions);
  }
  if (locationInput) {
    locationInput.addEventListener('input', showLocationSuggestions);
    locationInput.addEventListener('focus', showLocationSuggestions);
  }

  // Suggestion clicks
  document.getElementById('serviceSuggestions')?.addEventListener('click', (e) => {
    const item = e.target.closest('.search-suggestion-item');
    if (item && item.dataset.value) {
      document.getElementById('searchService').value = item.dataset.value;
      hideSuggestions('serviceSuggestions');
      performSearch();
    }
  });
  document.getElementById('locationSuggestions')?.addEventListener('click', (e) => {
    const item = e.target.closest('.search-suggestion-item');
    if (item && item.dataset.value) {
      document.getElementById('searchLocation').value = item.dataset.value;
      hideSuggestions('locationSuggestions');
    }
  });

  // Close suggestions on outside click
  document.addEventListener('click', (e) => {
    if (!e.target.closest('#serviceSuggestions') && !e.target.closest('#searchService')) hideSuggestions('serviceSuggestions');
    if (!e.target.closest('#locationSuggestions') && !e.target.closest('#searchLocation')) hideSuggestions('locationSuggestions');
  });

  // Close suggestions on scroll (mobile-friendly)
  window.addEventListener('scroll', () => {
    hideAllSuggestions();
  }, { passive: true });

  // Auto-fill location
  if (userLocation) {
    const locInput = document.getElementById('searchLocation');
    if (locInput) locInput.value = userLocation.city;
    const locDisplay = document.getElementById('locationDisplay');
    if (locDisplay) locDisplay.textContent = `📍 ${userLocation.city}`;
  }

  // Update dynamic stats
  const totalPros = document.getElementById('statTotalPros');
  const totalCats = document.getElementById('statTotalCats');
  const totalLocs = document.getElementById('statTotalLocs');
  if (totalPros) totalPros.textContent = professionals.length + '+';
  if (totalCats) totalCats.textContent = serviceTypes.length;
  if (totalLocs) totalLocs.textContent = allLocations.length;

  // Fade in
  document.body.style.opacity = '0';
  requestAnimationFrame(() => {
    document.body.style.transition = 'opacity 0.4s ease';
    document.body.style.opacity = '1';
  });

  console.log(`ProFindr loaded: ${professionals.length} professionals across ${serviceTypes.length} categories in ${allLocations.length} locations`);
});
