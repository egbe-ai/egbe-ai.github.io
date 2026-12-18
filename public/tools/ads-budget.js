// Seven-day test. Calculation from the reviewed v1.1 tool.
(() => {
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

  const $ = id => document.getElementById(id);
  const controls = Array.from(document.querySelectorAll('#inputs input, #inputs select'));
  const initial = Object.fromEntries(controls.map(el => [el.id, el.tagName === 'SELECT' ? el.options[0].value : el.defaultValue]));
  function money(c) {
    if (c === undefined) return '—';
    return (c < 0n ? '−' : '') + '$' + (c < 0n ? -c : c).toString().padStart(3,'0')
      .replace(/(\d{2})$/,'.$1').replace(/\B(?=(\d{3})+\.)/g,',');
  }
  function render() {
    const raw = Object.fromEntries(controls.map(el => [el.id,el.value]));
    const r = calculate(raw);
    const known = r.ad !== undefined;
    const empty = ['zero','exhausted'].includes(r.status);
    const errors = Object.values(r.errors);
    for (const el of controls) {
      el.setAttribute('aria-invalid', String(Boolean(r.errors[el.id])));
      if (r.errors[el.id]) el.setAttribute('aria-describedby','errors');
      else el.removeAttribute('aria-describedby');
    }
    $('errors').hidden = !errors.length;
    $('errors').textContent = errors.join(' ');
    const hold = 'Keep the test on hold until all costs are known.';
    const reason = {
      missing: (errors[0] || '') + ' ' + hold,
      zero: r.remaining <= 0n ? 'Nothing remains after costs and reserves. Recheck the economics before testing.' :
        'Your limits leave less than one cent for the test. Keep it on hold.',
      exhausted: 'Setup and fees leave no room for even one cent of ads. Keep the test on hold.',
      hold: raw.limit === 'daily' ? 'A daily average cannot enforce this total. Keep the campaign on hold.' :
        'Keep the test on hold until you confirm a hard campaign limit for the full date range.',
      draft: 'You marked the total limit as enforceable. Verify billing and dates manually. No spending is authorized.'
    }[r.status];
    $('reason').textContent = reason;
    $('badge').dataset.kind = r.status;
    $('badge').textContent = r.status === 'draft' ? 'Draft only' : r.status === 'missing' ? 'Check inputs' : 'On hold';
    $('amount').textContent = known ? money(r.ad) : empty ? 'No ad budget' : 'Not available';
    $('amount').classList.toggle('long',!known || $('amount').textContent.length > 10);
    $('caption').textContent = r.status === 'hold' ? 'Ad ceiling · estimate only' : 'Ad spend ceiling';
    for (const [id,c] of Object.entries({media:r.ad,fixed:r.setup,charge:r.fee,cap:r.cap,slack:r.slack}))
      $(id).textContent = money(c);
    $('unused').hidden = !r.slack;
    const fees = known ? [r.ad,r.setup,r.fee] : [];
    document.querySelectorAll('.bar i').forEach((el,i) => {
      el.style.width = known ? (Number(fees[i]*100000n/r.cap)/1000)+'%' : '0';
    });
    const basis = r.base === 'both' ? 'ads plus setup' : 'ads only';
    const math = r.cap === undefined ? 'Fill in each sales and risk field.' :
      'After reserves: ' + money(r.remaining) + ' across ' + r.buyers + ' buyers. Coverage for ' +
      r.target + ' sales: ' + money(r.covered) + '. Loss limit: ' + money(r.risk) + '.';
    $('formula').textContent = math;
    $('assumptions').textContent = known ?
      money(r.risk) + ' loss limit · ' + r.target + ' sales cover ' + money(r.covered) +
      ' · ' + Number(r.rate)/100 + '% on ' + basis : '';
    const label = document.createElement('b');
    label.textContent = known ? 'Why stop at ' + money(r.ad) + '?' : 'What to check';
    const detail = known ?
      money(r.spend) + ' including setup and the fee on ' + basis + '. One more cent on ads brings the total to ' +
      money(r.next) + ', above ' + money(r.cap) + '.' :
      r.status === 'exhausted' ? 'Setup plus its fee alone would cost ' + money(r.minimum) + '. The limit is ' + money(r.cap) + '.' :
      r.status === 'zero' ? math : errors.join(' ');
    $('check').replaceChildren(label,document.createTextNode(detail));
    const split = known ? 'Ad ceiling ' + money(r.ad) + ', setup ' + money(r.setup) + ', one ' +
      Number(r.rate)/100 + '% fee on ' + basis + ' rounded up to ' + money(r.fee) + '. ' :
      'No ad allocation. ' + [...new Set(errors)].join(' ') + ' ';
    // The screen includes the first issue. The brief already lists every issue.
    const instruction = r.status === 'missing' ? hold : reason;
    $('brief').value = 'Review this Google Ads test offline. ' + (r.cap === undefined ? '' : 'All-in limit ' + money(r.cap) + '. ') +
      split + instruction + ' Flag missing assumptions and return a draft only. Do not access accounts, change settings, launch or spend.';
  }
  // Emit only fixed names, never the values, result, brief or field names.
  const sent = new Set();
  function count(name) {
    if (sent.has(name) || !window.egbeWebsiteTrackingAllowed?.() || !window.umami?.track) return;
    sent.add(name);
    window.umami.track(name);
  }
  function changed(event) {
    render();
    if (!event.isTrusted || !controls.some(el => el.value !== initial[el.id])) return;
    count('tools_ads_start');
    if (['draft','hold'].includes($('badge').dataset.kind)) count('tools_ads_calculate');
  }
  $('dashboard').addEventListener('click', () => count('tools_ads_dashboard'));
  function toggleTask(open) {
    if (open) count('tools_ads_brief');
    $('task').hidden = !open;
    $('agent').setAttribute('aria-expanded',String(open));
    $('agent').textContent = open ? 'Hide agent brief ↑' : 'Show agent brief →';
  }
  $('agent').addEventListener('click', () => toggleTask($('task').hidden));
  $('brief').addEventListener('focus', e => e.target.select());
  $('brief').addEventListener('click', e => e.target.select());
  controls.forEach(el => {
    el.addEventListener('input',changed);
    el.addEventListener('change',changed);
  });
  $('reset').addEventListener('click', () => {
    controls.forEach(el => {el.value = initial[el.id]});
    toggleTask(false);
    render();
  });
  $('clear').addEventListener('click', () => {
    controls.forEach(el => {el.value = el.tagName === 'SELECT' ? 'unknown' : ''});
    toggleTask(false);
    render();
    $('sales').focus();
  });
  window.addEventListener('pageshow',render);
  render();
})();
