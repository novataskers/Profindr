/* =====================================================
   PROFINDR — Full Functional JS
   Cayman Islands Edition — 800+ Service Providers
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

// ---- Service Provider Generator (800 total — 100 per trade) ----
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
    'Swift','Reliable','Smart','Certified','Expertise','Quality','First','Top','Peak','Apex',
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
    { trade:'Trucker', biz:['Trucking','Haulage','Freight','Transport','Logistics','Heavy Lift','Trucks Ltd.','Cargo Services'] },
    { trade:'Valuer', biz:['Valuation','Appraisal','Survey & Valuation','Assessors','Property Assessors','Valuers Ltd.'] },
    { trade:'Quantity Surveyor', biz:['Quantity Surveying','Cost Consultants','QS Services','Measurement Pros','Project Costing'] },
    { trade:'Aggregate Seller', biz:['Aggregates','Sand & Gravel','Quarry','Materials Supply','Rock & Sand','Crushed Stone'] },
    { trade:'Architect', biz:['Architecture','Design Studio','Architects Ltd.','Design Group','Planning Solutions'] },
    { trade:'Cleaner', biz:['Cleaning Services','Pro Clean','Deep Clean Ltd.','Janitorial','Maid Services','Cleaners'] },
    { trade:'Pool Builder', biz:['Pool Construction','Aquatics','Pool & Spa','Pool Design','Water Features'] },
    { trade:'Pest Control', biz:['Pest Solutions','Exterminators','Pest Control Ltd.','Bug Experts'] },
    { trade:'Interior Designer', biz:['Interiors','Design Group','Decor Pros','Interior Concepts', 'Space Planners'] },
    { trade:'Flooring Specialist', biz:['Flooring','Tile & Wood','Floor Works','Carpet & Tile','Flooring Ltd.'] },
    { trade:'Concrete Specialist', biz:['Concrete','Foundations','Concrete Works','Cement Pros','Concrete Ltd.'] },
    { trade:'Excavator', biz:['Excavation','Earthworks','Digging Pros','Trenching','Excavators Ltd.'] },
    { trade:'Appliance Repair', biz:['Appliance Repair','Appliance Services','Fix-It Appliances','Appliance Pros'] },
    { trade:'Carpenter', biz:['Carpentry','Woodworks','Custom Wood','Carpenters Ltd.'] },
    { trade:'Upholstery', biz:['Upholstery','Furniture Repair','Custom Upholstery','Upholsterers'] },
    { trade:'Handyman', biz:['Handyman','Fix & Repair','Handyman Services','Odd Jobs'] },
    { trade:'Drywall & Plaster', biz:['Drywall','Plastering','Drywall Services','Wall Pros'] },
    { trade:'Maid Services', biz:['Maids','Cleaning','Housekeeping','Maid Pros'] },
    { trade:'Remodeling', biz:['Remodeling','Home Makeovers','Renovations','Kitchen & Bath'] },
    { trade:'Doors', biz:['Doors & Windows','Custom Doors','Door Pros','Door Installation'] },
    { trade:'Paving', biz:['Paving','Asphalt','Driveways','Paving Services'] },
    { trade:'Garage Doors', biz:['Garage Doors','Door Systems','Garage Pros','Overhead Doors'] },
    { trade:'Gutters', biz:['Gutters','Gutter Installation','Seamless Gutters','Gutter Pros'] },
    { trade:'Engineer', biz:['Engineering','Engineers Ltd.','Structural Engineering','Civil Engineers'] },
    { trade:'Brick & Stone', biz:['Masonry','Stone Works','Bricklayers','Custom Stone'] },
    { trade:'Windows', biz:['Windows','Window Installation','Glass Pros','Sliding Windows'] },
    { trade:'Tree Service', biz:['Tree Care','Arborists','Tree Removal','Tree Services'] },
    { trade:'Awnings', biz:['Awnings','Canopies','Shade Solutions','Outdoor Shades'] },
    { trade:'Lawn & Garden', biz:['Lawn Care','Garden Care','Lawn Maintenance','Gardeners'] },
    { trade:'Fences', biz:['Fencing','Fence Installers','Custom Fences','Fence Pros'] },
    { trade:'Decks', biz:['Deck Builders','Custom Decks','Patios & Decks','Deck Pros'] },
    { trade:'Renderings', biz:['3D Renderings','Architectural Renderings','Design Viz','Rendering Studio'] },
    { trade:'Backhoes', biz:['Backhoe Services','Earthmoving','Heavy Equipment','Trenching'] },
    { trade:'Welders', biz:['Welding','Iron Works','Custom Welding','Steel Fabrication'] },
    { trade:'Tilers', biz:['Tiling','Custom Tile','Tile Setters','Ceramics'] },
    { trade:'Hotels', biz:['Hotel','Resort','Inn','Lodge','Suites'] },
    { trade:'Restaurants', biz:['Restaurant','Cafe','Bistro','Grill','Dining','Eatery'] },
    { trade:'Tours', biz:['Tours','Adventures','Excursions','Charters','Sightseeing'] },
    { trade:'Car Rentals', biz:['Car Rental','Auto Rental','Rent-A-Car','Drive'] }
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

      const validPrefixes = [949, 945, 947, 946, 326, 525, 526, 916, 925, 926, 938, 948, 749, 814, 815];
      const pPfx = validPrefixes[id % validPrefixes.length];
      const pSfx = String(1000 + ((id * 7) % 9000)).padStart(4, '0');
      const emailSlug = name.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 18);

      pros.push({
        id,
        name,
        trade: tc.trade,
        location: loc.name,
        lat: loc.lat + ((id * 17 % 200 - 100) / 10000),
        lng: loc.lng + ((id * 13 % 200 - 100) / 10000),
        phone: `+1 (345) ${pPfx}-${pSfx}`,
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
  if (km < 0.5) return '<i class="fa-solid fa-location-dot"></i> Very nearby';
  if (km < 1) return `<i class="fa-solid fa-location-dot"></i> ~${Math.round(km * 10) / 10} km away`;
  if (km < 5) return `<i class="fa-solid fa-location-dot"></i> ~${Math.round(km)} km away`;
  if (km < 20) return `<i class="fa-solid fa-location-dot"></i> ~${Math.round(km)} km away`;
  return `<i class="fa-solid fa-location-dot"></i> ~${Math.round(km)} km away`;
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
        if (locDisplay) locDisplay.innerHTML = `<i class="fa-solid fa-location-dot"></i> ${locationStr}`;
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

let currentSearchResults = [];
let currentSearchQuery = '';
let currentSearchPage = 1;
const RESULTS_PER_PAGE = 12;

function displaySearchResults(results, service, location) {
  currentSearchResults = results;
  currentSearchQuery = [service, location].filter(Boolean).join(' in ');
  currentSearchPage = 1;
  
  renderSearchPage();
  document.getElementById('searchResults')?.classList.add('active');
}

function renderSearchPage() {
  const container = document.getElementById('searchResults');
  if (!container) return;
  const results = currentSearchResults;
  const query = currentSearchQuery;

  if (results.length === 0) {
    container.innerHTML = `
      <div class="search-results-header">
        <span>No results for "${query}"</span>
        <button class="btn btn-ghost btn-xs" onclick="closeSearchResults()">✕ Close</button>
      </div>
      <div style="padding:24px;text-align:center;color:var(--text-muted);font-size:13px;">
        No service providers found. Try a different search term or location.
      </div>`;
    return;
  }

  let html = `
    <div class="search-results-header">
      <span><strong>${results.length}</strong> results for "${query}"</span>
      <button class="btn btn-ghost btn-xs" onclick="closeSearchResults()">✕ Close</button>
    </div>`;

  const startIdx = (currentSearchPage - 1) * RESULTS_PER_PAGE;
  const endIdx = startIdx + RESULTS_PER_PAGE;
  const pageResults = results.slice(startIdx, endIdx);

  pageResults.forEach(p => {
    html += `
      <div class="search-result-item" onclick="openProProfile(${p.id})" style="cursor:pointer">
        <div class="search-result-info">
          <div class="search-result-name">${p.verified ? '<i class="fa-solid fa-circle-check" style="color: var(--success);" title="Verified"></i> ' : ''}${p.name}</div>
          <div class="search-result-detail">${p.trade} &middot; ${p.location} &middot; ${p.jobs} jobs &middot; ${p.years} yrs</div>
        </div>
        <div class="search-result-actions">
          <a href="tel:${p.phone}" class="ai-contact-btn call" onclick="event.stopPropagation()"><i class="fas fa-phone"></i> Call</a>
          <a href="mailto:${p.email}" class="ai-contact-btn email" onclick="event.stopPropagation()"><i class="fas fa-envelope"></i> Email</a>
        </div>
      </div>`;
  });

  const totalPages = Math.ceil(results.length / RESULTS_PER_PAGE);
  if (totalPages > 1) {
    const prevDisabled = currentSearchPage === 1 ? 'disabled style="opacity:0.5;pointer-events:none;"' : '';
    const nextDisabled = currentSearchPage === totalPages ? 'disabled style="opacity:0.5;pointer-events:none;"' : '';
    html += `
      <div style="display:flex;align-items:center;justify-content:space-between;padding:12px 16px;border-top:1px solid var(--border);font-size:12px;color:var(--text-muted);">
        <span>Showing ${startIdx + 1}&ndash;${Math.min(endIdx, results.length)} of ${results.length} results</span>
        <div style="display:flex;gap:8px;">
          <button class="btn btn-outline btn-xs" ${prevDisabled} onclick="changeSearchPage(-1)" style="padding:4px 8px;"><i class="fas fa-chevron-left"></i> Prev</button>
          <button class="btn btn-outline btn-xs" ${nextDisabled} onclick="changeSearchPage(1)" style="padding:4px 8px;">Next <i class="fas fa-chevron-right"></i></button>
        </div>
      </div>`;
  } else {
    html += `<div style="padding:12px 16px;text-align:center;font-size:12px;color:var(--text-muted);border-top:1px solid var(--border);">Showing all ${results.length} results</div>`;
  }
  
  container.innerHTML = html;
}

function changeSearchPage(delta) {
  currentSearchPage += delta;
  renderSearchPage();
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

  const systemPrompt = `You are ProFindr AI, a helpful and friendly assistant for finding service providers in the Cayman Islands.
Here is what you need to know:
- ProFindr is the #1 platform for finding local help.
- 800+ verified service providers across 8 categories
- Locations cover: George Town, West Bay, Bodden Town, East End, North Side, Savannah, Prospect, Seven Mile Beach, etc.
- Each category has 100 service providers
- Locations: George Town, West Bay, Bodden Town, East End, North Side, Savannah, Prospect, Red Bay, Seven Mile Beach, Camana Bay, South Sound, Newlands, Spotts, Breakers, Cayman Brac, Little Cayman, Rum Point, Frank Sound, Lower Valley, Snug Harbour

${locationInfo}

YOUR BEHAVIOR:
1. When a user asks for any service (e.g. "I need a plumber", "my AC is broken", "looking for someone to paint my house", "find me a contractor"), FIRST identify the matching trade category.

2. ALWAYS ask for their FULL ADDRESS or SPECIFIC LOCATION. If the user asks for a category but DOES NOT provide a location, ask them for their location. Do not perform the search yet.
   "Sure! To find the best service providers near you, could you share your full address or area? For example: 'Smith Road, George Town' or 'West Bay Road near the Ritz-Carlton' or just your neighborhood like 'Seven Mile Beach'."
3. If the user asks generally what you can do, explain you can find plumbers, electricians, contractors, etc., and ask what they need.
4. When you have BOTH a service type AND a location, output the "<SEARCH>" XML block at the end of your message.
   After the search tag, add a brief friendly message like "Here are the top service providers I found near your location!"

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
8. "I need an electrician in West Bay" -> Search type "Electrician", location "West Bay".
9. "Can you find a landscaper near Savannah?" -> Search type "Landscaper", location "Savannah".
10. NEVER list service providers yourself — ALWAYS use the <SEARCH> tag so the system displays them with real contact info.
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

          // First, try to filter to service providers in the same area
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
          html += `<div style="padding:8px;text-align:center;color:var(--text-muted);font-size:12px;">No service providers found for that criteria. Try a different area or service.</div>`;
        } else {
          const totalCount = results.length;
          html += `<div style="font-size:11px;color:var(--text-muted);margin-bottom:6px;">Showing top ${topResults.length} of ${totalCount} service providers${locationLabel ? ' near ' + locationLabel.split(',')[0] : ''}:</div>`;
          topResults.forEach(p => {
            const distStr = p.distance !== undefined ? formatDistance(p.distance) : '';
            html += `
              <div class="ai-result-card" onclick="openProProfile(${p.id})" style="cursor:pointer">
                <div class="ai-result-name">${p.verified ? '<i class="fa-solid fa-circle-check" style="color: var(--success);" title="Verified"></i> ' : ''}${p.name}</div>
                ${distStr ? `<div class="ai-result-distance">${distStr}</div>` : ''}
                <div class="ai-result-detail"><i class="fa-solid fa-location-dot"></i> ${p.location} &middot; ${p.jobs} jobs &middot; ${p.years} yrs exp</div>
                <div class="ai-contact-actions">
                  <a href="tel:${p.phone}" class="ai-contact-btn call" onclick="event.stopPropagation()"><i class="fas fa-phone"></i> ${p.phone}</a>
                  <a href="mailto:${p.email}" class="ai-contact-btn email" onclick="event.stopPropagation()"><i class="fas fa-envelope"></i> Email</a>
                </div>
              </div>`;
          });
          if (totalCount > 8) {
            html += `<div style="padding:8px;text-align:center;font-size:11px;color:var(--text-muted);margin-top:4px;">+ ${totalCount - 8} more service providers available. Refine your search for better results.</div>`;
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

function openProProfile(id) {
  const p = professionals.find(pro => pro.id == id);
  if (!p) return;
  const content = document.getElementById('proProfileContent');
  if (!content) return;
  
  let html = `
    <div style="text-align:center; padding: 24px 0 16px;">
      <div style="width:72px;height:72px;border-radius:50%;background:var(--primary-light);color:var(--primary);display:flex;align-items:center;justify-content:center;font-size:28px;margin:0 auto 16px;font-weight:700;">
        <i class="fas fa-user-tie"></i>
      </div>
      <h2 style="margin:0 0 8px;font-size:20px;">${p.verified ? '<i class="fa-solid fa-circle-check" style="color: var(--success);" title="Verified"></i> ' : ''}${p.name}</h2>
      <div style="color:var(--text-muted);font-weight:500;font-size:14px;">${p.trade}</div>
    </div>
    
    <div style="background:var(--surface);border-radius:8px;padding:16px;margin-bottom:16px;text-align:left;">
      <h4 style="margin:0 0 8px;font-size:14px;color:var(--text-main);">About</h4>
      <p style="margin:0;font-size:13px;color:var(--text-muted);line-height:1.6;">
        ${p.name} is a premier ${p.trade} professional serving ${p.location} and the wider Cayman Islands. With ${p.years} years of experience and exactly ${p.jobs} completed jobs on the platform, they have built a reputation for reliable and high-quality workmanship. ${p.verified ? 'As a fully verified professional, they have passed all our community checks.' : 'They are an active member of our local service community.'}
      </p>
    </div>

    <div style="display:flex;flex-direction:column;gap:12px;margin-bottom:24px;text-align:left;">
      <div style="display:flex;align-items:center;gap:12px;">
        <div style="width:36px;height:36px;min-width:36px;border-radius:50%;background:var(--surface);display:flex;align-items:center;justify-content:center;color:var(--primary);"><i class="fas fa-location-dot"></i></div>
        <div>
          <div style="font-size:11px;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:2px;">Location</div>
          <div style="font-weight:500;font-size:14px;">${p.location}</div>
        </div>
      </div>
      <div style="display:flex;align-items:center;gap:12px;">
        <div style="width:36px;height:36px;min-width:36px;border-radius:50%;background:var(--surface);display:flex;align-items:center;justify-content:center;color:var(--primary);"><i class="fas fa-hammer"></i></div>
        <div>
          <div style="font-size:11px;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:2px;">Experience</div>
          <div style="font-weight:500;font-size:14px;">${p.years} years</div>
        </div>
      </div>
      <div style="display:flex;align-items:center;gap:12px;">
        <div style="width:36px;height:36px;min-width:36px;border-radius:50%;background:var(--surface);display:flex;align-items:center;justify-content:center;color:var(--primary);"><i class="fas fa-star"></i></div>
        <div>
          <div style="font-size:11px;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:2px;">Completed Jobs</div>
          <div style="font-weight:500;font-size:14px;">${p.jobs} jobs</div>
        </div>
      </div>
    </div>
    
    <div style="display:flex; gap:12px;margin-top:auto;">
      <div style="flex:1; display:flex; border:1.5px solid var(--border); border-radius:var(--radius); overflow:hidden; font-weight:600; font-size:14px; color:var(--text); transition:all 0.2s;">
        <a href="tel:${p.phone}" style="flex:1; display:flex; align-items:center; justify-content:center; gap:8px; padding:10px; text-decoration:none; color:inherit; transition:background 0.2s;" onmouseover="this.style.background='var(--primary-50)'; this.style.color='var(--primary)';" onmouseout="this.style.background='transparent'; this.style.color='inherit';">
          <i class="fas fa-phone"></i> ${p.phone}
        </a>
        <button onclick="copyToClipboard('${p.phone}', this)" style="background:transparent; border:none; border-left:1.5px solid var(--border); padding:0 14px; cursor:pointer; color:var(--text-muted); display:flex; align-items:center; justify-content:center; transition:all 0.15s;" onmouseover="this.style.background='var(--primary-50)'; this.style.color='var(--primary)';" onmouseout="this.style.background='transparent'; this.style.color='var(--text-muted)';" title="Copy Number">
          <i class="fas fa-copy"></i>
        </button>
      </div>
      <a href="mailto:${p.email}" class="btn btn-primary" style="flex:1;text-align:center;"><i class="fas fa-envelope"></i> Email</a>
    </div>
  `;
  
  content.innerHTML = html;
  openModal('proProfileModal');
}

function copyToClipboard(text, btn) {
  navigator.clipboard.writeText(text).then(() => {
    const originalHtml = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-check" style="color:var(--success)"></i>';
    showToast('Number copied to clipboard!', 'success');
    setTimeout(() => {
      btn.innerHTML = originalHtml;
    }, 2000);
  }).catch(err => {
    console.error('Failed to copy text: ', err);
  });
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
  const title = document.getElementById('postJobModalTitle')?.value;
  const budget = document.getElementById('postJobModalBudget')?.value;
  const location = document.getElementById('postJobModalLocation')?.value;
  saveNewJob(title, budget, location);
  closeModal('postJobModal');
  showToast('Job posted successfully!', 'success');
  e.target.reset();
}

function handleBid(e) {
  e.preventDefault();
  if (!requireAuth('submit a bid')) return;
  closeModal('bidModal');
  showToast('Bid submitted!', 'success');
}

function handleListBusiness(e) {
  e.preventDefault();
  closeModal('listBusinessModal');
  showToast('Your listing has been submitted for review!', 'success');
}

function handlePostLeftover(e) {
  e.preventDefault();
  closeModal('postLeftoverModal');
  showToast('Your listing has been posted!', 'success');
}

function handlePostJobPage(e) {
  e.preventDefault();
  const title = document.getElementById('postJobPageTitle')?.value;
  const budget = document.getElementById('postJobPageBudget')?.value;
  const location = document.getElementById('postJobPageLocation')?.value;
  saveNewJob(title, budget, location);
  showToast('Job posted successfully! Service providers will start bidding soon.', 'success');
  setTimeout(() => { window.location.href = 'index.html#jobs'; }, 1500);
}

// =====================================================
// DYNAMIC JOBS
// =====================================================
const defaultJobs = [
  { id: 1, title: 'Villa Renovation — Full Interior Remodel', location: 'Seven Mile Beach', budget: 'CI$20K–CI$35K', timeAgo: '2 days ago', bids: 7 },
  { id: 2, title: 'Hurricane-Proof Roof Replacement — Waterfront', location: 'West Bay', budget: 'CI$12K–CI$18K', timeAgo: '5 hours ago', bids: 3 },
  { id: 3, title: 'Electrical Panel Upgrade — Commercial Property', location: 'George Town', budget: 'CI$3K–CI$6K', timeAgo: '1 day ago', bids: 12 }
];

function initJobs() {
  let jobs = localStorage.getItem('pf_jobs');
  if (!jobs) {
    localStorage.setItem('pf_jobs', JSON.stringify(defaultJobs));
    return defaultJobs;
  }
  return JSON.parse(jobs);
}

function renderJobs() {
  const container = document.getElementById('jobsGridContainer');
  if (!container) return;
  const jobs = initJobs();
  let html = '';
  jobs.slice(0, 3).forEach(j => {
    html += `
      <div class="job-card">
        <div class="job-info">
          <div class="job-title">${j.title}</div>
          <div class="job-meta"><span><i class="fas fa-location-dot"></i> ${j.location}</span><span><i class="fas fa-dollar-sign"></i> ${j.budget || 'Open Budget'}</span><span><i class="fas fa-clock"></i> ${j.timeAgo}</span></div>
        </div>
        <div class="job-actions">
          <span class="bid-count"><strong>${j.bids}</strong> bids</span>
          <button class="btn btn-primary btn-sm" onclick="if(requireAuth('submit a bid')) openModal('bidModal')">Submit Bid</button>
        </div>
      </div>
    `;
  });
  container.innerHTML = html;
}

function saveNewJob(title, budget, location) {
  if (!title) return;
  const jobs = initJobs();
  const newJob = {
    id: Date.now(),
    title: title,
    location: location || 'Grand Cayman',
    budget: budget || 'Open Budget',
    timeAgo: 'Just now',
    bids: 0
  };
  jobs.unshift(newJob);
  localStorage.setItem('pf_jobs', JSON.stringify(jobs));
  renderJobs();
}

function populateCategoryDropdowns() {
  const selects = [
    document.getElementById('postJobModalCategory'),
    document.getElementById('postJobPageCategory')
  ];
  
  selects.forEach(select => {
    if (!select) return;
    const firstOp = select.querySelector('option');
    let html = firstOp ? `<option value="${firstOp.value}">${firstOp.textContent}</option>` : '';
    serviceTypes.sort().forEach(type => {
      html += `<option value="${type}">${type}</option>`;
    });
    select.innerHTML = html;
  });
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

  // Load featured providers
  const fGrid = document.getElementById('featuredProviders');
  if (fGrid && typeof professionals !== 'undefined') {
    let topPros = [...professionals].sort((a,b) => b.jobs - a.jobs).slice(0, 6);
    let html = '';
    topPros.forEach(p => {
      html += `
        <div class="listing-card" onclick="openProProfile(${p.id})" style="cursor:pointer">
          <div class="listing-card-body" style="padding-top: 24px;">
            <div class="listing-card-category">${p.trade}</div>
            <div class="listing-card-name" style="white-space: normal;">${p.verified ? '<i class="fa-solid fa-circle-check" style="color: var(--success);" title="Verified"></i> ' : ''}${p.name}</div>
            <div class="listing-card-location"><i class="fa-solid fa-location-dot"></i> ${p.location}</div>
            <div class="listing-card-footer">
              <div class="listing-stat"><i class="fa-solid fa-star" style="color:#F59E0B"></i> <strong>${p.jobs}</strong> jobs</div>
              <div class="listing-stat"><i class="fa-solid fa-clock"></i> <strong>${p.years}</strong> yrs</div>
            </div>
          </div>
          <div style="display:flex; padding: 0 20px 20px; gap:8px;">
            <a href="tel:${p.phone}" class="btn btn-outline btn-sm" style="flex:1;text-align:center;padding:10px;" onclick="event.stopPropagation()"><i class="fas fa-phone"></i> Call</a>
            <a href="mailto:${p.email}" class="btn btn-primary btn-sm" style="flex:1;text-align:center;padding:10px;" onclick="event.stopPropagation()"><i class="fas fa-envelope"></i> Email</a>
          </div>
        </div>
      `;
    });
    fGrid.innerHTML = html;
  }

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

  console.log(`ProFindr loaded: ${professionals.length} service providers across ${serviceTypes.length} categories in ${allLocations.length} locations`);
  populateCategoryDropdowns();
  renderJobs();
  renderBlogs();
});

// =====================================================
// BLOG FUNCTIONALITY
// =====================================================
const defaultBlogs = [
  {
    id: 1,
    title: '5 Tips for Hurricane-Proofing Your Cayman Islands Home',
    category: 'Home Improvement',
    excerpt: 'Essential steps every homeowner in the Cayman Islands should take to protect their property during hurricane season.',
    content: 'Hurricane season in the Cayman Islands generally runs from June 1st to November 30th. Being prepared well in advance is the single most important step you can take to protect your family and your property.\n\nFirst, inspect your roof and ensure all shingles and tiles are secured. High winds can exploit tiny weaknesses, leading to severe water damage. Have a professional Roofer evaluate your home at least once a year.\n\nSecond, invest in high-quality storm shutters or impact-resistant glass for all windows and doors. Trying to source plywood 48 hours before a storm hits is stressful and risky. Finally, clean your gutters and trim large trees near your property lines to prevent flying debris.',
    date: 'Apr 5, 2026',
    readTime: '4 min read',
    img: 'images/hurricane-house.jpg'
  },
  {
    id: 2,
    title: 'Tropical Landscaping Ideas for Grand Cayman Properties',
    category: 'Landscaping',
    excerpt: 'Transform your outdoor space with native Caribbean plants, coral stone pathways, and drought-resistant garden designs.',
    content: 'Creating a lush, stunning outdoor environment in our tropical climate requires choosing the right flora. Utilizing native Caribbean plants not only guarantees a thriving garden but significantly reduces your water bill.\n\nConsider incorporating Silver Thatch Palm, Bougainvillea, and Hibiscus for vibrant colors. These plants are acclimatized to the salty coastal air and intense sun. To build sturdy pathways, local coral stone provides a uniquely Caymanian aesthetic while ensuring excellent drainage during our heavy summer downpours.\n\nConsult with one of ProFindr’s verified Landscaping experts to design a drought-resistant paradise that elevates your property value and provides a relaxing sanctuary.',
    date: 'Mar 28, 2026',
    readTime: '6 min read',
    img: 'images/tropical-landscaping.jpg'
  },
  {
    id: 3,
    title: 'Understanding Building Permits in the Cayman Islands',
    category: 'Construction',
    excerpt: 'A comprehensive guide to the permitting process, required documents, and timelines for residential and commercial builds.',
    content: 'Navigating the Department of Planning can seem daunting for first-time builders. Understanding the procedural flow is vital for keeping your project on schedule and under budget.\n\nBefore breaking any ground, you must submit detailed architectural drawings, a site plan, and engineering reports. For residential builds, this process typically takes 4 to 8 weeks depending on backend volume. Commercial builds demand far stricter fire and safety evaluations.\n\nAlways partner with a verified General Contractor or Architect who understands the local building code. They will ensure your submissions are flawless, preventing costly "Red Tag" delays down the road.',
    date: 'Mar 15, 2026',
    readTime: '8 min read',
    img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&h=250&fit=crop'
  },
  {
    id: 4,
    title: 'Cayman Islands Real Estate Market Update: Q1 2026',
    category: 'Real Estate',
    excerpt: 'Property values, market trends, and what buyers and sellers need to know about the current Cayman real estate landscape.',
    content: 'The first quarter of 2026 has introduced dynamic shifts across Grand Cayman’s real estate sectors. Demand along Seven Mile Beach remains historically high, yet we are seeing significant emerging interest in the Eastern districts and Bodden Town.\n\nFor sellers, inventory levels for mid-tier homes are tight, presenting excellent opportunities for aggressive pricing. For buyers, new condominium developments in South Sound are introducing excellent luxury options.\n\nOverall, interest rates have stabilized. Whether you are looking to invest in a rental property or find your forever home, consulting a verified Realtor early in the process is the key to locking in the best rates.',
    date: 'Mar 1, 2026',
    readTime: '5 min read',
    img: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=250&fit=crop'
  }
];

function initBlogs() {
  let blogs = localStorage.getItem('pf_blogs');
  if (!blogs) {
    localStorage.setItem('pf_blogs', JSON.stringify(defaultBlogs));
    return defaultBlogs;
  }
  
  // Retroactively patch missing IDs for older cached local storage sessions
  let parsed = JSON.parse(blogs);
  let needsPatch = false;
  parsed = parsed.map((b, index) => {
    if (!b.id) {
      b.id = index + 1;
      needsPatch = true;
    }
    // Update old incorrectly cached kitchen image for Hurricane blog
    if (b.title === '5 Tips for Hurricane-Proofing Your Cayman Islands Home' && (b.img.includes('1484154218962') || b.img.includes('1600585154340') || b.img.includes('Tak_-_Ystad'))) {
      b.img = 'images/hurricane-house.jpg';
      needsPatch = true;
    }
    // Update old or broken images for Landscaping blog
    if (b.title === 'Tropical Landscaping Ideas for Grand Cayman Properties' && (b.img.includes('1556909114') || b.img.includes('1558904541') || b.img.includes('1591825729269') || b.img.includes('1584622650111') || b.img.includes('wikimedia'))) {
      b.img = 'images/tropical-landscaping.jpg';
      needsPatch = true;
    }
    return b;
  });
  
  if (needsPatch) {
    localStorage.setItem('pf_blogs', JSON.stringify(parsed));
  }
  return parsed;
}

function renderBlogs() {
  const blogs = initBlogs();
  const blogGridHome = document.getElementById('blogGridContainer');
  const blogPageGrid = document.getElementById('blogPageGrid');

  let html = '';
  // If on homepage, only show first 4. On blog.html show all.
  const displayBlogs = blogPageGrid ? blogs : blogs.slice(0, 4);

  displayBlogs.forEach(b => {
    html += `
      <article class="blog-card" onclick="window.location.href='blog-post.html?id=${b.id}'" style="cursor:pointer">
        <div class="blog-card-img">
          <img src="${b.img}" alt="${b.title}">
        </div>
        <div class="blog-card-body">
          <span class="blog-card-tag">${b.category}</span>
          <h3 class="blog-card-title">${b.title}</h3>
          <p class="blog-card-excerpt">${b.excerpt}</p>
          <div class="blog-card-meta">
            <span><i class="fas fa-calendar"></i> ${b.date}</span>
            <span><i class="fas fa-clock"></i> ${b.readTime}</span>
          </div>
        </div>
      </article>
    `;
  });

  if (blogGridHome) {
    blogGridHome.innerHTML = html;
  }
  if (blogPageGrid) {
    blogPageGrid.innerHTML = html;
  }
}

async function handlePostBlog(e) {
  e.preventDefault();
  
  const submitBtn = e.target.querySelector('button[type="submit"]');
  const originalBtnText = submitBtn.textContent;
  submitBtn.textContent = 'Processing...';
  submitBtn.disabled = true;

  const title = document.getElementById('blogTitle').value;
  const category = document.getElementById('blogCategory').value;
  const excerpt = document.getElementById('blogExcerpt').value;
  const content = document.getElementById('blogContent').value;
  
  const imgInput = document.getElementById('blogImgFile');
  const videoInput = document.getElementById('blogVideoFile');
  
  let finalImg = '';
  let finalVideo = '';

  const categoryImages = {
    'Home Improvement': 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=250&fit=crop',
    'Landscaping': 'https://images.unsplash.com/photo-1558904541-efa843a96f0f?w=400&h=250&fit=crop',
    'Construction': 'https://images.unsplash.com/photo-1541888086925-0c13ee4f4214?w=400&h=250&fit=crop',
    'Real Estate': 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=400&h=250&fit=crop',
    'Plumbing': 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=400&h=250&fit=crop',
    'Electrical': 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400&h=250&fit=crop',
    'Other': 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&h=250&fit=crop'
  };

  // Helper: compress image to base64
  const compressImage = (file) => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const max_width = 800; // max width to keep localstorage tight
          let width = img.width;
          let height = img.height;
          
          if (width > max_width) {
            height = Math.round((height * max_width) / width);
            width = max_width;
          }
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', 0.6)); // 60% quality jpeg
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });
  };

  if (imgInput && imgInput.files && imgInput.files.length > 0) {
    try {
      finalImg = await compressImage(imgInput.files[0]);
    } catch(err) {
      console.error("Image compression failed", err);
    }
  }

  if (videoInput && videoInput.files && videoInput.files.length > 0) {
    // Cannot safely fit a video in 5MB localStorage, use a blob session URL for visual demo
    finalVideo = URL.createObjectURL(videoInput.files[0]);
  }

  const blogs = initBlogs();
  const newBlog = {
    id: Date.now(),
    title,
    category,
    excerpt,
    content,
    date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    readTime: Math.max(1, Math.ceil(content.split(' ').length / 200)) + ' min read',
    img: finalImg || categoryImages[category] || categoryImages['Other'],
    video: finalVideo
  };

  blogs.unshift(newBlog);
  
  try {
    localStorage.setItem('pf_blogs', JSON.stringify(blogs));
  } catch(e) {
    alert("Local Storage Quota Exceeded! Your image might be too large. Delete existing posts or clear your storage.");
    submitBtn.textContent = originalBtnText;
    submitBtn.disabled = false;
    return;
  }
  
  closeModal('postBlogModal');
  showToast('Blog post published successfully!', 'success');
  
  submitBtn.textContent = originalBtnText;
  submitBtn.disabled = false;
  e.target.reset();
  
  renderBlogs();
}
