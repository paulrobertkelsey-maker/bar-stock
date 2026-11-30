# Bar Stock App

Local bar inventory and reorder tool for macOS and the browser.

Created by Paul Kelsey.

## Features

- Track inventory, par levels, and order prices for two locations.
- Review reorder suggestions, adjust quantities, and manage low-open advisories.
- See up to three calendar months of local order history and trends.
- Import inventory from CSV and open the in-app Read Me for help.

The public edition starts with sample inventory. Supplier Info panels contain no contact details. Inventory edits and order history stay in local storage on your device.

## Run in a browser

Open `web/index.html` in a browser. See [the web app guide](web/README.md) for the ordering workflow and CSV format.

## Run on macOS

Download the macOS ZIP from [GitHub Releases](https://github.com/paulrobertkelsey-maker/bar-stock/releases), extract it, and open Bar Stock App.

To build a universal app locally with Xcode selected as the developer directory, run:

```sh
./macos/build.sh
```

The build is saved to `macos/build/Bar Stock App.app`.

## Test

```sh
node --test web/script.test.js
```
