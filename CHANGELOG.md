## 1.3.1

- Title defaults to the localised current condition when `name` is not set

## 1.3.0

- Bundle Lit instead of borrowing it from Home Assistant internals (fixes the card failing to load)
- `hourly_forecast: true` works again; added `twice_daily` forecasts
- Forecast subscription checks the entity's supported forecast types and handles errors
- Use the units reported by the weather entity
- No more crashes or "undefined" for missing attributes or unknown conditions
- Sections-view sizing (`getGridOptions`) and a flexbox header layout
- Respect the user's 12/24 hour setting for times
- Editor: labels and the `icons` / `hide_precipitation` options
- Icons are loaded from the folder next to the script by default
- Added `hacs.json`

## 1.2.0

- Added UI editor
- Hide forecast when not available

## 1.1.0

- Added sun rise and set times
- Added option for `name`
- Some styling tweaks

## 1.0.1

- Added state `clear-night` @AVirtualL
- Fixes for RTL @AVirtualL
- Used local Lit @iantrich
- Use hosted icons, option to use local icons with `icons:`
