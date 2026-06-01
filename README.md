# Bar Stock App

Single-user bar inventory and reorder tool for macOS and the browser.

Created by Paul Kelsey.

## What It Does

- Tracks stock, par, and price by distributor.
- Builds a weekly call list for items that need reorder attention.
- Keeps local order history and simple insights in browser-side storage.
- Supports CSV import for bulk inventory updates.
- Includes a native macOS wrapper around the bundled web app.

## Run In A Browser

Open `web/index.html` in a browser.

## Build The macOS App

```bash
./macos/build.sh
```

The build script compiles the Swift wrapper and installs `Bar Stock App.app` to `/Applications` and the current user's Desktop.

## Test

```bash
node --test web/script.test.js
```

## Data Storage

The app stores inventory and order history locally in browser storage on the device where it runs. It does not include a backend, login system, API keys, or cloud sync.
