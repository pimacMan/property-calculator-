// ── Helpers ───────────────────────────────────
function setText(id,t){const e=document.getElementById(id);if(e)e.textContent=t;}
function formatMoney(n){if(isNaN(n)||n===null)return'—';const a=Math.abs(n);return(n<0?'-$':'$')+a.toLocaleString('en-US',{maximumFractionDigits:0});}
function setVisible(id,show){const e=document.getElementById(id);if(!e)return;show?e.classList.remove('hidden'):e.classList.add('hidden');}

document.addEventListener('DOMContentLoaded',()=>{calculate();});

// ── Rent Toggle ───────────────────────────────
function toggleRentInputs(){
  const t=parseInt(document.getElementById('propType').value)||1;
  setVisible('rentSection',t>=2);setVisible('rent1Wrap',t>=2);
  setVisible('rent2Wrap',t>=3);setVisible('rent3Wrap',t===4);
  if(t<2)document.getElementById('rent1').value='';
  if(t<3)document.getElementById('rent2').value='';
  if(t<4)document.getElementById('rent3').value='';
  calculate();
}

// ── Calculator ────────────────────────────────
function calculate(){
  const price=parseFloat(document.getElementById('purchasePrice').value)||0;
  const baseRate=parseFloat(document.getElementById('baseRate').value)||0;
  const term=parseFloat(document.getElementById('mortgageTerm').value)||0;
  const taxRate=parseFloat(document.getElementById('taxRate').value)||0;
  const insPerUnit=parseFloat(document.getElementById('insurancePerUnit').value)||0;
  const buydownPct=parseFloat(document.getElementById('buydownPercent').value)||0;
  const inspFee=parseFloat(document.getElementById('inspectionFee').value)||0;
  const reinspFee=parseFloat(document.getElementById('reinspectionFee').value)||0;
  const availFunds=parseFloat(document.getElementById('availableFunds').value)||0;
  const propType=parseInt(document.getElementById('propType').value)||1;
  const rent1=parseFloat(document.getElementById('rent1').value)||0;
  const rent2=parseFloat(document.getElementById('rent2').value)||0;
  const rent3=parseFloat(document.getElementById('rent3').value)||0;
  const totalRent=rent1+rent2+rent3;

  if(!price||!baseRate||!term){setVisible('resultsContent',false);setVisible('resultsPlaceholder',true);return;}

  const finalRate=Math.max(0,baseRate-buydownPct);
  const buydownAmount=price*(buydownPct*6/100);
  const r=(finalRate/100)/12,n=term*12;
  const pAndI=r>0?price*(r*Math.pow(1+r,n))/(Math.pow(1+r,n)-1):price/n;
  const monthlyTax=(price*(taxRate/100))/12;
  const monthlyIns=insPerUnit*propType;
  const grossPITI=pAndI+monthlyTax+monthlyIns;
  const rentOffset=totalRent*0.75;
  const netPITI=grossPITI-rentOffset;
  const prepIns=monthlyIns*12;
  const prepInt=Math.ceil((price*(finalRate/100)/365)*15);
  const escIns=monthlyIns*3,escTax=monthlyTax*3;
  const reserveMonths={1:2,2:4,3:5,4:6}[propType]||2;
  const reserves=grossPITI*reserveMonths;
  const totalMRF=prepIns+prepInt+escIns+escTax+reserves+buydownAmount+inspFee+reinspFee;
  const surplus=availFunds-totalMRF;

  setVisible('resultsContent',true);setVisible('resultsPlaceholder',false);
  setText('outRate',finalRate.toFixed(3)+'%');
  setText('outBuydown',formatMoney(Math.round(buydownAmount)));
  setText('outMortgage',formatMoney(price));
  setText('outPITI',formatMoney(Math.round(netPITI)));
  document.getElementById('pitiNote').textContent=totalRent>0
    ?`Gross PITI ${formatMoney(Math.round(grossPITI))} − 75% rent offset (${formatMoney(Math.round(rentOffset))})`
    :'Principal · Interest · Taxes · Insurance';
  setText('outPrepIns',formatMoney(Math.round(prepIns)));
  setText('outPrepInt',formatMoney(prepInt));
  setText('outEscIns',formatMoney(Math.round(escIns)));
  setText('outEscTax',formatMoney(Math.round(escTax)));
  setText('outBuydownMRF',formatMoney(Math.round(buydownAmount)));
  setText('outReserves',formatMoney(Math.round(reserves)));
  setText('reserveMonthsLabel',reserveMonths);
  setText('outFees',formatMoney(inspFee+reinspFee));
  setText('outTotalMRF',formatMoney(Math.round(totalMRF)));
  setText('outAvailFunds',formatMoney(availFunds));
  setText('outSurplus',formatMoney(Math.round(surplus)));

  const sc=document.getElementById('surplusCard');
  const sae=document.getElementById('outSurplus');
  const ste=document.getElementById('surplusDeficitText');
  const sb=document.getElementById('surplusBar');
  if(surplus>=0){
    sc.classList.add('is-surplus');sc.classList.remove('is-deficit');
    sae.style.color='var(--green)';ste.textContent='Surplus';
    sb.style.background='var(--green)';sb.style.width=Math.min(100,(surplus/totalMRF)*100)+'%';
  }else{
    sc.classList.add('is-deficit');sc.classList.remove('is-surplus');
    sae.style.color='var(--red)';ste.textContent='Deficit';
    sb.style.background='var(--red)';sb.style.width=Math.min(100,(Math.abs(surplus)/totalMRF)*100)+'%';
  }

  // ── Sync to Cash Flow Tab ──
  const cfRent = document.getElementById('cfGrossRent');
  if(cfRent && document.activeElement !== cfRent) cfRent.value = totalRent;
  const cfIns = document.getElementById('cfInsurance');
  if(cfIns && document.activeElement !== cfIns) cfIns.value = monthlyIns;
  const cfTax = document.getElementById('cfTax');
  if(cfTax && document.activeElement !== cfTax) cfTax.value = monthlyTax;
  const cfPrc = document.getElementById('cfPrice');
  if(cfPrc && document.activeElement !== cfPrc) cfPrc.value = price;
  const cfTrm = document.getElementById('cfTerm');
  if(cfTrm && document.activeElement !== cfTrm) cfTrm.value = term;
  const cfRt = document.getElementById('cfRate');
  if(cfRt && document.activeElement !== cfRt) cfRt.value = finalRate;

  if (typeof calculateCashFlow === 'function') calculateCashFlow();
}

// ── Listing Fetch ─────────────────────────────
function detectSource(u){
  if(/zillow\.com/i.test(u))return'Zillow';
  if(/redfin\.com/i.test(u))return'Redfin';
  if(/realtor\.com/i.test(u))return'Realtor.com';
  if(/trulia\.com/i.test(u))return'Trulia';
  return'Listing';
}

async function timedFetch(url,ms=15000){
  const c=new AbortController(),t=setTimeout(()=>c.abort(),ms);
  try{const r=await fetch(url,{signal:c.signal});clearTimeout(t);return r;}
  catch(e){clearTimeout(t);throw e;}
}

async function fetchListing(){
  const raw=(document.getElementById('listingUrl').value||'').trim();
  if(!raw){setListingStatus('error','Please enter a URL or address.');return;}

  const btn=document.getElementById('fetchBtn');
  btn.disabled=true;setVisible('fetchSpinner',true);
  setVisible('listingChips',false);
  document.getElementById('fmrBanner').classList.add('hidden');
  setListingStatus('loading','Looking up\u2026');

  const isURL=raw.startsWith('http');
  let data=null,method='';

  try{
    if(isURL){
      const src=detectSource(raw);
      if(src==='Zillow'){({data,method}=await fetchZillow(raw));}
      else{({data,method}=await fetchViaJina(raw,src));}
    } else {
      // Address mode: geocode + FMR
      data={address:raw,redFlags:[]};method='address entry';
      try{
        const match=await geocodeAndFMR(raw);
        if(match){showFMRBanner(match,raw);}
      }catch{}
    }
  }catch(e){console.error(e);}

  btn.disabled=false;setVisible('fetchSpinner',false);

  if(!data||(!data.price&&!data.address&&!data.beds)){
    if(isURL&&detectSource(raw)==='Zillow'){
      const u=extractAddressFromUrl(raw,'Zillow');
      if(u){setListingStatus('warn',`Zillow blocks bots. Address parsed: ${u.address}. Enter price manually.`);
        data={address:u.address,redFlags:[]};}
    } else if(!isURL){
      setListingStatus('success',`Address saved: "${raw}". Select property type to apply HUD rents.`);
      return;
    } else {
      setListingStatus('error','Could not extract data. Enter details manually.');return;
    }
  }

  if(data){
    populateFromListing(data);
    renderRedFlags(data.redFlags||[]);
    renderChips(data);
    // Try FMR for address
    const addr=data.address||raw;
    if(addr){
      try{
        const fmrKey=lookupFMRByAddress(addr);
        if(fmrKey){showFMRBanner(fmrKey,addr);}
        else{
          const geoMatch=await geocodeAndFMR(addr);
          if(geoMatch)showFMRBanner(geoMatch,addr);
        }
      }catch{}
    }
    const lbl=data.address?`"${data.address.split(',')[0]}"`:detectSource(raw);
    setListingStatus('success',`\u2713 Loaded from ${lbl} via ${method}${data.price?'':' \u2014 enter price manually'}`);
  }
}

async function fetchZillow(rawUrl){
  try{
    const r=await timedFetch(`https://r.jina.ai/${rawUrl}`,18000);
    if(r.ok){const t=await r.text();
      if(!t.includes('Access to this page has been denied')&&!t.includes('Press & Hold')){
        const d=parseMarkdownListing(t,rawUrl);
        if(d&&(d.price||d.beds))return{data:d,method:'Jina AI reader'};
      }
    }
  }catch{}
  const u=extractAddressFromUrl(rawUrl,'Zillow');
  return{data:u?{...u,redFlags:[]}:null,method:'URL parsing (Zillow blocks bots)'};
}

async function fetchViaJina(rawUrl,source){
  const r=await timedFetch(`https://r.jina.ai/${rawUrl}`,20000);
  if(!r.ok)throw new Error(r.status);
  const text=await r.text();
  if(text.includes('Access to this page has been denied'))throw new Error('blocked');
  return{data:parseMarkdownListing(text,rawUrl),method:'Jina AI reader'};
}

function parseMarkdownListing(text,url){
  const data={source:detectSource(url),redFlags:[]};
  // Price: first $50k–$10M value
  const pm=/\$\s*([\d,]+)/g;let m;
  while((m=pm.exec(text))!==null){const v=parseFloat(m[1].replace(/,/g,''));if(v>=50000&&v<=10000000){data.price=v;break;}}
  // Address from title line
  const tm=text.match(/^Title:\s*(.+)/m);
  if(tm)data.address=tm[1].split(' - ')[0].split('|')[0].trim();
  if(!data.address){const fu=extractAddressFromUrl(url,data.source);if(fu)data.address=fu.address;}
  // Beds/baths/sqft
  const bm=text.match(/(\d+)\s*(?:bed(?:room)?s?|bd)(?:\s|\/|$)/i);if(bm)data.beds=parseInt(bm[1]);
  const bam=text.match(/([\d.]+)\s*(?:bath(?:room)?s?|ba)(?:\s|\/|$)/i);if(bam)data.baths=parseFloat(bam[1]);
  const sm=text.match(/([\d,]+)\s*(?:sq\.?\s*ft\.?|sqft|square\s*feet)/i);if(sm)data.sqft=parseInt(sm[1].replace(/,/g,''));
  // Year built
  const ym=text.match(/(\d{4})\s*Year\s*Built/i)||text.match(/Year\s*Built[:\s]*(\d{4})/i)||text.match(/Built\s*in[:\s]*(\d{4})/i);
  if(ym)data.yearBuilt=parseInt(ym[1]);
  // HOA
  const hm=text.match(/\$\s*([\d,]+)\s*\/\s*mo\s*HOA/i)||text.match(/HOA[^0-9$]*\$?([\d,]+)\s*\/\s*mo/i)||text.match(/HOA\s+Dues[:\s]*\$?([\d,]+)/i);
  if(hm)data.hoaFee=parseFloat(hm[1].replace(/,/g,''));
  // Days on market
  const dm=text.match(/(\d+)\s*days?\s*(?:on|on\s*the)\s*(?:Redfin|Zillow|market)/i);if(dm)data.daysOnMarket=parseInt(dm[1]);
  // Property type
  if(/multi[\s-]?family|two[\s-]?family|duplex/i.test(text))data.propertyType='TWO_FAMILY';
  else if(/three[\s-]?family|triplex/i.test(text))data.propertyType='THREE_FAMILY';
  else if(/single[\s-]?family|sfr/i.test(text))data.propertyType='SINGLE_FAMILY';
  // Flags
  data.isDistressed=/foreclosure|short\s*sale|bank.?owned|\bREO\b/i.test(text);
  data.priceReduced=/price\s*(?:reduced|cut|drop)|reduced\s*from/i.test(text);
  data.floodZone=/flood\s*zone|FEMA\s*flood/i.test(text);
  data.hasLead=/lead.?paint/i.test(text);data.hasMold=/\bmold\b/i.test(text);
  data.sellsAsIs=/\bas.?is\b/i.test(text);data.noPermit=/unpermitted|without\s*permit/i.test(text);
  buildRedFlags(data);
  return data;
}

function extractAddressFromUrl(url,source){
  try{
    const u=new URL(url);
    if(source==='Zillow'){
      const m=u.pathname.match(/\/homedetails\/([^/]+)\/(\d+)_zpid/);
      if(m)return{address:m[1].replace(/-/g,' ').replace(/\b([a-z])/g,c=>c.toUpperCase()),zpid:m[2]};
    } else if(source==='Redfin'){
      const m=u.pathname.match(/\/([A-Z]{2})\/([^/]+)\/([^/]+)\/?(?:unit-([^/]+)\/)?home\/(\d+)/);
      if(m)return{address:`${m[3].replace(/-/g,' ')}${m[4]?' Unit '+m[4]:''}, ${m[2].replace(/-/g,' ')}, ${m[1]}`};
    }
  }catch{}
  return null;
}

function populateFromListing(data){
  if(data.price)document.getElementById('purchasePrice').value=Math.round(data.price);
  if(data.hoaFee){
      const hoaEl = document.getElementById('cfHoa');
      if(hoaEl) hoaEl.value = Math.round(data.hoaFee);
  }
  if(data.propertyType){
    const pt=data.propertyType.toLowerCase();
    let val=null;
    if(/single|sfr/i.test(pt))val='1';
    else if(/two|duplex|2.fam/i.test(pt))val='2';
    else if(/three|triplex|3.fam/i.test(pt))val='3';
    else if(/four|quad|4.fam/i.test(pt))val='4';
    if(val){document.getElementById('propType').value=val;toggleRentInputs();}
  }
  calculate();
}

function buildRedFlags(data){
  const f=(sev,text)=>data.redFlags.push({sev,text});
  if(data.isDistressed)f('high','Distressed sale (foreclosure/short sale/bank-owned) — expect deferred maintenance and as-is condition.');
  if(data.priceReduced)f('medium','Price has been reduced — may signal issues or extended time on market.');
  if(data.daysOnMarket>90)f('high',`${data.daysOnMarket} days on market — extended listing often signals problems.`);
  else if(data.daysOnMarket>45)f('medium',`${data.daysOnMarket} days on market — above average; worth investigating.`);
  if(data.hoaFee>500)f('high',`HOA $${data.hoaFee}/mo — very high, adds significantly to monthly costs.`);
  else if(data.hoaFee>300)f('medium',`HOA $${data.hoaFee}/mo — elevated, budget this beyond PITI.`);
  else if(data.hoaFee>0)f('info',`HOA $${data.hoaFee}/mo — factor into your monthly budget.`);
  if(data.yearBuilt&&data.yearBuilt<1978)f('high',`Built ${data.yearBuilt} — pre-1978: lead paint risk, mandatory disclosure required.`);
  else if(data.yearBuilt&&data.yearBuilt<1950)f('high',`Built ${data.yearBuilt} — likely outdated plumbing, wiring, or asbestos.`);
  else if(data.yearBuilt&&data.yearBuilt<1990)f('low',`Built ${data.yearBuilt} — mechanicals aging, inspect HVAC/roof carefully.`);
  if(data.floodZone)f('high','FEMA flood zone — mandatory flood insurance required.');
  if(data.hasLead)f('high','Lead paint mentioned — get certified lead inspection.');
  if(data.hasMold)f('high','Mold referenced — professional assessment required before purchase.');
  if(data.sellsAsIs)f('medium','Sold "as-is" — seller won\'t repair; budget for unknown costs.');
  if(data.noPermit)f('medium','Unpermitted work — may need costly remediation or sign-off.');
}

function renderRedFlags(flags){
  const sec=document.getElementById('redFlagsSection');
  const list=document.getElementById('redFlagsList');
  if(!flags||!flags.length){sec.classList.add('hidden');return;}
  list.innerHTML=flags.map(f=>`<li class="red-flag-item sev-${f.sev}"><div class="flag-dot"></div><span>${f.text}</span></li>`).join('');
  sec.classList.remove('hidden');
}

function renderChips(data){
  const wrap=document.getElementById('listingChips');
  const chips=[];
  if(data.price)chips.push(`💰 <strong>${formatMoney(data.price)}</strong>`);
  if(data.beds)chips.push(`🛏 <strong>${data.beds}</strong> bed`);
  if(data.baths)chips.push(`🚿 <strong>${data.baths}</strong> bath`);
  if(data.sqft)chips.push(`📐 <strong>${data.sqft.toLocaleString()}</strong> sqft`);
  if(data.yearBuilt)chips.push(`🏗 Built <strong>${data.yearBuilt}</strong>`);
  if(data.daysOnMarket)chips.push(`📅 <strong>${data.daysOnMarket}</strong> days listed`);
  if(data.hoaFee)chips.push(`🏢 HOA <strong>$${data.hoaFee}/mo</strong>`);
  if(!chips.length){wrap.classList.add('hidden');return;}
  wrap.innerHTML=chips.map(c=>`<span class="chip">${c}</span>`).join('');
  wrap.classList.remove('hidden');
}

function setListingStatus(type,msg,hide=false){
  const el=document.getElementById('listingStatus');
  if(hide){el.classList.add('hidden');return;}
  el.className=`listing-status status-${type}`;
  el.textContent=msg;el.classList.remove('hidden');
}

// ── Tabs Logic ───────────────────────────────
function switchTab(tabId) {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
    
    event.currentTarget.classList.add('active');
    document.getElementById('tab-' + tabId).classList.add('active');
    
    if (tabId === 'cashflow') calculateCashFlow();
}

// ── Cash Flow Calculator ──────────────────────
function calculateCashFlow() {
    // Income
    const grossRent = parseFloat(document.getElementById('cfGrossRent').value) || 0;
    const addIncome = parseFloat(document.getElementById('cfAddIncome').value) || 0;
    const vacancyPct = parseFloat(document.getElementById('cfVacancy').value) || 0;
    
    const grossIncome = grossRent + addIncome;
    const vacancyLoss = grossIncome * (vacancyPct / 100);
    const grossCashFlow = grossIncome - vacancyLoss;

    // Expenses
    const mgmt = parseFloat(document.getElementById('cfPropMgmt').value) || 0;
    const maint = parseFloat(document.getElementById('cfMaintenance').value) || 0;
    const util = parseFloat(document.getElementById('cfUtilities').value) || 0;
    const repairs = parseFloat(document.getElementById('cfRepairs').value) || 0;
    const hoa = parseFloat(document.getElementById('cfHoa').value) || 0;
    const ins = parseFloat(document.getElementById('cfInsurance').value) || 0;
    const tax = parseFloat(document.getElementById('cfTax').value) || 0;
    
    const totalOpEx = mgmt + maint + util + repairs + hoa + ins + tax;

    // NOI
    const noi = grossCashFlow - totalOpEx;

    // Debt Service
    const price = parseFloat(document.getElementById('cfPrice').value) || 0;
    const down = parseFloat(document.getElementById('cfDown').value) || 0;
    const term = parseFloat(document.getElementById('cfTerm').value) || 0;
    const rate = parseFloat(document.getElementById('cfRate').value) || 0;
    
    const loanAmt = Math.max(0, price - down);
    const r = (rate / 100) / 12;
    const n = term * 12;
    const mortgage = (r > 0 && n > 0 && loanAmt > 0) ? loanAmt * (r * Math.pow(1+r,n)) / (Math.pow(1+r,n)-1) : (n > 0 ? loanAmt/n : 0);

    const netCashFlow = noi - mortgage;

    // Metrics
    const capRate = price > 0 ? (noi * 12) / price : 0;
    const coc = down > 0 ? (netCashFlow * 12) / down : 0;
    
    const onePctRatio = price > 0 ? grossIncome / price : 0;
    const onePctPass = onePctRatio >= 0.01;
    
    const fiftyPctRatio = grossIncome > 0 ? totalOpEx / grossIncome : 0;
    const fiftyPctPass = grossIncome > 0 && fiftyPctRatio <= 0.50;

    // Render
    setText('outCfGrossFlow', formatMoney(grossCashFlow));
    setText('outCfOpEx', formatMoney(totalOpEx));
    
    const noiEl = document.getElementById('outCfNoi');
    noiEl.textContent = formatMoney(noi);
    noiEl.style.color = noi >= 0 ? 'var(--green)' : 'var(--red)';

    setText('outCfMortgage', formatMoney(mortgage));
    
    const netEl = document.getElementById('outCfNetFlow');
    netEl.textContent = formatMoney(netCashFlow);
    netEl.style.color = netCashFlow >= 0 ? 'var(--green)' : 'var(--red)';

    setText('outCfCapRate', (capRate * 100).toFixed(2) + '%');
    setText('outCfCoc', down > 0 ? (coc * 100).toFixed(2) + '%' : '— (No down pmt)');
    
    setText('outCf1PctVal', (onePctRatio * 100).toFixed(2) + '%');
    const oneCheck = document.getElementById('outCf1PctCheck');
    oneCheck.textContent = onePctPass ? '✅' : '❌';
    
    setText('outCf50PctVal', (fiftyPctRatio * 100).toFixed(2) + '%');
    const fiftyCheck = document.getElementById('outCf50PctCheck');
    fiftyCheck.textContent = fiftyPctPass ? '✅' : '❌';
}
