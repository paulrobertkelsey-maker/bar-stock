const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

function loadTestApi() {
  const source = fs.readFileSync(path.join(__dirname, "script.js"), "utf8");
  const context = vm.createContext({ console });
  vm.runInContext(source, context);
  return context.BarStockAppTestApi;
}

test("Republic inventory rows migrate to Glazers without changing price or type", () => {
  const api = loadTestApi();

  api.setState({
    inventory: [
      {
        id: "saved-republic-row",
        distributor: "Republic",
        item: "Jameson",
        openedCount: 1,
        openedEquiv: 0.5,
        inStorage: 2,
        par: 4,
        price: 32.71,
        category: "Spirits"
      }
    ],
    distributorCatalog: ["Republic", "Glazers"]
  });

  const state = api.getState();

  assert.equal(state.inventory[0].distributor, "Glazers");
  assert.equal(state.inventory[0].price, 32.71);
  assert.equal(state.inventory[0].category, "Spirits");
  assert.deepEqual(JSON.parse(JSON.stringify(state.distributorCatalog)), ["Glazers"]);
});

test("Republic order history rolls into Glazers insights", () => {
  const api = loadTestApi();

  api.setState({
    inventory: [
      {
        id: "jameson",
        distributor: "Glazers",
        item: "Jameson",
        openedCount: 0,
        openedEquiv: 0,
        inStorage: 0,
        par: 0,
        price: 32.71,
        category: "Spirits"
      }
    ],
    weeklyLogs: [
      {
        weekKey: "2026-05-04",
        processedAt: "2026-05-05T00:00:00.000Z",
        orderedItems: [
          {
            productKey: "republic|jameson",
            item: "Jameson",
            distributor: "Republic",
            orderedQuantity: 2,
            unitPrice: 32.71,
            lineTotal: 65.42
          }
        ]
      }
    ]
  });

  const insights = JSON.parse(JSON.stringify(api.buildInsightsModel()));
  const jameson = insights.productStats.find((entry) => entry.item === "Jameson");

  assert.equal(jameson.distributor, "Glazers");
  assert.equal(jameson.knownCost, 65.42);
  assert.equal(insights.categoryBreakdown[0].category, "Spirits");
});

test("insights category breakdown is ordered by logged dollar value", () => {
  const api = loadTestApi();

  api.setState({
    inventory: [
      {
        id: "beer",
        distributor: "Champagne",
        item: "Beer",
        openedCount: 0,
        openedEquiv: 0,
        inStorage: 0,
        par: 0,
        price: 5,
        category: "Beer"
      },
      {
        id: "wine",
        distributor: "Uncorked",
        item: "Wine",
        openedCount: 0,
        openedEquiv: 0,
        inStorage: 0,
        par: 0,
        price: 50,
        category: "Wine"
      }
    ],
    weeklyLogs: [
      {
        weekKey: "2026-04-20",
        processedAt: "2026-04-21T00:00:00.000Z",
        orderedItems: [
          {
            productKey: "champagne::beer",
            item: "Beer",
            distributor: "Champagne",
            orderedQuantity: 10,
            unitPrice: 5,
            lineTotal: 50
          },
          {
            productKey: "uncorked::wine",
            item: "Wine",
            distributor: "Uncorked",
            orderedQuantity: 2,
            unitPrice: 50,
            lineTotal: 100
          }
        ]
      }
    ]
  });

  const breakdown = JSON.parse(JSON.stringify(api.buildInsightsModel().categoryBreakdown));

  assert.deepEqual(
    breakdown.map((entry) => ({
      category: entry.category,
      knownCost: entry.knownCost,
      totalQty: entry.totalQty
    })),
    [
      { category: "Wine", knownCost: 100, totalQty: 2 },
      { category: "Beer", knownCost: 50, totalQty: 10 }
    ]
  );
});

test("Baton Rouge keeps Mockler distributor naming", () => {
  const api = loadTestApi();

  api.setState({
    inventory: [
      {
        id: "beer",
        distributor: "Champagne",
        item: "Beer",
        openedCount: 0,
        openedEquiv: 0,
        inStorage: 0,
        par: 0,
        price: 5,
        category: "Beer"
      }
    ],
    distributorCatalog: ["Champagne"],
    weeklyLogs: [
      {
        weekKey: "2026-04-20",
        processedAt: "2026-04-21T00:00:00.000Z",
        orderedItems: [
          {
            productKey: "champagne::beer",
            item: "Beer",
            distributor: "Champagne",
            orderedQuantity: 4,
            unitPrice: 5,
            lineTotal: 20
          }
        ]
      }
    ]
  });

  const state = JSON.parse(JSON.stringify(api.getState()));
  const insights = JSON.parse(JSON.stringify(api.buildInsightsModel()));

  assert.equal(state.activeLocationId, "baton-rouge");
  assert.equal(state.inventory[0].distributor, "Mockler");
  assert.deepEqual(state.distributorCatalog, ["Mockler"]);
  assert.equal(insights.productStats[0].distributor, "Mockler");
});

test("Hammond uses Champagne distributor naming", () => {
  const api = loadTestApi();

  assert.equal(api.setActiveLocation("hammond"), true);
  api.setState({
    inventory: [
      {
        id: "beer",
        distributor: "Mockler",
        item: "Beer",
        openedCount: 0,
        openedEquiv: 0,
        inStorage: 0,
        par: 0,
        price: 5,
        category: "Beer"
      }
    ],
    distributorCatalog: ["Mockler"],
    weeklyLogs: [
      {
        weekKey: "2026-04-20",
        processedAt: "2026-04-21T00:00:00.000Z",
        orderedItems: [
          {
            productKey: "mockler::beer",
            item: "Beer",
            distributor: "Mockler",
            orderedQuantity: 4,
            unitPrice: 5,
            lineTotal: 20
          }
        ]
      }
    ]
  });

  const state = JSON.parse(JSON.stringify(api.getState()));
  const insights = JSON.parse(JSON.stringify(api.buildInsightsModel()));

  assert.equal(state.activeLocationId, "hammond");
  assert.equal(state.inventory[0].distributor, "Champagne");
  assert.deepEqual(state.distributorCatalog, ["Champagne"]);
  assert.equal(insights.productStats[0].distributor, "Champagne");
});

test("Hammond copies current par levels but keeps order data separate", () => {
  const api = loadTestApi();

  api.setState({
    inventory: [
      {
        id: "beer",
        distributor: "Mockler",
        item: "Beer",
        openedCount: 0,
        openedEquiv: 0,
        inStorage: 2,
        par: 2,
        price: 5,
        category: "Beer"
      }
    ],
    distributorCatalog: ["Mockler"],
    weeklyLogs: [
      {
        weekKey: "2026-04-20",
        processedAt: "2026-04-21T00:00:00.000Z",
        orderedItems: [
          {
            productKey: "mockler::beer",
            item: "Beer",
            distributor: "Mockler",
            orderedQuantity: 2,
            unitPrice: 5,
            lineTotal: 10
          }
        ]
      }
    ]
  });

  assert.equal(api.setActiveLocation("hammond"), true);

  let state = JSON.parse(JSON.stringify(api.getState()));
  assert.equal(state.activeLocationId, "hammond");
  assert.equal(state.inventory[0].par, 2);
  assert.equal(state.inventory[0].distributor, "Champagne");
  assert.equal(state.weeklyLogs.length, 0);

  api.setState({
    inventory: [
      {
        id: "beer",
        distributor: "Champagne",
        item: "Beer",
        openedCount: 0,
        openedEquiv: 0,
        inStorage: 0,
        par: 2,
        price: 5,
        category: "Beer"
      }
    ]
  });

  assert.equal(api.buildCallListModel().cards[0].orderRows[0].qty, 2);
  assert.equal(api.setActiveLocation("baton-rouge"), true);

  state = JSON.parse(JSON.stringify(api.getState()));
  assert.equal(state.activeLocationId, "baton-rouge");
  assert.equal(state.inventory[0].distributor, "Mockler");
  assert.equal(state.inventory[0].inStorage, 2);
  assert.equal(api.buildCallListModel().cards.length, 0);
  assert.equal(api.buildInsightsModel().totals.weeksLogged, 1);
});

test("weekly order quantity controls adjust active order totals", () => {
  const api = loadTestApi();

  api.setState({
    inventory: [
      {
        id: "beer",
        distributor: "Champagne",
        item: "Beer",
        openedCount: 0,
        openedEquiv: 0,
        inStorage: 0,
        par: 2,
        price: 5,
        category: "Beer"
      }
    ],
    weeklyState: {
      activeCycleWeekKey: "2026-04-27",
      excludedItemIds: [],
      includedAdvisoryItemIds: [],
      orderQuantityOverrides: {},
      lastProcessedWeekKey: "2026-04-20"
    }
  });

  assert.equal(api.adjustOrderQuantityForWeek("beer", 1), true);

  const row = api.buildCallListModel().cards[0].orderRows[0];
  assert.equal(row.qty, 3);
  assert.equal(row.lineTotal, 15);
  assert.equal(api.getState().weeklyState.orderQuantityOverrides.beer, 3);
});

test("decreasing weekly order quantity to zero excludes the item this week", () => {
  const api = loadTestApi();

  api.setState({
    inventory: [
      {
        id: "wine",
        distributor: "Uncorked",
        item: "Wine",
        openedCount: 0,
        openedEquiv: 0,
        inStorage: 0,
        par: 1,
        price: 50,
        category: "Wine"
      }
    ],
    weeklyState: {
      activeCycleWeekKey: "2026-04-27",
      excludedItemIds: [],
      includedAdvisoryItemIds: [],
      orderQuantityOverrides: {},
      lastProcessedWeekKey: "2026-04-20"
    }
  });

  assert.equal(api.adjustOrderQuantityForWeek("wine", -1), true);

  const card = api.buildCallListModel().cards[0];
  const weeklyState = JSON.parse(JSON.stringify(api.getState().weeklyState));
  assert.equal(card.orderRows.length, 0);
  assert.equal(card.excludedRows.length, 1);
  assert.equal(card.excludedRows[0].itemId, "wine");
  assert.deepEqual(weeklyState.excludedItemIds, ["wine"]);
  assert.deepEqual(weeklyState.orderQuantityOverrides, {});
});

test("reset confirmation only accepts YES in all caps", () => {
  const api = loadTestApi();

  assert.equal(api.isResetConfirmationAccepted("YES"), true);
  assert.equal(api.isResetConfirmationAccepted("yes"), false);
  assert.equal(api.isResetConfirmationAccepted("Yes"), false);
  assert.equal(api.isResetConfirmationAccepted(" YES "), true);
});

test("HTML escaping neutralizes user supplied inventory text", () => {
  const api = loadTestApi();

  assert.equal(
    api.escapeHtml("<img src=x onerror=alert('x')> & \"test\""),
    "&lt;img src=x onerror=alert(&#39;x&#39;)&gt; &amp; &quot;test&quot;"
  );
});
