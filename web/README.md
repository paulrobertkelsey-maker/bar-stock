# Bar Stock App

Local single-user inventory and reorder tool for your bar.

## Open The App

1. Launch the standalone app from the GitHub release or a local build.
2. Or open `index.html` in this folder in your browser.
3. Use top tabs:
   - `Inventory` for stock, par, and price edits.
   - `Who To Call` for this week’s order decisions.
   - `Insights` for history and reorder trends.
4. Use `Remove` in the Inventory table to delete an item from your list.

## How Ordering Is Calculated

- `counted_opened_for_par = max(opened_count, opened_equiv)`
- `total_for_par = counted_opened_for_par + in_storage`
- `need_to_order = ceil(max(par - total_for_par, 0))`
- `line_total = need_to_order * price`

`TBD` prices are tracked and shown in reorder output as unknown totals.

When par is fulfilled but `opened_equiv` is below `0.6`, the `Who To Call` page shows a note next to that item row.

## Weekly Ordering Cycle

- The app treats every Monday at `11:00 PM` (local device time) as the weekly order cutoff.
- At that cutoff:
  - items still on the active order list are logged as ordered
  - items marked `Decide not to order` are not logged
  - excluded items are then restored automatically for the next week
- No manual `New Week` button is needed.
- The app stores enough weekly metadata to avoid logging the same Monday twice, even if you reopen the app multiple times after the cutoff.

## Decide Not To Order

- In `Who To Call`, active order rows include a `Decide not to order` button.
- Clicking it moves that product into an `Excluded This Week` section under the same distributor.
- Excluded items stay visible, but they are removed from current order totals and this week’s order log.
- Use `Put back on order` before Monday `11:00 PM` to reverse the decision.

Supplier Info panels in the public edition contain no contact details.

## Insights Page

- `Insights` is a separate page from the main stock/order workflow.
- It shows:
  - totals ordered by product across the past three calendar months
  - recent weekly order history
  - simple `Popular` and `Unpopular` rankings based on logged order quantity and frequency

## Local Storage

The app keeps using browser-side storage on this computer:

- Active location: `bar-stock-active-location-v1`
- Baton Rouge inventory: `bar-stock-app-v1`
- Baton Rouge weekly cycle state: `bar-stock-app-weekly-state-v1`
- Baton Rouge order log history: `bar-stock-app-order-log-v1`
- Baton Rouge distributor catalog: `bar-stock-distributor-catalog-v1`
- Hammond inventory: `bar-stock-app-v1-hammond`
- Hammond weekly cycle state: `bar-stock-app-weekly-state-v1-hammond`
- Hammond order log history: `bar-stock-app-order-log-v1-hammond`
- Hammond distributor catalog: `bar-stock-distributor-catalog-v1-hammond`

## Standalone App Build Files

- Swift source: `../macos/main.swift`
- Build script: `../macos/build.sh`
- Pixel icon source generator: `../macos/generate_icon.swift`
- Built icon: `../macos/AppIcon.icns`

Run `../macos/build.sh` after web changes to rebuild the desktop app in `../macos/build/`.

## Bulk Update Workflow

1. Fill `inventory-template.csv`.
2. In the app header, click `Import CSV`.
3. The app updates rows by matching `distributor + item`.
4. If a CSV row has a new item, it gets added automatically.

## CSV Columns

Required:

- `distributor`
- `item`

Optional:

- `opened_count`
- `opened_equiv`
- `in_storage`
- `par`
- `price` (use `TBD` or blank if unknown)
