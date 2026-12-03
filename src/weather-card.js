import { LitElement, html, css } from "lit";

// Default icon folder: next to this script (works for HACS and manual installs
// when the `icons` folder sits beside weather-card.js). Override with `icons:`.
const DEFAULT_ICON_PATH = new URL("icons/", import.meta.url).href;

const weatherIconsDay = {
  clear: "day",
  "clear-night": "night",
  cloudy: "cloudy",
  fog: "cloudy",
  hail: "rainy-7",
  lightning: "thunder",
  "lightning-rainy": "thunder",
  partlycloudy: "cloudy-day-3",
  pouring: "rainy-6",
  rainy: "rainy-5",
  snowy: "snowy-6",
  "snowy-rainy": "rainy-7",
  sunny: "day",
  windy: "cloudy",
  "windy-variant": "cloudy-day-3",
  exceptional: "thunder",
};

const weatherIconsNight = {
  ...weatherIconsDay,
  clear: "night",
  sunny: "night",
  partlycloudy: "cloudy-night-3",
  "windy-variant": "cloudy-night-3",
};

const FALLBACK_ICON = "cloudy";

const windDirections = [
  "N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE",
  "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW",
];

// WeatherEntityFeature bit flags
const FEATURE = { daily: 1, hourly: 2, twice_daily: 4 };
const FORECAST_TYPES = ["daily", "hourly", "twice_daily"];

window.customCards = window.customCards || [];
window.customCards.push({
  type: "weather-card",
  name: "Weather Card",
  description: "A custom weather card with animated icons.",
  preview: true,
  documentationURL: "https://github.com/BobSleeuw/weather-card",
});

const fireEvent = (node, type, detail, options) => {
  options = options || {};
  detail = detail === null || detail === undefined ? {} : detail;
  const event = new Event(type, {
    bubbles: options.bubbles === undefined ? true : options.bubbles,
    cancelable: Boolean(options.cancelable),
    composed: options.composed === undefined ? true : options.composed,
  });
  event.detail = detail;
  node.dispatchEvent(event);
  return event;
};

const isNil = (v) => v === undefined || v === null || v === "";

class WeatherCard extends LitElement {
  static get properties() {
    return {
      _config: { state: true },
      _forecastEvent: { state: true },
      hass: { attribute: false },
    };
  }

  static getConfigForm() {
    const labels = {
      entity: "Weather entity",
      name: "Name",
      current: "Show current weather",
      details: "Show details",
      forecast: "Show forecast",
      forecast_type: "Forecast type",
      number_of_forecasts: "Number of forecasts",
      hide_precipitation: "Hide precipitation",
      icons: "Custom icon folder URL",
    };
    return {
      schema: [
        {
          name: "entity",
          required: true,
          selector: { entity: { domain: "weather" } },
        },
        { name: "name", selector: { text: {} } },
        { name: "current", default: true, selector: { boolean: {} } },
        { name: "details", default: true, selector: { boolean: {} } },
        { name: "forecast", default: true, selector: { boolean: {} } },
        {
          name: "forecast_type",
          default: "daily",
          selector: {
            select: {
              mode: "dropdown",
              options: [
                { value: "daily", label: "Daily" },
                { value: "hourly", label: "Hourly" },
                { value: "twice_daily", label: "Twice daily" },
              ],
            },
          },
        },
        {
          name: "number_of_forecasts",
          default: 5,
          selector: { number: { min: 1, max: 12, mode: "box" } },
        },
        { name: "hide_precipitation", selector: { boolean: {} } },
        { name: "icons", selector: { text: {} } },
      ],
      computeLabel: (schema) => labels[schema.name] || schema.name,
    };
  }

  static getStubConfig(hass, unusedEntities, allEntities) {
    let entity = (unusedEntities || []).find(
      (eid) => eid.split(".")[0] === "weather"
    );
    if (!entity) {
      entity = (allEntities || []).find(
        (eid) => eid.split(".")[0] === "weather"
      );
    }
    return { entity };
  }

  setConfig(config) {
    if (!config || !config.entity) {
      throw new Error("Please define a weather entity");
    }
    const merged = { ...config };
    // Legacy option: `hourly_forecast: true` predates `forecast_type`.
    if (!merged.forecast_type) {
      merged.forecast_type = merged.hourly_forecast ? "hourly" : "daily";
    }
    if (!FORECAST_TYPES.includes(merged.forecast_type)) {
      merged.forecast_type = "daily";
    }
    this._config = merged;
  }

  // ---- forecast subscription -------------------------------------------

  /** Pick the configured forecast type if the entity supports it, otherwise
   *  the first supported one. Returns undefined when none is supported. */
  _resolveForecastType() {
    if (!this._config || !this.hass) return undefined;
    const stateObj = this.hass.states[this._config.entity];
    if (!stateObj) return undefined;
    const features = stateObj.attributes.supported_features;
    if (typeof features !== "number") return this._config.forecast_type;
    const wanted = this._config.forecast_type;
    if (features & FEATURE[wanted]) return wanted;
    return FORECAST_TYPES.find((t) => features & FEATURE[t]);
  }

  _unsubscribeForecastEvents() {
    const sub = this._subscribed;
    this._subscribed = undefined;
    this._subscribedKey = undefined;
    if (sub) {
      sub.then((unsub) => unsub()).catch(() => {});
    }
  }

  _subscribeForecastEvents() {
    if (
      !this.isConnected ||
      !this.hass ||
      !this._config ||
      this._config.forecast === false
    ) {
      this._unsubscribeForecastEvents();
      return;
    }
    const type = this._resolveForecastType();
    const key = type ? `${this._config.entity}|${type}` : undefined;
    if (key === this._subscribedKey) return;

    this._unsubscribeForecastEvents();
    this._forecastEvent = undefined;
    if (!key) return;

    this._subscribedKey = key;
    const sub = this.hass.connection.subscribeMessage(
      (event) => {
        if (this._subscribedKey === key) this._forecastEvent = event;
      },
      {
        type: "weather/subscribe_forecast",
        forecast_type: type,
        entity_id: this._config.entity,
      }
    );
    this._subscribed = sub;
    sub.catch((err) => {
      // Entity may not support forecasts; fall back to the (legacy) attribute.
      console.warn("weather-card: forecast subscription failed", err);
      if (this._subscribed === sub) {
        this._subscribed = undefined;
        this._subscribedKey = undefined;
      }
    });
  }

  connectedCallback() {
    super.connectedCallback();
    if (this.hasUpdated) this._subscribeForecastEvents();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._unsubscribeForecastEvents();
  }

  shouldUpdate(changedProps) {
    if (changedProps.has("_config") || changedProps.has("_forecastEvent")) {
      return true;
    }
    if (!changedProps.has("hass")) return false;
    const oldHass = changedProps.get("hass");
    if (!oldHass || !this._config) return true;
    const id = this._config.entity;
    return (
      oldHass.states[id] !== this.hass.states[id] ||
      oldHass.states["sun.sun"] !== this.hass.states["sun.sun"] ||
      oldHass.config !== this.hass.config ||
      oldHass.locale !== this.hass.locale ||
      oldHass.language !== this.hass.language
    );
  }

  updated() {
    // Cheap no-op when entity/type are unchanged; re-evaluates when the
    // entity's supported_features first become known.
    this._subscribeForecastEvents();
  }

  // ---- rendering -------------------------------------------------------

  render() {
    if (!this._config || !this.hass) return html``;

    this.numberElements = 0;

    const lang = this.hass.locale?.language || this.hass.language;
    const stateObj = this.hass.states[this._config.entity];

    if (!stateObj) {
      return html`
        <ha-card>
          <div class="not-found">
            Entity not available: ${this._config.entity}
          </div>
        </ha-card>
      `;
    }

    return html`
      <ha-card @click=${this._handleClick}>
        ${this._config.current !== false ? this.renderCurrent(stateObj) : ""}
        ${this._config.details !== false
          ? this.renderDetails(stateObj, lang)
          : ""}
        ${this._config.forecast !== false
          ? this.renderForecast(this._currentForecast(stateObj), lang)
          : ""}
      </ha-card>
    `;
  }

  _currentForecast(stateObj) {
    if (this._forecastEvent && this._forecastEvent.forecast) {
      return this._forecastEvent;
    }
    // Legacy integrations / HA < 2024.3 still expose the attribute.
    return {
      forecast: stateObj.attributes.forecast,
      type: this._config.forecast_type,
    };
  }

  _timeOptions() {
    const fmt = this.hass.locale?.time_format;
    const opts = { hour: "2-digit", minute: "2-digit" };
    if (fmt === "12") opts.hour12 = true;
    else if (fmt === "24") opts.hour12 = false;
    return opts;
  }

  renderCurrent(stateObj) {
    this.numberElements++;
    const temp = stateObj.attributes.temperature;
    const unit = this.getUnit("temperature", stateObj);
    const icon = this.getWeatherIcon(
      String(stateObj.state).toLowerCase(),
      this.hass.states["sun.sun"]
    );

    return html`
      <div class="current ${this.numberElements > 1 ? "spacer" : ""}">
        <span
          class="icon bigger"
          style="background: none, url('${icon}') no-repeat; background-size: contain;"
          >${stateObj.state}</span
        >
        <span class="title">${this._config.name || this._conditionLabel(stateObj)}</span>
        ${isNil(temp)
          ? ""
          : html`<span class="temp-wrap">
              <span class="temp"
                >${unit === "°F" ? Math.round(temp) : temp}</span
              ><span class="tempc">${unit}</span>
            </span>`}
      </div>
    `;
  }

  /** Localised condition text ("Partly cloudy"), used when no `name` is set. */
  _conditionLabel(stateObj) {
    const state = String(stateObj.state);
    if (typeof this.hass.formatEntityState === "function") {
      const text = this.hass.formatEntityState(stateObj);
      if (text) return text;
    }
    const key = `component.weather.entity_component._.state.${state}`;
    const localized = this.hass.localize && this.hass.localize(key);
    if (localized) return localized;
    const text = state.replace(/[-_]/g, " ");
    return text.charAt(0).toUpperCase() + text.slice(1);
  }

  renderDetails(stateObj, lang) {
    const a = stateObj.attributes;
    const sun = this.hass.states["sun.sun"];
    const timeOpts = this._timeOptions();
    const fmtTime = (iso) => {
      const d = new Date(iso);
      return isNaN(d) ? "" : d.toLocaleTimeString(lang, timeOpts);
    };
    const next_rising = sun && fmtTime(sun.attributes.next_rising);
    const next_setting = sun && fmtTime(sun.attributes.next_setting);

    let bearing = a.wind_bearing;
    let direction = "";
    if (typeof bearing === "string" && isNaN(Number(bearing))) {
      direction = bearing; // already a compass string, e.g. "NNE"
    } else if (!isNil(bearing) && !isNaN(Number(bearing))) {
      direction =
        windDirections[Math.floor(((Number(bearing) + 11.25) % 360) / 22.5)];
    }

    this.numberElements++;

    const item = (icon, content) => html`
      <li>
        <ha-icon icon=${icon}></ha-icon>
        ${content}
      </li>
    `;

    return html`
      <ul class="variations ${this.numberElements > 1 ? "spacer" : ""}">
        ${isNil(a.humidity)
          ? ""
          : item(
              "mdi:water-percent",
              html`${a.humidity}<span class="unit"> % </span>`
            )}
        ${isNil(a.wind_speed)
          ? ""
          : item(
              "mdi:weather-windy",
              html`${direction} ${a.wind_speed}<span class="unit">
                  ${this.getUnit("wind_speed", stateObj)}
                </span>`
            )}
        ${isNil(a.pressure)
          ? ""
          : item(
              "mdi:gauge",
              html`${a.pressure}<span class="unit">
                  ${this.getUnit("pressure", stateObj)}
                </span>`
            )}
        ${isNil(a.visibility)
          ? ""
          : item(
              "mdi:weather-fog",
              html`${a.visibility}<span class="unit">
                  ${this.getUnit("visibility", stateObj)}
                </span>`
            )}
        ${next_rising ? item("mdi:weather-sunset-up", next_rising) : ""}
        ${next_setting ? item("mdi:weather-sunset-down", next_setting) : ""}
      </ul>
    `;
  }

  renderForecast(forecast, lang) {
    if (
      !forecast ||
      !Array.isArray(forecast.forecast) ||
      forecast.forecast.length === 0
    ) {
      return html``;
    }

    this.numberElements++;
    const stateObj = this.hass.states[this._config.entity];
    const timeOpts = this._timeOptions();
    const count = Number(this._config.number_of_forecasts) || 5;
    const tempUnit = this.getUnit("temperature", stateObj);
    const precipUnit = this.getUnit("precipitation", stateObj);
    const hidePrecip = this._config.hide_precipitation;

    return html`
      <div class="forecast clear ${this.numberElements > 1 ? "spacer" : ""}">
        ${forecast.forecast.slice(0, count).map((item) => {
          const date = new Date(item.datetime);
          const validDate = !isNaN(date);
          const label = !validDate
            ? ""
            : forecast.type === "hourly"
            ? date.toLocaleTimeString(lang, timeOpts)
            : date.toLocaleDateString(lang, { weekday: "short" });
          const night = item.is_daytime === false;
          return html`
            <div class="day">
              <div class="dayname">${label}</div>
              <i
                class="icon"
                style="background: none, url('${this.getWeatherIcon(
                  String(item.condition || "").toLowerCase(),
                  night ? { state: "below_horizon" } : undefined
                )}') no-repeat; background-size: contain"
              ></i>
              ${isNil(item.temperature)
                ? ""
                : html`<div class="highTemp">
                    ${item.temperature}${tempUnit}
                  </div>`}
              ${isNil(item.templow)
                ? ""
                : html`<div class="lowTemp">${item.templow}${tempUnit}</div>`}
              ${!hidePrecip && !isNil(item.precipitation)
                ? html`<div class="precipitation">
                    ${Math.round(item.precipitation * 10) / 10} ${precipUnit}
                  </div>`
                : ""}
              ${!hidePrecip && !isNil(item.precipitation_probability)
                ? html`<div class="precipitation_probability">
                    ${Math.round(item.precipitation_probability)} %
                  </div>`
                : ""}
            </div>
          `;
        })}
      </div>
    `;
  }

  getWeatherIcon(condition, sun) {
    let base = this._config.icons || DEFAULT_ICON_PATH;
    if (!base.endsWith("/")) base += "/";
    const night = sun && sun.state === "below_horizon";
    const map = night ? weatherIconsNight : weatherIconsDay;
    return `${base}${map[condition] || FALLBACK_ICON}.svg`;
  }

  /** Prefer the units the entity reports; fall back to the HA unit system. */
  getUnit(measure, stateObj) {
    const attrs = (stateObj && stateObj.attributes) || {};
    const system = (this.hass.config && this.hass.config.unit_system) || {};
    const metric = system.length === "km";
    switch (measure) {
      case "temperature":
        return attrs.temperature_unit || system.temperature || "";
      case "wind_speed":
        return attrs.wind_speed_unit || (metric ? "km/h" : "mph");
      case "pressure":
        return attrs.pressure_unit || (metric ? "hPa" : "inHg");
      case "visibility":
        return attrs.visibility_unit || system.length || "";
      case "precipitation":
        return attrs.precipitation_unit || (metric ? "mm" : "in");
      default:
        return system[measure] || "";
    }
  }

  _handleClick() {
    fireEvent(this, "hass-more-info", { entityId: this._config.entity });
  }

  getCardSize() {
    return 3;
  }

  // Sections-view sizing (grid is 12 columns wide).
  getGridOptions() {
    return { columns: 12, min_columns: 6, rows: "auto" };
  }

  static get styles() {
    return css`
      ha-card {
        cursor: pointer;
        margin: auto;
        overflow: hidden;
        padding: 1.3em 1em;
        position: relative;
        box-sizing: border-box;
      }

      .not-found {
        background-color: var(--warning-color);
        padding: 8px;
      }

      .spacer {
        padding-top: 1em;
      }

      .clear {
        clear: both;
      }

      .current {
        display: flex;
        align-items: center;
        gap: 0.5em;
        min-height: 5em;
        padding: 0.5em 0;
      }

      .icon.bigger {
        flex: 0 0 auto;
        width: 6em;
        height: 6em;
        margin: -0.5em 0;
      }

      .title {
        flex: 1 1 auto;
        min-width: 0;
        font-weight: 300;
        font-size: 2.2em;
        color: var(--primary-text-color);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .temp-wrap {
        flex: 0 0 auto;
        margin-left: auto;
        display: flex;
        align-items: flex-start;
        color: var(--primary-text-color);
      }

      .temp {
        font-weight: 300;
        font-size: 3.5em;
        line-height: 1;
      }

      .tempc {
        font-weight: 300;
        font-size: 1.4em;
        margin-left: 0.2em;
      }

      @media (max-width: 460px) {
        .title {
          font-size: 1.6em;
        }
        .temp {
          font-size: 2.6em;
        }
        .tempc {
          font-size: 1em;
        }
      }

      .variations {
        display: flex;
        flex-flow: row wrap;
        justify-content: space-between;
        font-weight: 300;
        color: var(--primary-text-color);
        list-style: none;
        padding: 0 1em;
        margin: 0;
      }

      .variations ha-icon {
        --mdc-icon-size: 22px;
        height: 22px;
        margin-right: 5px;
        color: var(--state-icon-color, var(--secondary-text-color));
      }

      .variations li {
        flex-basis: auto;
        width: 50%;
        line-height: 1.8;
      }

      .variations li:nth-child(2n) {
        text-align: right;
      }

      .variations li:nth-child(2n) ha-icon {
        margin-right: 0;
        margin-left: 8px;
        float: right;
      }

      .unit {
        font-size: 0.8em;
      }

      .forecast {
        width: 100%;
        margin: 0 auto;
        display: flex;
      }

      .day {
        flex: 1;
        display: block;
        text-align: center;
        color: var(--primary-text-color);
        border-right: 0.1em solid var(--divider-color, #d9d9d9);
        line-height: 2;
        box-sizing: border-box;
      }

      .dayname {
        text-transform: uppercase;
      }

      .forecast .day:nth-last-child(1) {
        border-right: none;
      }

      .highTemp {
        font-weight: bold;
      }

      .lowTemp {
        color: var(--secondary-text-color);
      }

      .precipitation,
      .precipitation_probability {
        color: var(--primary-text-color);
        font-weight: 300;
      }

      .icon {
        width: 50px;
        height: 50px;
        margin-right: 5px;
        display: inline-block;
        vertical-align: middle;
        background-size: contain;
        background-position: center center;
        background-repeat: no-repeat;
        text-indent: -9999px;
        overflow: hidden;
      }
    `;
  }
}
const VERSION = "1.3.0";
if (customElements.get("weather-card")) {
  console.warn(
    "weather-card: an element named 'weather-card' is already registered by another resource (probably an old copy). Remove duplicate weather-card resources so v" +
      VERSION +
      " can load."
  );
} else {
  customElements.define("weather-card", WeatherCard);
  console.info(
    "%c WEATHER-CARD %c v" + VERSION + " ",
    "color:white;background:#03a9f4;font-weight:bold",
    "color:#03a9f4;background:white;font-weight:bold"
  );
}
