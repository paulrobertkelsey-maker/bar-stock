const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

function loadTestApi(stored = {}) {
  const source = fs.readFileSync(path.join(__dirname, "script.js"), "utf8");
  class FixedDate extends Date {
    constructor(...args) { super(...(args.length ? args : ["2026-05-18T12:00:00-05:00"])); }
    static now() { return new FixedDate().getTime(); }
  }
  const entries = new Map(Object.entries(stored));
  const localStorage = { getItem: key => entries.get(key) ?? null, setItem: (key, value) => entries.set(key, String(value)), removeItem: key => entries.delete(key) };
  const context = vm.createContext({ console, Date: FixedDate, localStorage });
  vm.runInContext(source, context);
  return { ...context.BarStockAppTestApi, buildDistributorHeadingMarkup: context.buildDistributorHeadingMarkup };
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

test("a missing advisory cutoff uses 0.6, while an explicit zero stays zero", () => {
  assert.equal(loadTestApi().getState().lowOpenNoteThreshold, 0.6);
  assert.equal(loadTestApi({"bar-stock-low-open-threshold-v1": "0"}).getState().lowOpenNoteThreshold, 0);
});

test("negative saved stock and prices cannot create inflated orders or negative totals", () => {
  const api = loadTestApi({"bar-stock-app-v1": JSON.stringify([{id:"negative",item:"Wine",distributor:"Uncorked",openedCount:-2,openedEquiv:-1,inStorage:-3,par:2,price:-9}])});
  const row = api.getState().inventory[0];
  assert.equal(row.openedCount, 0);
  assert.equal(row.inStorage, 0);
  assert.equal(row.price, 0);
  assert.equal(api.computeNeedToOrder(row), 2);
});

test("removing a duplicate item only removes its selected ID and current weekly decisions", () => {
  const api = loadTestApi();
  api.setState({inventory:[{id:"wrong",item:"Barker espresso",distributor:"Glazers",price:16.50},{id:"right",item:"Barker espresso",distributor:"Uncorked",price:22.99}],weeklyState:{excludedItemIds:["wrong"],includedAdvisoryItemIds:["wrong"],orderQuantityOverrides:{wrong:2}},weeklyLogs:[{weekKey:"2026-05-11",orderedItems:[{item:"Barker espresso",distributor:"Glazers",orderedQuantity:1,unitPrice:16.50}]}]});
  assert.equal(api.removeInventoryItem("wrong", "hammond"), false);
  assert.equal(api.getState().inventory.length, 2);
  assert.equal(api.removeInventoryItem("wrong", "baton-rouge"), true);
  const state = api.getState();
  assert.equal(state.inventory.length, 1);
  assert.equal(state.inventory[0].id, "right");
  assert.equal(state.inventory[0].price, 22.99);
  assert.equal(state.weeklyState.excludedItemIds.length, 0);
  assert.equal(Object.keys(state.weeklyState.orderQuantityOverrides).length, 0);
  assert.equal(state.weeklyLogs[0].orderedItems.length, 1);
});

test("price-only CSV imports preserve stock, par, category and empty distributors", () => {
  const api = loadTestApi();
  api.setState({inventory:[{id:"wine",item:"Wine",distributor:"Uncorked",openedCount:1,openedEquiv:0.5,inStorage:3,par:5,price:9,category:"Wine"}],distributorCatalog:["Uncorked","Empty"]});
  api.importCsvText("distributor,item,price\nUncorked,Wine,12");
  const state = api.getState();
  assert.equal(state.inventory[0].price, 12);
  assert.equal(state.inventory[0].par, 5);
  assert.equal(state.inventory[0].inStorage, 3);
  assert.equal(state.inventory[0].category, "Wine");
  assert.ok(state.distributorCatalog.includes("Empty"));
});

test("repeated new rows in a CSV update the same product instead of duplicating it", () => {
  const api = loadTestApi();
  api.setState({inventory:[]});
  api.importCsvText("distributor,item,price\nUncorked,Wine,9\nUncorked,Wine,12");
  assert.equal(api.getState().inventory.length, 1);
  assert.equal(api.getState().inventory[0].price, 12);
});

test("history older than three calendar months expires even while the app remains open", () => {
  const api = loadTestApi();
  api.setState({weeklyLogs:[{weekKey:"2026-02-16",orderedItems:[]},{weekKey:"2026-02-23",orderedItems:[]}],weeklyState:{activeCycleWeekKey:"2026-05-18",lastProcessedWeekKey:"2026-05-11"}});
  api.syncWeeklyCycle(new Date("2026-05-18T12:00:00-05:00"));
  assert.deepEqual(JSON.parse(JSON.stringify(api.getState().weeklyLogs)).map(l=>l.weekKey), ["2026-02-23"]);
});

test("public supplier cards omit contact data from both locations", () => {
  const storedContacts = JSON.stringify({glazers:{name:"Example Representative",phone:"202-555-0100",username:"example-user",password:"example-password",website:"https://example.invalid"}});
  const api = loadTestApi({
    "bar-stock-distributor-contacts-v1": storedContacts,
    "bar-stock-distributor-contacts-v1-hammond": storedContacts
  });
  for (const location of ["baton-rouge", "hammond"]) {
    api.setActiveLocation(location);
    const heading = api.buildDistributorHeadingMarkup("Glazers");
    assert.match(heading, /No contact information is included in this edition/);
    assert.doesNotMatch(heading, /Example Representative|555-0100|example-user|example-password|example\.invalid|tel:/);
  }
});

test("unrecognized saved prices stay TBD rather than becoming free", () => {
  const api = loadTestApi();
  api.setState({inventory:[{id:"unknown",item:"Unknown price",distributor:"Glazers",price:"TBD",par:2}]});
  assert.equal(api.getState().inventory[0].price, null);
});

test("reopening months later discards expired history without inventing recent orders", () => {
  const api = loadTestApi();
  api.setState({inventory:[{id:"one",item:"Test",distributor:"Glazers",par:2,price:10}],weeklyLogs:[],weeklyState:{activeCycleWeekKey:"2026-06-01",lastProcessedWeekKey:"2026-05-25",excludedItemIds:[],includedAdvisoryItemIds:[],orderQuantityOverrides:{}}});
  api.syncWeeklyCycle(new Date("2026-10-05T12:00:00-05:00"));
  assert.equal(api.getState().weeklyLogs.length,0);
  assert.equal(api.getState().weeklyState.lastProcessedWeekKey,"2026-09-28");
});

test("a missed checkpoint is labeled with its saved cycle rather than a later week", () => {
  const api = loadTestApi();
  api.setState({inventory:[{id:"one",item:"Test",distributor:"Glazers",par:2,price:10}],weeklyLogs:[],weeklyState:{activeCycleWeekKey:"2026-09-14",lastProcessedWeekKey:"2026-09-07",excludedItemIds:[],includedAdvisoryItemIds:[],orderQuantityOverrides:{}}});
  api.syncWeeklyCycle(new Date("2026-10-05T12:00:00-05:00"));
  assert.equal(api.getState().weeklyLogs[0].weekKey,"2026-09-14");
  assert.equal(api.getState().weeklyLogs[0].orderedItems[0].orderedQuantity,2);
});
