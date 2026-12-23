(() => {
'use strict';
// T007 v2. All money stays in hundredths. Empty fields never turn into zero.
function calculate(data) {
  const issues = [];
  const fail = () => ({kind:'stop', issues});
  if (data.source !== 'one') issues.push('Match all trial starts and first charges to the same ad group. Exclude app-wide totals and other sources.');
  if (!['USD','EUR','GBP'].includes(data.unit)) issues.push('Reconcile every amount in one supported currency. No exchange rate is assumed.');
  if (issues.length) {
    if (data.source !== 'one' && (data.appPaid || data.linked)) {
      const app = read(data.appPaid, 'All app first charges');
      const linked = read(data.linked, 'Verified ad links');
      if (app !== null && linked !== null) {
        if (linked > app) issues.push('Verified links exceed all app first charges.');
        else issues.push('Verified ad links: ' + linked + '. Other first charges outside this verified set: ' + (app - linked) + '. The campaign trial count is still unknown.');
      }
    }
    return fail();
  }

  function read(value, label, money = false, optional = false) {
    if (value === '' && optional) return null;
    const pattern = money ? /^\d{1,12}([.,]\d{1,2})?$/ : /^\d{1,9}$/;
    if (typeof value !== 'string' || !pattern.test(value) || /\s/.test(value)) {
      issues.push(label + (money ? ' needs a nonnegative amount (up to 12 digits and 2 decimals, no grouping).' : ' needs a whole count (0 to 999999999).'));
      return null;
    }
    if (!money) return Number(value);
    const [whole, fraction=''] = value.split(/[.,]/);
    return 100n * BigInt(whole) + BigInt(fraction.padEnd(2,'0'));
  }
  const amount = (v, name, optional) => read(v, name, true, optional);
  const spend = amount(data.spend, 'Full ad cost');
  const credit = amount(data.credit, 'Promo credit');
  const rate = amount(data.rate, 'Future net amount', true);
  const total = read(data.total,'Trial starts');
  const open = read(data.open,'Still in trial');
  const pending = read(data.pending,'Pending');
  const unpaid = read(data.unpaid,'Ended unpaid');
  const unknown = read(data.unknown,'Unverified');
  if (total === 0) issues.push('Include at least one free trial.');
  if (credit !== null && spend !== null && credit > spend) issues.push('Applied credit exceeds the full ad cost.');
  if (!Array.isArray(data.plans) || !data.plans.length) issues.push('Add a plan, even if it has no first payments.');
  if (issues.length) return fail();

  let paid = 0, upper = 0n;
  const missing = [], contributions = [];
  for (const [i,row] of data.plans.entries()) {
    const name = 'Plan ' + (i + 1);
    const count = read(row.paid,name + ' charges');
    const gross = amount(row.gross,name + ' receipts');
    const refund = amount(row.refund,name + ' refunds',true);
    const costs = amount(row.costs,name + ' deductions',true);
    if (gross === null || count === null) continue;
    if (count === 0 && (gross || refund || costs)) issues.push(name + ' has money but no first charges.');
    if (BigInt(count) > gross) issues.push(name + ' needs at least one cent per first charge before refunds.');
    if (refund !== null && refund > gross) issues.push(name + ' refunds exceed receipts.');
    if (refund === null) missing.push(name + ' refunds');
    if (costs === null) missing.push(name + ' deductions');
    // Subtract only known deductions to get a ceiling, never impute a net amount.
    let ceiling = gross;
    if (refund !== null) ceiling -= refund;
    if (costs !== null) ceiling -= costs;
    contributions.push({ceiling, exact:refund !== null && costs !== null});
    upper += ceiling;
    paid += count;
  }
  if (issues.length) return fail();
  const sum = paid + open + pending + unpaid + unknown;
  if (sum !== total) issues.push('Statuses add up to ' + sum + ' for ' + total + ' starts. Count each trial once, including refunded payers.');

  const {first,last,end,asof} = data;
  for (const [name,val] of [['First start',first],['Last start',last],['Latest end',end],['Snapshot',asof]]) {
    if (val === '') continue;
    if (!/^[1-9]\d{3}-\d\d-\d\dT\d\d:\d\d$/.test(val) ||
        !Number.isFinite(Date.parse(val+'Z')) || new Date(val+'Z').toISOString().slice(0,16) !== val)
      issues.push('Check the UTC date and minute for ' + name + '.');
  }
  if (issues.length) return fail();
  if (first && last && (first > last || (total === 1 && first !== last))) issues.push('Check the first and last starts against the group size.');
  if (end && (end < first || end < last)) issues.push('The latest end precedes a trial start.');
  if (asof && (asof < first || asof < last)) issues.push('The snapshot precedes a trial start.');
  if (asof && end && asof >= end && open) issues.push('Open trials conflict with the latest end. Check extensions and the snapshot.');
  if (asof && end && asof < end && !open && !unknown) issues.push('A future end needs an open or unverified trial. Update actual early endings.');
  if (issues.length) return fail();

  const next = [];
  if (!first || !last) next.push('Verify the first and last trial starts.');
  if (!asof) next.push('Supply the UTC snapshot time.');
  if (!end) next.push('Find the latest trial end including extensions.');
  const recheckAt = end && (open || (asof && asof < end)) ? end : null;
  if (recheckAt) next.push('Recheck on or after ' + recheckAt.replace('T',' ') + ' UTC.');
  else if (open) next.push('Recheck when all trials end.');
  if (pending) next.push('Resolve pending charges.');
  if (unknown) next.push('Reconcile unverified statuses.');
  if (missing.length) next.push('Verify ' + missing.join(', ') + '.');
  const exact = !missing.length;
  const capacity = open + pending;
  function basis(cost) {
    const balance = upper - cost;
    const result = {cost, balance};
    if (!exact || rate === null || unknown || !first || !last || !asof || !end) return result;
    result.cover = balance >= 0n ? 0n : rate ? (-balance + rate - 1n) / rate : null;
    result.surplus = balance > 0n ? 0n : rate ? (-balance / rate) + 1n : null;
    return result;
  }
  return {kind:next.length ? 'snapshot' : 'settled', exact, next, recheckAt, paid, contributions,
    upper, own:basis(spend - credit), full:basis(spend), capacity, rate};
}
if (typeof module !== 'undefined') module.exports = calculate;

'use strict';
(() => {
  const el = id => document.getElementById(id);
  const fields = [...document.querySelectorAll('#entry [id]')].filter(n => n.matches('input,select'));
  const base = {source:'one',unit:'USD',spend:'60',credit:'0',total:'20',open:'0',pending:'1',unknown:'0',unpaid:'15',
    first:'2026-12-01T12:00',last:'2026-12-07T12:00',end:'2026-12-14T12:00',asof:'2026-12-14T12:00',rate:'15',
    plans:[{paid:'4',gross:'80',refund:'0',costs:'20'}]};
  const examples = {
    base,
    plans:{...base, pending:'0',rate:'',plans:[{paid:'3',gross:'60',refund:'0',costs:'15'},{paid:'2',gross:'14',refund:'0',costs:'4'}]},
    partial:{...base,unit:'EUR',credit:'10',open:'5',unpaid:'10',end:'2026-12-16T12:00',rate:'',
      plans:[{paid:'4',gross:'40',refund:'0',costs:''}]},
    blank:{plans:[{}]}
  };
  function add(parent,tag,text='',cls='') {
    const node = document.createElement(tag);
    node.textContent = text;
    node.className = cls;
    parent.append(node);
    return node;
  }
  const rows = el('rows');
  function numberRows() {
    [...rows.children].forEach((row,i) => {
      row.querySelector('strong').textContent = 'Plan ' + (i+1);
      row.setAttribute('aria-label','Plan ' + (i+1));
      row.querySelector('button').hidden = rows.children.length === 1;
      row.querySelector('button').setAttribute('aria-label','Remove plan ' + (i+1));
    });
  }
  function addRow(values={}) {
    const row = add(rows,'fieldset');
    const head = add(row,'div','','rowhead');
    add(head,'strong');
    const remove = add(head,'button','Remove');
    remove.type = 'button';
    remove.onclick = () => { row.remove(); el('rate').value = ''; numberRows(); edit(); el('add').focus(); };
    const grid = add(row,'div','','grid');
    for (const [name,text] of Object.entries({paid:'First charges',gross:'Receipts',refund:'Refunds',costs:'Deductions'})) {
      const field = add(add(grid,'label',text),'input');
      field.inputMode = name === 'paid' ? 'numeric' : 'decimal';
      field.autocomplete = 'off';
      field.dataset.key = name;
      field.value = values[name] || '';
    }
    numberRows();
    return row;
  }
  function render() {
    el('mixed').hidden = el('source').value === 'one';
    const data = Object.fromEntries(fields.map(n => [n.id,n.validity.badInput ? 'invalid' : n.value]));
    data.plans = [...rows.children].map(row => Object.fromEntries([...row.querySelectorAll('input')].map(n => [n.dataset.key,n.value])));
    const r = calculate(data);
    const out = el('result');
    out.replaceChildren();
    el('feedback').textContent = '';
    el('brief').value = '';
    const sample = el('preset').value !== 'blank';
    const stamp = time => time ? time.replace('T',' ') + ' UTC' : 'time unknown';
    const money = (v,plus=false) => (v < 0n ? '−' : plus && v > 0n ? '+' : '') +
      ({USD:'$',EUR:'€',GBP:'£'})[data.unit] + (v<0n ? -v : v).toString().padStart(3,'0').replace(/(..)$/,'.$1');
    const line = (label,val) => {
      const row = add(out,'div','','line');
      add(row,'span',label);
      add(row,'strong',val);
    };
    const list = items => {
      const ul = add(out,'ul');
      for (const text of items) add(ul,'li',text);
    };
    const title = sample ? 'Example · ' : '';
    let brief = sample ? 'Practice only. ' : '';
    if (r.kind === 'stop') {
      add(out,'span',title + 'Check entries','badge');
      add(out,'h2','Calculation paused');
      list(r.issues);
      brief += 'Help me reconcile a free-trial report using aggregates only. ' + r.issues.join(' ') + ' Hold payback and campaign conversion estimates.';
    } else {
      const settled = r.kind === 'settled';
      const stage = settled ? 'All statuses settled' : 'Provisional';
      add(out,'span',title + stage,'badge' + (settled ? ' complete' : ''));
      const balance = x => r.exact ? money(x.balance,true) :
        x.balance < 0n ? 'Short by at least ' + money(-x.balance) : 'Unknown';
      const headline = !r.exact ? balance(r.own) === 'Unknown' ? 'Cash coverage unknown' : balance(r.own) :
        r.own.balance === 0n ? 'Cash cost covered exactly' :
        money(r.own.balance,true) + (r.own.balance < 0n ? ' short of cash cost' : ' above cash cost');
      add(out,'h2',headline);
      add(out,'p','Confirmed charges only · ' + stamp(data.asof));
      const statuses = r.paid + ' charged, ' + data.open + ' open, ' + data.pending + ' pending, ' + data.unpaid + ' unpaid, ' + data.unknown + ' unverified';
      add(out,'p',data.total + ' starts · ' + statuses);
      if (r.contributions.length > 1) r.contributions.forEach((v,i) => line('Plan ' + (i+1), (v.exact ? '' : 'At most ') + money(v.ceiling)));
      const contribution = (r.exact ? '' : 'At most ') + money(r.upper);
      line(r.exact ? 'Net contribution' : 'Contribution ceiling',contribution);
      line('Your cost after credit',money(r.own.cost));
      line('Cash balance',balance(r.own));
      line('Full ad cost',money(r.full.cost));
      line('Balance at full cost',balance(r.full));
      if (r.next.length) {
        add(out,'h3','Before closing this group');
        list(r.next);
        if (data.end && !r.recheckAt) add(out,'small','Latest end · ' + stamp(data.end));
      }
      if ('cover' in r.own) {
        const needed = count => count === null ? 'Impossible at zero net' :
          count > BigInt(r.capacity) ? count + ' needed · impossible' : String(count);
        add(out,'h3','Additional first payments');
        add(out,'p','Assuming ' + money(r.rate) + ' net each and no other changes. At most ' + r.capacity + ' can still pay.');
        line('Cover cash cost',needed(r.own.cover));
        line('Exceed cash cost',needed(r.own.surplus));
        if (r.own.cost !== r.full.cost) {
          line('Cover full cost',needed(r.full.cover));
          line('Exceed full cost',needed(r.full.surplus));
        }
      } else {
        add(out,'p',r.rate === null ? 'A payment count needs a fixed future net amount.' : 'Verify the period, statuses and deductions before estimating additional payments.');
      }
      brief += 'Audit one ad group in ' + data.unit + ' using only aggregate first charges. Starts ' + stamp(data.first) + ' to ' + stamp(data.last) +
        '. As of ' + stamp(data.asof) + ' (' + stage.toLowerCase() + '), ' + statuses + '. Contribution ' + contribution +
        '. Cash cost ' + money(r.own.cost) + ' (' + balance(r.own) + '). Full cost ' + money(r.full.cost) + ' (' + balance(r.full) + '). ' +
        r.next.join(' ') + ' Check refunds and costs by plan. Exclude renewals.';
    }
    el('brief').value = brief + ' Do not infer lift or recommend spending.';
  }
  function edit() {
    if (el('preset').value !== 'blank') el('preset').value = 'custom';
    render();
  }
  function load(name) {
    const ex = examples[name];
    for (const field of fields) field.value = ex[field.id] || '';
    rows.replaceChildren();
    ex.plans.forEach(addRow);
    el('preset').value = name;
    render();
  }
  el('preset').onchange = e => load(e.target.value);
  el('clear').onclick = () => { load('blank'); el('source').focus(); };
  el('entry').oninput = e => {
    if (e.target.id === 'source') el('appPaid').value = el('linked').value = '';
    edit();
  };
  el('add').onclick = () => { el('rate').value = ''; addRow().querySelector('input').focus(); edit(); };
  el('copy').onclick = async () => {
    const box = el('brief');
    const text = box.value;
    try {
      await navigator.clipboard.writeText(text);
      if (text === box.value) el('feedback').textContent = 'Copied';
    } catch {
      if (text !== box.value) return;
      box.focus();
      box.select();
      el('feedback').textContent = 'Selected for manual copying';
    }
  };
  load('base');
  el('tool').hidden = false;
})();

// The initial example and its edits are practice. Only Clear all switches
// to the visitor's own figures. Never include a field or result in an event.
const sent = new Set();
function count(name) {
  if (sent.has(name) || !window.egbeWebsiteTrackingAllowed?.() || !window.umami?.track) return;
  sent.add(name);
  window.umami.track(name);
}
const ownFigures = () => document.getElementById('preset').value === 'blank';
document.getElementById('entry').addEventListener('input', event => {
  if (!event.isTrusted || !ownFigures()) return;
  count('tools_trial_start');
  if (document.querySelector('#result .line')) count('tools_trial_calculate');
});
document.getElementById('copy').addEventListener('click', () => {
  if (ownFigures()) count('tools_trial_brief');
});
document.getElementById('dashboard').addEventListener('click', () => count('tools_trial_dashboard'));
})();
