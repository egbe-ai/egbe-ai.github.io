(() => {
'use strict';
// All dollar inputs are exact integer cents. No fee or ad amount is inferred.
function ceiling({risk,net,target}) {
  const amount = /^(?:\d{1,9}(?:[.,]\d{1,2})?|[.,]\d{1,2})$/;
  const valid = (v,pattern) => typeof v==='string' && !/\s/.test(v) && pattern.test(v);
  const cents = v => {
    const [whole,fraction=''] = v.replace(/^-/,'').split(/[.,]/);
    return (v.startsWith('-')?-1n:1n)*(BigInt(whole||'0')*100n+BigInt(fraction.padEnd(2,'0')));
  };
  const errors = {};
  if (risk!=='' && !valid(risk,amount)) errors.risk='Use a nonnegative amount up to 999999999.99, without symbols or grouping.';
  if (net!=='' && !(typeof net==='string' && valid(net.replace(/^-/,''),amount))) errors.net='Use up to nine digits and two decimals. Leave unknown amounts blank.';
  if (target!=='' && (!valid(target,/^\d{1,6}$/) || BigInt(target)<1n)) errors.target='Enter 1 to 999999 whole first sales.';
  if (Object.keys(errors).length) return {state:'invalid',errors};
  if ([risk,net,target].includes('')) return {state:'missing'};
  const loss=cents(risk), unit=cents(net), count=BigInt(target);
  const covered=unit>0n?unit*count:0n;
  const cap=loss<covered?loss:covered;
  const binding=loss===covered?'both':loss<covered?'risk':'sales';
  return {state:'ready',loss,unit,count,covered,cap,binding};
}
if (typeof module!=='undefined') module.exports=ceiling;

'use strict';
(() => {
  const el = id => document.getElementById(id);
  const fields = ['risk','net','target'].map(el);
  const sample = ['150','30','3'];
  const money = n => (n<0n?'−':'')+'$'+(n<0n?-n:n).toString().padStart(3,'0').replace(/(..)$/,'.$1');
  let practice = false;
  let own = [];
  function render() {
    const r = ceiling(Object.fromEntries(fields.map(f=>[f.id,f.value])));
    const ready = r.state==='ready';
    el('quick').dataset.mode = practice?'example':'own';
    el('quick').dataset.state = r.state;
    el('reset').hidden=practice;
    el('mode').textContent = practice?'Example numbers':'Your numbers';
    el('demo').textContent = practice?'Use my numbers':'Try example';
    el('demo').setAttribute('aria-pressed',String(practice));
    fields.forEach(f=>{
      const error = r.errors?.[f.id] || '';
      f.setAttribute('aria-invalid',String(!!error));
      el(f.id+'Error').textContent = error;
    });
    el('stage').textContent = (practice?'Example · ':'')+'Total test ceiling · USD estimate';
    el('handoff').hidden = !ready || practice || !r.cap;
    el('notice').textContent = el('task').value = '';
    el('meter').hidden = !ready;
    if (el('handoff').hidden) el('preview').open=false;
    if (!ready) {
      el('loss').textContent=el('coverage').textContent=el('salesLabel').textContent='';
      el('salesBar').value=el('lossBar').value=0;
      el('answer').textContent = r.errors?'Check your numbers':'Find your limit';
      el('next').textContent = r.errors?'Correct the highlighted entries to compare limits.':
        !el('risk').value?'Start with what you can afford to lose at zero sales.':
        !el('net').value?'Enter what remains from one first sale after costs and reserve.':'How many first sales should cover the full test?';
      el('limit').textContent='Your numbers stay on this page.';
      return;
    }
    el('answer').textContent=money(r.cap);
    el('loss').textContent=money(r.loss);
    el('coverage').textContent=money(r.covered);
    el('salesLabel').textContent=r.count+(r.count===1n?' sale covers':' sales cover');
    const max=r.loss>r.covered?r.loss:r.covered;
    for (const [id,value] of [['lossBar',r.loss],['salesBar',r.covered]]) {
      el(id).value=max?Number(value*10000n/max):0;
      el(id).classList.toggle('free', value>r.cap);
    }
    const lead=r.unit<=0n?'No positive contribution. Recheck costs and reserves.':
      !r.loss?'No room for a loss. Keep the test on hold.':
      r.binding==='both'?'Both limits match.':r.binding==='risk'?'Your loss limit is lower.':'Sales coverage is lower.';
    el('next').textContent=lead+(r.cap?' Setup and fees come out of this total.':'');
    el('limit').textContent='No daily or ad budget yet. Verify fees and a total cap. No spending authorized.';
    if (!practice && r.cap) el('task').value='Review this Google Ads test scenario offline in USD. Loss limit at zero sales '+money(r.loss)+
      '. At '+money(r.unit)+' kept per first sale after costs and reserve, '+r.count+' target sales would cover '+money(r.covered)+
      '. '+lead+' Estimated all-in ceiling '+money(r.cap)+'. The target is hypothetical. No ad allocation or daily budget yet. Ask about setup, fees, rounding, dates and the total campaign cap before drafting. Leave unknown costs open. Do not access accounts, claim to verify a cap, launch or spend.';
  }
  el('entry').oninput = render;
  fields.forEach((f,i)=>{
    f.enterKeyHint=i===2?'done':'next';
    f.onkeydown=e=>{
      if(e.key!=='Enter'||e.isComposing) return;
      e.preventDefault();
      const invalid=fields.find(x=>x.getAttribute('aria-invalid')==='true');
      const next=invalid||fields.slice(i+1).find(x=>!x.value)||fields.find(x=>!x.value)||el('result');
      next.focus();
    };
  });
  el('demo').onclick = () => {
    if (!practice) own = fields.map(f=>f.value);
    practice = !practice;
    fields.forEach((f,i)=>f.value=(practice?sample:own)[i]);
    el('preview').open = false;
    render();
  };
  el('reset').onclick = () => {
    practice = false;
    own = [];
    fields.forEach(f=>f.value='');
    el('preview').open = false;
    render();
    fields[0].focus();
  };
  el('quickCopy').onclick = async () => {
    const box=el('task'), text=box.value;
    if (!text || practice) return;
    try {
      await navigator.clipboard.writeText(text);
      if (text===box.value) el('notice').textContent='Task copied. Paste it in Egbe.';
    } catch {
      if (text!==box.value) return;
      el('preview').open=true;
      box.focus();
      box.select();
      el('notice').textContent='Copy the selected task manually.';
    }
  };
  render();
  el('tool').hidden=false;
})();


// Money is in integer cents. The fee rate is in hundredths of one percent.
function calculate(raw) {
  const values = {}, errors = {};
  const labels = {
    sales: 'Net payments', costs: 'Delivery costs', buyers: 'First buyers',
    reserve: 'Reserve', risk: 'Loss limit', target: 'Sales to cover the test',
    setup: 'Setup costs', rate: 'Fee rate'
  };
  for (const [key, label] of Object.entries(labels)) {
    const whole = key === 'buyers' || key === 'target';
    const value = typeof raw[key] === 'string' ? raw[key].trim() : '';
    const pattern = whole ? /^\d{1,6}$/ : /^\d{1,9}(?:\.\d{1,2})?$/;
    if (!pattern.test(value)) {
      errors[key] = !value ? label + ' missing.' : whole ? 'Use 1–999,999 whole buyers.' :
        'Use 0–999999999.99 with a decimal point and up to two decimals.';
      continue;
    }
    const [units, fraction = ''] = value.split('.');
    values[key] = BigInt(whole ? units : units + fraction.padEnd(2, '0'));
    if (whole && values[key] === 0n) errors[key] = 'Use at least one buyer.';
    if (key === 'rate' && values[key] > 10000n) errors[key] = 'Use 0–100% or leave blank if unknown.';
  }
  if (!['media', 'both'].includes(raw.base)) errors.base = 'Check what the fee applies to.';
  if (!['total', 'daily', 'unknown'].includes(raw.limit)) errors.limit = 'Check the budget type.';
  const result = {errors, status: 'missing'};
  if (['sales','costs','buyers','risk','target','reserve'].some(k => errors[k])) return result;
  const {sales, costs, buyers, reserve, risk, target, setup, rate} = values;
  const remaining = sales - costs - buyers * reserve;
  // Do not round the average up or truncate it before multiplying.
  const covered = remaining > 0n ? remaining * target / buyers : 0n;
  const cap = covered < risk ? covered : risk;
  Object.assign(result, {cap, covered, risk, remaining, buyers, target, setup});
  if (remaining <= 0n || cap === 0n) return {...result, status:'zero'};
  if (Object.keys(errors).length) return result;
  const fee = ad => ((ad + (raw.base === 'both' ? setup : 0n)) * rate + 9999n) / 10000n;
  const total = ad => setup + ad + fee(ad);
  if (total(1n) > cap) return {...result, status:'exhausted', minimum:total(0n)};
  // A + ceil((A + F) * r / 10000) <= cap - setup.
  const fixedBase = raw.base === 'both' ? setup : 0n;
  const ad = ((cap - setup) * 10000n - fixedBase * rate) / (10000n + rate);
  const spend = total(ad), next = total(ad + 1n);
  if (ad < 1n || spend > cap || next <= cap) throw Error('Cent check failed');
  return {...result, status:raw.limit === 'total' ? 'draft' : 'hold',
          ad, fee:fee(ad), spend, next, rate, base:raw.base, slack:cap-spend};
}

'use strict';
(() => {
  const el=id=>document.getElementById(id);
  const fields=[...el('fullEntry').querySelectorAll('input,select')];
  const key=f=>({fullRisk:'risk',fullTarget:'target',control:'limit'})[f.id]||f.id;
  const read=()=>Object.fromEntries(fields.map(f=>[key(f),f.value]));
  const empty=read();
  const demo={sales:'120',costs:'50',buyers:'5',risk:'45',reserve:'4',target:'3',setup:'5',rate:'10',base:'media',limit:'unknown'};
  const money=n=>n===undefined?'—':(n<0n?'−':'')+'$'+(n<0n?-n:n).toString().padStart(3,'0').replace(/(..)$/,'.$1');
  let sample=false,own=empty;
  function paint() {
    const raw=read(),r=calculate(raw);
    const known=r.ad!==undefined;
    const pristine=fields.every(f=>f.value===empty[key(f)]);
    const errors=Object.values(r.errors);
    for(const f of fields){
      const problem=r.errors[key(f)];
      const show=!!problem && f.value!=='' && f.value!=='unknown';
      f.setAttribute('aria-invalid',String(show));
      if(show) f.setAttribute('aria-describedby','errors');
      else f.removeAttribute('aria-describedby');
    }
    el('advanced').dataset.mode=sample?'example':'own';
    el('advanced').dataset.state=known?'ready':r.status;
    el('clear').hidden=sample;
    el('detailMode').textContent=sample?'Example details':'Your details';
    el('sample').textContent=sample?'Use my details':'Try example';
    el('sample').setAttribute('aria-pressed',String(sample));
    el('feedback').textContent=el('brief').value='';
    el('agent').hidden=sample||!known;
    if(el('agent').hidden) el('agent').open=false;
    const status={
      missing:'Fill in sales, loss limit, setup and fee terms. Leave unknown costs blank and keep the test on hold.',
      zero:r.remaining<=0n?'Nothing remains after costs and reserves. Keep the test on hold.':'Your limits leave less than a cent. Keep the test on hold.',
      exhausted:'Even one cent of ads would exceed the limit. Keep the test on hold.',
      hold:raw.limit==='daily'?'A daily average cannot enforce this total. Keep the test on hold.':'Keep the test on hold until you confirm an enforceable total cap for the test dates.',
      draft:'You marked a total cap and dates as confirmed. Verify them and billing manually. Draft only. No spending is authorized.'
    }[r.status];
    el('reason').textContent=status;
    el('badge').textContent=(sample?'Example · ':'')+(r.status==='draft'?'Draft only':r.status==='missing'?'Check inputs':'On hold');
    el('caption').textContent=r.status==='hold'?'Ad ceiling · estimate only':'Ad spend ceiling · USD';
    el('amount').textContent=known?money(r.ad):r.status==='missing'?'Not available':'No ad budget';
    for(const [id,n] of Object.entries({media:r.ad,fixed:r.setup,charge:r.fee,cap:r.cap,slack:r.slack})) el(id).textContent=money(n);
    el('unused').hidden=!r.slack;
    el('errors').hidden=pristine||!errors.length;
    el('errors').textContent=pristine?'':errors.join(' ');
    const basis=r.base==='both'?'ads plus setup':'ads only';
    const math=r.cap===undefined?'Enter first sales and risk limits to see your calculation.':
      money(r.remaining)+' left across '+r.buyers+' first buyers after costs and reserves. Coverage for '+r.target+' target sales is '+money(r.covered)+'. Loss limit '+money(r.risk)+'.';
    el('formula').textContent=math;
    el('assumptions').textContent=r.cap===undefined?'':math;
    const check=known?money(r.spend)+' including setup and one '+Number(r.rate)/100+'% fee on '+basis+'. One more cent on ads brings the total to '+money(r.next)+', above '+money(r.cap)+'.':
      r.status==='exhausted'?'Setup and its fee alone would cost '+money(r.minimum)+'.':'';
    el('check').textContent=check;
    if(known&&!sample){
      el('brief').value='Review this Google Ads test offline in USD. '+math+' All-in limit '+money(r.cap)+'. Ad ceiling '+money(r.ad)+
        ', setup '+money(r.setup)+', one '+Number(r.rate)/100+'% fee on '+basis+' rounded up to '+money(r.fee)+'. Total '+money(r.spend)+
        '. '+status+' Flag missing costs and assumptions. Do not access accounts, claim to verify a cap, change settings, launch or spend.';
    }
  }
  function load(data) {
    for(const f of fields) f.value=data[key(f)];
    el('agent').open=false;
    paint();
  }
  el('fullEntry').oninput=el('fullEntry').onchange=paint;
  el('sample').onclick=()=>{
    if(!sample) own=read();
    sample=!sample;
    load(sample?demo:own);
  };
  el('clear').onclick=()=>{
    sample=false;
    own=empty;
    load(empty);
    el('sales').focus();
  };
  el('copy').onclick=async()=>{
    const box=el('brief'),text=box.value;
    if(!text||sample) return;
    try{
      await navigator.clipboard.writeText(text);
      if(text===box.value) el('feedback').textContent='Task copied. Paste it in Egbe.';
    }catch{
      if(text!==box.value) return;
      box.focus();
      box.select();
      el('feedback').textContent='Copy the selected task manually.';
    }
  };
  el('advanced').ontoggle=()=>{
    el('quick').hidden=el('advanced').open;
    if(el('advanced').open) el('advanced').scrollIntoView({block:'start'});
    else el('quick').scrollIntoView({block:'nearest'});
  };
  paint();
})();

'use strict';
// Inert offline. Only the site shell owns consent, first touch and transport.
(() => {
  const sent = new Set();
  for (const id of ['quick','advanced']) {
    const pane = document.getElementById(id);
    const count = (e,name) => {
      if (!e.isTrusted || pane.dataset.mode !== 'own' || sent.has(name) ||
          !window.egbeWebsiteTrackingAllowed?.() || !window.umami?.track) return;
      sent.add(name);
      window.umami.track(name);
    };
    pane.addEventListener('input',e=>{
      if (!e.target.closest('#entry,#fullEntry')) return;
      count(e,'tools_ads_start');
      if (pane.dataset.state==='ready') count(e,'tools_ads_calculate');
    });
    pane.addEventListener('click',e=>{
      const summary=e.target.closest('#preview > summary,#agent > summary');
      if ((summary && !summary.parentElement.open) || e.target.closest('#copy,#quickCopy')) count(e,'tools_ads_brief');
      if (e.target.closest('#dashboard,#dashboardDetail')) count(e,'tools_ads_dashboard');
    });
  }
})();
})();
