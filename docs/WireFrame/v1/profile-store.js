// Shared household profile — one source of truth read by Onboarding, Planning and Investor profile.
// Stored locally in the browser. Every page subscribes, so a change made anywhere shows up everywhere.
(function () {
  var KEY = "vittavaan.profile.v1";
  var EVT = "vittavaan:profile";

  var GOALS = [
    { id: "retirement",   label: "Retirement",                   note: "Being able to stop, or choose, when to work",      horizon: "Long", plan: "Retirement" },
    { id: "fi",           label: "Financial independence early", note: "Work becoming optional before sixty",              horizon: "Long", plan: "Retirement" },
    { id: "education",    label: "Children's education",         note: "School, college, or study abroad",                 horizon: "Medium", plan: "Education" },
    { id: "home",         label: "A home",                       note: "Buying, upgrading, or paying one off",             horizon: "Medium", plan: null },
    { id: "cushion",      label: "An emergency cushion",         note: "Months of expenses you can reach quickly",         horizon: "Now", plan: "Emergency" },
    { id: "debt",         label: "Clearing debt",                note: "Paying off loans or cards sooner",                 horizon: "Short", plan: null },
    { id: "parents",      label: "Looking after parents",        note: "Medical costs and support as they age",            horizon: "Medium", plan: "Parents" },
    { id: "health",       label: "Health and medical cover",     note: "Being ready for large medical bills",              horizon: "Now", plan: null },
    { id: "wedding",      label: "A wedding",                    note: "Your own, or a family member's",                   horizon: "Short", plan: null },
    { id: "business",     label: "Starting a business",          note: "Capital to build something of your own",           horizon: "Medium", plan: null },
    { id: "travel",       label: "Travel",                       note: "Trips you want to take without borrowing",         horizon: "Short", plan: null },
    { id: "vehicle",      label: "A car or vehicle",             note: "Buying one outright or with a smaller loan",       horizon: "Short", plan: null },
    { id: "break",        label: "A career break",               note: "A sabbatical, study, or time off",                 horizon: "Medium", plan: null },
    { id: "giving",       label: "Giving",                       note: "Charity, community, or causes you support",        horizon: "Long", plan: null },
    { id: "legacy",       label: "Leaving something behind",     note: "What passes on, and to whom",                      horizon: "Long", plan: "Legacy" }
  ];

  var EMPTY = { name: "", yob: "", places: [], deps: [], preset: null, mix: null, goals: [], unsure: false,
    account: { email: "", phone: "", emailVerified: false, phoneVerified: false },
    kyc: { state: "not_started", name: "", panMasked: "", reason: "", verifiedAt: null },
    updatedAt: null };

  function read() {
    try { var raw = localStorage.getItem(KEY); return raw ? Object.assign({}, EMPTY, JSON.parse(raw)) : Object.assign({}, EMPTY); }
    catch (e) { return Object.assign({}, EMPTY); }
  }
  function write(next) {
    next.updatedAt = new Date().toISOString();
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch (e) {}
    window.dispatchEvent(new CustomEvent(EVT, { detail: next }));
    return next;
  }

  window.VittavaanProfile = {
    goals: GOALS,
    goalByLabel: function (l) { for (var i = 0; i < GOALS.length; i++) if (GOALS[i].label === l) return GOALS[i]; return null; },
    get: read,
    isRegistered: function () { var a = read().account || {}; return !!(a.emailVerified || a.phoneVerified); },
    isKycVerified: function () { var p = read(), a = p.account || {}; return !!(a.emailVerified || a.phoneVerified) && (p.kyc || {}).state === "verified"; },
    set: function (patch) { return write(Object.assign(read(), patch)); },
    toggleGoal: function (label) {
      var p = read(), has = p.goals.indexOf(label) >= 0;
      return write(Object.assign(p, { goals: has ? p.goals.filter(function (g) { return g !== label; }) : p.goals.concat(label), unsure: has ? p.unsure : false }));
    },
    subscribe: function (fn) {
      var a = function (e) { fn(e.detail || read()); };
      var b = function (e) { if (e.key === KEY) fn(read()); };
      window.addEventListener(EVT, a); window.addEventListener("storage", b);
      return function () { window.removeEventListener(EVT, a); window.removeEventListener("storage", b); };
    }
  };
})();
