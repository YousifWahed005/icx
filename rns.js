// ============================================================
//  AIESEC in Suez — RnS Team Data Layer
// ============================================================

const RNS_KEY = "icx_rns_members";

const DEFAULT_RNS = [];

function getRnsMembers() {
  try {
    const r = localStorage.getItem(RNS_KEY);
    if (r) return JSON.parse(r);
  } catch(e) {}
  return DEFAULT_RNS;
}

function saveRnsMembers(data) {
  localStorage.setItem(RNS_KEY, JSON.stringify(data));
}

function addRnsMember(member) {
  const list = getRnsMembers();
  member.id = "rns-" + Date.now();
  list.push(member);
  saveRnsMembers(list);
  return member;
}

function updateRnsMember(id, updates) {
  const list = getRnsMembers();
  const i = list.findIndex(m => m.id === id);
  if (i === -1) return false;
  list[i] = { ...list[i], ...updates };
  saveRnsMembers(list);
  return true;
}

function deleteRnsMember(id) {
  saveRnsMembers(getRnsMembers().filter(m => m.id !== id));
}
