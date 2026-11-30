"use strict";

// ---------- Fictional data: November 2026. Weeks 1 to 4 = 1 to 28 Nov; 29 and 30 Nov are still to come. ----------
// levers: [fix, department, extra December sales, extra cost (negative = a saving)]
const OUTLETS = [
  {
    id: "fashion-downtown", name: "Downtown · Fashion", type: "Fashion",
    sales: 88000, target: 100000, lastYear: 94000,
    weekly: [24500, 22800, 20900, 19800],
    categories: [["Women's ready-to-wear", 34000, 36000], ["Menswear", 21000, 26000], ["Denim", 18000, 24000], ["Accessories", 15000, 14000]],
    lowStock: [["Slim-fit jeans, sizes 30 to 34", 6, 22], ["Basic white T-shirt, M and L", 9, 30], ["Linen shirt, navy", 4, 12], ["Leather belt, brown", 5, 9]],
    slow: [],
    campaign: { name: "Autumn denim (Instagram)", dates: "3 to 23 Nov", spend: 3500, reach: 41000, reachPlan: 60000, sales: 6200, salesPlan: 11000 },
    expenses: [18200, 18000], reports: [4, 4], issues: [],
    drivers: [
      "Denim is the biggest shortfall (−25%), and the best-selling jeans sizes have been low on stock since week 2. Customers may be leaving without buying.",
      "Sales fell every week (from $24,500 to $19,800), which fits a stock problem that is getting worse rather than one bad week.",
      "The denim campaign reached 32% fewer people than planned, so fewer shoppers were brought in to begin with."
    ],
    checks: [["Inventory", "Confirm stock levels and the next delivery date for jeans sizes 30 to 34"], ["Marketing", "Review why the denim campaign's reach fell short of plan"], ["Outlet team", "Check footfall and staffing for weeks 3 and 4"]],
    levers: [["Restock jeans sizes 30 to 34 this week", "Inventory", 5200, 0], ["Relaunch the denim campaign with $1,500 more", "Marketing", 2900, 1500], ["Add a weekend shift for the busy hours", "Outlet team", 1400, 900]],
    lastYearNote: "Last November had a full denim range in stock and a larger campaign budget ($5,000)."
  },
  {
    id: "fashion-waterfront", name: "Waterfront Mall · Fashion", type: "Fashion",
    sales: 106000, target: 100000, lastYear: 97000,
    weekly: [24200, 25600, 27100, 29100],
    categories: [["Women's ready-to-wear", 41000, 38000], ["Menswear", 27000, 26000], ["Footwear", 23000, 21000], ["Accessories", 15000, 15000]],
    lowStock: [["White sneakers, sizes 41 to 43", 11, 14]],
    slow: [],
    campaign: { name: "Black Friday preview (email + in-mall)", dates: "16 to 28 Nov", spend: 2800, reach: 52000, reachPlan: 45000, sales: 14600, salesPlan: 9000 },
    expenses: [17600, 18000], reports: [4, 4], issues: [],
    drivers: [
      "Sales grew every week, from $24,200 to $29,100, with the strongest week just before Black Friday.",
      "The Black Friday preview campaign brought in $14,600 of sales against $9,000 expected.",
      "Women's ready-to-wear and footwear are both ahead of their targets."
    ],
    checks: [["Inventory", "Reorder white sneakers before Black Friday weekend"], ["Marketing", "Share the preview campaign's set-up with the other fashion outlets"]],
    levers: [["Extend the preview campaign into December", "Marketing", 3800, 1200], ["Reorder white sneakers before the weekend", "Inventory", 2400, 0]],
    lastYearNote: "The mall's footfall is up on last year, and this year's campaign started a week earlier."
  },
  {
    id: "cafe-downtown", name: "Downtown · Café", type: "Food & beverage",
    sales: 41200, target: 42500, lastYear: 39800,
    weekly: [10400, 10100, 10500, 10200],
    categories: [["Hot drinks", 18900, 19000], ["Cold drinks", 6100, 6500], ["Pastries", 9800, 10000], ["Breakfast", 6400, 7000]],
    lowStock: [["Arabica coffee beans (1 kg bags)", 5, 7]],
    slow: [],
    campaign: { name: "Loyalty card relaunch", dates: "1 to 28 Nov", spend: 900, reach: 7400, reachPlan: 8000, sales: 3100, salesPlan: 3000 },
    expenses: [12900, 12500], reports: [4, 4],
    issues: [
      ["Inventory", "Milk used is 18% higher than the recipes allow for the drinks sold. This could be waste, a recipe change, or a stock count error."],
      ["Finance", "A petty cash payment of $180 on 26 Nov has no receipt attached."]
    ],
    drivers: [
      "Sales are steady week to week; the gap is small (−3%) and spread across categories.",
      "Breakfast is the weakest category (−9% against target)."
    ],
    checks: [["Inventory", "Recount milk stock and compare it with recipe usage"], ["Finance", "Attach the missing receipt for 26 Nov"], ["Outlet team", "Review the breakfast menu and morning staffing"]],
    levers: [["Refresh the breakfast menu and morning staffing", "Outlet team", 900, 300], ["Promote the loyalty card at the till", "Marketing", 700, 150], ["Bring milk use back to recipe levels", "Inventory", 0, -650]],
    lastYearNote: "Up on last year, mainly from hot drinks after the loyalty card relaunch."
  },
  {
    id: "burger-waterfront", name: "Waterfront Mall · Burger kitchen", type: "Food & beverage",
    sales: 57400, target: 70000, lastYear: 66000,
    weekly: [17800, 15200, 12600, 11800],
    categories: [["Dine-in", 26100, 29000], ["Delivery apps", 18300, 28000], ["Takeaway", 13000, 13000]],
    lowStock: [["Brioche buns", 140, 520], ["Cheddar slices", 300, 700]],
    slow: [],
    campaign: { name: "Combo deal (delivery apps)", dates: "1 to 8 Nov (ended early)", spend: 1200, reach: 18000, reachPlan: 40000, sales: 2600, salesPlan: 7000 },
    expenses: [21400, 21000], reports: [2, 4],
    issues: [
      ["Sales", "Delivery-app sales for 14 to 16 Nov (about $2,100) are missing from the ERP. The real gap may be smaller than it looks."],
      ["Outlet team", "Two of the four weekly sales reports were sent 3 days late."]
    ],
    drivers: [
      "Delivery-app sales are 35% below target, and they make up most of the gap.",
      "The combo deal on delivery apps ended on 8 Nov, and sales dropped every week after it.",
      "About $2,100 of delivery sales is missing from the ERP, so part of the gap may be a reporting problem, not lost sales."
    ],
    checks: [["Sales", "Load the missing delivery-app sales for 14 to 16 Nov"], ["Marketing", "Decide whether to restart the combo deal"], ["Outlet team", "Check whether a new competitor opened nearby"]],
    levers: [["Restart the delivery combo deal", "Marketing", 6500, 1400], ["Refresh delivery-app photos and prices", "Outlet team", 1800, 200], ["Keep buns and cheddar above a week of stock", "Inventory", 1200, 0]],
    lastYearNote: "Last November had a delivery promotion running all month."
  },
  {
    id: "lifestyle-hills", name: "Hills Centre · Home & lifestyle", type: "Lifestyle",
    sales: 63800, target: 62500, lastYear: 60100,
    weekly: [15100, 15600, 16200, 16900],
    categories: [["Kitchen & dining", 22400, 21000], ["Home fragrance", 9100, 11500], ["Textiles", 17800, 16500], ["Gifts", 14500, 13500]],
    lowStock: [["Stoneware mugs, set of 4", 8, 10]],
    slow: [["Scented candles, winter range", 140, 6]],
    campaign: { name: "Gift guide (social + in-store)", dates: "10 to 28 Nov", spend: 1600, reach: 26000, reachPlan: 25000, sales: 5200, salesPlan: 5000 },
    expenses: [14900, 15000], reports: [4, 4], issues: [],
    drivers: [
      "Sales are 2% above target and rising every week as gift shopping starts.",
      "Home fragrance is the one weak area (−21%): 140 winter candles are in stock and only 6 sold this month."
    ],
    checks: [["Merchandising", "Move the winter candles to the gift display, or offer a bundle price"], ["Inventory", "Reorder stoneware mug sets"]],
    levers: [["Bundle the winter candles with gifts", "Merchandising", 2300, 400], ["Reorder stoneware mug sets", "Inventory", 900, 0]],
    lastYearNote: "Up on last year, led by textiles and gifts."
  },
  {
    id: "bakery-airport", name: "Airport Road · Bakery", type: "Food & beverage",
    sales: 33500, target: 36000, lastYear: 35200,
    weekly: [8600, 8300, 8400, 8200],
    categories: [["Bread", 12100, 12500], ["Pastries", 11800, 13500], ["Cakes & orders", 9600, 10000]],
    lowStock: [["Butter (catering packs)", 12, 30]],
    slow: [],
    campaign: { name: "None this month", dates: "", spend: 0, reach: 0, reachPlan: 0, sales: 0, salesPlan: 0 },
    expenses: [11900, 10500], reports: [4, 4],
    issues: [
      ["Inventory", "The damaged goods report shows 4.1% of products thrown away, double the 2% standard."]
    ],
    drivers: [
      "Sales are 7% below target, mostly in pastries (−13%).",
      "Costs are 13% over budget, from overtime and a flour price increase.",
      "Waste is double the standard, which points to over-production of pastries."
    ],
    checks: [["Outlet team", "Match the pastry production plan to the actual sales by day"], ["Finance", "Review the overtime hours for November"], ["Inventory", "Investigate the damaged goods figure"]],
    levers: [["Run a Christmas cake pre-order promotion", "Marketing", 3200, 600], ["Match pastry baking to sales by day", "Outlet team", 0, -1100], ["Keep overtime within budget", "Finance", 0, -1400]],
    lastYearNote: "Down on last year; no campaign ran this month, while last November had a cake pre-order promotion."
  }
];
const WEEKS = ["Week 1", "Week 2", "Week 3", "Week 4"];
const MONTH_DAYS = 30, DAYS_LEFT = 2, DEC_DAYS = 31;

// ---------- Helpers ----------
const $ = id => document.getElementById(id);
const money = n => (n < 0 ? "−" : "") + "$" + Math.abs(Math.round(n)).toLocaleString("en-US");
const kMoney = n => "$" + (n / 1000).toFixed(1) + "k";
const pct = (a, b) => (a - b) / b;
const fmtPct = p => (p > 0 ? "+" : p < 0 ? "−" : "") + Math.abs(Math.round(p * 100)) + "%";
const cls = p => p < -0.005 ? "neg" : p > 0.005 ? "pos" : "";
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const daysLeft = (onHand, perWeek) => Math.max(0, Math.round(onHand / (perWeek / 7)));
const clock = () => new Date().toLocaleTimeString("en-GB", { hour: "numeric", minute: "2-digit", hour12: true }).replace(" ", "").toLowerCase();
const fast = new URLSearchParams(location.search).has("fast");

// The group view adds every outlet together.
const GROUP = (() => {
  const sum = f => OUTLETS.reduce((s, o) => s + f(o), 0);
  return {
    id: "group", name: "All outlets (group view)", type: "Group", group: true,
    sales: sum(o => o.sales), target: sum(o => o.target), lastYear: sum(o => o.lastYear),
    weekly: WEEKS.map((_, i) => sum(o => o.weekly[i])),
    lowStock: OUTLETS.flatMap(o => o.lowStock.map(s => [s[0] + " (" + o.name.split(" · ")[0] + ")", s[1], s[2]])),
    issues: OUTLETS.flatMap(o => o.issues.map(i => [i[0], i[1], o.name])),
    expenses: [sum(o => o.expenses[0]), sum(o => o.expenses[1])],
    reports: [sum(o => o.reports[0]), sum(o => o.reports[1])],
    // The group's what-if levers: each outlet's biggest fix.
    levers: OUTLETS.map(o => [o.name + ": " + o.levers[0][0].charAt(0).toLowerCase() + o.levers[0][0].slice(1), o.levers[0][1], o.levers[0][2], o.levers[0][3]])
  };
})();
const ALL = [GROUP, ...OUTLETS];

// One list of data issues, used by the tile, the briefing, the data answer and the report, so the counts always agree.
// A late weekly report counts as an issue only if the outlet's issues don't already mention it.
function dataIssues(o) {
  if (o.group) return OUTLETS.flatMap(dataIssues);
  const list = o.issues.map(i => [i[0], i[1], o.name]);
  const late = o.reports[1] - o.reports[0];
  if (late && !o.issues.some(i => /late/.test(i[1]))) list.push(["Outlet team", `${late} weekly report${late > 1 ? "s were" : " was"} sent late.`, o.name]);
  return list;
}

// Month-end forecast: the last two weeks' daily pace, carried over the 2 days left, with a ±20% range on those days.
function forecastOf(o) {
  if (o.group) {
    const fs = OUTLETS.map(forecastOf), s = k => fs.reduce((a, f) => a + f[k], 0);
    return { pace: s("pace"), proj: s("proj"), lo: s("lo"), hi: s("hi"), need: Math.max(0, (o.target - o.sales) / DAYS_LEFT) };
  }
  const pace = (o.weekly[2] + o.weekly[3]) / 14, add = pace * DAYS_LEFT;
  return { pace, proj: o.sales + add, lo: o.sales + add * 0.8, hi: o.sales + add * 1.2, need: Math.max(0, (o.target - o.sales) / DAYS_LEFT) };
}
function verdict(o, f) {
  if (f.lo >= o.target) return ["On track", "ok"];
  if (f.proj >= o.target) return ["Likely", "ok"];
  if (f.hi >= o.target) return ["Within reach", "warn"];
  return f.need / f.pace <= 1.6 ? ["A stretch", "warn"] : ["Unlikely", "bad"];
}

let current = OUTLETS[0];
const leverOn = {}; // outlet id -> array of booleans

// ---------- Dashboard ----------
function renderPicker() {
  const sel = $("outlet");
  sel.innerHTML = ALL.map(o => `<option value="${o.id}">${esc(o.name)}</option>`).join("");
  sel.value = current.id;
  sel.addEventListener("change", () => selectOutlet(sel.value));
}

function renderKpis(o) {
  const gap = pct(o.sales, o.target);
  const exp = pct(o.expenses[0], o.expenses[1]);
  const issues = dataIssues(o).length;
  const fill = Math.min(100, Math.round(o.sales / o.target * 100));
  const f = forecastOf(o), [v, vc] = verdict(o, f);
  const urgent = o.lowStock.filter(s => daysLeft(s[1], s[2]) <= 3).length;
  $("kpis").innerHTML = `
    <div class="card kpi"><div class="label">Sales so far</div>
      <div class="value num">${money(o.sales)}</div>
      <div class="sub num"><span class="${cls(gap)}">${fmtPct(gap)}</span> vs ${money(o.target)} target</div>
      <div class="bar"><i style="width:${fill}%"></i></div></div>
    <div class="card kpi"><div class="label">Forecast <span class="tag ai">AI</span></div>
      <div class="value num">${kMoney(f.proj)}</div>
      <div class="sub num"><span class="tag ${vc}">${v}</span> ${fmtPct(pct(f.proj, o.target))} vs target</div></div>
    <div class="card kpi"><div class="label">Low-stock alerts</div>
      <div class="value num">${o.lowStock.length}</div>
      <div class="sub">${o.lowStock.length ? (urgent ? `<span class="tag bad">${urgent} under 3 days</span>` : "items under 7 days of stock") : "stock levels healthy"}</div></div>
    <div class="card kpi"><div class="label">Data checks</div>
      <div class="value num">${issues ? issues : "Clear"}</div>
      <div class="sub">${issues ? `<span class="tag ${issues > 1 ? "bad" : "warn"}">${issues} to fix</span> before reporting` : `<span class="tag ok">All reconciled</span>`}</div>
      <div class="sub num">Costs ${fmtPct(exp)} vs budget</div></div>`;
}

function renderChart(o) {
  const W = 420, H = o.group ? 248 : 232, padL = 46, padB = o.group ? 42 : 28, padT = 10;
  let labels, values, targets;
  if (o.group) {
    $("chartTitle").textContent = "Each outlet against its target";
    labels = ["Fashion|Downtown", "Fashion|Mall", "Café|Downtown", "Burger|Mall", "Home|Hills", "Bakery|Airport"];
    values = OUTLETS.map(x => x.sales / (x.target * 28 / MONTH_DAYS) * 100);
    targets = OUTLETS.map(() => 100);
  } else {
    $("chartTitle").textContent = "Weekly sales vs the pace needed";
    labels = WEEKS.map(w => w.replace("Week ", "Wk "));
    values = o.weekly;
    targets = o.weekly.map(() => o.target * 7 / MONTH_DAYS);
  }
  // Round axis steps (25%, $10k...) so the scale reads cleanly.
  const raw = Math.max(...values, ...targets) * 1.05;
  const p10 = 10 ** Math.floor(Math.log10(raw / 5));
  const step = [1, 2, 2.5, 5, 10].map(m => m * p10).find(s => s >= raw / 5);
  const max = Math.ceil(raw / step) * step;
  const n = values.length, slot = (W - padL) / n, bw = Math.min(44, slot * 0.52);
  const y = v => padT + (H - padT - padB) * (1 - v / max);
  const ticks = Array.from({ length: Math.round(max / step) + 1 }, (_, i) => i * step);
  const tickLabel = v => o.group ? Math.round(v) + "%" : "$" + Math.round(v / 1000) + "k";
  let svg = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc($("chartTitle").textContent)}">`;
  ticks.forEach(t => { svg += `<line x1="${padL}" x2="${W}" y1="${y(t)}" y2="${y(t)}" stroke="#EEEBE4"/><text x="${padL - 8}" y="${y(t) + 4}" font-size="11.5" text-anchor="end" fill="#94A09B">${tickLabel(t)}</text>`; });
  values.forEach((v, i) => {
    const x = padL + slot * i + (slot - bw) / 2;
    const under = v < targets[i];
    const top = y(v), bottom = y(0), r = 6;
    // Bars rounded at the top only.
    svg += `<path d="M${x} ${bottom} V${top + r} Q${x} ${top} ${x + r} ${top} H${x + bw - r} Q${x + bw} ${top} ${x + bw} ${top + r} V${bottom} Z" fill="${under ? "#1F2D2A" : "#2D7A55"}"><title>${labels[i].replace("|", " · ")}: ${o.group ? Math.round(v) + "% of the pace needed" : money(v)}</title></path>`;
    svg += `<line x1="${x - 6}" x2="${x + bw + 6}" y1="${y(targets[i])}" y2="${y(targets[i])}" stroke="#D2553A" stroke-width="2.5" stroke-linecap="round"/>`;
    const [l1, l2] = labels[i].split("|"), cx = x + bw / 2;
    svg += `<text x="${cx}" y="${l2 ? H - 22 : H - 8}" font-size="12" text-anchor="middle" fill="#66746F">${esc(l1)}${l2 ? `<tspan x="${cx}" dy="14" font-size="11" fill="#94A09B">${esc(l2)}</tspan>` : ""}</text>`;
  });
  svg += `</svg>`;
  $("chart").innerHTML = svg;
  $("legend").innerHTML = o.group
    ? `<span>Behind pace</span><span class="g">Ahead of pace</span><span class="t">Pace needed for target (100%)</span>`
    : `<span>Behind pace</span><span class="g">Ahead of pace</span><span class="t">Weekly pace needed for target</span>`;
}

function renderTable(o) {
  const bar = p => `<span class="mini"><i style="width:${Math.min(100, Math.max(4, 50 + p * 200))}%;background:${p < 0 ? "#D2553A" : "#2D7A55"}"></i></span>`;
  if (o.group) {
    $("tableTitle").textContent = "Outlets ranked by gap";
    const rows = [...OUTLETS].sort((a, b) => pct(a.sales, a.target) - pct(b.sales, b.target));
    $("table").innerHTML = `<tr><th>Outlet</th><th>Sales</th><th>vs target</th></tr>` + rows.map(r => {
      const p = pct(r.sales, r.target);
      return `<tr><td>${esc(r.name)}</td><td class="num">${money(r.sales)}</td><td class="num ${cls(p)}">${fmtPct(p)}</td></tr>`;
    }).join("");
  } else {
    $("tableTitle").textContent = "Sales by category";
    $("table").innerHTML = `<tr><th>Category</th><th>Sales</th><th>vs target</th></tr>` + o.categories.map(c => {
      const p = pct(c[1], c[2]);
      return `<tr><td>${esc(c[0])}${bar(p)}</td><td class="num">${money(c[1])}</td><td class="num ${cls(p)}">${fmtPct(p)}</td></tr>`;
    }).join("");
  }
}

// ---------- What-if planner: December, starting from the recent daily pace ----------
function plan(o) {
  const on = leverOn[o.id] || (leverOn[o.id] = o.levers.map(() => false));
  const base = o.group ? OUTLETS.reduce((s, x) => s + (x.weekly[2] + x.weekly[3]) / 14 * DEC_DAYS, 0) : (o.weekly[2] + o.weekly[3]) / 14 * DEC_DAYS;
  const extra = o.levers.reduce((s, l, i) => s + (on[i] ? l[2] : 0), 0);
  const cost = o.levers.reduce((s, l, i) => s + (on[i] ? l[3] : 0), 0);
  const all = o.levers.reduce((s, l) => s + l[2], 0);
  return { on, base, extra, cost, total: base + extra, all };
}
function renderPlanner(o) {
  const p = plan(o);
  $("levers").innerHTML = o.levers.map((l, i) => `
    <div class="lever">
      <button class="switch" type="button" role="switch" aria-checked="${p.on[i]}" data-lever="${i}" aria-label="${esc(l[0])}"></button>
      <div><div class="what">${esc(l[0])}</div><div class="who">${esc(l[1])}</div></div>
      <div class="eff num">${l[2] ? `<b class="pos">+${money(l[2])}</b>` : `<b>${money(0)}</b>`}<span>${l[3] > 0 ? `costs ${money(l[3])}` : l[3] < 0 ? `<span class="pos">saves ${money(-l[3])}</span>` : "no extra cost"}</span></div>
    </div>`).join("");
  $("levers").querySelectorAll("[data-lever]").forEach(b => b.addEventListener("click", () => {
    leverOn[o.id][+b.dataset.lever] = !leverOn[o.id][+b.dataset.lever];
    renderPlanner(o);
  }));
  renderProjection(o);
}
function renderProjection(o) {
  const p = plan(o);
  const scale = Math.max(o.target, p.base + p.all) * 1.08;
  const g = pct(p.total, o.target);
  const net = p.extra - p.cost;
  $("proj").innerHTML = `
    <div class="proj-line"><span>December projection</span><b class="num">${money(p.total)}</b><span class="num ${cls(g)}">${fmtPct(g)} vs ${money(o.target)} target</span></div>
    <div class="track" aria-hidden="true">
      <div class="base" style="width:${p.base / scale * 100}%"></div>
      <div class="add" style="left:${p.base / scale * 100}%;width:${p.extra / scale * 100}%"></div>
      <div class="goal" style="left:${o.target / scale * 100}%"></div>
    </div>
    <small class="num">If nothing changes: ${money(p.base)} (the last two weeks' pace × 31 days).${p.extra || p.cost ? ` The fixes switched on add ${money(p.extra)} of sales${p.cost > 0 ? ` for ${money(p.cost)} of cost` : p.cost < 0 ? ` and save ${money(-p.cost)}` : ""}: net ${net >= 0 ? "+" : ""}${money(net)}.` : " Switch on a fix to see its effect."} Estimates for planning, not promises.</small>`;
}

// ---------- Approvals: assistant suggests → department checks → manager approves ----------
const actions = [];
function addAction(outlet, dept, text) {
  if (actions.some(a => a.text === text && a.outlet === outlet)) return false;
  const a = { outlet, dept, text, stage: 1, sent: clock() };
  actions.unshift(a);
  renderTracker();
  setTimeout(() => { a.stage = 2; a.checked = clock(); renderTracker(); }, fast ? 300 : 2600);
  return true;
}
function renderTracker() {
  const t = $("tracker");
  const waiting = actions.filter(a => a.stage < 3).length;
  $("navBadge").textContent = waiting ? waiting : "";
  if (!actions.length) return;
  const label = a => a.stage === 1 ? `Sent to ${a.dept} at ${a.sent} · waiting for them to check`
    : a.stage === 2 ? `${a.dept} confirmed it at ${a.checked} · waiting for your approval`
    : `Approved by you at ${a.approved} · assigned to the outlet manager · being tracked`;
  t.innerHTML = actions.map((a, i) => `
    <div class="act">
      <div><div class="what">${esc(a.text)}</div><div class="who">${esc(a.outlet)} · ${label(a)}</div></div>
      <div>${a.stage === 2 ? `<button class="btn" data-approve="${i}">Approve</button>` : a.stage === 3 ? `<span class="tag ok">Approved</span>` : `<span class="tag warn">Checking</span>`}</div>
      <div class="steps" aria-hidden="true"><i class="on"></i><i class="${a.stage >= 2 ? "on" : ""}"></i><i class="${a.stage >= 3 ? "on" : ""}"></i></div>
    </div>`).join("");
  t.querySelectorAll("[data-approve]").forEach(b => b.addEventListener("click", () => {
    const a = actions[+b.dataset.approve];
    a.stage = 3; a.approved = clock();
    renderTracker();
  }));
}

// ---------- Assistant: understands the question, reads the figures, writes the answer ----------
const QUESTIONS = {
  outlet: [
    ["why", "Why are sales below target?"],
    ["forecast", "Will we hit target this month?"],
    ["whatif", "What if we act on your suggestions?"],
    ["report", "Draft this month's management report"],
    ["stock", "Which products need restocking?"],
    ["campaign", "How did the marketing campaign perform?"],
    ["data", "Any data issues before the report?"],
    ["compare", "How do we compare with last year?"],
    ["next", "What should we do next?"]
  ],
  group: [
    ["attention", "Which outlets need attention?"],
    ["forecast", "Will the group hit target this month?"],
    ["report", "Draft the group management report"],
    ["data", "Any data issues across the outlets?"],
    ["stock", "Where are we running low on stock?"]
  ]
};
const ASK_FOR = Object.fromEntries([...QUESTIONS.outlet, ...QUESTIONS.group].map(q => [q[0], q[1]]));

function intentOf(text, o) {
  const t = text.toLowerCase();
  const has = words => words.some(w => t.includes(w));
  // Data words first: "Any data issues before the report?" is about the data, not a request for the report.
  if (has(["issue", "discrepanc", "error", "missing", "mismatch", "data quality", "reconcil", "late", "receipt", "wrong"])) return "data";
  if (has(["what if", "what-if", "scenario", "simulat", "if we act", "if we fix", "if we do"])) return o.group ? "attention" : "whatif";
  if (has(["forecast", "hit target", "hit the target", "make target", "on track", "projection", "project", "end of month", "month end", "month-end", "will we", "predict"])) return "forecast";
  if (has(["report", "summary", "summarise", "summarize", "draft", "write up"])) return "report";
  if (has(["stock", "restock", "inventory", "reorder", "run out", "running out", "out of stock", "running low", "sold out", "shortage", "slow", "candle", "jeans"])) return "stock";
  if (has(["campaign", "marketing", "promotion", "promo", "advert", "instagram", "social", "reach"])) return "campaign";
  if (has(["last year", "previous year", "compare", "year on year", "growth", "2025"])) return "compare";
  if (has(["next", "should we", "recommend", "action", "fix", "improve", "plan"])) return o.group ? "attention" : "next";
  if (has(["which outlet", "attention", "worst", "best", "rank", "all outlets", "group"])) return o.group ? "attention" : "why";
  if (has(["why", "below", "above", "target", "sales", "drop", "decline", "down", "gap", "perform", "doing", "how are"])) return o.group ? "attention" : "why";
  if (has(["cost", "expense", "budget", "spend", "overtime"])) return "costs";
  return null;
}

const SOURCES = {
  why: ["Odoo POS sales", "Yearly targets", "ERP stock", "Marketing results"],
  forecast: ["Odoo POS sales", "Yearly targets"],
  stock: ["ERP stock", "Odoo POS sales"],
  campaign: ["Marketing results", "Odoo POS sales"],
  data: ["Odoo POS sales", "ERP stock", "Finance", "Report submissions"],
  compare: ["Odoo POS sales", "Last year's results"],
  report: ["Sales", "Stock", "Finance", "Marketing", "Targets"],
  next: ["Findings above", "Department owners"],
  whatif: ["Odoo POS sales", "Suggested fixes", "Department estimates"],
  attention: ["All outlet reports", "Yearly targets"],
  costs: ["Finance", "Budget"]
};
// How sure the assistant is, and why: shown under every answer.
const CONFIDENCE = {
  why: ["Medium", "warn", "patterns in the data, not proven causes"],
  forecast: ["Medium", "warn", "assumes the last two weeks' pace continues"],
  stock: ["High", "ok", "straight from stock counts and sales rate"],
  campaign: ["High", "ok", "from the campaign's own results"],
  data: ["High", "ok", "record-by-record checks"],
  compare: ["High", "ok", "like-for-like monthly totals"],
  next: ["Medium", "warn", "suggestions for departments to check"],
  whatif: ["Low", "bad", "rough estimates from each department"],
  attention: ["High", "ok", "ranked on reported sales"],
  costs: ["High", "ok", "from finance records"]
};
const STEPS = {
  why: ["Reading November sales and targets", "Breaking the gap down by category and week", "Checking stock and campaign data for patterns"],
  forecast: ["Measuring the last two weeks' daily pace", "Projecting the 2 days left", "Comparing with the target"],
  stock: ["Reading stock on hand", "Comparing with this month's sales rate"],
  campaign: ["Reading campaign results", "Linking campaign to sales"],
  data: ["Reconciling sales, stock and finance records", "Checking report submission dates"],
  compare: ["Reading last year's November", "Comparing like for like"],
  report: ["Consolidating sales, stock, finance and marketing", "Comparing with targets and last year", "Drafting the report"],
  next: ["Collecting the findings", "Matching each one to a department"],
  whatif: ["Reading the suggested fixes", "Projecting December with and without them"],
  attention: ["Consolidating all six outlet reports", "Ranking outlets by gap to target"],
  costs: ["Reading costs and budget"]
};

// "Show the working": the figures and the method behind each answer.
function working(intent, o) {
  const f = forecastOf(o);
  switch (intent) {
    case "why": return [`Gap = sales ÷ target − 1 = ${money(o.sales)} ÷ ${money(o.target)} − 1 = ${fmtPct(pct(o.sales, o.target))}`,
      `Weekly sales: ${o.weekly.map(money).join(", ")}`, "Each category compared with its own target, worst first", "Stock alerts and campaign results checked for the same weeks"];
    case "forecast": return [`Recent pace = (week 3 + week 4) ÷ 14 days = ${money(f.pace)} a day`,
      `Projection = ${money(o.sales)} + ${DAYS_LEFT} days × ${money(f.pace)} = ${money(f.proj)}`,
      `Range: ±20% on the last ${DAYS_LEFT} days = ${money(f.lo)} to ${money(f.hi)}`,
      `Needed for target: ${money(Math.max(0, o.target - o.sales))} ÷ ${DAYS_LEFT} days = ${money(f.need)} a day`];
    case "stock": return ["Days of stock = units on hand ÷ (units sold per week ÷ 7)", "Alert when under 7 days; urgent when under 3", "Slow movers: lots in stock, few sold this month"];
    case "campaign": return ["Reach and linked sales compared with the campaign's plan", "Return = linked sales ÷ spend"];
    case "data": return ["Odoo POS totals matched against ERP sales", "Stock movements matched against sales", "Payments matched against receipts", "Weekly report dates checked against the deadline"];
    case "whatif": { const p = plan(o); return [`No change = (week 3 + week 4) ÷ 14 × 31 days = ${money(p.base)}`, `Each fix adds its department's estimate of extra December sales`, `All fixes together: +${money(p.all)}`]; }
    case "attention": return ["Every outlet's sales divided by its target", "Ranked from the biggest gap to the best result"];
    case "compare": return [`Change = ${money(o.sales)} ÷ ${money(o.lastYear)} − 1 = ${fmtPct(pct(o.sales, o.lastYear))}`];
    default: return [];
  }
}

function answer(intent, o) {
  const gap = pct(o.sales, o.target);
  const short = o.target - o.sales;
  const out = { html: "", actions: [], note: "" };
  const L = items => "<ul>" + items.map(i => `<li>${i}</li>`).join("") + "</ul>";
  const stockLines = list => [...list].sort((a, b) => daysLeft(a[1], a[2]) - daysLeft(b[1], b[2]))
    .map(s => `<b>${esc(s[0])}</b>: ${s[1]} left, selling about ${s[2]} a week, so about <b>${daysLeft(s[1], s[2])} days</b> of stock.`);

  switch (intent) {
    case "why": {
      const cats = [...o.categories].map(c => [c[0], c[1], c[2], pct(c[1], c[2])]).sort((a, b) => a[3] - b[3]);
      if (gap < 0) {
        out.html = `<p>Sales at <b>${esc(o.name)}</b> are <b>${money(o.sales)}</b>, which is <b class="neg">${fmtPct(gap)}</b> against the ${money(o.target)} target: a <b>${money(short)}</b> gap.</p>
          <h3>Where the gap is</h3>${L(cats.filter(c => c[3] < 0).map(c => `${esc(c[0])}: ${money(c[1])} against ${money(c[2])} (<span class="neg">${fmtPct(c[3])}</span>)`))}
          <h3>Patterns in the data</h3>${L(o.drivers.map(esc))}`;
        out.note = "These are patterns, not confirmed causes. The departments below should check them before any action is taken.";
      } else {
        out.html = `<p>Good news: <b>${esc(o.name)}</b> is <b class="pos">${fmtPct(gap)}</b> above target, at ${money(o.sales)} against ${money(o.target)}.</p>
          <h3>What drove it</h3>${L(o.drivers.map(esc))}`;
        out.note = "Worth sharing what worked with the other outlets.";
      }
      out.actions = o.checks;
      break;
    }
    case "forecast": {
      const f = forecastOf(o), [v] = verdict(o, f), fg = pct(f.proj, o.target);
      out.html = `<p>With ${DAYS_LEFT} trading days left (29 and 30 Nov), I project <b>${esc(o.name)}</b> to finish November at <b>${money(f.proj)}</b> (likely between ${kMoney(f.lo)} and ${kMoney(f.hi)}): <b class="${cls(fg)}">${fmtPct(fg)}</b> against the ${money(o.target)} target.</p>
        ${L([`Recent pace: <b>${money(f.pace)}</b> a day (weeks 3 and 4)`,
          f.need ? `Pace needed to hit target: <b>${money(f.need)}</b> a day, ${(f.need / f.pace).toFixed(1)}× the recent pace` : "Target already reached",
          `Verdict: <b>${v}</b>`])}`;
      if (o.group) {
        const miss = OUTLETS.filter(x => forecastOf(x).proj < x.target);
        out.html += `<h3>Projected to miss target</h3>${L(miss.map(x => { const p = pct(forecastOf(x).proj, x.target); return `<b>${esc(x.name)}</b>: ${kMoney(forecastOf(x).proj)} (<span class="${cls(p)}">${fmtPct(p)}</span>)`; }))}`;
        out.actions = miss.slice(0, 2).map(x => [x.checks[0][0], `${x.name}: ${x.checks[0][1]}`]);
      } else if (f.proj < o.target) {
        out.html += `<p>First thing to check: ${esc(o.checks[0][1].charAt(0).toLowerCase() + o.checks[0][1].slice(1))} (${esc(o.checks[0][0])}). Then plan December in the <a href="#whatif">what-if planner</a>.</p>`;
        out.actions = [o.checks[0]];
      }
      out.note = "A simple pace forecast, not a promise. A full version would learn from past Novembers, holidays and weather.";
      break;
    }
    case "stock": {
      const list = o.lowStock;
      out.html = list.length
        ? `<p>${list.length} item${list.length > 1 ? "s are" : " is"} running low${o.group ? " across the group" : ` at <b>${esc(o.name)}</b>`}:</p>${L(stockLines(list))}`
        : `<p>No items are under a week of stock.</p>`;
      if (!o.group && o.slow.length) out.html += `<h3>Moving too slowly</h3>${L(o.slow.map(s => `<b>${esc(s[0])}</b>: ${s[1]} in stock, only ${s[2]} sold this month.`))}`;
      if (!o.group && list.length) out.actions = [["Inventory", `Reorder ${list[0][0].toLowerCase()} (${daysLeft(list[0][1], list[0][2])} days left)`]];
      out.note = "I can draft a reorder or a transfer between outlets, but I never place orders myself. The buying team approves.";
      break;
    }
    case "campaign": {
      if (o.group) {
        const ran = OUTLETS.filter(x => x.campaign.spend);
        const spend = ran.reduce((s, x) => s + x.campaign.spend, 0), linked = ran.reduce((s, x) => s + x.campaign.sales, 0);
        out.html = `<p>${ran.length} of the six outlets ran a campaign this month: <b>${money(spend)}</b> spent, <b>${money(linked)}</b> of linked sales.</p>${L(ran.map(x => {
          const sp = pct(x.campaign.sales, x.campaign.salesPlan);
          return `<b>${esc(x.name)}</b>: ${esc(x.campaign.name)}, ${money(x.campaign.sales)} against ${money(x.campaign.salesPlan)} expected (<span class="${cls(sp)}">${fmtPct(sp)}</span>)`;
        }))}`;
        out.note = "Pick an outlet from the list above to see the detail behind each campaign.";
        out.actions = [["Marketing", "Compare the campaigns that beat plan with the ones that missed, before planning December"]];
        break;
      }
      const c = o.campaign;
      if (!c.spend) { out.html = `<p>No marketing campaign ran at <b>${esc(o.name)}</b> this month.</p><p>${esc(o.lastYearNote)}</p>`; out.actions = [["Marketing", "Plan a December campaign for this outlet"]]; break; }
      const reachP = pct(c.reach, c.reachPlan), salesP = pct(c.sales, c.salesPlan);
      out.html = `<p><b>${esc(c.name)}</b> ran ${esc(c.dates)}.</p>${L([
        `Spend: <b>${money(c.spend)}</b>`,
        `Reach: <b>${c.reach.toLocaleString("en-US")}</b> people against a plan of ${c.reachPlan.toLocaleString("en-US")} (<span class="${cls(reachP)}">${fmtPct(reachP)}</span>)`,
        `Sales linked to the campaign: <b>${money(c.sales)}</b> against ${money(c.salesPlan)} expected (<span class="${cls(salesP)}">${fmtPct(salesP)}</span>)`,
        `Return: <b>$${(c.sales / c.spend).toFixed(2)}</b> of sales for every $1 spent`])}`;
      out.html += salesP < 0 ? `<p>The campaign under-delivered. That is one possible reason for the sales gap, alongside the stock and category patterns.</p>` : `<p>The campaign beat its plan.</p>`;
      out.actions = salesP < 0 ? [["Marketing", `Review the "${c.name}" results and adjust the next campaign`]] : [["Marketing", `Reuse the "${c.name}" set-up at other outlets`]];
      break;
    }
    case "data": {
      const list = dataIssues(o);
      const items = list.map(i => `<b>${esc(i[0])}${o.group ? " · " + esc(i[2]) : ""}</b>: ${esc(i[1])}`);
      out.html = items.length
        ? `<p>I found <b>${items.length} issue${items.length > 1 ? "s" : ""}</b> to fix before the report goes to management:</p>${L(items)}`
        : `<p>No issues found. All ${o.reports[1]} weekly reports arrived on time, and sales, stock and finance records match.</p>`;
      out.actions = list.map(i => [i[0], (o.group ? i[2] + ": " : "") + i[1].split(".")[0]]).slice(0, 3);
      out.note = items.length ? "Each issue goes to the department that owns the data, so they correct it at the source." : "";
      break;
    }
    case "compare": {
      const ly = pct(o.sales, o.lastYear);
      out.html = `<p>November sales are <b>${money(o.sales)}</b>, against <b>${money(o.lastYear)}</b> last November: <b class="${cls(ly)}">${fmtPct(ly)}</b>.</p><p>${esc(o.lastYearNote || "")}</p>`;
      break;
    }
    case "costs": {
      const e = pct(o.expenses[0], o.expenses[1]);
      out.html = `<p>Costs this month are <b>${money(o.expenses[0])}</b> against a budget of ${money(o.expenses[1])} (<b class="${e > 0 ? "neg" : "pos"}">${fmtPct(e)}</b>).</p>`;
      if (o.id === "bakery-airport") out.html += `<p>The overspend comes from overtime and a flour price increase.</p>`;
      break;
    }
    case "whatif": {
      const p = plan(o), withAll = p.base + p.all, g0 = pct(p.base, o.target), g1 = pct(withAll, o.target);
      const best = [...o.levers].sort((a, b) => (b[2] - b[3]) - (a[2] - a[3]))[0];
      out.html = `<p>If nothing changes, <b>${esc(o.name)}</b> heads for about <b>${money(p.base)}</b> in December (<span class="${cls(g0)}">${fmtPct(g0)}</span> against target).</p>
        <p>With all ${o.levers.length} fixes: about <b>${money(withAll)}</b> (<span class="${cls(g1)}">${fmtPct(g1)}</span>).</p>
        <h3>Biggest single lever</h3>${L([`<b>${esc(best[0])}</b> (${esc(best[1])}): +${money(best[2])}${best[3] > 0 ? ` for ${money(best[3])}` : best[3] < 0 ? `, saves ${money(-best[3])}` : ", no extra cost"}`])}
        <p><a href="#whatif">Open the what-if planner</a> to switch fixes on and off.</p>`;
      out.actions = [[best[1], best[0]]];
      out.note = "Rough estimates from each department, to compare options, not to promise results.";
      break;
    }
    case "attention": {
      const ranked = [...OUTLETS].sort((a, b) => pct(a.sales, a.target) - pct(b.sales, b.target));
      const behind = ranked.filter(r => pct(r.sales, r.target) < 0);
      out.html = `<p>Across the six outlets, sales are <b>${money(GROUP.sales)}</b> against <b>${money(GROUP.target)}</b> (<b class="${cls(pct(GROUP.sales, GROUP.target))}">${fmtPct(pct(GROUP.sales, GROUP.target))}</b>). ${behind.length} outlets are behind target.</p>
        <h3>Needs attention first</h3>${L(behind.slice(0, 3).map(r => `<b>${esc(r.name)}</b> (<span class="neg">${fmtPct(pct(r.sales, r.target))}</span>): ${esc(r.drivers[0])}`))}
        <h3>Doing well</h3>${L(ranked.filter(r => pct(r.sales, r.target) >= 0).map(r => `<b>${esc(r.name)}</b> (<span class="pos">${fmtPct(pct(r.sales, r.target))}</span>)`))}`;
      out.note = "Pick an outlet from the list above to see the detail behind each one.";
      out.actions = behind.slice(0, 2).map(r => [r.checks[0][0], `${r.name}: ${r.checks[0][1]}`]);
      break;
    }
    case "report": {
      out.html = reportHtml(o);
      out.html += `<p><a href="#" data-pdf>Download it as a PDF</a></p>`;
      out.note = "Draft only. It goes to the departments to check the figures, then to management for approval.";
      out.actions = [["Department heads", `Validate the November report for ${o.group ? "the group" : o.name}`]];
      break;
    }
    case "next": {
      out.html = `<p>Based on this month's figures for <b>${esc(o.name)}</b>, here is what I suggest, each with the department that should own it:</p>${L(o.checks.map(c => `<b>${esc(c[0])}</b>: ${esc(c[1])}`))}`;
      out.note = "I don't make these decisions. Send each one to its department to check; the manager approves the final action.";
      out.actions = o.checks;
      break;
    }
    default: {
      const qs = QUESTIONS[o.group ? "group" : "outlet"].map(q => q[1]);
      out.html = `<p>In this prototype I can answer questions about sales against target, the month-end forecast, stock, marketing, data quality, last year and costs, and I can draft the management report.</p><p>Try: ${qs.slice(0, 3).map(q => `“${esc(q)}”`).join(", ")}.</p>`;
    }
  }
  return out;
}

function reportHtml(o) {
  const L = items => "<ul>" + items.map(i => `<li>${i}</li>`).join("") + "</ul>";
  const gap = pct(o.sales, o.target), f = forecastOf(o);
  if (o.group) {
    const ranked = [...OUTLETS].sort((a, b) => pct(a.sales, a.target) - pct(b.sales, b.target));
    return `<h3>Group management report · November 2026 (draft)</h3>
      <p><b>Headline:</b> group sales of ${money(o.sales)} are ${fmtPct(gap)} against target and ${fmtPct(pct(o.sales, o.lastYear))} on last year. Month-end forecast: ${money(f.proj)} (${fmtPct(pct(f.proj, o.target))}).</p>
      <h3>By outlet</h3>${L(ranked.map(r => `${esc(r.name)}: ${money(r.sales)} (<span class="${cls(pct(r.sales, r.target))}">${fmtPct(pct(r.sales, r.target))}</span>)`))}
      <h3>Data quality</h3><p>${dataIssues(o).length} open issues across ${new Set(dataIssues(o).map(i => i[2])).size} outlets; ${o.reports[1] - o.reports[0]} of ${o.reports[1]} weekly reports arrived late.</p>
      <h3>Recommended focus</h3>${L(ranked.slice(0, 2).map(r => `${esc(r.name)}: ${esc(r.checks[0][1])}`))}`;
  }
  const ly = pct(o.sales, o.lastYear), e = pct(o.expenses[0], o.expenses[1]), n = dataIssues(o).length;
  return `<h3>Management report · ${esc(o.name)} · November 2026 (draft)</h3>
    <p><b>Headline:</b> sales of ${money(o.sales)} are <b class="${cls(gap)}">${fmtPct(gap)}</b> against the ${money(o.target)} target and ${fmtPct(ly)} on last year. Month-end forecast: ${money(f.proj)} (${fmtPct(pct(f.proj, o.target))}).</p>
    <h3>Performance</h3>${L(o.drivers.map(esc))}
    <h3>Stock</h3><p>${o.lowStock.length ? `${o.lowStock.length} low-stock alert${o.lowStock.length > 1 ? "s" : ""}; most urgent: ${esc(o.lowStock[0][0])}.` : "No low-stock alerts."}${o.slow.length ? ` Slow mover: ${esc(o.slow[0][0])}.` : ""}</p>
    <h3>Marketing</h3><p>${o.campaign.spend ? `${esc(o.campaign.name)}: ${money(o.campaign.sales)} of linked sales against ${money(o.campaign.salesPlan)} expected.` : "No campaign this month."}</p>
    <h3>Costs and data quality</h3><p>Costs ${fmtPct(e)} against budget. ${n ? n + " data issue" + (n > 1 ? "s" : "") + " to resolve." : "All records reconciled."}</p>
    <h3>Recommended actions (for approval)</h3>${L(o.checks.map(c => `<b>${esc(c[0])}</b>: ${esc(c[1])}`))}`;
}

function downloadReport() {
  const o = current;
  $("printArea").innerHTML = `<h1>Retail Group · November 2026</h1><div class="ph">${esc(o.name)} · month to date, 1 to 28 Nov · drafted by the Performance Assistant on ${new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</div>
    ${reportHtml(o)}<div class="foot">Draft for department review and manager approval. INFO200 prototype; all figures are fictional.</div>`;
  window.print();
}

// ---------- Chat ----------
let busy = false;
function bubble(cls, html) {
  const d = document.createElement("div");
  d.className = "msg " + cls;
  d.innerHTML = html;
  $("msgs").appendChild(d);
  $("msgs").scrollTop = $("msgs").scrollHeight;
  return d;
}

async function typeInto(el, html) {
  if (fast) { el.innerHTML = html; return; }
  const tokens = html.match(/<[^>]+>|\s+|[^<\s]+/g) || [];
  let shown = "";
  for (let i = 0; i < tokens.length; i++) {
    shown += tokens[i];
    if (tokens[i][0] === "<" || /^\s+$/.test(tokens[i])) continue;
    el.innerHTML = shown;
    $("msgs").scrollTop = $("msgs").scrollHeight;
    await sleep(12 + Math.random() * 16);
  }
  el.innerHTML = html;
}

async function ask(text, chipIntent) {
  if (busy || !text.trim()) return;
  busy = true;
  setChips(true);
  try { await askInner(text, chipIntent); }
  catch (err) {
    console.warn(err);
    bubble("ai", "<p>Sorry, I couldn't read that part of the data. Try another question.</p>");
  } finally {
    // Always free the assistant again, even if an answer failed.
    busy = false;
    setChips(false);
  }
}

async function askInner(text, chipIntent) {
  const o = current;
  bubble("me", esc(text));
  const intent = chipIntent || intentOf(text, o);
  const box = bubble("ai", "");
  box.dataset.intent = intent || "none";
  const steps = STEPS[intent] || ["Reading your question"];
  box.innerHTML = `<div class="thinking">${steps.map(s => `<div>${esc(s)}</div>`).join("")}</div>`;
  const rows = box.querySelectorAll(".thinking div");
  for (const r of rows) { await sleep(fast ? 0 : 420 + Math.random() * 240); r.classList.add("done"); }
  await sleep(fast ? 0 : 220);
  const a = answer(intent, o);
  const body = document.createElement("div");
  box.innerHTML = "";
  box.appendChild(body);
  await typeInto(body, a.html);
  body.querySelectorAll("[data-pdf]").forEach(l => l.addEventListener("click", e => { e.preventDefault(); downloadReport(); }));
  if (a.note) box.insertAdjacentHTML("beforeend", `<div class="note">${esc(a.note)}</div>`);
  const w = intent ? working(intent, o) : [];
  if (w.length) box.insertAdjacentHTML("beforeend", `<details class="working"><summary>Show the working</summary><ol>${w.map(x => `<li>${esc(x)}</li>`).join("")}</ol></details>`);
  if (intent) {
    const c = CONFIDENCE[intent];
    box.insertAdjacentHTML("beforeend", `<div class="meta">${c ? `<span class="tag ${c[1]}" title="${esc(c[2])}">${c[0]} confidence · ${esc(c[2])}</span>` : ""}${(SOURCES[intent] || []).map(s => `<span class="src">${esc(s)}</span>`).join("")}</div>`);
  }
  if (a.actions.length) {
    const row = document.createElement("div");
    row.className = "msg-actions";
    a.actions.forEach(([dept, txt]) => {
      const b = document.createElement("button");
      b.className = "btn ghost";
      b.textContent = `Send to ${dept} to check`;
      b.title = txt;
      b.addEventListener("click", () => {
        addAction(o.name, dept, txt);
        b.disabled = true;
        b.textContent = `Sent to ${dept}`;
      });
      row.appendChild(b);
    });
    box.appendChild(row);
  }
  $("msgs").scrollTop = $("msgs").scrollHeight;
}

function setChips(disabled) {
  document.querySelectorAll(".chip, .insight, form.ask button[type=submit]").forEach(b => b.disabled = disabled);
}

const SHOWN = 4;
function renderChips(o) {
  const list = QUESTIONS[o.group ? "group" : "outlet"].map(q => [...q]);
  if (!o.group && pct(o.sales, o.target) >= 0) list[0][1] = "Why are sales above target?";
  // Each chip carries its own question type, so it never depends on keyword matching.
  const box = $("chips");
  box.classList.remove("open");
  box.innerHTML = list.map(([k, q], i) => `<button class="chip${i >= SHOWN ? " extra" : ""}" type="button" data-intent="${k}">${esc(q)}</button>`).join("")
    + (list.length > SHOWN ? `<button class="more" type="button" id="more">More questions (${list.length - SHOWN})</button>` : "");
  box.querySelectorAll(".chip").forEach(c => c.addEventListener("click", () => ask(c.textContent, c.dataset.intent)));
  const more = $("more");
  if (more) more.addEventListener("click", () => { const open = box.classList.toggle("open"); more.textContent = open ? "Fewer questions" : `More questions (${list.length - SHOWN})`; });
}

// The briefing: up to three things the assistant noticed on its own, each one a question away.
function insightsFor(o) {
  const out = [];
  const f = forecastOf(o), [v, vc] = verdict(o, f), fg = pct(f.proj, o.target);
  out.push(["forecast", vc, `Month-end forecast: ${kMoney(f.proj)} (${fmtPct(fg)})`, f.need ? `${v}: needs ${money(f.need)} a day; recent pace ${money(f.pace)}` : `${v}: target already reached`]);
  if (o.group) {
    const behind = OUTLETS.filter(x => x.sales < x.target).length;
    out.push(["attention", "bad", `${behind} of 6 outlets are behind target`, "Waterfront Mall · Burger kitchen has the biggest gap"]);
  } else {
    const urgent = [...o.lowStock].sort((a, b) => daysLeft(a[1], a[2]) - daysLeft(b[1], b[2]))[0];
    if (urgent && daysLeft(urgent[1], urgent[2]) <= 3) out.push(["stock", "bad", `${urgent[0]}: about ${daysLeft(urgent[1], urgent[2])} days of stock`, `${urgent[1]} left, selling about ${urgent[2]} a week`]);
    else {
      const worst = [...o.categories].sort((a, b) => pct(a[1], a[2]) - pct(b[1], b[2]))[0], wp = pct(worst[1], worst[2]);
      out.push(["why", wp < 0 ? "warn" : "ok", `${worst[0]} is ${fmtPct(wp)} against its target`, wp < 0 ? "The weakest category this month" : "Every category is on or above target"]);
    }
  }
  const n = dataIssues(o).length;
  if (n) out.push(["data", n > 1 ? "bad" : "warn", `${n} data issue${n > 1 ? "s" : ""} to fix before the report`, dataIssues(o)[0][1].split(".")[0]]);
  return out.slice(0, 3);
}

function greet(o) {
  const gap = pct(o.sales, o.target);
  const cards = insightsFor(o).map(([k, sev, title, sub]) =>
    `<button class="insight" type="button" data-intent="${k}"><span class="sev ${sev}"></span><b>${esc(title)}</b><small>${esc(sub)}</small></button>`).join("");
  const d = bubble("ai", `<p>I've read November for <b>${esc(o.name)}</b>. Sales are <b class="${cls(gap)}">${Math.abs(Math.round(gap * 100))}% ${gap < 0 ? "below" : "above"}</b> target (${money(o.sales)} of ${money(o.target)}). Here is what I noticed:</p><div class="insights">${cards}</div>`);
  d.querySelectorAll(".insight").forEach(b => b.addEventListener("click", () => {
    let q = ASK_FOR[b.dataset.intent];
    if (b.dataset.intent === "forecast" && o.group) q = "Will the group hit target this month?";
    if (b.dataset.intent === "why" && gap >= 0) q = "Why are sales above target?";
    ask(q, b.dataset.intent);
  }));
}

function selectOutlet(id) {
  current = ALL.find(o => o.id === id) || OUTLETS[0];
  $("outlet").value = current.id;
  renderKpis(current);
  renderChart(current);
  renderTable(current);
  renderPlanner(current);
  renderChips(current);
  greet(current);
}

// ---------- Voice: ask out loud where the browser can listen ----------
(() => {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return;
  const mic = $("mic");
  mic.hidden = false;
  let rec = null;
  mic.addEventListener("click", () => {
    if (rec) { rec.stop(); return; }
    rec = new SR();
    rec.lang = "en-GB";
    rec.interimResults = true;
    mic.classList.add("on");
    rec.onresult = e => { $("q").value = Array.from(e.results).map(r => r[0].transcript).join(""); };
    rec.onend = () => {
      mic.classList.remove("on");
      rec = null;
      const v = $("q").value;
      if (v.trim()) { $("q").value = ""; ask(v); }
    };
    rec.onerror = () => { mic.classList.remove("on"); rec = null; };
    rec.start();
  });
})();

// ---------- Side menu: highlight the section in view ----------
(() => {
  const links = [...document.querySelectorAll(".nav a")];
  const targets = links.map(a => document.querySelector(a.getAttribute("href")));
  const onScroll = () => {
    let on = 0;
    targets.forEach((t, i) => { if (t && getComputedStyle(t).position !== "sticky" && t.getBoundingClientRect().top < window.innerHeight * 0.35) on = i; });
    links.forEach((a, i) => a.classList.toggle("on", i === on));
  };
  window.addEventListener("scroll", onScroll, { passive: true });
})();

const hour = new Date().getHours();
$("hello").textContent = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
$("pdf").addEventListener("click", downloadReport);
$("ask").addEventListener("submit", e => {
  e.preventDefault();
  const v = $("q").value;
  $("q").value = "";
  ask(v);
});

renderPicker();
selectOutlet(current.id);
renderTracker();
