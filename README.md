# Lovelace animated weather card

Originally created for the old UI, converted to Lovelace by @arsaboo and @ciotlosm, then to Lit by @bramkragten. This fork updates the card for current Home Assistant releases.

This card uses the [animated SVG weather icons by amCharts](https://www.amcharts.com/free-animated-svg-weather-icons/).

![Weather Card](weather-card.gif)

## Installation

### HACS (custom repository)

1. HACS → ⋮ → **Custom repositories** → add `https://github.com/BobSleeuw/weather-card` with type **Dashboard** (called *Lovelace* in older HACS versions).
2. Install **Weather Card**, then reload your browser (hard refresh).

HACS adds the resource for you. If it doesn't, add `/hacsfiles/weather-card/weather-card.js` as a **JavaScript module** under Settings → Dashboards → ⋮ → Resources.

### Manual

1. Copy `dist/weather-card.js` **and the whole `dist/icons` folder** from this repo to `/config/www/weather-card/` so you end up with:
   ```
   /config/www/weather-card/weather-card.js
   /config/www/weather-card/icons/*.svg
   ```
2. Add a resource: URL `/local/weather-card/weather-card.js`, type **JavaScript module**.
3. Hard refresh the browser (Ctrl+F5) or clear the app cache. Appending `?v=2` to the URL forces a reload.

The icons are loaded from the `icons` folder next to `weather-card.js`. Use the `icons:` option to point somewhere else.

## Configuration

Use the visual editor, or YAML:

```yaml
type: custom:weather-card
entity: weather.home
name: Optional name
```

| Option                | Default | Description                                                              |
| --------------------- | ------- | ------------------------------------------------------------------------ |
| `entity`              |         | **Required.** A `weather.*` entity                                       |
| `name`                |         | Title next to the icon. Defaults to the current condition (e.g. "Cloudy") |
| `current`             | `true`  | Show icon, name and temperature                                          |
| `details`             | `true`  | Show humidity, wind, pressure, visibility and sun times                  |
| `forecast`            | `true`  | Show the forecast row                                                    |
| `forecast_type`       | `daily` | `daily`, `hourly` or `twice_daily`. Falls back to a type the entity supports |
| `number_of_forecasts` | `5`     | How many forecast entries to show                                        |
| `hide_precipitation`  | `false` | Hide precipitation amount and probability                                |
| `icons`               |         | URL of a custom icon folder, e.g. `/local/weather-card/icons/`           |
| `hourly_forecast`     |         | Legacy; `true` is the same as `forecast_type: hourly`                    |

Sunrise and sunset need the `sun` integration (enabled by default).

Units are taken from the weather entity itself, so unit overrides in the entity settings are respected.

## Development

Source is in `src/weather-card.js`; `dist/weather-card.js` is the bundled build (Lit included) that HA loads.

```
npm install
npm run build
npm run serve   # mock-data test page at http://localhost:8123/test/
```
