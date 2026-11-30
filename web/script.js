const STORAGE_KEY = "bar-stock-app-v1";
const DEFAULT_LOW_OPEN_NOTE_THRESHOLD = 0.6;
const LOW_OPEN_NOTE_THRESHOLD_STORAGE_KEY = "bar-stock-low-open-threshold-v1";
const DISTRIBUTOR_CATALOG_STORAGE_KEY = "bar-stock-distributor-catalog-v1";
const ACTIVE_LOCATION_STORAGE_KEY = "bar-stock-active-location-v1";
const PRODUCT_CATEGORIES = ["Beer", "Spirits", "Mixer", "Wine", "Liqueur", "Other"];
const DEFAULT_LOCATION_ID = "baton-rouge";
const LOCATIONS = [
  { id: "baton-rouge", label: "Baton Rouge", theme: "baton-rouge" },
  { id: "hammond", label: "Hammond", theme: "hammond" }
];
const LOCATION_STORAGE_KEYS = {
  "baton-rouge": {
    inventory: STORAGE_KEY,
    lowOpenNoteThreshold: LOW_OPEN_NOTE_THRESHOLD_STORAGE_KEY,
    distributorCatalog: DISTRIBUTOR_CATALOG_STORAGE_KEY,
    weeklyState: "bar-stock-app-weekly-state-v1",
    weeklyLogs: "bar-stock-app-order-log-v1"
  },
  hammond: {
    inventory: "bar-stock-app-v1-hammond",
    lowOpenNoteThreshold: "bar-stock-low-open-threshold-v1-hammond",
    distributorCatalog: "bar-stock-distributor-catalog-v1-hammond",
    weeklyState: "bar-stock-app-weekly-state-v1-hammond",
    weeklyLogs: "bar-stock-app-order-log-v1-hammond"
  }
};
const DISTRIBUTOR_RENAMES = new Map([
  ["republic", "Glazers"]
]);
const LOCATION_DISTRIBUTOR_RENAMES = {
  "baton-rouge": new Map([
    ["champagne", "Mockler"]
  ]),
  hammond: new Map([
    ["mockler", "Champagne"]
  ])
};

const seedItems = [
  { item: "Fire ball", distributor: "Glazers", price: 13.10 },
  { item: "Combier mango", distributor: "Uncorked", price: 27.95 },
  { item: "Massenez creme de cassis", distributor: "Uncorked", price: 24.65 },
  { item: "Chambord black raspberry liquer", distributor: "Glazers", price: 28.69 },
  { item: "Combier orange", distributor: "Uncorked", price: 32.41 },
  { item: "Disaronno amaretto", distributor: "Glazers", price: 29.60 },
  { item: "Wycliff sparking wine", distributor: "Glazers", price: 78.00 },
  { item: "Angostura aromatic bitters", distributor: "Glazers", price: 15.50 },
  { item: "Gallo dry vermouth", distributor: "Glazers", price: 6.39 },
  { item: "Grenadine", distributor: "Glazers", price: 5.03 },
  { item: "Mango mix", distributor: "Glazers", price: 3.87 },
  { item: "Barker espresso", distributor: "Glazers", price: 16.50 },
  { item: "Strawberry mix", distributor: "Glazers", price: 3.87 },
  { item: "Gallo sweet vermouth", distributor: "Glazers", price: 6.39 },
  { item: "High noon", distributor: "Glazers", price: 40.49 },
  { item: "Zing zang bloody", distributor: "Glazers", price: 53.90 },
  { item: "Mich ult keg", distributor: "Mockler", price: 117.00 },
  { item: "Modelo", distributor: "Mockler", price: null },
  { item: "Jucifer keg", distributor: "Mockler", price: 139.00 },
  { item: "Cat common keg", distributor: "Mockler", price: 128.00 },
  { item: "Mango cart keg", distributor: "Mockler", price: 131.50 },
  { item: "Canebreak keg", distributor: "Mockler", price: 129.00 },
  { item: "Bud light", distributor: "Mockler", price: 29.21 },
  { item: "Budweiser", distributor: "Mockler", price: 18.85 },
  { item: "Corona extra", distributor: "Mockler", price: 30.64 },
  { item: "Mich ult bot", distributor: "Mockler", price: 30.64 },
  { item: "Nutrl", distributor: "Mockler", price: 44.96 },
  { item: "Bullet bourbon", distributor: "Glazers", price: 31.15 },
  { item: "Crown royal", distributor: "Glazers", price: 26.34 },
  { item: "Pinhook bourbon", distributor: "Uncorked", price: 31.69 },
  { item: "Pinhook rye", distributor: "Uncorked", price: 23.61 },
  { item: "Dewars white label", distributor: "Glazers", price: 27.04 },
  { item: "Johnnie black", distributor: "Glazers", price: 34.28 },
  { item: "Johnnie red", distributor: "Glazers", price: 31.03 },
  { item: "Knob creek rye", distributor: "Glazers", price: 27.20 },
  { item: "Makers mark", distributor: "Glazers", price: 32.80 },
  { item: "Chivas regal", distributor: "Glazers", price: 34.27 },
  { item: "Jack daniels", distributor: "Glazers", price: 40.87 },
  { item: "Jameson", distributor: "Glazers", price: 32.71 },
  { item: "Buffalo trace", distributor: "Crescent", price: null },
  { item: "Belvedere", distributor: "Glazers", price: 33.75 },
  { item: "Grey goose", distributor: "Glazers", price: 29.00 },
  { item: "Kettle one", distributor: "Glazers", price: 31.36 },
  { item: "Barker espresso", distributor: "Uncorked", price: 22.99 },
  { item: "Titos", distributor: "Glazers", price: 24.13 },
  { item: "Three blu vod", distributor: "Glazers", price: 14.75 },
  { item: "Three citrus", distributor: "Glazers", price: 14.75 },
  { item: "Absolut vod", distributor: "Glazers", price: 27.49 },
  { item: "TLC", distributor: "Uncorked", price: 9.02 },
  { item: "Don julio", distributor: "Glazers", price: 44.46 },
  { item: "Rancho allegro", distributor: "Uncorked", price: 15.86 },
  { item: "Bacardi", distributor: "Glazers", price: 16.19 },
  { item: "Captain morgan spiced", distributor: "Glazers", price: 19.11 },
  { item: "Malibu", distributor: "Glazers", price: 21.13 },
  { item: "Bombay dry", distributor: "Glazers", price: 19.52 },
  { item: "Bombay sapphire", distributor: "Glazers", price: 28.13 },
  { item: "Tanqueray", distributor: "Glazers", price: 22.90 },
  { item: "Wonder bird", distributor: "Uncorked", price: 25.15 },
  { item: "Beefeater", distributor: "Glazers", price: 30.47 },
  { item: "Damrak", distributor: "Glazers", price: 23.40 },
  { item: "Baileys", distributor: "Glazers", price: 32.50 },
  { item: "Sour apple", distributor: "Glazers", price: 10.40 },
  { item: "Di amore orange", distributor: "Glazers", price: 12.70 },
  { item: "Miller lite keg", distributor: "Crescent", price: 126.00 },
  { item: "Blu moon keg", distributor: "Crescent", price: 122.00 },
  { item: "Yuengling keg", distributor: "Crescent", price: 126.00 },
  { item: "Abita amber keg", distributor: "Crescent", price: 148.00 },
  { item: "Abita purple hz keg", distributor: "Crescent", price: 148.00 },
  { item: "Dos equis keg", distributor: "Crescent", price: 115.00 },
  { item: "Coors lite bot", distributor: "Crescent", price: 25.43 },
  { item: "Heineken bot", distributor: "Crescent", price: null },
  { item: "Miller lite bot", distributor: "Crescent", price: 25.43 },
  { item: "Father root", distributor: "Crescent", price: null }
];

const canonicalDistributorByItemName = new Map([
  ["chambord black raspberry liquer", "Glazers"],
  ["disaronno amaretto", "Glazers"],
  ["chivas regal", "Glazers"],
  ["jack daniels", "Glazers"],
  ["jameson", "Glazers"],
  ["three blu vod", "Glazers"],
  ["three citrus", "Glazers"],
  ["absolut vod", "Glazers"],
  ["malibu", "Glazers"],
  ["beefeater", "Glazers"],
  ["damrak", "Glazers"]
]);

function createSeedInventory() {
  return seedItems.map((row, idx) => ({
    id: `seed-${idx + 1}`,
    item: row.item,
    distributor: row.distributor,
    openedCount: 0,
    openedEquiv: 0,
    inStorage: 0,
    par: 0,
    price: row.price,
    category: null
  }));
}

function isFiniteNumber(value) {
  return Number.isFinite(value);
}

function toNumber(value, fallback = 0) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function normalizedItemName(item) {
  return String(item || "").trim().toLowerCase();
}

const numberFormatters = new Map();
const currencyFormatter = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
function formatNumber(value, maxFractionDigits = 2) {
  if (!numberFormatters.has(maxFractionDigits)) numberFormatters.set(maxFractionDigits,
    new Intl.NumberFormat("en-US", {minimumFractionDigits: 0, maximumFractionDigits: maxFractionDigits}));
  return numberFormatters.get(maxFractionDigits).format(value);
}

function formatCurrency(value) {
  if (!isFiniteNumber(value)) {
    return "TBD";
  }
  return currencyFormatter.format(value);
}

function computeCountedOpenedForPar(row) {
  return Math.max(toNumber(row.openedCount), toNumber(row.openedEquiv));
}

function computeTotalForPar(row) {
  return computeCountedOpenedForPar(row) + toNumber(row.inStorage);
}

function formatLowLevelText(levelPerOpenedContainer) {
  if (levelPerOpenedContainer <= 0.14) {
    return "about 1/8";
  }
  if (levelPerOpenedContainer <= 0.34) {
    return "about 1/4";
  }
  if (levelPerOpenedContainer <= 0.59) {
    return "about 1/2";
  }
  if (levelPerOpenedContainer <= 0.84) {
    return "about 3/4";
  }
  return "almost full";
}

function buildParFulfilledLowOpenNote(row) {
  const par = toNumber(row.par);
  if (par <= 0) {
    return null;
  }

  const totalForPar = computeTotalForPar(row);
  if (totalForPar < par) {
    return null;
  }

  const openedEquiv = toNumber(row.openedEquiv);
  if (openedEquiv <= 0) {
    return null;
  }

  if (openedEquiv >= lowOpenNoteThreshold) {
    return null;
  }

  return `Par is technically fulfilled, but opened storage is low (${formatNumber(openedEquiv)} left, ${formatLowLevelText(openedEquiv)}).`;
}

function computeNeedToOrder(row) {
  const totalForPar = computeTotalForPar(row);
  const deficit = toNumber(row.par) - totalForPar;
  return deficit > 0 ? Math.ceil(deficit) : 0;
}

function computeLineTotal(row) {
  const quantity = computeNeedToOrder(row);
  const unitPrice = row.price;
  if (!quantity || !isFiniteNumber(unitPrice)) {
    return null;
  }
  return quantity * unitPrice;
}

function getWeeklyOrderQuantity(row) {
  const computedQuantity = computeNeedToOrder(row);
  if (computedQuantity <= 0) {
    return 0;
  }

  const overrideQuantity = Math.trunc(toNumber(weeklyState.orderQuantityOverrides?.[row.id], 0));
  return overrideQuantity > 0 ? overrideQuantity : computedQuantity;
}

const WEEKLY_STATE_STORAGE_KEY = "bar-stock-app-weekly-state-v1";
const ORDER_LOG_STORAGE_KEY = "bar-stock-app-order-log-v1";
const WEEKLY_SYNC_INTERVAL_MS = 60 * 1000;

let persistenceUnavailable = false;
function showStorageWarning() {
  persistenceUnavailable = true;
  if (typeof document === "undefined") return;
  const warning = document.getElementById("storage-warning");
  if (warning) {
    warning.hidden = false;
    warning.textContent = "Changes aren't being saved on this computer. Keep this window open until you have recorded your changes.";
  }
}
const storage = (() => {
  const memoryStore = new Map();
  let persistentStore = null;
  try { if (typeof localStorage !== "undefined") persistentStore = localStorage; } catch { showStorageWarning(); }
  return {
    getItem(key) {
      if (memoryStore.has(key)) return memoryStore.get(key);
      try { if (persistentStore) return persistentStore.getItem(key); } catch { showStorageWarning(); }
      return memoryStore.get(key) ?? null;
    },
    setItem(key, value) {
      memoryStore.set(key, String(value));
      try { if (persistentStore) { persistentStore.setItem(key, String(value)); return; } } catch { showStorageWarning(); }
      if (typeof document !== "undefined") showStorageWarning();
    },
    removeItem(key) {
      memoryStore.set(key, null);
      try { persistentStore?.removeItem(key); } catch { showStorageWarning(); }
    }
  };
})();

function getLocationById(locationId) {
  return LOCATIONS.find((location) => location.id === locationId) || LOCATIONS[0];
}

function normalizeLocationId(locationId) {
  const normalizedId = String(locationId || "").trim().toLowerCase();
  return LOCATIONS.some((location) => location.id === normalizedId)
    ? normalizedId
    : DEFAULT_LOCATION_ID;
}

function loadActiveLocationId() {
  return normalizeLocationId(storage.getItem(ACTIVE_LOCATION_STORAGE_KEY));
}

function saveActiveLocationId() {
  storage.setItem(ACTIVE_LOCATION_STORAGE_KEY, activeLocationId);
}

function getLocationStorageKey(kind, locationId = activeLocationId) {
  const normalizedLocationId = normalizeLocationId(locationId);
  return LOCATION_STORAGE_KEYS[normalizedLocationId][kind];
}

function normalizeLowOpenNoteThreshold(value) {
  if (value === null || value === undefined || value === "") {
    return DEFAULT_LOW_OPEN_NOTE_THRESHOLD;
  }
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) {
    return DEFAULT_LOW_OPEN_NOTE_THRESHOLD;
  }

  return Math.min(1, Math.max(0, Number(parsed.toFixed(2))));
}

function loadLowOpenNoteThreshold(locationId = activeLocationId) {
  return normalizeLowOpenNoteThreshold(storage.getItem(getLocationStorageKey("lowOpenNoteThreshold", locationId)));
}

function saveLowOpenNoteThreshold() {
  storage.setItem(getLocationStorageKey("lowOpenNoteThreshold"), String(lowOpenNoteThreshold));
}

function normalizeDistributorName(value, locationId = activeLocationId) {
  const normalizedName = String(value || "").trim().replace(/\s+/g, " ");
  const globallyRenamedName = DISTRIBUTOR_RENAMES.get(normalizedName.toLowerCase()) || normalizedName;
  const locationRenames = LOCATION_DISTRIBUTOR_RENAMES[normalizeLocationId(locationId)] || new Map();
  return locationRenames.get(globallyRenamedName.toLowerCase()) || globallyRenamedName;
}

function distributorNameKey(value, locationId = activeLocationId) {
  return normalizeDistributorName(value, locationId).toLowerCase();
}

function sortDistributorCatalog(names, locationId = activeLocationId) {
  return [...new Set(
    names
      .map((name) => normalizeDistributorName(name, locationId))
      .filter(Boolean)
  )].sort((a, b) => a.localeCompare(b));
}

function buildDistributorCatalog(existingNames = [], rows = inventory, locationId = activeLocationId) {
  return sortDistributorCatalog([
    ...existingNames,
    ...rows.map((row) => row.distributor)
  ], locationId);
}

function loadDistributorCatalog(rows, locationId = activeLocationId) {
  const parsed = safeParseJSON(storage.getItem(getLocationStorageKey("distributorCatalog", locationId)), []);
  const storedNames = Array.isArray(parsed) ? parsed : [];
  return buildDistributorCatalog(storedNames, rows, locationId);
}

function saveDistributorCatalog() {
  storage.setItem(getLocationStorageKey("distributorCatalog"), JSON.stringify(distributorCatalog));
}

function applyModernUiSkin() {
  if (typeof document === "undefined" || !document.body) {
    return;
  }

  document.body.dataset.uiSkin = "modern";
  document.body.dataset.locationId = activeLocationId;
  document.body.dataset.locationTheme = getLocationById(activeLocationId).theme;
}

function safeParseJSON(rawValue, fallback) {
  if (!rawValue) {
    return fallback;
  }

  try {
    return JSON.parse(rawValue);
  } catch {
    return fallback;
  }
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  })[char]);
}

function cloneData(value) {
  return JSON.parse(JSON.stringify(value));
}

function showAlert(message) {
  if (typeof document === "undefined") return;
  const notice = document.getElementById("app-notice");
  if (notice) { notice.textContent = message; notice.hidden = false; }
}

let pendingConfirmation = null;

function finishConfirmation(confirmed = false) {
  const resolve = pendingConfirmation;
  pendingConfirmation = null;
  document.getElementById("action-confirm-dialog")?.close();
  if (resolve) resolve(confirmed);
}

function confirmAction(message, title = "Confirm removal?", label = "Confirm removal") {
  if (typeof document === "undefined") return Promise.resolve(false);
  const dialog = document.getElementById("action-confirm-dialog");
  if (!dialog) return Promise.resolve(false);
  finishConfirmation(false);
  document.getElementById("action-confirm-title").textContent = title;
  document.getElementById("action-confirm-message").textContent = message;
  document.getElementById("action-confirm-submit").textContent = label;
  return new Promise((resolve) => {
    pendingConfirmation = resolve;
    dialog.showModal();
    document.getElementById("action-confirm-cancel").focus();
  });
}

function isResetConfirmationAccepted(value) {
  return String(value || "").trim() === "YES";
}

function getScrollPosition() {
  if (typeof window === "undefined") {
    return { x: 0, y: 0 };
  }
  return {
    x: window.scrollX,
    y: window.scrollY
  };
}

function restoreScrollPosition(position) {
  if (
    typeof window !== "undefined"
    && typeof window.scrollTo === "function"
    && position
  ) {
    window.scrollTo(position.x, position.y);
  }
}

function normalizeInventoryRow(row, idx, locationId = activeLocationId) {
  const normalizedRow = {
    id: String(row.id || `loaded-${idx + 1}`),
    item: String(row.item || ""),
    distributor: normalizeDistributorName(row.distributor, locationId) || "Unassigned",
    openedCount: Math.max(0, toNumber(row.openedCount)),
    openedEquiv: Math.max(0, toNumber(row.openedEquiv)),
    inStorage: Math.max(0, toNumber(row.inStorage)),
    par: Math.max(0, toNumber(row.par)),
    price: row.price === null || row.price === "" || row.price === undefined || !Number.isFinite(Number(row.price)) ? null : Math.max(0, Number(row.price)),
    category: PRODUCT_CATEGORIES.includes(row.category) ? row.category : null
  };

  const canonicalDistributor = canonicalDistributorByItemName.get(
    normalizedItemName(normalizedRow.item)
  );
  if (
    canonicalDistributor
    && (
      normalizedRow.id.startsWith("seed-")
      || normalizedRow.distributor === "Glazers"
    )
  ) {
    normalizedRow.distributor = canonicalDistributor;
  }

  return normalizedRow;
}

function inventoryRowChanged(sourceRow, normalizedRow) {
  return normalizedRow.id !== sourceRow.id
    || normalizedRow.item !== sourceRow.item
    || normalizedRow.distributor !== sourceRow.distributor
    || normalizedRow.openedCount !== sourceRow.openedCount
    || normalizedRow.openedEquiv !== sourceRow.openedEquiv
    || normalizedRow.inStorage !== sourceRow.inStorage
    || normalizedRow.par !== sourceRow.par
    || normalizedRow.price !== sourceRow.price
    || normalizedRow.category !== sourceRow.category;
}

function cloneInventoryRows(rows, locationId = activeLocationId) {
  return rows.map((row, idx) => normalizeInventoryRow(cloneData(row), idx, locationId));
}

function readInventoryFromStorage(locationId = activeLocationId) {
  const parsed = safeParseJSON(storage.getItem(getLocationStorageKey("inventory", locationId)), null);
  if (!Array.isArray(parsed)) {
    return null;
  }

  let didMutate = false;
  const normalizedRows = parsed.map((row, idx) => {
    const sourceRow = row && typeof row === "object" ? row : {};
    const normalizedRow = normalizeInventoryRow(sourceRow, idx, locationId);
    if (inventoryRowChanged(sourceRow, normalizedRow)) {
      didMutate = true;
    }
    return normalizedRow;
  });

  if (didMutate) {
    storage.setItem(getLocationStorageKey("inventory", locationId), JSON.stringify(normalizedRows));
  }

  return normalizedRows;
}

function createInitialInventoryForLocation(locationId) {
  if (normalizeLocationId(locationId) === "hammond") {
    return cloneInventoryRows(readInventoryFromStorage(DEFAULT_LOCATION_ID) || createSeedInventory(), locationId);
  }

  return cloneInventoryRows(createSeedInventory(), locationId);
}

function loadInventory(locationId = activeLocationId) {
  const storedRows = readInventoryFromStorage(locationId);
  if (storedRows) {
    return storedRows;
  }

  const initialRows = createInitialInventoryForLocation(locationId);
  if (normalizeLocationId(locationId) !== DEFAULT_LOCATION_ID) {
    storage.setItem(getLocationStorageKey("inventory", locationId), JSON.stringify(initialRows));
  }
  return initialRows;
}

function getInitialWeeklyState() {
  return {
    activeCycleWeekKey: null,
    excludedItemIds: [],
    includedAdvisoryItemIds: [],
    orderQuantityOverrides: {},
    lastProcessedWeekKey: null
  };
}

function normalizeWeekKey(value) {
  return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value)
    ? value
    : null;
}

function normalizeWeeklyItemIds(itemIds) {
  if (!Array.isArray(itemIds)) {
    return [];
  }

  const validIds = new Set(inventory.map((row) => row.id));
  return [...new Set(
    itemIds
      .map((id) => String(id))
      .filter((id) => validIds.has(id))
  )];
}

function normalizeExcludedItemIds(excludedItemIds) {
  return normalizeWeeklyItemIds(excludedItemIds);
}

function normalizeIncludedAdvisoryItemIds(includedAdvisoryItemIds) {
  return normalizeWeeklyItemIds(includedAdvisoryItemIds);
}

function normalizeOrderQuantityOverrides(orderQuantityOverrides) {
  if (
    !orderQuantityOverrides
    || typeof orderQuantityOverrides !== "object"
    || Array.isArray(orderQuantityOverrides)
  ) {
    return {};
  }

  const validIds = new Set(inventory.map((row) => row.id));
  return Object.entries(orderQuantityOverrides).reduce((normalized, [itemId, quantity]) => {
    const id = String(itemId);
    const qty = Math.trunc(toNumber(quantity, 0));
    if (validIds.has(id) && qty > 0) {
      normalized[id] = qty;
    }
    return normalized;
  }, {});
}

function loadWeeklyState(locationId = activeLocationId) {
  const parsed = safeParseJSON(storage.getItem(getLocationStorageKey("weeklyState", locationId)), null);
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    return getInitialWeeklyState();
  }

  return {
    activeCycleWeekKey: normalizeWeekKey(parsed.activeCycleWeekKey),
    excludedItemIds: normalizeExcludedItemIds(parsed.excludedItemIds),
    includedAdvisoryItemIds: normalizeIncludedAdvisoryItemIds(parsed.includedAdvisoryItemIds),
    orderQuantityOverrides: normalizeOrderQuantityOverrides(parsed.orderQuantityOverrides),
    lastProcessedWeekKey: normalizeWeekKey(parsed.lastProcessedWeekKey)
  };
}

function saveWeeklyState() {
  storage.setItem(getLocationStorageKey("weeklyState"), JSON.stringify(weeklyState));
}

function normalizeLoggedOrderItem(entry) {
  const item = String(entry.item || "");
  const distributor = normalizeDistributorName(entry.distributor) || "Unassigned";
  return {
    productKey: normalizedKey(distributor, item),
    itemId: entry.itemId ? String(entry.itemId) : null,
    item,
    distributor,
    orderedQuantity: toNumber(entry.orderedQuantity, 0),
    unitPrice: entry.unitPrice === null || entry.unitPrice === "" ? null : toNumber(entry.unitPrice, null),
    lineTotal: entry.lineTotal === null || entry.lineTotal === "" ? null : toNumber(entry.lineTotal, null)
  };
}

function getLoggedLineTotal(entry) {
  if (isFiniteNumber(entry.lineTotal)) {
    return entry.lineTotal;
  }

  const orderedQuantity = toNumber(entry.orderedQuantity, 0);
  if (orderedQuantity > 0 && isFiniteNumber(entry.unitPrice)) {
    return orderedQuantity * entry.unitPrice;
  }

  return null;
}

function getThreeMonthCutoffKey(now = new Date()) {
  const cutoff = new Date(now);
  const day = cutoff.getDate();
  cutoff.setDate(1);
  cutoff.setMonth(cutoff.getMonth() - 3);
  const lastDay = new Date(cutoff.getFullYear(), cutoff.getMonth() + 1, 0).getDate();
  cutoff.setDate(Math.min(day, lastDay));
  const y = cutoff.getFullYear();
  const m = String(cutoff.getMonth() + 1).padStart(2, "0");
  const d = String(cutoff.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function loadWeeklyLogs(locationId = activeLocationId) {
  const parsed = safeParseJSON(storage.getItem(getLocationStorageKey("weeklyLogs", locationId)), []);
  if (!Array.isArray(parsed)) {
    return [];
  }

  const cutoffKey = getThreeMonthCutoffKey();

  const logs = parsed
    .map((log) => {
      const weekKey = normalizeWeekKey(log.weekKey);
      if (!weekKey) {
        return null;
      }

      return {
        weekKey,
        processedAt: typeof log.processedAt === "string" ? log.processedAt : new Date().toISOString(),
        orderedItems: Array.isArray(log.orderedItems)
          ? log.orderedItems.map((entry) => normalizeLoggedOrderItem(entry))
          : []
      };
    })
    .filter(Boolean)
    .filter((log) => log.weekKey >= cutoffKey)
    .sort((a, b) => a.weekKey.localeCompare(b.weekKey));

  if (logs.length < parsed.filter(Boolean).length) {
    storage.setItem(getLocationStorageKey("weeklyLogs", locationId), JSON.stringify(logs));
  }

  return logs;
}

function saveWeeklyLogs() {
  storage.setItem(getLocationStorageKey("weeklyLogs"), JSON.stringify(weeklyLogs));
}

function buildDistributorHeadingMarkup(distributor) {
  const label = escapeHtml(distributor);
  return `<div class="distributor-heading">
    <h3>${label}</h3>
    <details class="supplier-info">
      <summary aria-label="${label} contact info">Info</summary>
      <div class="supplier-info-body"><p>No contact information is included in this edition.</p></div>
    </details>
  </div>`;
}

let activeLocationId = loadActiveLocationId();
let inventory = loadInventory();
let weeklyState = loadWeeklyState();
let weeklyLogs = loadWeeklyLogs();
let distributorCatalog = loadDistributorCatalog(inventory);
let lowOpenNoteThreshold = loadLowOpenNoteThreshold();
let activeViewId = "inventory-view";
let weeklySyncIntervalId = null;
let pendingDependentRenderId = null;

function saveLocationState() {
  saveInventory();
  saveWeeklyState();
  saveWeeklyLogs();
  saveDistributorCatalog();
  saveLowOpenNoteThreshold();
}

function reloadActiveLocationState() {
  inventory = loadInventory(activeLocationId);
  weeklyState = loadWeeklyState(activeLocationId);
  weeklyLogs = loadWeeklyLogs(activeLocationId);
  distributorCatalog = loadDistributorCatalog(inventory, activeLocationId);
  lowOpenNoteThreshold = loadLowOpenNoteThreshold(activeLocationId);
}

function setActiveLocation(locationId) {
  const nextLocationId = normalizeLocationId(locationId);
  if (nextLocationId === activeLocationId) {
    return false;
  }
  if (typeof document !== "undefined") finishConfirmation(false);

  syncWeeklyCycle(new Date());
  saveLocationState();
  activeLocationId = nextLocationId;
  saveActiveLocationId();
  reloadActiveLocationState();
  syncWeeklyCycle(new Date());
  applyModernUiSkin();
  setActiveView(activeViewId);
  renderAll();
  return true;
}

function handleLocationChange(event) {
  setActiveLocation(event.currentTarget.value);
}

function setActiveView(viewId) {
  activeViewId = viewId;

  if (typeof document === "undefined") {
    return;
  }

  document.querySelectorAll(".view").forEach((view) => {
    view.classList.toggle("is-active", view.id === viewId);
  });

  document.querySelectorAll(".tab-btn[data-view-target]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.viewTarget === viewId);
  });
}

function handleTabClick(event) {
  const viewId = event.currentTarget.dataset.viewTarget;
  if (!viewId) {
    return;
  }

  const syncResult = syncWeeklyCycle(new Date());
  setActiveView(viewId);
  if (syncResult.didMutate) renderAll();
  else renderVisibleView();
}

function saveInventory() {
  storage.setItem(getLocationStorageKey("inventory"), JSON.stringify(inventory));
}

function exportCsv() {
  const headers = [
    "distributor",
    "item",
    "opened_count",
    "opened_equiv",
    "in_storage",
    "par",
    "price",
    "need_to_order",
    "order_total"
  ];

  const lines = inventory.map((row) => {
    const need = computeNeedToOrder(row);
    const lineTotal = computeLineTotal(row);
    const escaped = [
      row.distributor,
      row.item,
      row.openedCount,
      row.openedEquiv,
      row.inStorage,
      row.par,
      isFiniteNumber(row.price) ? row.price.toFixed(2) : "TBD",
      need,
      isFiniteNumber(lineTotal) ? lineTotal.toFixed(2) : "TBD"
    ].map((value) => {
      const text = String(value);
      if (text.includes(",") || text.includes("\"")) {
        return `"${text.replaceAll("\"", "\"\"")}"`;
      }
      return text;
    });
    return escaped.join(",");
  });

  const blob = new Blob([`${headers.join(",")}\n${lines.join("\n")}`], {
    type: "text/csv;charset=utf-8;"
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "bar_inventory_export.csv";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function parseCsv(text) {
  const rows = [];
  let row = [];
  let value = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    const nextChar = text[i + 1];

    if (inQuotes) {
      if (char === "\"" && nextChar === "\"") {
        value += "\"";
        i += 1;
      } else if (char === "\"") {
        inQuotes = false;
      } else {
        value += char;
      }
      continue;
    }

    if (char === "\"") {
      inQuotes = true;
      continue;
    }

    if (char === ",") {
      row.push(value);
      value = "";
      continue;
    }

    if (char === "\n") {
      row.push(value);
      rows.push(row);
      row = [];
      value = "";
      continue;
    }

    if (char === "\r") {
      continue;
    }

    value += char;
  }

  if (value.length > 0 || row.length > 0) {
    row.push(value);
    rows.push(row);
  }

  return rows;
}

function normalizedKey(distributor, item) {
  return `${String(distributor).trim().toLowerCase()}|${String(item).trim().toLowerCase()}`;
}

function addDays(date, days) {
  const nextDate = new Date(date);
  nextDate.setDate(nextDate.getDate() + days);
  return nextDate;
}

function getMondayDateFor(date = new Date()) {
  const monday = new Date(date);
  monday.setHours(0, 0, 0, 0);

  const day = monday.getDay();
  const diffToMonday = day === 0 ? -6 : 1 - day;
  monday.setDate(monday.getDate() + diffToMonday);
  return monday;
}

function getWeeklyCutoffDate(weekMondayDate) {
  const cutoff = new Date(weekMondayDate);
  cutoff.setHours(23, 0, 0, 0);
  return cutoff;
}

function formatWeekKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getCurrentCycleWeekKey(now = new Date()) {
  const thisMonday = getMondayDateFor(now);
  const thisCutoff = getWeeklyCutoffDate(thisMonday);
  if (now >= thisCutoff) {
    return formatWeekKey(addDays(thisMonday, 7));
  }
  return formatWeekKey(thisMonday);
}

function getMostRecentCompletedWeekKey(now = new Date()) {
  const thisMonday = getMondayDateFor(now);
  const thisCutoff = getWeeklyCutoffDate(thisMonday);
  if (now >= thisCutoff) {
    return formatWeekKey(thisMonday);
  }
  return formatWeekKey(addDays(thisMonday, -7));
}

function getLatestLoggedWeekKey() {
  if (weeklyLogs.length === 0) {
    return null;
  }

  return [...weeklyLogs]
    .sort((a, b) => b.weekKey.localeCompare(a.weekKey))[0]
    .weekKey;
}

function buildOrderedLogItem(row, orderedQuantity = computeNeedToOrder(row)) {
  const unitPrice = isFiniteNumber(row.price) ? row.price : null;
  const lineTotal = orderedQuantity > 0 && unitPrice !== null
    ? orderedQuantity * unitPrice
    : null;

  return {
    productKey: normalizedKey(row.distributor, row.item),
    itemId: row.id,
    item: row.item,
    distributor: row.distributor,
    orderedQuantity,
    unitPrice,
    lineTotal
  };
}

function syncWeeklyCycle(now = new Date()) {
  const currentCycleWeekKey = getCurrentCycleWeekKey(now);
  const mostRecentCompletedWeekKey = getMostRecentCompletedWeekKey(now);
  let didMutate = false;
  let didProcess = false;
  const retainedLogs = weeklyLogs.filter((log) => log.weekKey >= getThreeMonthCutoffKey(now));
  if (retainedLogs.length !== weeklyLogs.length) {
    weeklyLogs = retainedLogs;
    saveWeeklyLogs();
    didMutate = true;
  }

  const normalizedExcludedItemIds = normalizeExcludedItemIds(weeklyState.excludedItemIds);
  const normalizedIncludedAdvisoryItemIds = normalizeIncludedAdvisoryItemIds(weeklyState.includedAdvisoryItemIds);
  const normalizedOrderQuantityOverrides = normalizeOrderQuantityOverrides(weeklyState.orderQuantityOverrides);
  if (normalizedExcludedItemIds.join("|") !== weeklyState.excludedItemIds.join("|")) {
    weeklyState.excludedItemIds = normalizedExcludedItemIds;
    didMutate = true;
  }
  if (normalizedIncludedAdvisoryItemIds.join("|") !== weeklyState.includedAdvisoryItemIds.join("|")) {
    weeklyState.includedAdvisoryItemIds = normalizedIncludedAdvisoryItemIds;
    didMutate = true;
  }
  if (JSON.stringify(normalizedOrderQuantityOverrides) !== JSON.stringify(weeklyState.orderQuantityOverrides || {})) {
    weeklyState.orderQuantityOverrides = normalizedOrderQuantityOverrides;
    didMutate = true;
  }

  if (!weeklyState.lastProcessedWeekKey) {
    const latestLoggedWeekKey = getLatestLoggedWeekKey();
    const baselineWeekKey = latestLoggedWeekKey && latestLoggedWeekKey > mostRecentCompletedWeekKey
      ? latestLoggedWeekKey
      : mostRecentCompletedWeekKey;

    weeklyState.lastProcessedWeekKey = baselineWeekKey;
    weeklyState.activeCycleWeekKey = currentCycleWeekKey;
    weeklyState.excludedItemIds = normalizedExcludedItemIds;
    weeklyState.includedAdvisoryItemIds = normalizedIncludedAdvisoryItemIds;
    weeklyState.orderQuantityOverrides = normalizedOrderQuantityOverrides;
    saveWeeklyState();

    return {
      didMutate: true,
      didProcess: false,
      currentCycleWeekKey,
      mostRecentCompletedWeekKey
    };
  }

  if (weeklyState.lastProcessedWeekKey < mostRecentCompletedWeekKey) {
    // The saved decisions belong to their original cycle. Do not fabricate
    // intervening orders when this location has not been opened for weeks.
    const checkpointWeekKey = weeklyState.activeCycleWeekKey || mostRecentCompletedWeekKey;
    const excludedSet = new Set(weeklyState.excludedItemIds);
    const includedAdvisorySet = new Set(weeklyState.includedAdvisoryItemIds);
    const orderedItems = inventory.flatMap((row) => {
      const qty = getWeeklyOrderQuantity(row);
      if (qty > 0) {
        return excludedSet.has(row.id) ? [] : [buildOrderedLogItem(row, qty)];
      }

      if (includedAdvisorySet.has(row.id)) {
        return [buildOrderedLogItem(row, 1)];
      }

      return [];
    });

    if (checkpointWeekKey >= getThreeMonthCutoffKey(now)
      && checkpointWeekKey <= mostRecentCompletedWeekKey
      && !weeklyLogs.some((log) => log.weekKey === checkpointWeekKey)) {
      weeklyLogs.push({
        weekKey: checkpointWeekKey,
        processedAt: now.toISOString(),
        orderedItems
      });
      weeklyLogs.sort((a, b) => a.weekKey.localeCompare(b.weekKey));
      saveWeeklyLogs();
    }

    weeklyState.lastProcessedWeekKey = mostRecentCompletedWeekKey;
    weeklyState.activeCycleWeekKey = currentCycleWeekKey;
    weeklyState.excludedItemIds = [];
    weeklyState.includedAdvisoryItemIds = [];
    weeklyState.orderQuantityOverrides = {};
    didMutate = true;
    didProcess = true;
  } else if (weeklyState.activeCycleWeekKey !== currentCycleWeekKey) {
    weeklyState.activeCycleWeekKey = currentCycleWeekKey;
    weeklyState.excludedItemIds = [];
    weeklyState.includedAdvisoryItemIds = [];
    weeklyState.orderQuantityOverrides = {};
    didMutate = true;
  }

  if (didMutate) {
    saveWeeklyState();
  }

  return {
    didMutate,
    didProcess,
    currentCycleWeekKey,
    mostRecentCompletedWeekKey
  };
}

function importCsvText(text) {
  syncWeeklyCycle(new Date());

  const rows = parseCsv(text);
  if (rows.length < 2) {
    throw new Error("CSV must include a header and at least one data row.");
  }

  const header = rows[0].map((cell) => cell.trim().toLowerCase());
  const colIndex = (names) => names.map((name) => header.indexOf(name)).find((idx) => idx >= 0) ?? -1;

  const idxDistributor = colIndex(["distributor"]);
  const idxItem = colIndex(["item"]);
  const idxOpenedCount = colIndex(["opened_count", "openedcount", "opened count"]);
  const idxOpenedEquiv = colIndex(["opened_equiv", "openedequiv", "opened equiv"]);
  const idxStorage = colIndex(["in_storage", "instorage", "in storage"]);
  const idxPar = colIndex(["par"]);
  const idxPrice = colIndex(["price"]);

  if (idxDistributor < 0 || idxItem < 0) {
    throw new Error("CSV requires at least distributor and item columns.");
  }

  const indexByKey = new Map();
  inventory.forEach((row, idx) => {
    indexByKey.set(normalizedKey(row.distributor, row.item), idx);
  });

  let updated = 0;
  let added = 0;

  for (let i = 1; i < rows.length; i += 1) {
    const cells = rows[i];
    const distributor = normalizeDistributorName(cells[idxDistributor] || "");
    const item = (cells[idxItem] || "").trim();
    if (!distributor || !item) {
      continue;
    }

    const openedCount = idxOpenedCount >= 0 ? toNumber((cells[idxOpenedCount] || "").trim(), 0) : 0;
    const openedEquiv = idxOpenedEquiv >= 0 ? toNumber((cells[idxOpenedEquiv] || "").trim(), 0) : 0;
    const inStorage = idxStorage >= 0 ? toNumber((cells[idxStorage] || "").trim(), 0) : 0;
    const par = idxPar >= 0 ? toNumber((cells[idxPar] || "").trim(), 0) : 0;

    let price = null;
    if (idxPrice >= 0) {
      const rawPrice = (cells[idxPrice] || "").trim();
      price = rawPrice === "" || rawPrice.toLowerCase() === "tbd" ? null : toNumber(rawPrice, null);
    }

    const key = normalizedKey(distributor, item);
    const existingIdx = indexByKey.get(key);

    if (Number.isInteger(existingIdx)) {
      if (idxOpenedCount >= 0) inventory[existingIdx].openedCount = Math.max(0, openedCount);
      if (idxOpenedEquiv >= 0) inventory[existingIdx].openedEquiv = Math.max(0, openedEquiv);
      if (idxStorage >= 0) inventory[existingIdx].inStorage = Math.max(0, inStorage);
      if (idxPar >= 0) inventory[existingIdx].par = Math.max(0, par);
      if (idxPrice >= 0) {
        inventory[existingIdx].price = price === null ? null : Math.max(0, price);
      }
      updated += 1;
      continue;
    }

    inventory.push(normalizeInventoryRow({
      id: `imported-${Date.now()}-${i}`,
      distributor,
      item,
      openedCount,
      openedEquiv,
      inStorage,
      par,
      price
    }, inventory.length));
    indexByKey.set(key, inventory.length - 1);
    added += 1;
  }

  weeklyState.excludedItemIds = normalizeExcludedItemIds(weeklyState.excludedItemIds);
  weeklyState.includedAdvisoryItemIds = normalizeIncludedAdvisoryItemIds(weeklyState.includedAdvisoryItemIds);
  weeklyState.orderQuantityOverrides = normalizeOrderQuantityOverrides(weeklyState.orderQuantityOverrides);
  distributorCatalog = buildDistributorCatalog(distributorCatalog, inventory);
  saveInventory();
  saveWeeklyState();
  saveDistributorCatalog();
  renderAll();
  showAlert(`Import complete. Updated ${updated} item(s), added ${added} new item(s).`);
}

async function handleImportCsv(event) {
  const input = event.target;
  const file = input.files?.[0];
  if (!file) {
    return;
  }

  try {
    const text = await file.text();
    importCsvText(text);
  } catch (error) {
    showAlert(`Import failed: ${error.message}`);
  } finally {
    input.value = "";
  }
}

function groupInventoryRows() {
  const indexedRows = inventory
    .map((row, idx) => ({ row, idx }))
    .sort((a, b) => {
      const distCmp = a.row.distributor.localeCompare(b.row.distributor);
      if (distCmp !== 0) {
        return distCmp;
      }
      return a.row.item.localeCompare(b.row.item);
    });

  const grouped = new Map(
    distributorCatalog.map((distributor) => [distributor, []])
  );

  for (const entry of indexedRows) {
    if (!grouped.has(entry.row.distributor)) {
      grouped.set(entry.row.distributor, []);
    }
    grouped.get(entry.row.distributor).push(entry);
  }
  return grouped;
}

function buildCallListModel() {
  const grouped = groupInventoryRows();
  const excludedSet = new Set(weeklyState.excludedItemIds);
  const includedAdvisorySet = new Set(weeklyState.includedAdvisoryItemIds);
  const cards = [];

  let distributorsToCall = 0;
  let distributorsWithAdvisories = 0;
  let excludedItemCount = 0;
  let includedAdvisoryItemCount = 0;
  let grandKnownTotal = 0;
  let grandUnknownItemCount = 0;

  for (const [distributor, rows] of grouped.entries()) {
    const orderRows = [];
    const excludedRows = [];
    const advisoryRows = [];
    let advisoryOrderCount = 0;

    let distributorKnownTotal = 0;
    let distributorUnknown = 0;

    for (const { row } of rows) {
      const qty = getWeeklyOrderQuantity(row);
      const note = buildParFulfilledLowOpenNote(row);
      const isIncludedAdvisory = includedAdvisorySet.has(row.id) && qty <= 0;

      if (qty > 0) {
        const lineTotal = isFiniteNumber(row.price) ? qty * row.price : null;
        const entry = {
          itemId: row.id,
          item: row.item,
          qty,
          price: row.price,
          lineTotal,
          category: row.category
        };

        if (excludedSet.has(row.id)) {
          excludedRows.push(entry);
          excludedItemCount += 1;
        } else {
          orderRows.push(entry);
          if (isFiniteNumber(lineTotal)) {
            distributorKnownTotal += lineTotal;
            grandKnownTotal += lineTotal;
          } else {
            distributorUnknown += 1;
            grandUnknownItemCount += 1;
          }
        }
        continue;
      }

      if (note || isIncludedAdvisory) {
        const lineTotal = isIncludedAdvisory && isFiniteNumber(row.price) ? row.price : null;
        advisoryRows.push({
          itemId: row.id,
          item: row.item,
          note: note || "Marked to order from the low-open advisory for this week.",
          isIncludedAdvisory,
          qty: isIncludedAdvisory ? 1 : 0,
          price: row.price,
          lineTotal,
          category: row.category
        });

        if (isIncludedAdvisory) {
          advisoryOrderCount += 1;
          includedAdvisoryItemCount += 1;
          if (isFiniteNumber(lineTotal)) {
            distributorKnownTotal += lineTotal;
            grandKnownTotal += lineTotal;
          } else {
            distributorUnknown += 1;
            grandUnknownItemCount += 1;
          }
        }
      }
    }

    if (orderRows.length === 0 && excludedRows.length === 0 && advisoryRows.length === 0) {
      continue;
    }

    if (orderRows.length > 0 || advisoryOrderCount > 0) {
      distributorsToCall += 1;
    }
    if (advisoryRows.length > 0) {
      distributorsWithAdvisories += 1;
    }

    cards.push({
      distributor,
      orderRows: orderRows.sort((a, b) => a.item.localeCompare(b.item)),
      excludedRows: excludedRows.sort((a, b) => a.item.localeCompare(b.item)),
      advisoryRows: advisoryRows.sort((a, b) => a.item.localeCompare(b.item)),
      advisoryOrderCount,
      distributorKnownTotal,
      distributorUnknown
    });
  }

  let summaryText = "";
  if (cards.length === 0) {
    summaryText = "";
  } else if (distributorsToCall === 0) {
    const noOrderParts = [];
    if (excludedItemCount > 0) {
      noOrderParts.push(`${excludedItemCount} item(s) excluded this week`);
    }
    if (distributorsWithAdvisories > 0) {
      noOrderParts.push(`${distributorsWithAdvisories} distributor(s) have low-open advisories`);
    }
    summaryText = noOrderParts.length > 0
      ? `No active orders. ${noOrderParts.join(" | ")}`
      : "No items currently need ordering.";
  } else {
    const summaryParts = [
      `Distributors to call: ${distributorsToCall}`,
      `Known grand total: ${formatCurrency(grandKnownTotal)}`
    ];
    if (grandUnknownItemCount > 0) {
      summaryParts.push(`${grandUnknownItemCount} item(s) with TBD price`);
    }
    if (includedAdvisoryItemCount > 0) {
      summaryParts.push(`${includedAdvisoryItemCount} advisory item(s) manually marked to order`);
    }
    if (excludedItemCount > 0) {
      summaryParts.push(`${excludedItemCount} item(s) excluded this week`);
    }
    if (distributorsWithAdvisories > 0) {
      summaryParts.push(`Advisory notes on ${distributorsWithAdvisories} distributor(s)`);
    }
    summaryText = summaryParts.join(" | ");
  }

  const categoryMap = {};
  for (const card of cards) {
    for (const row of card.orderRows) {
      const cat = row.category || "Uncategorized";
      if (!categoryMap[cat]) {
        categoryMap[cat] = { category: cat, itemCount: 0, totalQty: 0, knownCost: 0, unknownCount: 0 };
      }
      categoryMap[cat].itemCount += 1;
      categoryMap[cat].totalQty += row.qty;
      if (isFiniteNumber(row.lineTotal)) {
        categoryMap[cat].knownCost += row.lineTotal;
      } else {
        categoryMap[cat].unknownCount += 1;
      }
    }
    for (const row of card.advisoryRows) {
      if (row.isIncludedAdvisory) {
        const cat = row.category || "Uncategorized";
        if (!categoryMap[cat]) {
          categoryMap[cat] = { category: cat, itemCount: 0, totalQty: 0, knownCost: 0, unknownCount: 0 };
        }
        categoryMap[cat].itemCount += 1;
        categoryMap[cat].totalQty += row.qty;
        if (isFiniteNumber(row.lineTotal)) {
          categoryMap[cat].knownCost += row.lineTotal;
        } else {
          categoryMap[cat].unknownCount += 1;
        }
      }
    }
  }

  const categoryBreakdown = Object.values(categoryMap)
    .sort((a, b) => b.knownCost - a.knownCost);

  return {
    cards,
    summaryText,
    excludedItemCount,
    includedAdvisoryItemCount,
    distributorsToCall,
    grandKnownTotal,
    grandUnknownItemCount,
    categoryBreakdown
  };
}

function buildInsightsModel() {
  const statsMap = new Map();

  const ensureStatsEntry = (item, distributor) => {
    const productKey = normalizedKey(distributor, item);
    if (!statsMap.has(productKey)) {
      statsMap.set(productKey, {
        productKey,
        item,
        distributor,
        totalOrderedQuantity: 0,
        knownCost: 0,
        unknownPriceCount: 0,
        _weeksSeen: new Set(),
        lastOrderedWeekKey: null
      });
    }
    return statsMap.get(productKey);
  };

  inventory.forEach((row) => {
    ensureStatsEntry(row.item, row.distributor);
  });

  const weeklyHistory = [...weeklyLogs]
    .sort((a, b) => b.weekKey.localeCompare(a.weekKey))
    .map((log) => ({
      weekKey: log.weekKey,
      processedAt: log.processedAt,
      orderedItems: [...log.orderedItems].sort((a, b) => {
        const distCmp = a.distributor.localeCompare(b.distributor);
        if (distCmp !== 0) {
          return distCmp;
        }
        return a.item.localeCompare(b.item);
      })
    }));

  for (const log of weeklyLogs) {
    for (const orderedItem of log.orderedItems) {
      const statsEntry = ensureStatsEntry(orderedItem.item, orderedItem.distributor);
      statsEntry.totalOrderedQuantity += toNumber(orderedItem.orderedQuantity, 0);
      const lineTotal = getLoggedLineTotal(orderedItem);
      if (isFiniteNumber(lineTotal)) {
        statsEntry.knownCost += lineTotal;
      } else {
        statsEntry.unknownPriceCount += 1;
      }
      statsEntry._weeksSeen.add(log.weekKey);
      if (!statsEntry.lastOrderedWeekKey || log.weekKey > statsEntry.lastOrderedWeekKey) {
        statsEntry.lastOrderedWeekKey = log.weekKey;
      }
    }
  }

  const rawStats = [...statsMap.values()]
    .map((entry) => ({
      productKey: entry.productKey,
      item: entry.item,
      distributor: entry.distributor,
      totalOrderedQuantity: entry.totalOrderedQuantity,
      knownCost: entry.knownCost,
      unknownPriceCount: entry.unknownPriceCount,
      weeksOrdered: entry._weeksSeen.size,
      lastOrderedWeekKey: entry.lastOrderedWeekKey,
      percentile: 0
    }));

  if (rawStats.length > 0) {
    const sorted = [...rawStats].sort((a, b) => a.totalOrderedQuantity - b.totalOrderedQuantity);
    sorted.forEach((entry, i) => {
      entry.percentile = rawStats.length > 1
        ? Math.round((i / (rawStats.length - 1)) * 100)
        : 100;
    });
  }

  const productStats = rawStats.sort((a, b) => {
    const distCmp = a.distributor.localeCompare(b.distributor);
    if (distCmp !== 0) {
      return distCmp;
    }
    return a.item.localeCompare(b.item);
  });

  const sortPopular = (a, b) => {
    if (b.totalOrderedQuantity !== a.totalOrderedQuantity) {
      return b.totalOrderedQuantity - a.totalOrderedQuantity;
    }
    if (b.weeksOrdered !== a.weeksOrdered) {
      return b.weeksOrdered - a.weeksOrdered;
    }
    return a.item.localeCompare(b.item);
  };

  const sortUnpopular = (a, b) => {
    if (a.totalOrderedQuantity !== b.totalOrderedQuantity) {
      return a.totalOrderedQuantity - b.totalOrderedQuantity;
    }
    if (a.weeksOrdered !== b.weeksOrdered) {
      return a.weeksOrdered - b.weeksOrdered;
    }
    return a.item.localeCompare(b.item);
  };

  const inventoryCategoryLookup = new Map();
  inventory.forEach((row) => {
    inventoryCategoryLookup.set(normalizedKey(row.distributor, row.item), row.category);
  });

  const insightsCategoryMap = {};
  for (const entry of productStats) {
    if (entry.totalOrderedQuantity <= 0) {
      continue;
    }
    const cat = inventoryCategoryLookup.get(entry.productKey) || "Uncategorized";
    if (!insightsCategoryMap[cat]) {
      insightsCategoryMap[cat] = {
        category: cat,
        totalQty: 0,
        itemCount: 0,
        knownCost: 0,
        unknownCount: 0
      };
    }
    insightsCategoryMap[cat].totalQty += entry.totalOrderedQuantity;
    insightsCategoryMap[cat].itemCount += 1;
    insightsCategoryMap[cat].knownCost += entry.knownCost;
    insightsCategoryMap[cat].unknownCount += entry.unknownPriceCount;
  }

  const insightsCategoryBreakdown = Object.values(insightsCategoryMap)
    .sort((a, b) => b.knownCost - a.knownCost);

  return {
    totals: {
      weeksLogged: weeklyLogs.length,
      productsTracked: productStats.length,
      totalUnitsOrdered: productStats.reduce((sum, entry) => sum + entry.totalOrderedQuantity, 0)
    },
    productStats,
    categoryBreakdown: insightsCategoryBreakdown,
    recentHistory: weeklyHistory,
    popular: [...productStats].sort(sortPopular).slice(0, 5),
    unpopular: [...productStats].sort(sortUnpopular).slice(0, 5)
  };
}

function getNumericFieldConfig(field) {
  switch (field) {
    case "openedCount":
      return { stepperStep: 1, min: 0, inputStep: 0.1, stepper: true };
    case "openedEquiv":
      return { stepperStep: 1, min: 0, inputStep: 0.1, stepper: true };
    case "inStorage":
      return { stepperStep: 1, min: 0, inputStep: 0.1, stepper: true };
    case "par":
      return { stepperStep: 1, min: 0, inputStep: 0.1, stepper: true };
    case "price":
      return { stepperStep: 0.01, min: 0, inputStep: 0.01, stepper: false };
    default:
      return { stepperStep: 1, min: 0, inputStep: 0.1, stepper: false };
  }
}

function formatInputValue(value) {
  return value === null || value === undefined ? "" : value;
}

function roundToStep(value, step) {
  const stepText = String(step);
  const precision = stepText.includes(".") ? stepText.split(".")[1].length : 0;
  return Number(value.toFixed(precision));
}

function buildInventoryControlMarkup(idx, field, value) {
  const config = getNumericFieldConfig(field);
  const inputMarkup = `
    <input
      type="number"
      step="${config.inputStep}"
      min="${config.min}"
      data-idx="${idx}"
      data-field="${field}"
      inputmode="decimal"
      aria-label="${escapeHtml(inventory[idx]?.item || "Item")} ${field.replace(/([A-Z])/g, " $1").toLowerCase()}"
      value="${escapeHtml(formatInputValue(value))}"
      ${field === "price" ? 'placeholder="TBD"' : ""}
    >
  `;

  if (!config.stepper) {
    return inputMarkup;
  }

  return `
    <div class="stepper-control">
      <button
        type="button"
        class="stepper-btn"
        data-step-idx="${idx}"
        data-step-field="${field}"
        data-step-size="${config.stepperStep}"
        data-step-direction="-1"
        aria-label="Decrease ${field}"
      >
        -
      </button>
      ${inputMarkup}
      <button
        type="button"
        class="stepper-btn"
        data-step-idx="${idx}"
        data-step-field="${field}"
        data-step-size="${config.stepperStep}"
        data-step-direction="1"
        aria-label="Increase ${field}"
      >
        +
      </button>
    </div>
  `;
}

function buildDashboardModel() {
  const lowStockCount = inventory.filter((row) => computeNeedToOrder(row) > 0).length;
  const callListModel = buildCallListModel();

  let onHandInventoryValue = 0;
  let knownValueItems = 0;
  let unknownValueItems = 0;

  inventory.forEach((row) => {
    const totalOnHand = computeTotalForPar(row);
    if (totalOnHand <= 0) {
      return;
    }

    if (isFiniteNumber(row.price)) {
      onHandInventoryValue += totalOnHand * row.price;
      knownValueItems += 1;
    } else {
      unknownValueItems += 1;
    }
  });

  return {
    stats: [
      {
        label: "Items low on stock",
        value: formatNumber(lowStockCount),
        meta: lowStockCount > 0 ? "Needs reorder attention" : "Everything looks covered",
        tone: lowStockCount > 0 ? "alert" : "calm"
      },
      {
        label: "Distributors to call",
        value: formatNumber(callListModel.distributorsToCall),
        meta: callListModel.excludedItemCount > 0
          ? `${callListModel.excludedItemCount} item(s) excluded this week`
          : "No exclusions active",
        tone: callListModel.distributorsToCall > 0 ? "accent" : "calm"
      },
      {
        label: "Open order estimate",
        value: formatCurrency(callListModel.grandKnownTotal),
        meta: callListModel.grandUnknownItemCount > 0
          ? `${callListModel.grandUnknownItemCount} item(s) still have TBD pricing`
          : "All order pricing is known",
        tone: "neutral"
      },
      {
        label: "On-hand inventory value",
        value: formatCurrency(onHandInventoryValue),
        meta: unknownValueItems > 0
          ? `${unknownValueItems} stocked item(s) do not have pricing yet`
          : `${knownValueItems} stocked item(s) priced`,
        tone: "neutral"
      }
    ]
  };
}

function renderDashboard() {
  if (typeof document === "undefined") {
    return;
  }

  const root = document.getElementById("dashboard-root");
  if (!root) {
    return;
  }

  const model = buildDashboardModel();

  root.innerHTML = `
    <div class="dashboard-grid">
      ${model.stats.map((card) => `
        <article class="dashboard-stat-card dashboard-tone-${card.tone}">
          <span class="dashboard-stat-label">${card.label}</span>
          <strong class="dashboard-stat-value">${card.value}</strong>
          <p class="dashboard-stat-meta">${card.meta}</p>
        </article>
      `).join("")}
    </div>
  `;
}

function renderInventory() {
  if (typeof document === "undefined") {
    return;
  }

  const root = document.getElementById("inventory-root");
  if (!root) {
    return;
  }

  root.innerHTML = "";

  const grouped = groupInventoryRows();
  for (const [distributor, rows] of grouped.entries()) {
    const section = document.createElement("section");
    section.className = "distributor-section";

    const heading = document.createElement("h3");
    heading.textContent = distributor;
    section.appendChild(heading);

    if (rows.length === 0) {
      const emptyState = document.createElement("p");
      emptyState.className = "empty-distributor-state";
      emptyState.textContent = "No items assigned to this distributor yet.";
      section.appendChild(emptyState);
      root.appendChild(section);
      continue;
    }

    const table = document.createElement("table");
    table.className = "inventory-table";
    table.innerHTML = `
      <thead>
        <tr>
          <th>Item</th>
          <th>Opened Count</th>
          <th>Opened Equiv</th>
          <th>In Storage</th>
          <th>Par</th>
          <th>Price</th>
          <th>Display</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody></tbody>
    `;

    const tbody = table.querySelector("tbody");

    for (const { row, idx } of rows) {
      const categoryBadge = row.category
        ? `<span class="category-badge category-${escapeHtml(row.category.toLowerCase())}">${escapeHtml(row.category)}</span>`
        : '';
      const categoryMenuItems = PRODUCT_CATEGORIES.map(cat =>
        `<button type="button" class="category-menu-item${row.category === cat ? ' is-selected' : ''}" data-cat-idx="${idx}" data-cat-value="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`
      ).join('');
      const categoryClear = row.category
        ? `<button type="button" class="category-menu-item category-menu-clear" data-cat-idx="${idx}" data-cat-value="">Clear</button>`
        : '';

      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td class="item-cell-wrap">
          ${escapeHtml(row.item)}
          ${categoryBadge}
          <button type="button" class="category-arrow" data-category-idx="${idx}" aria-label="Set product type">&#9662;</button>
          <div class="category-menu" data-menu-idx="${idx}">
            ${categoryMenuItems}
            ${categoryClear}
          </div>
        </td>
        <td>${buildInventoryControlMarkup(idx, "openedCount", row.openedCount)}</td>
        <td>${buildInventoryControlMarkup(idx, "openedEquiv", row.openedEquiv)}</td>
        <td>${buildInventoryControlMarkup(idx, "inStorage", row.inStorage)}</td>
        <td>${buildInventoryControlMarkup(idx, "par", row.par)}</td>
        <td>${buildInventoryControlMarkup(idx, "price", isFiniteNumber(row.price) ? row.price : "")}</td>
        <td data-row-display-idx="${idx}">${buildInventoryDisplayText(row)}</td>
        <td><button type="button" class="remove-item-btn" data-remove-id="${escapeHtml(row.id)}">Remove</button></td>
      `;
      tbody.appendChild(tr);
    }

    section.appendChild(table);
    root.appendChild(section);
  }

  root.querySelectorAll("input[data-idx]").forEach((input) => {
    input.addEventListener("change", handleCellEdit);
  });
  root.querySelectorAll("button[data-step-field]").forEach((button) => {
    button.addEventListener("click", handleStepperAdjust);
  });
  root.querySelectorAll("button[data-remove-id]").forEach((button) => {
    button.addEventListener("click", handleRemoveItem);
  });
  root.querySelectorAll(".category-arrow").forEach((button) => {
    button.addEventListener("click", handleCategoryArrowClick);
  });
  root.querySelectorAll(".category-menu-item").forEach((button) => {
    button.addEventListener("click", handleCategorySelect);
  });
}

function buildOrderQuantityControlMarkup(row) {
  return `
    <div class="order-qty-control" aria-label="Order quantity for ${escapeHtml(row.item)}">
      <button
        type="button"
        class="order-qty-btn"
        data-order-qty-id="${escapeHtml(row.itemId)}"
        data-order-qty-direction="-1"
        aria-label="Decrease order quantity for ${escapeHtml(row.item)}"
        title="Decrease by 1"
      >-</button>
      <span class="order-qty-value">${row.qty}</span>
      <button
        type="button"
        class="order-qty-btn"
        data-order-qty-id="${escapeHtml(row.itemId)}"
        data-order-qty-direction="1"
        aria-label="Increase order quantity for ${escapeHtml(row.item)}"
        title="Increase by 1"
      >+</button>
    </div>
  `;
}

function renderCallList() {
  if (typeof document === "undefined") {
    return;
  }

  const root = document.getElementById("call-list-root");
  const summary = document.getElementById("call-list-summary");
  const panel = document.getElementById("call-list-panel");
  if (!root || !summary || !panel) {
    return;
  }

  root.innerHTML = "";

  const model = buildCallListModel();
  panel.classList.remove("is-hidden");
  summary.textContent = model.cards.length ? model.summaryText : "No orders or low-open advisories right now.";

  if (model.categoryBreakdown.length > 0 && model.distributorsToCall > 0) {
    const breakdownSection = document.createElement("section");
    breakdownSection.className = "category-breakdown-section";

    const totalKnownCost = model.categoryBreakdown.reduce((sum, entry) => sum + entry.knownCost, 0);
    const maxCost = model.categoryBreakdown.length > 0 ? model.categoryBreakdown[0].knownCost : 0;

    breakdownSection.innerHTML = `
      <h3 class="category-breakdown-heading">This Week's Order Value by Category</h3>
      <div class="bar-graph">
        ${model.categoryBreakdown.map((entry) => {
          const pct = totalKnownCost > 0 ? Math.round((entry.knownCost / totalKnownCost) * 100) : 0;
          const barWidth = maxCost > 0 ? Math.max(Math.round((entry.knownCost / maxCost) * 100), 2) : 2;
          const colorClass = entry.category.toLowerCase().replace(/\s+/g, "-");
          return `
            <div class="bar-graph-row">
              <span class="bar-graph-label">${entry.category}</span>
              <div class="bar-graph-track">
                <div class="bar-graph-fill bar-fill-${colorClass}" style="width: ${barWidth}%"></div>
              </div>
              <span class="bar-graph-value">${pct}%</span>
              <span class="bar-graph-meta">${entry.itemCount} item(s) &middot; ${formatCurrency(entry.knownCost)}</span>
            </div>
          `;
        }).join('')}
      </div>
    `;

    root.appendChild(breakdownSection);
  }

  const cardsByDistributor = new Map(model.cards.map(card => [distributorNameKey(card.distributor), card]));
  for (const distributor of distributorCatalog) {
    const cardModel = cardsByDistributor.get(distributorNameKey(distributor)) || {
      distributor, orderRows: [], excludedRows: [], advisoryRows: [], advisoryOrderCount: 0
    };
    const card = document.createElement("section");
    card.className = "call-list-card";

    const orderRowsMarkup = cardModel.orderRows.map((row) => `
      <tr>
        <td>${escapeHtml(row.item)}</td>
        <td>${buildOrderQuantityControlMarkup(row)}</td>
        <td>${formatCurrency(row.price)}</td>
        <td>${formatCurrency(row.lineTotal)}</td>
        <td>
          <button type="button" class="weekly-action-btn exclude-order-btn" data-exclude-id="${escapeHtml(row.itemId)}">
            Decide not to order
          </button>
        </td>
      </tr>
    `).join("");

    const excludedSectionMarkup = cardModel.excludedRows.length > 0
      ? `
        <section class="call-subsection excluded-subsection">
          <h4>Excluded This Week</h4>
          <table class="call-list-table excluded-table">
            <thead>
              <tr>
                <th>Item</th>
                <th>Would Order Qty</th>
                <th>Unit Price</th>
                <th>Potential Total</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              ${cardModel.excludedRows.map((row) => `
                <tr class="excluded-row">
                  <td>${escapeHtml(row.item)}</td>
                  <td>${row.qty}</td>
                  <td>${formatCurrency(row.price)}</td>
                  <td>${formatCurrency(row.lineTotal)}</td>
                  <td>
                    <button type="button" class="weekly-action-btn restore-order-btn" data-restore-id="${escapeHtml(row.itemId)}">
                      Put back on order
                    </button>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </section>
      `
      : "";

    const advisorySectionMarkup = cardModel.advisoryRows.length > 0
      ? `
        <section class="call-subsection advisory-subsection">
          <h4>Low-Open Advisories</h4>
          <table class="call-list-table">
            <thead>
              <tr>
                <th>Item</th>
                <th>Note</th>
                <th>This Week</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              ${cardModel.advisoryRows.map((row) => `
                <tr class="advisory-row${row.isIncludedAdvisory ? " manual-advisory-row" : ""}">
                  <td>${escapeHtml(row.item)}</td>
                  <td>${escapeHtml(row.note)}</td>
                  <td>${row.isIncludedAdvisory ? `Ordering 1 (${formatCurrency(row.lineTotal)})` : "Advisory only"}</td>
                  <td>
                    ${row.isIncludedAdvisory
                      ? `
                        <button type="button" class="weekly-action-btn restore-order-btn" data-remove-advisory-order-id="${escapeHtml(row.itemId)}">
                          Undo order
                        </button>
                      `
                      : `
                        <button type="button" class="weekly-action-btn include-advisory-btn" data-include-advisory-id="${escapeHtml(row.itemId)}">
                          Decided to order
                        </button>
                      `}
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </section>
      `
      : "";

    const activeOrderMarkup = cardModel.orderRows.length > 0
      ? `
        <table class="call-list-table">
          <thead>
            <tr>
              <th>Item</th>
              <th>Order Qty</th>
              <th>Unit Price</th>
              <th>Line Total</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>${orderRowsMarkup}</tbody>
        </table>
      `
      : `<p class="call-empty-state">No active order rows for this distributor right now.</p>`;

    const totalMessage = cardModel.orderRows.length > 0 || cardModel.advisoryOrderCount > 0
      ? `Distributor subtotal: ${formatCurrency(cardModel.distributorKnownTotal)}${cardModel.distributorUnknown > 0 ? ` | ${cardModel.distributorUnknown} item(s) with TBD price` : ""}${cardModel.advisoryOrderCount > 0 ? ` | includes ${cardModel.advisoryOrderCount} advisory order(s)` : ""}`
      : (cardModel.excludedRows.length > 0
        ? "No active order quantity required because all current order rows are excluded this week."
        : "");

    card.innerHTML = `
      ${buildDistributorHeadingMarkup(cardModel.distributor)}
      ${activeOrderMarkup}
      ${totalMessage ? `<p class="call-total">${totalMessage}</p>` : ""}
      ${excludedSectionMarkup}
      ${advisorySectionMarkup}
    `;

    root.appendChild(card);
  }

  root.querySelectorAll("button[data-exclude-id]").forEach((button) => {
    button.addEventListener("click", handleExcludeItem);
  });
  root.querySelectorAll("button[data-order-qty-id]").forEach((button) => {
    button.addEventListener("click", handleOrderQuantityAdjust);
  });
  root.querySelectorAll("button[data-restore-id]").forEach((button) => {
    button.addEventListener("click", handleRestoreExcludedItem);
  });
  root.querySelectorAll("button[data-include-advisory-id]").forEach((button) => {
    button.addEventListener("click", handleIncludeAdvisoryItem);
  });
  root.querySelectorAll("button[data-remove-advisory-order-id]").forEach((button) => {
    button.addEventListener("click", handleRemoveIncludedAdvisoryItem);
  });
}

function renderInsights() {
  if (typeof document === "undefined") {
    return;
  }

  const summaryRoot = document.getElementById("insights-overview");
  const totalsRoot = document.getElementById("insights-totals-root");
  const historyRoot = document.getElementById("insights-history-root");
  const popularRoot = document.getElementById("insights-popular-root");
  const unpopularRoot = document.getElementById("insights-unpopular-root");
  if (!summaryRoot || !totalsRoot || !historyRoot || !popularRoot || !unpopularRoot) {
    return;
  }

  const insights = buildInsightsModel();
  const latestWeek = insights.recentHistory[0]?.weekKey;

  summaryRoot.innerHTML = `
    <div class="insights-kpis">
      <div class="insights-kpi">
        <span class="insights-kpi-label">Weeks Logged</span>
        <strong>${insights.totals.weeksLogged}</strong>
      </div>
      <div class="insights-kpi">
        <span class="insights-kpi-label">Products Tracked</span>
        <strong>${insights.totals.productsTracked}</strong>
      </div>
      <div class="insights-kpi">
        <span class="insights-kpi-label">Total Units Ordered</span>
        <strong>${formatNumber(insights.totals.totalUnitsOrdered)}</strong>
      </div>
    </div>
    ${latestWeek ? `<p class="insights-latest-week">Last recorded week: ${escapeHtml(latestWeek)}</p>` : ""}
  `;

  if (insights.categoryBreakdown.length > 0) {
    const maxCost = insights.categoryBreakdown[0].knownCost;
    const totalKnownCost = insights.categoryBreakdown.reduce((sum, e) => sum + e.knownCost, 0);

    totalsRoot.innerHTML = `
      <div class="bar-graph">
        ${insights.categoryBreakdown.map((entry) => {
          const pct = totalKnownCost > 0 ? Math.round((entry.knownCost / totalKnownCost) * 100) : 0;
          const barWidth = maxCost > 0 ? Math.max(Math.round((entry.knownCost / maxCost) * 100), 2) : 2;
          const colorClass = entry.category.toLowerCase().replace(/\s+/g, "-");
          const unknownMeta = entry.unknownCount > 0 ? ` &middot; ${entry.unknownCount} TBD` : "";
          return `
            <div class="bar-graph-row">
              <span class="bar-graph-label">${entry.category}</span>
              <div class="bar-graph-track">
                <div class="bar-graph-fill bar-fill-${colorClass}" style="width: ${barWidth}%"></div>
              </div>
              <span class="bar-graph-value">${pct}%</span>
              <span class="bar-graph-meta">${formatCurrency(entry.knownCost)} &middot; ${entry.itemCount} item(s)${unknownMeta}</span>
            </div>
          `;
        }).join("")}
      </div>
    `;
  } else {
    totalsRoot.innerHTML = `<p class="insights-empty-state">No order data yet.</p>`;
  }

  historyRoot.innerHTML = insights.recentHistory.length > 0
    ? insights.recentHistory.map((log) => {
        const weekTotal = log.orderedItems.reduce((sum, e) => sum + (isFiniteNumber(e.lineTotal) ? e.lineTotal : 0), 0);
        const itemCount = log.orderedItems.length;
        return `
          <details class="history-week-dropdown">
            <summary class="history-week-summary">
              <span class="history-week-title">Week of ${log.weekKey}</span>
              <span class="history-week-chips">${itemCount} item(s) &middot; ${formatCurrency(weekTotal)}</span>
            </summary>
            <div class="history-week-body">
              <p class="history-meta">Processed ${new Date(log.processedAt).toLocaleString()}</p>
              ${log.orderedItems.length > 0
                ? `
                  <table class="insights-table">
                    <thead>
                      <tr>
                        <th>Distributor</th>
                        <th>Item</th>
                        <th>Qty</th>
                        <th>Unit Price</th>
                        <th>Line Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${log.orderedItems.map((entry) => `
                        <tr>
                          <td>${escapeHtml(entry.distributor)}</td>
                          <td>${escapeHtml(entry.item)}</td>
                          <td>${formatNumber(entry.orderedQuantity)}</td>
                          <td>${formatCurrency(entry.unitPrice)}</td>
                          <td>${formatCurrency(entry.lineTotal)}</td>
                        </tr>
                      `).join("")}
                    </tbody>
                  </table>
                `
                : `<p class="insights-empty-state">No ordered items were logged for this week.</p>`}
            </div>
          </details>
        `;
      }).join("")
    : `<p class="insights-empty-state">No weekly order logs yet.</p>`;

  const renderInsightsList = (entries, emptyText) => {
    if (entries.length === 0) {
      return `<p class="insights-empty-state">${emptyText}</p>`;
    }

    return `
      <ol class="insights-ranking-list">
        ${entries.map((entry) => `
          <li>
            <span class="insights-ranking-name">${escapeHtml(entry.item)}</span>
            <span class="insights-ranking-meta">${escapeHtml(entry.distributor)} | ${formatNumber(entry.totalOrderedQuantity)} total | ${entry.weeksOrdered} week(s)</span>
          </li>
        `).join("")}
      </ol>
    `;
  };

  popularRoot.innerHTML = renderInsightsList(
    insights.popular,
    "No popularity data yet."
  );

  unpopularRoot.innerHTML = renderInsightsList(
    insights.unpopular,
    "No unpopular data yet."
  );
}

function renderDistributorControlOptions() {
  if (typeof document === "undefined") {
    return;
  }

  const itemCountByDistributor = inventory.reduce((counts, row) => {
    const key = distributorNameKey(row.distributor);
    counts.set(key, (counts.get(key) || 0) + 1);
    return counts;
  }, new Map());

  const datalist = document.getElementById("distributor-options");
  if (datalist) {
    datalist.replaceChildren(...distributorCatalog.map((distributor) => {
      const option = document.createElement("option");
      option.value = distributor;
      return option;
    }));
  }

  const removeSelect = document.getElementById("remove-distributor-select");
  if (removeSelect) {
    const selectedValue = removeSelect.value;
    const options = distributorCatalog.map((distributor) => {
      const option = document.createElement("option");
      const itemCount = itemCountByDistributor.get(distributorNameKey(distributor)) || 0;
      option.value = distributor;
      option.textContent = itemCount > 0
        ? `${distributor} (${itemCount} item${itemCount === 1 ? "" : "s"})`
        : `${distributor} (empty)`;
      return option;
    });

    if (options.length === 0) {
      const placeholder = document.createElement("option");
      placeholder.value = "";
      placeholder.textContent = "No distributors available";
      removeSelect.replaceChildren(placeholder);
      removeSelect.disabled = true;
    } else {
      removeSelect.replaceChildren(...options);
      removeSelect.disabled = false;
      if (distributorCatalog.some((distributor) => distributor === selectedValue)) {
        removeSelect.value = selectedValue;
      }
    }
  }

  const removeButton = document.querySelector("#remove-distributor-form button[type=\"submit\"]");
  if (removeButton) {
    removeButton.disabled = distributorCatalog.length === 0;
  }
}

function renderLocationControl() {
  if (typeof document === "undefined") {
    return;
  }

  const locationSelect = document.getElementById("location-select");
  if (!locationSelect) {
    return;
  }

  locationSelect.replaceChildren(...LOCATIONS.map((location) => {
    const option = document.createElement("option");
    option.value = location.id;
    option.textContent = location.label;
    return option;
  }));
  locationSelect.value = activeLocationId;
}

function renderSettingsControls() {
  if (typeof document === "undefined") {
    return;
  }

  renderLocationControl();

  const thresholdInput = document.getElementById("low-open-threshold-input");
  if (thresholdInput) {
    thresholdInput.value = formatInputValue(lowOpenNoteThreshold);
  }

  renderDistributorControlOptions();
}

function labelTables() {
  document.querySelectorAll("table").forEach((table) => {
    const labels = [...table.querySelectorAll("thead th")].map((th) => th.textContent.trim());
    table.querySelectorAll("tbody tr").forEach((row) => {
      [...row.cells].forEach((cell, index) => { cell.dataset.label = labels[index] || ""; });
    });
  });
}

function renderVisibleView() {
  if (activeViewId === "call-list-view") renderCallList();
  else if (activeViewId === "insights-view") renderInsights();
  else if (activeViewId === "inventory-view") { renderDashboard(); renderInventory(); }
  labelTables();
}

function renderAll() {
  if (typeof document === "undefined") return;
  renderSettingsControls();
  renderVisibleView();
}

function renderDependentViews() {
  if (activeViewId === "inventory-view") renderDashboard();
  else renderVisibleView();
}

function scheduleDependentRender() {
  if (typeof document === "undefined" || pendingDependentRenderId !== null) {
    return;
  }

  const render = () => {
    pendingDependentRenderId = null;
    renderDependentViews();
  };

  if (typeof window !== "undefined" && typeof window.requestAnimationFrame === "function") {
    pendingDependentRenderId = window.requestAnimationFrame(render);
    return;
  }

  pendingDependentRenderId = setTimeout(render, 0);
}

function buildInventoryDisplayText(row) {
  return `${formatNumber(row.openedCount)} (~${formatNumber(row.openedEquiv)}) | Total: ${formatNumber(computeTotalForPar(row))}`;
}

function updateInventoryRowDisplay(idx) {
  if (typeof document === "undefined" || !inventory[idx]) {
    return;
  }

  const displayCell = document.querySelector(`[data-row-display-idx="${idx}"]`);
  if (displayCell) {
    displayCell.textContent = buildInventoryDisplayText(inventory[idx]);
  }
}

function updateInventoryInputValue(idx, field) {
  if (typeof document === "undefined" || !inventory[idx]) {
    return;
  }

  const input = document.querySelector(`input[data-idx="${idx}"][data-field="${field}"]`);
  if (input) {
    input.value = formatInputValue(inventory[idx][field]);
  }
}

function commitInventoryFieldEdit(idx, field, nextValue) {
  if (!Number.isInteger(idx) || !["openedCount", "openedEquiv", "inStorage", "par", "price"].includes(field) || !inventory[idx]) {
    return false;
  }

  inventory[idx][field] = field === "price" && nextValue === null ? null : Math.max(0, toNumber(nextValue));
  saveInventory();
  updateInventoryInputValue(idx, field);
  updateInventoryRowDisplay(idx);
  scheduleDependentRender();
  return true;
}

function handleCellEdit(event) {
  syncWeeklyCycle(new Date());

  const target = event.target;
  const idx = Number(target.dataset.idx);
  const field = target.dataset.field;
  if (!Number.isInteger(idx) || !field || !inventory[idx]) {
    return;
  }

  const rawValue = target.value.trim();
  if (field === "price") {
    commitInventoryFieldEdit(idx, field, rawValue === "" ? null : toNumber(rawValue, null));
  } else {
    commitInventoryFieldEdit(idx, field, toNumber(rawValue, 0));
  }
}

function handleStepperAdjust(event) {
  event.preventDefault();
  syncWeeklyCycle(new Date());

  const button = event.currentTarget;
  const idx = Number(button.dataset.stepIdx);
  const field = button.dataset.stepField;
  const stepSize = toNumber(button.dataset.stepSize, 1);
  const direction = toNumber(button.dataset.stepDirection, 0);

  if (!Number.isInteger(idx) || !field || !inventory[idx] || direction === 0) {
    return;
  }

  const nextValue = Math.max(
    0,
    roundToStep(toNumber(inventory[idx][field], 0) + (direction * stepSize), stepSize)
  );

  commitInventoryFieldEdit(idx, field, nextValue);
}

function closeParentMenu(element) {
  const menu = element?.closest("details");
  if (menu) {
    menu.open = false;
  }
}

function handleLowOpenThresholdChange(event) {
  lowOpenNoteThreshold = normalizeLowOpenNoteThreshold(event.target.value);
  saveLowOpenNoteThreshold();
  event.target.value = formatInputValue(lowOpenNoteThreshold);
  renderDependentViews();
}

function handleAddDistributor(event) {
  event.preventDefault();

  const input = document.getElementById("add-distributor-input");
  const distributor = normalizeDistributorName(input?.value);
  if (!distributor) {
    return;
  }

  if (distributorCatalog.some((entry) => distributorNameKey(entry) === distributorNameKey(distributor))) {
    showAlert(`"${distributor}" already exists.`);
    return;
  }

  distributorCatalog = buildDistributorCatalog([...distributorCatalog, distributor], inventory);
  saveDistributorCatalog();

  if (input) {
    input.value = "";
  }

  const addItemDistributorInput = document.getElementById("new-distributor");
  if (addItemDistributorInput && !addItemDistributorInput.value.trim()) {
    addItemDistributorInput.value = distributor;
  }

  renderAll();
  closeParentMenu(event.currentTarget);
}

async function handleRemoveDistributor(event) {
  event.preventDefault();
  const originLocationId = activeLocationId;
  const form = event.currentTarget;

  const removeSelect = document.getElementById("remove-distributor-select");
  const distributor = normalizeDistributorName(removeSelect?.value);
  if (!distributor) {
    return;
  }

  const distributorKey = distributorNameKey(distributor);
  const itemsInDistributor = inventory.filter((row) => distributorNameKey(row.distributor) === distributorKey);
  const confirmed = await confirmAction(
    `Remove “${distributor}” and its ${itemsInDistributor.length} inventory item(s) at ${getLocationById(originLocationId).label}?`,
    "Remove this distributor?"
  );
  if (!confirmed || originLocationId !== activeLocationId) return;
  syncWeeklyCycle(new Date());
  if (itemsInDistributor.length > 0) {
    const removedIds = new Set(itemsInDistributor.map((row) => row.id));
    inventory = inventory.filter((row) => distributorNameKey(row.distributor) !== distributorKey);
    weeklyState.excludedItemIds = weeklyState.excludedItemIds.filter((id) => !removedIds.has(id));
    weeklyState.includedAdvisoryItemIds = weeklyState.includedAdvisoryItemIds.filter((id) => !removedIds.has(id));
    weeklyState.orderQuantityOverrides = Object.fromEntries(
      Object.entries(weeklyState.orderQuantityOverrides || {}).filter(([id]) => !removedIds.has(id))
    );
    saveInventory();
    saveWeeklyState();
  }

  distributorCatalog = distributorCatalog.filter(
    (entry) => distributorNameKey(entry) !== distributorKey
  );
  saveDistributorCatalog();
  renderAll();
  closeParentMenu(form);
}

function handleCategoryArrowClick(event) {
  const idx = event.currentTarget.dataset.categoryIdx;
  const menu = document.querySelector(`.category-menu[data-menu-idx="${idx}"]`);

  document.querySelectorAll(".category-menu.is-open").forEach((m) => {
    if (m !== menu) {
      m.classList.remove("is-open");
    }
  });

  if (menu) {
    menu.classList.toggle("is-open");
  }
}

function handleCategorySelect(event) {
  const idx = Number(event.currentTarget.dataset.catIdx);
  const value = event.currentTarget.dataset.catValue;

  if (!Number.isInteger(idx) || !inventory[idx]) {
    return;
  }

  inventory[idx].category = value || null;

  const scrollPosition = getScrollPosition();
  saveInventory();
  renderAll();
  restoreScrollPosition(scrollPosition);
}

function handleAddItem(event) {
  event.preventDefault();
  syncWeeklyCycle(new Date());

  const distributorInput = document.getElementById("new-distributor");
  const itemInput = document.getElementById("new-item");
  const priceInput = document.getElementById("new-price");

  const distributor = normalizeDistributorName(distributorInput.value);
  const item = itemInput.value.trim();
  const priceRaw = priceInput.value.trim();

  if (!distributor || !item) {
    return;
  }

  inventory.push({
    id: `custom-${Date.now()}`,
    item,
    distributor,
    openedCount: 0,
    openedEquiv: 0,
    inStorage: 0,
    par: 0,
    price: priceRaw === "" ? null : toNumber(priceRaw, null),
    category: null
  });

  distributorCatalog = buildDistributorCatalog([...distributorCatalog, distributor], inventory);
  saveInventory();
  saveDistributorCatalog();
  event.target.reset();
  renderAll();
}

function removeInventoryItem(removeId, locationId = activeLocationId) {
  if (locationId !== activeLocationId || !inventory.some((row) => row.id === removeId)) return false;
  inventory = inventory.filter((row) => row.id !== removeId);
  weeklyState.excludedItemIds = normalizeExcludedItemIds(weeklyState.excludedItemIds);
  weeklyState.includedAdvisoryItemIds = normalizeIncludedAdvisoryItemIds(weeklyState.includedAdvisoryItemIds);
  weeklyState.orderQuantityOverrides = normalizeOrderQuantityOverrides(weeklyState.orderQuantityOverrides);
  saveInventory();
  saveWeeklyState();
  return true;
}

async function handleRemoveItem(event) {
  const removeId = event.currentTarget.dataset.removeId;
  const locationId = activeLocationId;
  const itemToRemove = inventory.find((row) => row.id === removeId);
  if (!itemToRemove) return;
  const confirmed = await confirmAction(
    `Remove “${itemToRemove.item}” from ${itemToRemove.distributor} at ${getLocationById(locationId).label}? This removes its inventory row and this week's decisions. Past history stays until it expires.`,
    "Remove this item?"
  );
  if (!confirmed || locationId !== activeLocationId) return;
  syncWeeklyCycle(new Date());
  const scrollPosition = getScrollPosition();
  if (removeInventoryItem(removeId, locationId)) {
    renderAll();
    restoreScrollPosition(scrollPosition);
  }
}

function adjustOrderQuantityForWeek(itemId, direction) {
  const row = inventory.find((inventoryRow) => inventoryRow.id === itemId);
  const stepDirection = Math.sign(toNumber(direction, 0));
  if (!row || stepDirection === 0) {
    return false;
  }

  const computedQuantity = computeNeedToOrder(row);
  if (computedQuantity <= 0) {
    return false;
  }

  const currentQuantity = getWeeklyOrderQuantity(row);
  const nextQuantity = currentQuantity + stepDirection;
  weeklyState.excludedItemIds = weeklyState.excludedItemIds.filter((id) => id !== itemId);

  if (nextQuantity <= 0) {
    const nextExcludedIds = weeklyState.excludedItemIds.includes(itemId)
      ? weeklyState.excludedItemIds
      : [...weeklyState.excludedItemIds, itemId];
    weeklyState.excludedItemIds = normalizeExcludedItemIds(nextExcludedIds);
    const nextOverrides = { ...(weeklyState.orderQuantityOverrides || {}) };
    delete nextOverrides[itemId];
    weeklyState.orderQuantityOverrides = normalizeOrderQuantityOverrides(nextOverrides);
    saveWeeklyState();
    return true;
  }

  const nextOverrides = { ...(weeklyState.orderQuantityOverrides || {}) };
  if (nextQuantity === computedQuantity) {
    delete nextOverrides[itemId];
  } else {
    nextOverrides[itemId] = nextQuantity;
  }
  weeklyState.orderQuantityOverrides = normalizeOrderQuantityOverrides(nextOverrides);
  saveWeeklyState();
  return true;
}

function handleOrderQuantityAdjust(event) {
  event.preventDefault();
  syncWeeklyCycle(new Date());

  const button = event.currentTarget;
  const itemId = button.dataset.orderQtyId;
  const direction = toNumber(button.dataset.orderQtyDirection, 0);
  const scrollPosition = getScrollPosition();

  if (adjustOrderQuantityForWeek(itemId, direction)) {
    renderAll();
    restoreScrollPosition(scrollPosition);
  }
}

function handleExcludeItem(event) {
  syncWeeklyCycle(new Date());

  const itemId = event.currentTarget.dataset.excludeId;
  if (!itemId || weeklyState.excludedItemIds.includes(itemId)) {
    return;
  }

  const itemToExclude = inventory.find((row) => row.id === itemId);
  if (!itemToExclude || computeNeedToOrder(itemToExclude) <= 0) {
    return;
  }

  weeklyState.excludedItemIds = normalizeExcludedItemIds([
    ...weeklyState.excludedItemIds,
    itemId
  ]);
  saveWeeklyState();
  renderAll();
}

function handleRestoreExcludedItem(event) {
  syncWeeklyCycle(new Date());

  const itemId = event.currentTarget.dataset.restoreId;
  if (!itemId) {
    return;
  }

  weeklyState.excludedItemIds = weeklyState.excludedItemIds.filter((id) => id !== itemId);
  saveWeeklyState();
  renderAll();
}

function handleIncludeAdvisoryItem(event) {
  syncWeeklyCycle(new Date());

  const itemId = event.currentTarget.dataset.includeAdvisoryId;
  if (!itemId || weeklyState.includedAdvisoryItemIds.includes(itemId)) {
    return;
  }

  const itemToInclude = inventory.find((row) => row.id === itemId);
  if (!itemToInclude) {
    return;
  }

  weeklyState.includedAdvisoryItemIds = normalizeIncludedAdvisoryItemIds([
    ...weeklyState.includedAdvisoryItemIds,
    itemId
  ]);
  saveWeeklyState();
  renderAll();
}

function handleRemoveIncludedAdvisoryItem(event) {
  syncWeeklyCycle(new Date());

  const itemId = event.currentTarget.dataset.removeAdvisoryOrderId;
  if (!itemId) {
    return;
  }

  weeklyState.includedAdvisoryItemIds = weeklyState.includedAdvisoryItemIds.filter((id) => id !== itemId);
  saveWeeklyState();
  renderAll();
}

function performReset() {
  inventory = cloneInventoryRows(createSeedInventory(), activeLocationId);
  distributorCatalog = buildDistributorCatalog(distributorCatalog, inventory);
  weeklyState.excludedItemIds = normalizeExcludedItemIds(weeklyState.excludedItemIds);
  weeklyState.includedAdvisoryItemIds = normalizeIncludedAdvisoryItemIds(weeklyState.includedAdvisoryItemIds);
  weeklyState.orderQuantityOverrides = normalizeOrderQuantityOverrides(weeklyState.orderQuantityOverrides);
  saveInventory();
  saveWeeklyState();
  saveDistributorCatalog();
  renderAll();
}

function getResetConfirmationElements() {
  if (typeof document === "undefined") {
    return {};
  }

  return {
    dialog: document.getElementById("reset-confirm-dialog"),
    form: document.getElementById("reset-confirm-form"),
    input: document.getElementById("reset-confirm-input"),
    submit: document.getElementById("reset-confirm-submit"),
    error: document.getElementById("reset-confirm-error")
  };
}

function updateResetConfirmationState() {
  const { input, submit, error } = getResetConfirmationElements();
  if (!input || !submit) {
    return;
  }

  const isAccepted = isResetConfirmationAccepted(input.value);
  submit.disabled = !isAccepted;
  if (error && isAccepted) {
    error.textContent = "";
  }
}

function closeResetConfirmationDialog() {
  const { dialog } = getResetConfirmationElements();
  if (!dialog) {
    return;
  }

  if (typeof dialog.close === "function") {
    dialog.close();
  } else {
    dialog.removeAttribute("open");
  }
}

function openResetConfirmationDialog() {
  const { dialog, input, submit, error } = getResetConfirmationElements();
  if (!dialog || !input || !submit) {
    const typedValue = typeof window !== "undefined" && typeof window.prompt === "function"
      ? window.prompt("Type YES in all caps to reset everything back to the original item list.")
      : "";
    if (isResetConfirmationAccepted(typedValue)) {
      performReset();
    } else if (typedValue !== null) {
      showAlert("Reset cancelled. You must type YES in all caps.");
    }
    return;
  }

  input.value = "";
  submit.disabled = true;
  if (error) {
    error.textContent = "";
  }

  if (typeof dialog.showModal === "function") {
    dialog.showModal();
  } else {
    dialog.setAttribute("open", "");
  }

  input.focus();
}

function handleResetConfirmationSubmit(event) {
  event.preventDefault();

  const { input, error } = getResetConfirmationElements();
  if (!input || !isResetConfirmationAccepted(input.value)) {
    if (error) {
      error.textContent = "Type YES in all caps to submit the reset.";
    }
    return;
  }

  closeResetConfirmationDialog();
  syncWeeklyCycle(new Date());
  performReset();
}

function runWeeklySyncTicker() {
  const syncResult = syncWeeklyCycle(new Date());
  if (syncResult.didMutate) {
    renderAll();
  }
}

function getDebugState() {
  return {
    activeLocationId,
    inventory: cloneData(inventory),
    distributorCatalog: cloneData(distributorCatalog),
    lowOpenNoteThreshold,
    weeklyState: cloneData(weeklyState),
    weeklyLogs: cloneData(weeklyLogs)
  };
}

function setDebugState(nextState = {}) {
  if (Array.isArray(nextState.inventory)) {
    inventory = nextState.inventory.map((row, idx) => normalizeInventoryRow(row, idx));
  }
  if (Array.isArray(nextState.distributorCatalog)) {
    distributorCatalog = buildDistributorCatalog(nextState.distributorCatalog, inventory);
  }
  if (nextState.lowOpenNoteThreshold !== undefined) {
    lowOpenNoteThreshold = normalizeLowOpenNoteThreshold(nextState.lowOpenNoteThreshold);
  }
  if (nextState.weeklyState && typeof nextState.weeklyState === "object") {
    weeklyState = {
      activeCycleWeekKey: normalizeWeekKey(nextState.weeklyState.activeCycleWeekKey),
      excludedItemIds: normalizeExcludedItemIds(nextState.weeklyState.excludedItemIds),
      includedAdvisoryItemIds: normalizeIncludedAdvisoryItemIds(nextState.weeklyState.includedAdvisoryItemIds),
      orderQuantityOverrides: normalizeOrderQuantityOverrides(nextState.weeklyState.orderQuantityOverrides),
      lastProcessedWeekKey: normalizeWeekKey(nextState.weeklyState.lastProcessedWeekKey)
    };
  }
  if (Array.isArray(nextState.weeklyLogs)) {
    weeklyLogs = nextState.weeklyLogs
      .map((log) => ({
        weekKey: normalizeWeekKey(log.weekKey),
        processedAt: typeof log.processedAt === "string" ? log.processedAt : new Date().toISOString(),
        orderedItems: Array.isArray(log.orderedItems)
          ? log.orderedItems.map((entry) => normalizeLoggedOrderItem(entry))
          : []
      }))
      .filter((log) => log.weekKey)
      .sort((a, b) => a.weekKey.localeCompare(b.weekKey));
  }
}

const debugApi = {
  storageKeys: LOCATION_STORAGE_KEYS,
  computeNeedToOrder,
  buildParFulfilledLowOpenNote,
  getMondayDateFor,
  formatWeekKey,
  getCurrentCycleWeekKey,
  getMostRecentCompletedWeekKey,
  escapeHtml,
  buildCallListModel,
  buildDashboardModel,
  buildInsightsModel,
  adjustOrderQuantityForWeek,
  importCsvText,
  removeInventoryItem,
  setActiveLocation,
  isResetConfirmationAccepted,
  syncWeeklyCycle,
  getState: getDebugState,
  setState: setDebugState
};

if (typeof globalThis !== "undefined") {
  globalThis.BarStockAppTestApi = debugApi;
}

function initializeApp() {
  syncWeeklyCycle(new Date());
  applyModernUiSkin();

  document.getElementById("action-confirm-cancel").addEventListener("click", () => finishConfirmation(false));
  document.getElementById("action-confirm-dialog").addEventListener("cancel", () => finishConfirmation(false));
  document.getElementById("action-confirm-form").addEventListener("submit", (event) => {
    event.preventDefault();
    finishConfirmation(true);
  });
  document.getElementById("add-item-form").addEventListener("submit", handleAddItem);
  document.getElementById("add-distributor-form").addEventListener("submit", handleAddDistributor);
  document.getElementById("remove-distributor-form").addEventListener("submit", handleRemoveDistributor);
  document.getElementById("location-select").addEventListener("change", handleLocationChange);
  document.getElementById("low-open-threshold-input").addEventListener("change", handleLowOpenThresholdChange);
  document.getElementById("reset-btn").addEventListener("click", openResetConfirmationDialog);
  document.getElementById("reset-confirm-form").addEventListener("submit", handleResetConfirmationSubmit);
  document.getElementById("reset-confirm-input").addEventListener("input", updateResetConfirmationState);
  document.getElementById("reset-confirm-cancel").addEventListener("click", closeResetConfirmationDialog);
  document.querySelectorAll(".tab-btn[data-view-target]").forEach((button) => {
    button.addEventListener("click", handleTabClick);
  });

  document.addEventListener("click", function(e) {
    if (!e.target.closest(".action-menu")) {
      document.querySelectorAll(".action-menu[open]").forEach((menu) => {
        menu.open = false;
      });
    }

    if (!e.target.closest(".category-arrow") && !e.target.closest(".category-menu")) {
      document.querySelectorAll(".category-menu.is-open").forEach((m) => m.classList.remove("is-open"));
    }
  });

  setActiveView(activeViewId);
  renderAll();
  if (persistenceUnavailable) showStorageWarning();

  if (!weeklySyncIntervalId) {
    weeklySyncIntervalId = setInterval(runWeeklySyncTicker, WEEKLY_SYNC_INTERVAL_MS);
  }
}

if (typeof document !== "undefined") {
  initializeApp();
}
