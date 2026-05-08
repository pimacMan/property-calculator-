// ── MA HUD FMR Data FY2026 ───────────────────
const MA_FMR = {
  'barnstable':         {label:'Barnstable County',        eff:1749,br1:1894,br2:2382,br3:2912,br4:3348},
  'berkshire':          {label:'Berkshire County',          eff:1029,br1:1146,br2:1489,br3:1822,br4:2074},
  'boston':             {label:'Boston-Cambridge-Quincy',   eff:2450,br1:2662,br2:3207,br3:3865,br4:4334},
  'brockton':           {label:'Brockton Metro',            eff:1733,br1:1885,br2:2416,br3:2949,br4:3446},
  'eastern worcester':  {label:'Eastern Worcester County',  eff:1691,br1:1823,br2:2347,br3:2865,br4:3468},
  'easton raynham':     {label:'Easton-Raynham',            eff:2166,br1:2179,br2:2854,br3:3485,br4:4217},
  'fitchburg':          {label:'Fitchburg-Leominster',      eff:1273,br1:1387,br2:1811,br3:2211,br4:2581},
  'franklin':           {label:'Franklin County',           eff:1098,br1:1223,br2:1601,br3:1955,br4:2464},
  'lawrence':           {label:'Lawrence Metro',            eff:1568,br1:1751,br2:2284,br3:2789,br4:3264},
  'lowell':             {label:'Lowell Metro',              eff:1595,br1:1733,br2:2243,br3:2739,br4:3042},
  'new bedford':        {label:'New Bedford Metro',         eff:1173,br1:1288,br2:1617,br3:1975,br4:2260},
  'pittsfield':         {label:'Pittsfield Metro',          eff:1073,br1:1189,br2:1555,br3:1898,br4:2143},
  'providence':         {label:'Providence-Fall River',     eff:1249,br1:1363,br2:1657,br3:2023,br4:2442},
  'springfield':        {label:'Springfield Metro',         eff:1102,br1:1234,br2:1570,br3:1922,br4:2286},
  'taunton':            {label:'Taunton-Mansfield-Norton',  eff:1621,br1:1750,br2:2112,br3:2578,br4:3017},
  'western worcester':  {label:'Western Worcester County',  eff:979, br1:1114,br2:1458,br3:1780,br4:2306},
  'worcester':          {label:'Worcester Metro',           eff:1421,br1:1541,br2:1993,br3:2433,br4:2763},
};

// city (lowercase) → FMR key
const CITY_FMR = {
  // Boston metro
  'boston':'boston','cambridge':'boston','somerville':'boston','waltham':'boston',
  'newton':'boston','quincy':'boston','brookline':'boston','medford':'boston',
  'malden':'boston','everett':'boston','revere':'boston','chelsea':'boston',
  'belmont':'boston','watertown':'boston','arlington':'boston','lexington':'boston',
  'woburn':'boston','burlington':'boston','bedford':'boston','concord':'boston',
  'framingham':'boston','natick':'boston','needham':'boston','dedham':'boston',
  'norwood':'boston','canton':'boston','stoughton':'boston','sharon':'boston',
  'walpole':'boston','milford':'boston','hopkinton':'boston','lynn':'boston',
  'peabody':'boston','salem':'boston','beverly':'boston','gloucester':'boston',
  'marblehead':'boston','swampscott':'boston','saugus':'boston','reading':'boston',
  'wilmington':'boston','andover':'boston','north andover':'boston','billerica':'boston',
  'tewksbury':'boston','chelmsford':'boston','weymouth':'boston','braintree':'boston',
  'milton':'boston','randolph':'boston','holbrook':'boston','avon':'boston',
  'abington':'boston','whitman':'boston','hanson':'boston','rockland':'boston',
  'scituate':'boston','cohasset':'boston','hingham':'boston','hull':'boston',
  'marshfield':'boston','duxbury':'boston','pembroke':'boston','hanover':'boston',
  // Lowell
  'lowell':'lowell','dracut':'lowell','tyngsborough':'lowell','dunstable':'lowell',
  'groton':'lowell','pepperell':'lowell','townsend':'lowell','ashby':'lowell',
  // Lawrence
  'lawrence':'lawrence','methuen':'lawrence','haverhill':'lawrence','merrimac':'lawrence',
  'groveland':'lawrence','georgetown':'lawrence','boxford':'lawrence',
  'newburyport':'lawrence','amesbury':'lawrence','salisbury':'lawrence',
  'newbury':'lawrence','rowley':'lawrence','ipswich':'lawrence',
  // Brockton
  'brockton':'brockton','bridgewater':'brockton','east bridgewater':'brockton',
  'west bridgewater':'brockton','kingston':'brockton','plymouth':'brockton',
  'carver':'brockton','wareham':'brockton','middleborough':'brockton',
  'lakeville':'brockton','plympton':'brockton','halifax':'brockton',
  // Easton-Raynham
  'easton':'easton raynham','raynham':'easton raynham',
  // Taunton
  'taunton':'taunton','mansfield':'taunton','norton':'taunton',
  'north attleborough':'taunton','attleboro':'taunton',
  // New Bedford
  'new bedford':'new bedford','dartmouth':'new bedford','fairhaven':'new bedford',
  'acushnet':'new bedford','mattapoisett':'new bedford','marion':'new bedford',
  // Providence/Fall River
  'fall river':'providence','somerset':'providence','swansea':'providence',
  'rehoboth':'providence','seekonk':'providence','dighton':'providence',
  'berkley':'providence','freetown':'providence','westport':'providence',
  // Worcester
  'worcester':'worcester','auburn':'worcester','millbury':'worcester',
  'grafton':'worcester','shrewsbury':'worcester','boylston':'worcester',
  'west boylston':'worcester','holden':'worcester','paxton':'worcester','leicester':'worcester',
  // Eastern Worcester
  'marlborough':'eastern worcester','westborough':'eastern worcester',
  'northborough':'eastern worcester','southborough':'eastern worcester',
  // Fitchburg
  'fitchburg':'fitchburg','leominster':'fitchburg','gardner':'fitchburg',
  'westminster':'fitchburg','lunenburg':'fitchburg','sterling':'fitchburg',
  // Springfield
  'springfield':'springfield','chicopee':'springfield','holyoke':'springfield',
  'westfield':'springfield','agawam':'springfield','west springfield':'springfield',
  'ludlow':'springfield','longmeadow':'springfield','east longmeadow':'springfield',
  'palmer':'springfield','ware':'springfield',
  // Pittsfield
  'pittsfield':'pittsfield','lenox':'pittsfield','dalton':'pittsfield',
  'lanesborough':'pittsfield','richmond':'pittsfield',
  // Franklin
  'greenfield':'franklin','montague':'franklin','orange':'franklin',
  'deerfield':'franklin','northfield':'franklin','turners falls':'franklin',
  // Barnstable/Cape Cod
  'barnstable':'barnstable','hyannis':'barnstable','falmouth':'barnstable',
  'sandwich':'barnstable','yarmouth':'barnstable','dennis':'barnstable',
  'harwich':'barnstable','chatham':'barnstable','orleans':'barnstable',
  'brewster':'barnstable','eastham':'barnstable','wellfleet':'barnstable',
  'truro':'barnstable','provincetown':'barnstable','mashpee':'barnstable','bourne':'barnstable',
};

const COUNTY_FMR = {
  'barnstable county':'barnstable','berkshire county':'berkshire',
  'bristol county':'taunton','dukes county':'boston','essex county':'boston',
  'franklin county':'franklin','hampden county':'springfield','hampshire county':'springfield',
  'middlesex county':'boston','nantucket county':'barnstable','norfolk county':'boston',
  'plymouth county':'brockton','suffolk county':'boston','worcester county':'worcester',
};

// Current FMR match (set when geocoded)
let _currentFMR = null;
let _currentFMRBr = 2; // bedroom count to use

function lookupFMRByAddress(address) {
  const lower = address.toLowerCase();
  // Try city match first
  for (const [city, key] of Object.entries(CITY_FMR)) {
    if (lower.includes(city)) return { key, fmr: MA_FMR[key] };
  }
  // Try county match
  for (const [county, key] of Object.entries(COUNTY_FMR)) {
    if (lower.includes(county)) return { key, fmr: MA_FMR[key] };
  }
  return null;
}

async function geocodeAndFMR(address) {
  const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(address)}&format=json&addressdetails=1&limit=1`;
  const r = await fetch(url, { headers: { 'Accept-Language': 'en' } });
  if (!r.ok) return null;
  const data = await r.json();
  if (!data.length) return null;
  const addr = data[0].address || {};
  const city   = (addr.city || addr.town || addr.village || '').toLowerCase();
  const county = (addr.county || '').toLowerCase();
  const state  = (addr.state || '').toLowerCase();
  if (!state.includes('massachusetts') && !state.includes(' ma')) return null;
  // Try city then county
  const cityMatch = CITY_FMR[city];
  if (cityMatch) return { key: cityMatch, fmr: MA_FMR[cityMatch], resolvedCity: city };
  for (const [cKey, fKey] of Object.entries(COUNTY_FMR)) {
    if (county.includes(cKey.replace(' county', ''))) return { key: fKey, fmr: MA_FMR[fKey], resolvedCity: city };
  }
  return null;
}

function showFMRBanner(match, address) {
  if (!match) return;
  _currentFMR = match.fmr;
  const banner = document.getElementById('fmrBanner');
  const text   = document.getElementById('fmrBannerText');
  text.textContent = `🏘 HUD FY2026 FMR — ${match.fmr.label}: 1BR $${match.fmr.br1.toLocaleString()} · 2BR $${match.fmr.br2.toLocaleString()} · 3BR $${match.fmr.br3.toLocaleString()}/mo`;
  banner.classList.remove('hidden');
}

function applyFMRRents() {
  if (!_currentFMR) return;
  const propType = parseInt(document.getElementById('propType').value) || 0;
  if (propType < 2) {
    setListingStatus('warn', 'Select a multi-family property type first to apply FMR rents.');
    return;
  }
  // Use 2BR rate as default per unit
  const rate = _currentFMR.br2;
  if (propType >= 2) document.getElementById('rent1').value = rate;
  if (propType >= 3) document.getElementById('rent2').value = rate;
  if (propType >= 4) document.getElementById('rent3').value = rate;
  calculate();
  setListingStatus('success', `✓ Applied HUD 2BR FMR $${rate.toLocaleString()}/mo to each rental unit.`);
}

// ── Save / Compare ────────────────────────────
const STORAGE_KEY = 'prop_calc_saved_v1';

function getSaved() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); } catch { return []; }
}
function putSaved(arr) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));
}

function saveProperty() {
  // Gather all inputs + current calc
  const price      = parseFloat(document.getElementById('purchasePrice').value) || 0;
  const baseRate   = parseFloat(document.getElementById('baseRate').value)       || 0;
  const term       = parseFloat(document.getElementById('mortgageTerm').value)   || 0;
  const taxRate    = parseFloat(document.getElementById('taxRate').value)         || 0;
  const insPerUnit = parseFloat(document.getElementById('insurancePerUnit').value)|| 0;
  const buydownPct = parseFloat(document.getElementById('buydownPercent').value)  || 0;
  const inspFee    = parseFloat(document.getElementById('inspectionFee').value)   || 0;
  const reinspFee  = parseFloat(document.getElementById('reinspectionFee').value) || 0;
  const availFunds = parseFloat(document.getElementById('availableFunds').value)  || 0;
  const propType   = parseInt(document.getElementById('propType').value)          || 1;
  const rent1      = parseFloat(document.getElementById('rent1').value) || 0;
  const rent2      = parseFloat(document.getElementById('rent2').value) || 0;
  const rent3      = parseFloat(document.getElementById('rent3').value) || 0;

  if (!price || !baseRate || !term) {
    alert('Please enter at least a purchase price, interest rate, and mortgage term before saving.');
    return;
  }

  // Recalc for stored values
  const finalRate     = Math.max(0, baseRate - buydownPct);
  const buydownAmount = price * (buydownPct * 6 / 100);
  const r     = (finalRate / 100) / 12;
  const n     = term * 12;
  const pAndI = r > 0 ? price * (r * Math.pow(1+r,n)) / (Math.pow(1+r,n)-1) : price/n;
  const monthlyTax = (price * (taxRate / 100)) / 12;
  const monthlyIns = insPerUnit * propType;
  const grossPITI  = pAndI + monthlyTax + monthlyIns;
  const totalRent  = (rent1+rent2+rent3) * 0.75;
  const netPITI    = grossPITI - totalRent;
  const prepIns    = monthlyIns * 12;
  const prepInt    = Math.ceil((price * (finalRate/100) / 365) * 15);
  const escIns     = monthlyIns * 3;
  const escTax     = monthlyTax * 3;
  const reserves   = grossPITI * ({1:2,2:4,3:5,4:6}[propType]||2);
  const totalMRF   = prepIns + prepInt + escIns + escTax + reserves + buydownAmount + inspFee + reinspFee;
  const surplus    = availFunds - totalMRF;

  // Get address from listing URL field or status
  const urlVal = document.getElementById('listingUrl').value.trim();
  const statusEl = document.getElementById('listingStatus');
  let address = urlVal || 'Unknown address';
  if (statusEl && statusEl.textContent.includes('"')) {
    const m = statusEl.textContent.match(/"([^"]+)"/);
    if (m) address = m[1];
  }
  const propTypeLabels = {1:'Single Family',2:'Two Family',3:'Three Family',4:'Four Family'};

  const entry = {
    id: Date.now(),
    address,
    propTypeLabel: propTypeLabels[propType] || '',
    price, finalRate, netPITI: Math.round(netPITI), totalMRF: Math.round(totalMRF),
    surplus: Math.round(surplus), availFunds,
    savedAt: new Date().toLocaleDateString('en-US', {month:'short',day:'numeric',year:'numeric'})
  };

  const arr = getSaved();
  arr.unshift(entry);
  putSaved(arr);
  renderSaved();

  const btn = document.getElementById('starBtn');
  btn.textContent = '★';
  btn.classList.add('starred');
  setTimeout(() => { btn.textContent = '☆'; btn.classList.remove('starred'); }, 2000);
}

function deleteSaved(id) {
  putSaved(getSaved().filter(e => e.id !== id));
  renderSaved();
}

function clearAllSaved() {
  if (!confirm('Remove all saved properties?')) return;
  localStorage.removeItem(STORAGE_KEY);
  renderSaved();
}

function renderSaved() {
  const arr  = getSaved();
  const sec  = document.getElementById('savedSection');
  const list = document.getElementById('savedList');
  if (!arr.length) { sec.style.display = 'none'; return; }
  sec.style.display = 'block';
  list.innerHTML = arr.map(e => {
    const isS = e.surplus >= 0;
    const surplusLabel = isS ? `Surplus ${fmtM(e.surplus)}` : `Deficit ${fmtM(Math.abs(e.surplus))}`;
    return `<div class="saved-card">
      <button class="saved-card-delete" onclick="deleteSaved(${e.id})" title="Remove">✕</button>
      <div class="saved-card-address">${e.address}<br><small style="color:var(--text-muted);font-weight:400">${e.propTypeLabel}</small></div>
      <div class="saved-card-rows">
        <div class="saved-card-row"><span>Price</span><strong>${fmtM(e.price)}</strong></div>
        <div class="saved-card-row"><span>Rate</span><strong>${e.finalRate.toFixed(3)}%</strong></div>
        <div class="saved-card-row"><span>PITI/mo</span><strong>${fmtM(e.netPITI)}</strong></div>
        <div class="saved-card-row"><span>Total MRF</span><strong>${fmtM(e.totalMRF)}</strong></div>
        <div class="saved-card-row"><span>Available</span><strong>${fmtM(e.availFunds)}</strong></div>
      </div>
      <div class="saved-card-surplus ${isS?'is-surplus':'is-deficit'}">${surplusLabel}</div>
      <div class="saved-card-date">Saved ${e.savedAt}</div>
    </div>`;
  }).join('');
}

function fmtM(n) {
  if (isNaN(n)) return '—';
  const abs = Math.abs(n);
  return (n<0?'-$':'$') + abs.toLocaleString('en-US',{maximumFractionDigits:0});
}

// Init saved on load
document.addEventListener('DOMContentLoaded', renderSaved);
