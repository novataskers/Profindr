/* =====================================================
   PROFINDR — Full Functional JS
   Mistral AI, Geolocation, Auth, Search, Dark Mode
   ===================================================== */

// ---- Mistral API Config ----
const MISTRAL_API_KEY = 'qeY0I9pz8OdbbyOO0N1cUwiC6ecdZpO1';
const MISTRAL_API_URL = 'https://api.mistral.ai/v1/chat/completions';

// ---- Professionals Database ----
const professionals = [
  { id:1, name:"Mike's Construction & Remodeling", trade:"General Contractor", location:"Houston, TX", lat:29.76, lng:-95.37, phone:"(713) 555-0142", email:"mike@mikesconstruction.com", jobs:156, years:8, verified:true },
  { id:2, name:"Sarah Williams Luxury Realty", trade:"Realtor", location:"Dallas, TX", lat:32.78, lng:-96.80, phone:"(214) 555-0198", email:"sarah@williamsluxury.com", jobs:320, years:12, verified:true },
  { id:3, name:"Volt Electric Solutions", trade:"Electrician", location:"San Antonio, TX", lat:29.42, lng:-98.49, phone:"(210) 555-0167", email:"info@voltelectric.com", jobs:89, years:5, verified:true },
  { id:4, name:"AquaFix Plumbing Services", trade:"Plumber", location:"Austin, TX", lat:30.27, lng:-97.74, phone:"(512) 555-0134", email:"service@aquafix.com", jobs:210, years:10, verified:true },
  { id:5, name:"Texas Premier Roofing", trade:"Roofer", location:"Fort Worth, TX", lat:32.75, lng:-97.33, phone:"(817) 555-0156", email:"info@txpremierroofing.com", jobs:74, years:6, verified:true },
  { id:6, name:"GreenScape Pro Landscaping", trade:"Landscaper", location:"Plano, TX", lat:33.02, lng:-96.70, phone:"(972) 555-0189", email:"hello@greenscapepro.com", jobs:132, years:4, verified:false },
  { id:7, name:"CoolBreeze HVAC Services", trade:"HVAC Technician", location:"Houston, TX", lat:29.76, lng:-95.37, phone:"(713) 555-0178", email:"service@coolbreezehvac.com", jobs:95, years:7, verified:true },
  { id:8, name:"ProPaint Masters", trade:"Painter", location:"Dallas, TX", lat:32.78, lng:-96.80, phone:"(214) 555-0145", email:"jobs@propaintmasters.com", jobs:180, years:9, verified:true },
  { id:9, name:"Foundation First Contractors", trade:"General Contractor", location:"Austin, TX", lat:30.27, lng:-97.74, phone:"(512) 555-0112", email:"info@foundationfirst.com", jobs:65, years:3, verified:false },
  { id:10, name:"Sparks & Wires Electric", trade:"Electrician", location:"Houston, TX", lat:29.76, lng:-95.37, phone:"(713) 555-0191", email:"service@sparkswires.com", jobs:142, years:11, verified:true },
  { id:11, name:"PipeDream Plumbing Co.", trade:"Plumber", location:"Dallas, TX", lat:32.78, lng:-96.80, phone:"(214) 555-0123", email:"hello@pipedreamco.com", jobs:88, years:5, verified:true },
  { id:12, name:"Apex Roofing Solutions", trade:"Roofer", location:"San Antonio, TX", lat:29.42, lng:-98.49, phone:"(210) 555-0134", email:"apex@roofingsolutions.com", jobs:56, years:4, verified:false },
  { id:13, name:"Lone Star Landscaping", trade:"Landscaper", location:"Austin, TX", lat:30.27, lng:-97.74, phone:"(512) 555-0167", email:"info@lonestarlawn.com", jobs:98, years:6, verified:true },
  { id:14, name:"BlueSky Realty Group", trade:"Realtor", location:"Houston, TX", lat:29.76, lng:-95.37, phone:"(713) 555-0156", email:"agents@blueskyrealty.com", jobs:245, years:15, verified:true },
  { id:15, name:"Arctic Air HVAC", trade:"HVAC Technician", location:"Fort Worth, TX", lat:32.75, lng:-97.33, phone:"(817) 555-0178", email:"service@arcticairhvac.com", jobs:67, years:5, verified:true },
  { id:16, name:"AllPro Electric", trade:"Electrician", location:"Dallas, TX", lat:32.78, lng:-96.80, phone:"(214) 555-0201", email:"info@allproelectric.com", jobs:203, years:14, verified:true },
  { id:17, name:"QuickFix Plumbing", trade:"Plumber", location:"Houston, TX", lat:29.76, lng:-95.37, phone:"(713) 555-0234", email:"dispatch@quickfixplumb.com", jobs:178, years:8, verified:true },
  { id:18, name:"Summit Roofing & Gutters", trade:"Roofer", location:"Austin, TX", lat:30.27, lng:-97.74, phone:"(512) 555-0189", email:"summit@roofingtx.com", jobs:112, years:9, verified:true },
  { id:19, name:"Prime Painting Co.", trade:"Painter", location:"San Antonio, TX", lat:29.42, lng:-98.49, phone:"(210) 555-0145", email:"prime@paintingco.com", jobs:94, years:6, verified:false },
  { id:20, name:"TruVista Real Estate", trade:"Realtor", location:"Austin, TX", lat:30.27, lng:-97.74, phone:"(512) 555-0212", email:"info@truvistare.com", jobs:156, years:10, verified:true },
  { id:21, name:"Metro Contractors Group", trade:"General Contractor", location:"Dallas, TX", lat:32.78, lng:-96.80, phone:"(214) 555-0178", email:"projects@metrocg.com", jobs:234, years:16, verified:true },
  { id:22, name:"SafeWire Electrical", trade:"Electrician", location:"Austin, TX", lat:30.27, lng:-97.74, phone:"(512) 555-0145", email:"service@safewire.com", jobs:67, years:3, verified:false },
  { id:23, name:"FlowMaster Plumbing", trade:"Plumber", location:"San Antonio, TX", lat:29.42, lng:-98.49, phone:"(210) 555-0198", email:"info@flowmaster.com", jobs:134, years:7, verified:true },
  { id:24, name:"Comfort Zone HVAC", trade:"HVAC Technician", location:"Dallas, TX", lat:32.78, lng:-96.80, phone:"(214) 555-0167", email:"schedule@comfortzhvac.com", jobs:89, years:6, verified:true },
  { id:25, name:"Evergreen Landscapes", trade:"Landscaper", location:"Houston, TX", lat:29.76, lng:-95.37, phone:"(713) 555-0212", email:"info@evergreenscapes.com", jobs:156, years:8, verified:true },
  { id:26, name:"Reliable Roofing TX", trade:"Roofer", location:"Houston, TX", lat:29.76, lng:-95.37, phone:"(713) 555-0198", email:"service@reliablerooftx.com", jobs:189, years:12, verified:true },
  { id:27, name:"NextLevel Builders", trade:"General Contractor", location:"San Antonio, TX", lat:29.42, lng:-98.49, phone:"(210) 555-0212", email:"build@nextlevelsa.com", jobs:98, years:5, verified:true },
  { id:28, name:"Brightside Painting", trade:"Painter", location:"Houston, TX", lat:29.76, lng:-95.37, phone:"(713) 555-0167", email:"info@brightsidepaint.com", jobs:112, years:7, verified:true },
  { id:29, name:"Texas Star Electric", trade:"Electrician", location:"Fort Worth, TX", lat:32.75, lng:-97.33, phone:"(817) 555-0123", email:"service@txstarelectric.com", jobs:78, years:4, verified:true },
  { id:30, name:"AquaPure Plumbing", trade:"Plumber", location:"Fort Worth, TX", lat:32.75, lng:-97.33, phone:"(817) 555-0145", email:"dispatch@aquapure.com", jobs:67, years:5, verified:false },
];

// ---- State ----
let currentUser = JSON.parse(localStorage.getItem('pf_user') || 'null');
let userLocation = JSON.parse(localStorage.getItem('pf_location') || 'null');
let chatOpen = false;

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
    // Update AI chat
    const gate = document.getElementById('aiAuthGate');
    const content = document.getElementById('aiChatContent');
    if (gate) gate.style.display = 'none';
    if (content) content.style.display = 'flex';
  } else {
    guestEls.forEach(e => e.style.display = 'flex');
    userEls.forEach(e => e.style.display = 'none');
    // Show auth gate in chat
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
        const state = data.address?.state || '';
        const locationStr = state ? `${city}, ${state}` : city;
        userLocation = { lat: latitude, lng: longitude, city: locationStr };
        localStorage.setItem('pf_location', JSON.stringify(userLocation));

        const locInput = document.getElementById('searchLocation');
        if (locInput) locInput.value = locationStr;

        const locDisplay = document.getElementById('locationDisplay');
        if (locDisplay) locDisplay.textContent = `📍 ${locationStr}`;

        showToast(`Location: ${locationStr}`, 'success');
      } catch (e) {
        userLocation = { lat: latitude, lng: longitude, city: 'Your Area' };
        localStorage.setItem('pf_location', JSON.stringify(userLocation));
        showToast('Location detected', 'success');
      }
    },
    () => showToast('Location permission denied', 'error'),
    { timeout: 10000 }
  );
}

// =====================================================
// SEARCH
// =====================================================
function performSearch() {
  if (!requireAuth('search')) return;

  const service = document.getElementById('searchService')?.value.trim().toLowerCase() || '';
  const location = document.getElementById('searchLocation')?.value.trim().toLowerCase() || '';

  if (!service && !location) {
    showToast('Enter a service or location to search', 'error');
    return;
  }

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
        No professionals found. Try a different search.
      </div>`;
  } else {
    let html = `
      <div class="search-results-header">
        <span><strong>${results.length}</strong> results for "${query}"</span>
        <button class="btn btn-ghost btn-xs" onclick="closeSearchResults()">✕ Close</button>
      </div>`;

    results.slice(0, 8).forEach(p => {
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

    container.innerHTML = html;
  }

  container.classList.add('active');
}

function closeSearchResults() {
  document.getElementById('searchResults')?.classList.remove('active');
}

// =====================================================
// AI CHAT — MISTRAL INTEGRATION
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

  callMistralAI(text);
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

async function callMistralAI(userMessage) {
  const locationInfo = userLocation ? `User's detected location: ${userLocation.city} (lat:${userLocation.lat}, lng:${userLocation.lng}).` : 'User location unknown — ask them for their location.';

  const systemPrompt = `You are ProFindr AI, a concise assistant for a service directory. Your job is to help users find the right professional (plumber, electrician, contractor, roofer, realtor, HVAC, painter, landscaper) near them.

AVAILABLE PROFESSIONALS DATABASE:
${JSON.stringify(professionals.map(p => ({ name: p.name, trade: p.trade, location: p.location, phone: p.phone, email: p.email, jobs: p.jobs, years: p.years, verified: p.verified })), null, 0)}

${locationInfo}

RULES:
1. When user asks to find professionals, search the database above and return matching results.
2. If user says "near me", use their detected location to find the closest matches by city.
3. If location is unknown and they say "near me", ask for their city.
4. Return results in this EXACT JSON format wrapped in <RESULTS> tags:
   <RESULTS>[{"name":"...", "trade":"...", "location":"...", "phone":"...", "email":"...", "jobs":N, "years":N, "verified":true/false}]</RESULTS>
5. After the JSON, add a brief friendly message.
6. Limit results to what the user asks for (e.g., "find 2" = return 2).
7. If no match found, say so and suggest alternatives.
8. Keep responses SHORT — 1-2 sentences max outside the results.
9. For non-search queries, just respond helpfully and briefly.`;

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
          { role: 'user', content: userMessage }
        ],
        max_tokens: 800,
        temperature: 0.3
      })
    });

    removeTyping();

    if (!res.ok) {
      const err = await res.text();
      console.error('Mistral API error:', err);
      addBotHTML('Sorry, I encountered an error. Please try again.');
      return;
    }

    const data = await res.json();
    const reply = data.choices?.[0]?.message?.content || 'No response received.';

    // Parse results if present
    const resultsMatch = reply.match(/<RESULTS>\s*([\s\S]*?)\s*<\/RESULTS>/);

    if (resultsMatch) {
      try {
        const results = JSON.parse(resultsMatch[1]);
        const textPart = reply.replace(/<RESULTS>[\s\S]*?<\/RESULTS>/, '').trim();

        let html = textPart ? `${textPart}<br><br>` : '';

        results.forEach(p => {
          html += `
            <div class="ai-result-card">
              <div class="ai-result-name">${p.verified ? '✅ ' : ''}${p.name}</div>
              <div class="ai-result-detail">📍 ${p.location} · ${p.jobs} jobs · ${p.years} yrs experience</div>
              <div class="ai-contact-actions">
                <a href="tel:${p.phone}" class="ai-contact-btn call"><i class="fas fa-phone"></i> ${p.phone}</a>
                <a href="mailto:${p.email}" class="ai-contact-btn email"><i class="fas fa-envelope"></i> Email</a>
              </div>
            </div>`;
        });

        addBotHTML(html);
      } catch (e) {
        addBotHTML(reply.replace(/<RESULTS>[\s\S]*?<\/RESULTS>/, ''));
      }
    } else {
      addBotHTML(reply);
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

// Toast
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

// Modal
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

// Mobile menu
function toggleMobileMenu() {
  const nav = document.getElementById('mobileNav');
  nav?.classList.toggle('active');
  document.body.style.overflow = nav?.classList.contains('active') ? 'hidden' : '';
}

// Tab switching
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

// Category click
function searchCategory(cat) {
  if (!requireAuth('browse professionals')) return;
  document.getElementById('searchService').value = cat;
  performSearch();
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
  if (result.ok) {
    closeModal('signupModal');
    showToast(`Welcome, ${name}!`, 'success');
  } else {
    if (errEl) { errEl.textContent = result.msg; errEl.classList.add('visible'); }
  }
}

function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('loginEmail')?.value;
  const password = document.getElementById('loginPassword')?.value;
  const errEl = document.getElementById('loginError');

  const result = login(email, password);
  if (result.ok) {
    closeModal('loginModal');
    showToast(`Welcome back!`, 'success');
  } else {
    if (errEl) { errEl.textContent = result.msg; errEl.classList.add('visible'); }
  }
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
  // Theme
  initTheme();

  // Auth UI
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
  document.getElementById('searchService')?.addEventListener('keydown', e => { if (e.key === 'Enter') performSearch(); });
  document.getElementById('searchLocation')?.addEventListener('keydown', e => { if (e.key === 'Enter') performSearch(); });

  // Auto-fill location if saved
  if (userLocation) {
    const locInput = document.getElementById('searchLocation');
    if (locInput) locInput.value = userLocation.city;
    const locDisplay = document.getElementById('locationDisplay');
    if (locDisplay) locDisplay.textContent = `📍 ${userLocation.city}`;
  }

  // Page fade in
  document.body.style.opacity = '0';
  requestAnimationFrame(() => {
    document.body.style.transition = 'opacity 0.4s ease';
    document.body.style.opacity = '1';
  });
});
