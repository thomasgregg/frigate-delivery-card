const de = {
  appearance: "Darstellung",
  fitModeLabel: "Videoanpassung",
  fitContain: "Gesamtes Video einpassen",
  fitCover: "Zuschneiden und ausfüllen",
  fitModeHelp: "Einpassen kann schwarze Balken anzeigen; Ausfüllen schneidet die Ränder ab.",
  advanced: "Erweitert",
  all: "Alle",
  backToImage: "Zurück zum Bild",
  cameraHelp: "Wie in der Frigate-Konfiguration benannt",
  cameraLabel: "Frigate-Kameraname (wie in der Frigate-Konfiguration)",
  clipsLabel: "Schaltfläche zur Clip-Wiedergabe (erfordert Frigate-Aufzeichnungen und Medienbrowser)",
  clipUnavailable: "Home Assistant konnte diesen Clip nicht öffnen. Prüfe Medien → Frigate → Clips.",
  viewerUnavailable: "Home Assistant konnte die Medienansicht nicht laden.",
  customCardDescription: "Frigate-Ereignisschnappschüsse, nach sub_label (Zustelldienste, Gesichter, Kennzeichen) gefiltert, mit Diashow, Zeitleiste, Filterchips und Clip-Wiedergabe.",
  eventSnapshot: "Ereignis-Schnappschuss: {company}",
  eventThumbnail: "Ereignis-Vorschaubild: {company}",
  extraCategories: "Zusätzliche Ereigniskategorien (SONSTIGE & PERSON)",
  enlarge: "Bild vergrößern",
  hoursLabel: "Rückblick (Stunden, nur gleitendes Zeitfenster)",
  instanceIdLabel: "Frigate-Instanz-ID",
  labelsHelp: "Schränkt die Hauptabfrage ein; anders als PERSON wird keine separate Kategorie hinzugefügt",
  labelsLabel: "Objekt-Labels (Hauptabfrage)",
  legacyCardDescription: "Früherer Elementname der Frigate Delivery Card – dieselbe Karte, für alte Konfigurationen beibehalten.",
  legacyCardName: "Frigate Delivery Card (früherer Name)",
  limitLabel: "Maximale Ereignisanzahl",
  missingCameraError: "Frigate Delivery Card: Bitte 'camera' (oder 'cameras') festlegen.",
  nextEvent: "Nächstes Ereignis",
  noMatchingLastHour: "Keine passenden Ereignisse in der letzten Stunde.",
  noMatchingLastHours: "Keine passenden Ereignisse in den letzten {hours} Stunden.",
  noMatchingToday: "Heute keine passenden Ereignisse.",
  otherCategory: "Sonstige",
  periodHours: "Gleitendes Zeitfenster (letzte N Stunden)",
  periodLabel: "Zeitraum",
  periodToday: "Heute (seit Mitternacht in der Zeitzone deines Profils)",
  personCategory: "Person",
  personsLabel: "PERSON: alle Personenereignisse anzeigen",
  playClip: "Clip abspielen",
  previousEvent: "Vorheriges Ereignis",
  queryFailed: "Frigate-Abfrage fehlgeschlagen",
  refreshLabel: "Aktualisieren alle (s)",
  reel: "Reel (Diashow + Vorschaubildleiste)",
  showAllLabel: "Filterchip ALLE anzeigen",
  slideshowLabel: "Diashow-Intervall (s, 0 = aus)",
  sortLabel: "Sortierreihenfolge",
  sortNewest: "Neueste zuerst",
  sortOldest: "Älteste zuerst",
  subLabelsHelp: "Zustelldienste auswählen oder eigene Werte eingeben – leer lassen, um die sub_label-Filterung zu deaktivieren",
  subLabelsLabel: "Zustelldienste / Sub-Labels",
  timeline: "Zeitleiste (farbige Zeitmarken + Diashow)",
  timeRange: "Zeitraum",
  unrecognizedLabel: "SONSTIGE: Fahrzeugstopps ohne erkanntes Zustellerlogo anzeigen",
  unrecognizedMinDurationLabel: "SONSTIGE: Mindestdauer des Stopps (s)",
  viewLabel: "Ansicht",
  viewPlayback: "Ansicht & Wiedergabe",
  yesterday: "gestern",
  zonesHelp: "Optional, Frigate-Zonennamen eingeben, z. B. mailbox",
  zonesLabel: "Zonen"
};
const en = {
  appearance: "Appearance",
  fitModeLabel: "Video fit",
  fitContain: "Fit entire video",
  fitCover: "Crop to fill",
  fitModeHelp: "Fit entire video may leave black bars. Crop to fill crops the edges.",
  advanced: "Advanced",
  all: "All",
  backToImage: "Back to image",
  cameraHelp: "As named in your Frigate configuration",
  cameraLabel: "Frigate camera name (as in Frigate configuration)",
  clipsLabel: "Clip playback button (requires Frigate recordings and Media Browser)",
  clipUnavailable: "Home Assistant couldn’t open this clip. Check Media → Frigate → Clips.",
  viewerUnavailable: "Home Assistant couldn’t load the media viewer.",
  customCardDescription: "Frigate event snapshots filtered by sub_label (delivery companies, faces, plates) with slideshow, timeline, filter chips and clip playback.",
  eventSnapshot: "{company} event snapshot",
  eventThumbnail: "{company} event thumbnail",
  extraCategories: "Additional event categories (OTHER & PERSON)",
  enlarge: "Enlarge image",
  hoursLabel: "Look back (hours, rolling window only)",
  instanceIdLabel: "Frigate instance id",
  labelsHelp: "Restricts the main query; unlike PERSON, it does not add a separate category",
  labelsLabel: "Object labels (main query)",
  legacyCardDescription: "Legacy element name of the Frigate Delivery Card - same card, kept for old configurations.",
  legacyCardName: "Frigate Delivery Card (legacy name)",
  limitLabel: "Max events",
  missingCameraError: "Frigate Delivery Card: please set 'camera' (or 'cameras').",
  nextEvent: "Next event",
  noMatchingLastHour: "No matching events in the last hour.",
  noMatchingLastHours: "No matching events in the last {hours} hours.",
  noMatchingToday: "No matching events today.",
  otherCategory: "Other",
  periodHours: "Rolling window (look back N hours)",
  periodLabel: "Time range",
  periodToday: "Today (since midnight in your profile time zone)",
  personCategory: "Person",
  personsLabel: "PERSON: show all person events",
  playClip: "Play clip",
  previousEvent: "Previous event",
  queryFailed: "Frigate query failed",
  refreshLabel: "Refresh every (s)",
  reel: "Reel (slideshow + thumbnail strip)",
  showAllLabel: "Show the ALL filter chip",
  slideshowLabel: "Slideshow interval (s, 0 = off)",
  sortLabel: "Sort order",
  sortNewest: "Newest first",
  sortOldest: "Oldest first",
  subLabelsHelp: "Pick couriers or type custom values - leave empty to disable sub_label filtering",
  subLabelsLabel: "Couriers / sub labels",
  timeline: "Timeline (brand-colored time pills + slideshow)",
  timeRange: "Time range",
  unrecognizedLabel: "OTHER: show vehicle stops without a courier logo",
  unrecognizedMinDurationLabel: "OTHER: minimum stop duration (s)",
  viewLabel: "View",
  viewPlayback: "View & playback",
  yesterday: "yesterday",
  zonesHelp: "Optional, type your Frigate zone names, e.g. mailbox",
  zonesLabel: "Zones"
};
const translations = { de, en };
function resolveLanguage(language) {
  const detected = language?.trim() || (typeof document !== "undefined" ? document.documentElement.lang : "") || (typeof navigator !== "undefined" ? navigator.language : "") || "en";
  try {
    return Intl.getCanonicalLocales(detected)[0] ?? "en";
  } catch {
    return "en";
  }
}
function resolveLocale(language) {
  const detected = resolveLanguage(language).toLowerCase();
  if (detected in translations) return detected;
  const base = detected.split("-")[0] ?? "en";
  return base in translations ? base : "en";
}
function getTranslations(language) {
  return translations[resolveLocale(language)];
}
function localize(key, language, replacements = {}) {
  const catalog = translations[resolveLocale(language)];
  const template = catalog[key] ?? en[key] ?? key;
  return Object.entries(replacements).reduce(
    (value, [name, replacement]) => value.replaceAll(`{${name}}`, String(replacement)),
    template
  );
}
const FDC_VERSION = "1.30.1-beta.3";
const FDC_COLORS = {
  dhl: { bg: "#FFCC00", fg: "#D40511" },
  dpd: { bg: "#DC0032", fg: "#FFFFFF" },
  gls: { bg: "#061AB1", fg: "#FFD100" },
  ups: { bg: "#351C15", fg: "#FFB500" },
  amazon: { bg: "#232F3E", fg: "#FF9900" },
  hermes: { bg: "#0091DF", fg: "#FFFFFF" },
  fedex: { bg: "#4D148C", fg: "#FF6600" },
  usps: { bg: "#333366", fg: "#FFFFFF" },
  postnl: { bg: "#FF6200", fg: "#001A70" },
  postnord: { bg: "#00A0D6", fg: "#FFFFFF" },
  royal_mail: { bg: "#DA202A", fg: "#FFDD00" },
  an_post: { bg: "#00594C", fg: "#FFFFFF" },
  canada_post: { bg: "#E31837", fg: "#FFFFFF" },
  purolator: { bg: "#003087", fg: "#FFFFFF" },
  nzpost: { bg: "#E4002B", fg: "#FFFFFF" },
  person: { bg: "var(--teal-color,#00897B)", fg: "var(--text-primary-color,#fff)" },
  other: { bg: "var(--blue-grey-color,#607D8B)", fg: "var(--text-primary-color,#fff)" }
};
const companyColors = (co) => Object.hasOwn(FDC_COLORS, co) ? FDC_COLORS[co] : void 0;
const fdcLanguage = (hass, internationalization) => resolveLanguage(
  internationalization?.locale?.language ?? internationalization?.language ?? hass?.locale?.language ?? hass?.language
);
const HA_ACTIONS = {
  previousEvent: "ui.common.previous",
  nextEvent: "ui.common.next",
  playClip: "ui.components.media-browser.play",
  enlarge: "ui.common.expand",
  backToImage: "ui.common.back"
};
function dayWindow(now, timeZone) {
  const calendar = new Intl.DateTimeFormat("en-US", { timeZone });
  const today = calendar.format(now);
  const boundary = (direction) => {
    let inside = Math.floor(now / 1e3);
    let outside = inside + direction * 36 * 3600;
    while (Math.abs(outside - inside) > 1) {
      const mid = Math.floor((inside + outside) / 2);
      if (calendar.format(mid * 1e3) === today) inside = mid;
      else outside = mid;
    }
    return (direction < 0 ? inside : outside) * 1e3;
  };
  const start = boundary(-1);
  return { start, next: boundary(1), calendar, yesterday: calendar.format(start - 1), timeZone };
}
const escapeHtml = (value) => String(value ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
const FDC_SCHEMA = (copy) => [
  { name: "camera", required: true, selector: { text: {} } },
  {
    name: "sub_labels",
    selector: {
      select: {
        multiple: true,
        custom_value: true,
        options: [
          // every courier logo the current Frigate+ model supports (hermes is
          // still only a candidate label - type it manually if you need it)
          "dhl",
          "dpd",
          "gls",
          "ups",
          "amazon",
          "fedex",
          "usps",
          "postnl",
          "postnord",
          "royal_mail",
          "an_post",
          "canada_post",
          "purolator",
          "nzpost"
        ]
      }
    }
  },
  {
    name: "",
    type: "expandable",
    title: copy.viewPlayback,
    icon: "mdi:palette-outline",
    schema: [
      {
        name: "view",
        required: true,
        selector: {
          select: {
            mode: "dropdown",
            options: [
              { value: "reel", label: copy.reel },
              { value: "timeline", label: copy.timeline }
            ]
          }
        }
      },
      {
        name: "sort",
        required: true,
        selector: {
          select: {
            mode: "dropdown",
            options: [
              { value: "newest", label: copy.sortNewest },
              { value: "oldest", label: copy.sortOldest }
            ]
          }
        }
      },
      { name: "show_all", selector: { boolean: {} } },
      { name: "clips", selector: { boolean: {} } },
      {
        type: "grid",
        name: "",
        schema: [
          { name: "slideshow", selector: { number: { min: 0, max: 60, mode: "box" } } },
          { name: "refresh", selector: { number: { min: 10, max: 3600, mode: "box" } } }
        ]
      }
    ]
  },
  {
    name: "",
    type: "expandable",
    title: copy.appearance,
    icon: "mdi:palette-outline",
    schema: [
      {
        name: "fit_mode",
        required: true,
        selector: {
          select: {
            mode: "dropdown",
            options: [
              { value: "contain", label: copy.fitContain },
              { value: "cover", label: copy.fitCover }
            ]
          }
        }
      }
    ]
  },
  {
    name: "",
    type: "expandable",
    title: copy.timeRange,
    icon: "mdi:clock-outline",
    schema: [
      {
        name: "period",
        required: true,
        selector: {
          select: {
            mode: "dropdown",
            options: [
              { value: "hours", label: copy.periodHours },
              { value: "today", label: copy.periodToday }
            ]
          }
        }
      },
      {
        type: "grid",
        name: "",
        schema: [
          { name: "hours", selector: { number: { min: 1, max: 720, mode: "box" } } },
          { name: "limit", selector: { number: { min: 1, max: 500, mode: "box" } } }
        ]
      }
    ]
  },
  {
    name: "",
    type: "expandable",
    title: copy.extraCategories,
    icon: "mdi:shape-plus",
    schema: [
      { name: "unrecognized", selector: { boolean: {} } },
      { name: "unrecognized_min_duration", selector: { number: { min: 5, max: 600, mode: "box" } } },
      { name: "persons", selector: { boolean: {} } }
    ]
  },
  {
    name: "",
    type: "expandable",
    title: copy.advanced,
    icon: "mdi:tune",
    schema: [
      {
        name: "labels",
        selector: {
          select: { multiple: true, custom_value: true, options: ["person", "car", "package", "bicycle", "motorcycle"] }
        }
      },
      {
        name: "zones",
        selector: { select: { multiple: true, custom_value: true, options: [] } }
      },
      { name: "instance_id", selector: { text: {} } }
    ]
  }
];
const FDC_HELPERS = (copy) => ({
  sub_labels: copy.subLabelsHelp,
  labels: copy.labelsHelp,
  zones: copy.zonesHelp,
  camera: copy.cameraHelp,
  fit_mode: copy.fitModeHelp
});
const FDC_LABELS = (copy) => ({
  camera: copy.cameraLabel,
  sub_labels: copy.subLabelsLabel,
  view: copy.viewLabel,
  sort: copy.sortLabel,
  show_all: copy.showAllLabel,
  clips: copy.clipsLabel,
  fit_mode: copy.fitModeLabel,
  slideshow: copy.slideshowLabel,
  refresh: copy.refreshLabel,
  period: copy.periodLabel,
  hours: copy.hoursLabel,
  limit: copy.limitLabel,
  unrecognized: copy.unrecognizedLabel,
  unrecognized_min_duration: copy.unrecognizedMinDurationLabel,
  persons: copy.personsLabel,
  labels: copy.labelsLabel,
  zones: copy.zonesLabel,
  instance_id: copy.instanceIdLabel
});
class FrigateDeliveryCardEditor extends HTMLElement {
  connectedCallback() {
    if (!this._languageObserver && typeof MutationObserver !== "undefined") {
      this._languageObserver = new MutationObserver(() => {
        if (!this._internationalization) this._render();
      });
      this._languageObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["lang"]
      });
    }
    if (!this._unsubscribeInternationalization) {
      const event = new CustomEvent("context-request", {
        bubbles: true,
        composed: true,
        cancelable: true
      });
      event.context = "hassInternationalization";
      event.subscribe = true;
      event.callback = (internationalization, unsubscribe) => {
        const previousLanguage = this._language();
        this._internationalization = internationalization;
        this._unsubscribeInternationalization = unsubscribe;
        if (this._language() !== previousLanguage) this._render();
      };
      this.dispatchEvent(event);
    }
  }
  disconnectedCallback() {
    if (this._unsubscribeInternationalization) this._unsubscribeInternationalization();
    this._unsubscribeInternationalization = null;
    if (this._languageObserver) this._languageObserver.disconnect();
    this._languageObserver = null;
  }
  _language() {
    return fdcLanguage(this._hass, this._internationalization);
  }
  setConfig(config) {
    this._config = config || {};
    this._render();
  }
  set hass(h) {
    const previousLanguage = this._language();
    this._hass = h;
    if (this._form) this._form.hass = h;
    if (this._language() !== previousLanguage) this._render();
  }
  _render() {
    const copy = getTranslations(this._language());
    const labels = FDC_LABELS(copy);
    const helpers = FDC_HELPERS(copy);
    if (!this._form) {
      this.style.display = "block";
      this.style.padding = "0 var(--ha-space-1,4px) var(--ha-space-1,4px)";
      this._form = document.createElement("ha-form");
      this._form.addEventListener("value-changed", (ev) => {
        const cfg = { ...this._config, ...ev.detail.value };
        this._config = cfg;
        this.dispatchEvent(
          new CustomEvent("config-changed", { detail: { config: cfg }, bubbles: true, composed: true })
        );
      });
      this.appendChild(this._form);
    }
    this._form.computeLabel = (s) => labels[s.name] || s.name;
    this._form.computeHelper = (s) => helpers[s.name];
    this._form.hass = this._hass;
    this._form.data = {
      view: "reel",
      sort: "newest",
      clips: true,
      fit_mode: "contain",
      show_all: true,
      unrecognized: false,
      unrecognized_min_duration: 30,
      persons: false,
      period: "hours",
      hours: 24,
      slideshow: 6,
      limit: 100,
      refresh: 120,
      instance_id: "frigate",
      sub_labels: ["dhl", "dpd", "gls", "ups", "amazon", "fedex", "usps", "postnl", "postnord", "royal_mail", "an_post", "canada_post", "purolator", "nzpost"],
      ...this._config
    };
    this._form.schema = FDC_SCHEMA(copy);
  }
}
customElements.define("frigate-delivery-card-editor", FrigateDeliveryCardEditor);
class FrigateDeliveryCard extends HTMLElement {
  static getConfigElement() {
    return document.createElement("frigate-delivery-card-editor");
  }
  static getStubConfig() {
    return {
      camera: "entrance",
      sub_labels: ["dhl", "dpd", "gls", "ups", "amazon", "fedex", "usps", "postnl", "postnord", "royal_mail", "an_post", "canada_post", "purolator", "nzpost"],
      hours: 24
    };
  }
  setConfig(cfg) {
    if (!cfg.camera && !cfg.cameras) {
      throw new Error(localize("missingCameraError", this._language()));
    }
    const previousCfg = this._cfg;
    this._cfg = Object.assign(
      {
        instance_id: "frigate",
        camera: null,
        cameras: null,
        labels: null,
        // optional: e.g. ["person"]
        sub_labels: ["dhl", "dpd", "gls", "ups", "amazon", "fedex", "usps", "postnl", "postnord", "royal_mail", "an_post", "canada_post", "purolator", "nzpost"],
        zones: null,
        // optional: e.g. ["mailbox"]
        view: "reel",
        // "reel" | "timeline"
        sort: "newest",
        // "newest" | "oldest"
        fit_mode: "contain",
        // "contain" | "cover" for recording playback
        clips: true,
        // show the clip playback button (requires record enabled in Frigate)
        show_all: true,
        // show the ALL filter chip (total count + one-tap filter reset)
        unrecognized: false,
        // also show long vehicle stops without a courier logo
        unrecognized_min_duration: 30,
        // seconds a vehicle must stay to count as a stop
        persons: false,
        // also show every person event as a PERSON category
        period: "hours",
        // "hours" = rolling window | "today" = since local midnight
        hours: 24,
        // only used when period === "hours"
        limit: 100,
        slideshow: 6,
        // seconds; 0 disables auto-advance
        refresh: 120
        // seconds between refetches
      },
      cfg
    );
    for (const k of ["sub_labels", "labels", "zones"]) {
      if (Array.isArray(this._cfg[k])) {
        this._cfg[k] = this._cfg[k].map((v) => String(v).trim()).filter((v) => v);
        if (!this._cfg[k].length && k !== "sub_labels") this._cfg[k] = null;
      }
    }
    if (!["reel", "timeline"].includes(this._cfg.view)) this._cfg.view = "reel";
    if (!["newest", "oldest"].includes(this._cfg.sort)) this._cfg.sort = "newest";
    if (!["contain", "cover"].includes(this._cfg.fit_mode)) this._cfg.fit_mode = "contain";
    this._cfg.clips = this._cfg.clips !== false;
    const withoutGridOptions = (config) => {
      const comparable = { ...config };
      delete comparable.grid_options;
      return JSON.stringify(comparable);
    };
    const sizingOnly = previousCfg && withoutGridOptions(previousCfg) === withoutGridOptions(this._cfg);
    if (!sizingOnly) {
      this._resetStripBrowsing();
      this._clearSnapshotGesture();
      this._events = [];
      this._loaded = false;
      this._idx = 0;
      this._filter = null;
      this._hover = false;
      this._closeViewer();
      if (this._booted) this._fetch();
    }
    if (this.shadowRoot) {
      const card = this.shadowRoot.querySelector("ha-card");
      if (card) card.classList.toggle("fixed-height", this._hasFixedGridRows());
      this._scheduleResizeCheck();
    }
  }
  getGridOptions() {
    const timeline = this._cfg?.view === "timeline";
    return {
      columns: 12,
      min_columns: 6,
      rows: "auto",
      min_rows: timeline ? 3 : 4
    };
  }
  getCardSize() {
    const height = this.shadowRoot?.querySelector("ha-card")?.getBoundingClientRect().height;
    return height > 0 ? Math.max(1, Math.ceil(height / 50)) : 6;
  }
  connectedCallback() {
    this._stripPointerEnd ??= (event) => {
      if (event.type === "blur" && this._snapshotGesture) this._finishSnapshotGesture();
      if (this._stripPointer === null || event.type !== "blur" && this._stripPointer !== event.pointerId) return;
      this._stripPointer = null;
      this._scheduleStripIdle();
    };
    window.addEventListener("pointerup", this._stripPointerEnd, true);
    window.addEventListener("pointercancel", this._stripPointerEnd, true);
    window.addEventListener("blur", this._stripPointerEnd);
    if (!this._languageObserver && typeof MutationObserver !== "undefined") {
      this._languageObserver = new MutationObserver(() => {
        if (!this._internationalization && this._hass) this._syncLocale();
      });
      this._languageObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["lang"]
      });
    }
    if (!this._unsubscribeInternationalization) {
      const event = new CustomEvent("context-request", {
        bubbles: true,
        composed: true,
        cancelable: true
      });
      event.context = "hassInternationalization";
      event.subscribe = true;
      event.callback = (internationalization, unsubscribe) => {
        this._internationalization = internationalization;
        this._unsubscribeInternationalization = unsubscribe;
        if (this._hass) this._syncLocale();
      };
      this.dispatchEvent(event);
    }
    if (this.shadowRoot) this._startResizeObserver();
  }
  set hass(h) {
    const previous = this._hass;
    this._hass = h;
    if (!this.shadowRoot) this._build();
    if (!previous || previous.locale !== h.locale || previous.language !== h.language || previous.config?.time_zone !== h.config?.time_zone) this._syncLocale();
    if (!this._booted) {
      this._booted = true;
      this._fetch();
      this._poll = setInterval(() => this._fetch(), this._cfg.refresh * 1e3);
      this._scheduleMidnight();
      this._startShow();
    }
  }
  disconnectedCallback() {
    window.removeEventListener("pointerup", this._stripPointerEnd, true);
    window.removeEventListener("pointercancel", this._stripPointerEnd, true);
    window.removeEventListener("blur", this._stripPointerEnd);
    this._resetStripBrowsing();
    this._clearSnapshotGesture();
    this._stripProgrammaticScroll = null;
    this._pendingFetch = null;
    if (this._poll) clearInterval(this._poll);
    if (this._mid) clearTimeout(this._mid);
    this._stopShow();
    this._closeViewer();
    this.shadowRoot?.querySelector("#stage[data-clip]")?.remove();
    this._poll = null;
    this._mid = null;
    this._booted = false;
    if (this._resizeObserver) this._resizeObserver.disconnect();
    this._resizeObserver = null;
    if (this._resizeFrame) cancelAnimationFrame(this._resizeFrame);
    this._resizeFrame = null;
    if (this._unsubscribeInternationalization) this._unsubscribeInternationalization();
    this._unsubscribeInternationalization = null;
    if (this._languageObserver) this._languageObserver.disconnect();
    this._languageObserver = null;
  }
  _language() {
    return fdcLanguage(this._hass, this._internationalization);
  }
  _syncLocale() {
    const locale = this._internationalization?.locale ?? this._hass.locale ?? {};
    const timeZone = locale.time_zone === "local" ? void 0 : this._hass.config?.time_zone;
    const language = this._language();
    const key = [language, locale.time_format, locale.date_format, timeZone].join("|");
    if (this._localeKey === key) return;
    this._localeKey = key;
    const changedZone = timeZone !== this._timeZone;
    this._timeZone = timeZone;
    const hour12 = locale.time_format === "12" || locale.time_format !== "24" && new Intl.DateTimeFormat(locale.time_format === "system" ? void 0 : language, { hour: "numeric" }).resolvedOptions().hour12;
    this._clock = new Intl.DateTimeFormat(language, {
      hour: "numeric",
      minute: "2-digit",
      hourCycle: hour12 ? "h12" : "h23",
      timeZone
    });
    this._datePreference = locale.date_format;
    this._date = new Intl.DateTimeFormat(locale.date_format === "system" ? void 0 : language, {
      day: "numeric",
      month: "numeric",
      year: "numeric",
      timeZone
    });
    if (changedZone && this._booted && this._cfg.period === "today") {
      this._scheduleMidnight();
      this._fetch();
    }
    if (this._loaded) this._render();
  }
  _day() {
    const now = Date.now();
    const day = this._dayWindow;
    if (!day || day.timeZone !== this._timeZone || now < day.start || now >= day.next)
      this._dayWindow = dayWindow(now, this._timeZone);
    return this._dayWindow;
  }
  _t(key, replacements) {
    const haKey = HA_ACTIONS[key];
    if (haKey) {
      const label = this._hass?.localize?.(haKey);
      if (label && label !== haKey) return label;
    }
    return localize(key, this._language(), replacements);
  }
  _companyLabel({ co, label }) {
    if (co === "person") return this._t("personCategory");
    if (co === "other") return this._t("otherCategory");
    return label;
  }
  _hasFixedGridRows() {
    const rows = this._cfg?.grid_options?.rows;
    return typeof rows === "number" && Number.isFinite(rows);
  }
  _startResizeObserver() {
    if (this._resizeObserver || typeof ResizeObserver === "undefined") return;
    const card = this.shadowRoot?.querySelector("ha-card");
    const body = this.shadowRoot?.getElementById("body");
    if (!card || !body) return;
    this._resizeObserver = new ResizeObserver(() => this._scheduleResizeCheck());
    this._resizeObserver.observe(this);
    this._resizeObserver.observe(card);
    this._resizeObserver.observe(body);
    this._scheduleResizeCheck();
  }
  _scheduleResizeCheck() {
    if (this._resizeFrame || !this.isConnected) return;
    this._resizeFrame = requestAnimationFrame(() => {
      this._resizeFrame = null;
      this._updateHeightMode();
      this._alignStrip(this.shadowRoot.querySelector(".thumbs, .tl"));
    });
  }
  // Detect constrained editor previews without re-rendering the card or restarting playback.
  _updateHeightMode() {
    const card = this.shadowRoot?.querySelector("ha-card");
    const body = this.shadowRoot?.getElementById("body");
    if (!card || !body) return;
    if (this._hasFixedGridRows()) {
      card.classList.add("fixed-height");
      return;
    }
    card.classList.remove("fixed-height");
    const tolerance = 1;
    const hostRect = this.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();
    const measured = [body, ...body.children];
    const cardOutsideHost = cardRect.top < hostRect.top - tolerance || cardRect.left < hostRect.left - tolerance || cardRect.right > hostRect.right + tolerance || cardRect.bottom > hostRect.bottom + tolerance;
    const outsideCard = measured.some((element) => {
      const rect = element.getBoundingClientRect();
      return rect.top < cardRect.top - tolerance || rect.left < cardRect.left - tolerance || rect.right > cardRect.right + tolerance || rect.bottom > cardRect.bottom + tolerance;
    });
    const verticallyClipped = [this, card, body, ...body.children].some(
      (element) => element.scrollHeight > element.clientHeight + tolerance
    );
    card.classList.toggle("fixed-height", cardOutsideHost || outsideCard || verticallyClipped);
  }
  /** In "today" mode, wipe the reel promptly when the day rolls over. */
  _scheduleMidnight() {
    if (this._mid) clearTimeout(this._mid);
    this._mid = null;
    if (this._cfg.period !== "today") return;
    const { next } = this._day();
    this._mid = setTimeout(() => {
      this._fetch();
      this._scheduleMidnight();
    }, next + 5e3 - Date.now());
  }
  _startShow() {
    this._stopShow();
    const s = Number(this._cfg.slideshow);
    if (s > 0)
      this._show = setInterval(() => {
        if (Number(this._cfg.slideshow) > 0 && !this._stripInteracting && !this._snapshotGesture && !this._hover && !this.shadowRoot.activeElement?.matches(":focus-visible") && this._list().length > 1) {
          this._goTo(this._idx + 1, { automatic: true });
        }
      }, s * 1e3);
  }
  _stopShow() {
    if (this._show) {
      clearInterval(this._show);
      this._show = null;
    }
  }
  /** Unix timestamp (s) that events must start after. */
  _after() {
    if (this._cfg.period === "today") return this._day().start / 1e3;
    return Math.floor(Date.now() / 1e3) - this._cfg.hours * 3600;
  }
  /** Localized wording for the current time range, used in the empty state. */
  _emptyMessage() {
    if (this._cfg.period === "today") return this._t("noMatchingToday");
    const hours = Number(this._cfg.hours);
    return hours === 1 ? this._t("noMatchingLastHour") : this._t("noMatchingLastHours", { hours });
  }
  async _fetch() {
    if (!this._hass) return;
    const c = this._cfg;
    const msg = {
      type: "frigate/events/get",
      instance_id: c.instance_id,
      cameras: c.cameras || [c.camera],
      after: this._after(),
      limit: c.limit
    };
    if (Array.isArray(c.labels) && c.labels.length) msg.labels = c.labels;
    if (Array.isArray(c.sub_labels) && c.sub_labels.length) msg.sub_labels = c.sub_labels;
    if (Array.isArray(c.zones) && c.zones.length) msg.zones = c.zones;
    this._pendingFetch = msg;
    try {
      let res = await this._hass.callWS(msg);
      if (this._pendingFetch !== msg) return;
      if (typeof res === "string") res = JSON.parse(res);
      const raw = Array.isArray(res) ? [...res] : [];
      if (c.unrecognized && Array.isArray(c.sub_labels) && c.sub_labels.length) {
        const msg2 = { ...msg, labels: ["car"] };
        delete msg2.sub_labels;
        let res2 = await this._hass.callWS(msg2);
        if (this._pendingFetch !== msg) return;
        if (typeof res2 === "string") res2 = JSON.parse(res2);
        const seen = new Set(raw.map((e) => e.id));
        const minDur = Number(c.unrecognized_min_duration) > 0 ? Number(c.unrecognized_min_duration) : 30;
        for (const e of Array.isArray(res2) ? res2 : []) {
          if (seen.has(e.id) || e.sub_label) continue;
          const end = e.end_time || Date.now() / 1e3;
          if (end - e.start_time < minDur) continue;
          raw.push({ ...e, __unrecognized: true });
        }
      }
      if (c.persons && Array.isArray(c.sub_labels) && c.sub_labels.length) {
        const msg3 = { ...msg, labels: ["person"] };
        delete msg3.sub_labels;
        let res3 = await this._hass.callWS(msg3);
        if (this._pendingFetch !== msg) return;
        if (typeof res3 === "string") res3 = JSON.parse(res3);
        const seenP = new Set(raw.map((e) => e.id));
        for (const e of Array.isArray(res3) ? res3 : []) {
          if (seenP.has(e.id)) continue;
          raw.push({ ...e, __person: true });
        }
      }
      const evs = raw.map((e) => {
        const subLabel = Array.isArray(e.sub_label) ? e.sub_label[0] : e.sub_label;
        const label = e.__person ? "person" : e.__unrecognized ? "other" : String(subLabel || e.label || "").split(",")[0].trim();
        return {
          id: e.id,
          hasClip: e.has_clip !== false && e.has_clip !== 0,
          camera: e.camera || (c.cameras ? c.cameras.length === 1 ? c.cameras[0] : null : c.camera),
          label,
          co: label.toLowerCase(),
          t: e.start_time
        };
      }).filter((e) => e.id && e.co).sort((a, b) => c.sort === "oldest" ? a.t - b.t : b.t - a.t);
      const cur = this._list()[this._idx];
      this._events = evs;
      if (this._filter && !evs.some((e) => e.co === this._filter)) this._filter = null;
      const keep = cur ? this._list().findIndex((e) => e.id === cur.id) : -1;
      this._idx = keep >= 0 ? keep : 0;
      this._err = null;
    } catch (e) {
      if (this._pendingFetch !== msg) return;
      this._err = e && e.message || this._t("queryFailed");
    }
    this._pendingFetch = null;
    this._loaded = true;
    this._render();
  }
  _list() {
    return this._filter ? this._events.filter((e) => e.co === this._filter) : this._events;
  }
  _goTo(index, { automatic = false, fromStrip = false } = {}) {
    const count = this._list().length;
    if (!count) return;
    if (!automatic) this._resetStripBrowsing();
    this._idx = (index + count) % count;
    this._render(true, fromStrip);
    if (!automatic) this._restartSnapshotShow();
  }
  _restartSnapshotShow() {
    if (this.isConnected && !this._viewer && !this.shadowRoot?.querySelector("#stage[data-clip]"))
      this._startShow();
  }
  _mediaButton(action, icon, className, handler) {
    const button = document.createElement("ha-icon-button");
    button.className = className;
    button.setAttribute("label", this._t(action));
    const glyph = document.createElement("ha-icon");
    glyph.setAttribute("icon", `mdi:${icon}`);
    glyph.setAttribute("aria-hidden", "true");
    button.appendChild(glyph);
    button.onclick = (event) => {
      event.stopPropagation();
      handler();
    };
    return button;
  }
  _addSnapshotNavigation(frame, count) {
    if (count < 2) return;
    for (const [direction, key, icon, step] of [
      ["prev", "previousEvent", "chevron-left", -1],
      ["next", "nextEvent", "chevron-right", 1]
    ]) {
      const button = this._mediaButton(key, icon, "nav " + direction, () => {
        const focused = this.shadowRoot.activeElement === button;
        const scope = this._viewer || this.shadowRoot;
        this._goTo(this._idx + step);
        if (focused) scope.querySelector("." + direction)?.focus({ preventScroll: true });
      });
      frame.appendChild(button);
    }
  }
  // Both snapshots share the same touch navigation. HA owns vertical scrolling,
  // pinch gestures and, in the mobile viewer, the bottom sheet's dismissal.
  _addSnapshotSwipe(image, ev) {
    image.dataset.swipe = "";
    image.addEventListener("touchstart", (event) => {
      if (this._snapshotGesture?.image === image) {
        if (event.touches.length > 1) this._snapshotGesture.cancelled = true;
        return;
      }
      const touch = event.touches[0];
      if (!touch) return;
      this._snapshotGesture = {
        image,
        eventId: ev.id,
        id: touch.identifier,
        x: touch.clientX,
        y: touch.clientY,
        axis: null,
        cancelled: event.touches.length !== 1
      };
    }, { passive: true });
    image.addEventListener("touchmove", (event) => {
      const gesture = this._snapshotGesture;
      if (gesture?.image !== image) return;
      if (event.touches.length !== 1) gesture.cancelled = true;
      const touch = Array.from(event.touches).find((item) => item.identifier === gesture.id);
      if (gesture.cancelled || !touch) return;
      const dx = Math.abs(touch.clientX - gesture.x);
      const dy = Math.abs(touch.clientY - gesture.y);
      if (!gesture.axis && Math.max(dx, dy) >= 8)
        gesture.axis = dx > dy * 1.25 ? "horizontal" : "vertical";
      if (gesture.axis !== "vertical") event.stopPropagation();
    }, { passive: true });
    image.addEventListener("touchend", (event) => {
      const gesture = this._snapshotGesture;
      if (gesture?.image !== image) return;
      const touch = Array.from(event.changedTouches).find((item) => item.identifier === gesture.id);
      if (!touch) return;
      const dx = touch.clientX - gesture.x;
      const dy = touch.clientY - gesture.y;
      const horizontal = !gesture.cancelled && !event.touches.length && (gesture.axis === "horizontal" || !gesture.axis && Math.abs(dx) >= 8 && Math.abs(dx) > Math.abs(dy) * 1.25);
      let step = 0;
      if (horizontal) {
        if (event.cancelable) event.preventDefault();
        if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy) * 1.25)
          step = (dx < 0 ? 1 : -1) * (getComputedStyle(image).direction === "rtl" ? -1 : 1);
      }
      this._finishSnapshotGesture(step);
    }, { passive: false });
    image.addEventListener("touchcancel", () => {
      if (this._snapshotGesture?.image === image) this._finishSnapshotGesture();
    }, { passive: true });
  }
  _clearSnapshotGesture() {
    this._snapshotGesture = null;
    this._snapshotRefreshPending = false;
    if (this._snapshotRefreshFrame) cancelAnimationFrame(this._snapshotRefreshFrame);
    this._snapshotRefreshFrame = null;
  }
  _finishSnapshotGesture(step = 0) {
    const gesture = this._snapshotGesture;
    if (!gesture) return;
    this._snapshotGesture = null;
    const list = this._list();
    const index = list.findIndex((ev) => ev.id === gesture.eventId);
    if (step && index >= 0 && list.length > 1) {
      this._goTo(index + step);
      return;
    }
    if (this._snapshotRefreshPending && !this._snapshotRefreshFrame) {
      this._snapshotRefreshFrame = requestAnimationFrame(() => {
        this._snapshotRefreshFrame = null;
        if (this.isConnected && !this._snapshotGesture) this._render();
      });
    }
    this._restartSnapshotShow();
  }
  // One switch per surface. HA owns the dialog header and the native playback controls.
  _mediaSwitch(frame, button) {
    if (frame.id === "stage") {
      frame.appendChild(button);
    } else {
      button.slot = "headerActionItems";
      this._viewer.querySelector(".play, .back")?.remove();
      this._viewer.appendChild(button);
    }
  }
  _snapshotControls(frame, ev, count) {
    const card = frame.id === "stage";
    const image = frame.querySelector("img");
    this._addSnapshotNavigation(frame, count);
    if (count > 1) this._addSnapshotSwipe(image, ev);
    if (card) {
      const open = async () => {
        const pending = this._snapshotRefreshPending;
        this._clearSnapshotGesture();
        if (!pending || this._list().some((item) => item.id === ev.id)) await this._openViewer(ev);
        if (pending && this.isConnected) this._render();
      };
      image.onclick = open;
      const enlarge = this._mediaButton("enlarge", "fullscreen", "fs", open);
      enlarge.id = "fs";
      frame.appendChild(enlarge);
    }
    if (this._cfg.clips && ev.camera && ev.hasClip) {
      const play = this._mediaButton("playClip", card ? "play" : "video-outline", "play", () => {
        const focused = this.shadowRoot.activeElement === play;
        this._playClip(frame, ev, image.currentSrc || image.src);
        if (focused) (card ? frame : this._viewer).querySelector(".back").focus({ preventScroll: true });
      });
      if (card) play.id = "play";
      this._mediaSwitch(frame, play);
    }
  }
  _img(id) {
    return `/api/frigate/notifications/${id}/snapshot.jpg`;
  }
  /** Small object-crop thumbnail - exists for every event, even without a saved snapshot. */
  _thumb(id) {
    return `/api/frigate/notifications/${id}/thumbnail.jpg`;
  }
  // HA lazy-loads the adaptive dialog and HLS player with its camera controls.
  async _loadCameraControl(tag, owner) {
    const helpers = await window.loadCardHelpers();
    if (!owner.isConnected) return;
    helpers.importMoreInfoControl("camera");
    await customElements.whenDefined("more-info-camera");
    if (!customElements.get(tag)) throw new Error(`Missing ${tag}`);
  }
  _errorAlert(message) {
    const alert = document.createElement("ha-alert");
    alert.setAttribute("alert-type", "error");
    alert.textContent = message;
    return alert;
  }
  async _loadClip(player, ev) {
    try {
      if (!customElements.get("ha-hls-player")) {
        await this._loadCameraControl("ha-hls-player", player);
        if (!player.isConnected) return;
      }
      const media = await this._hass.callWS({
        type: "media_source/resolve_media",
        media_content_id: `media-source://frigate/${this._cfg.instance_id}/event/clips/${ev.camera}/${ev.id}`
      });
      if (!player.isConnected) return;
      if (!media?.url || media.mime_type !== "application/x-mpegURL") {
        throw new Error("Expected a Frigate HLS clip");
      }
      player.controls = true;
      player.autoPlay = true;
      player.playsInline = true;
      player.url = media.url;
    } catch {
      if (!player.isConnected) return;
      player.replaceWith(this._errorAlert(this._t("clipUnavailable")));
    }
  }
  _when(t) {
    const d = new Date(t * 1e3);
    const day = this._day();
    const language = this._language();
    const hm = this._clock.format(d);
    if (d >= day.start && d < day.next) return hm;
    if (day.calendar.format(d) === day.yesterday) {
      let yesterday = this._t("yesterday");
      try {
        yesterday = new Intl.RelativeTimeFormat(language, { numeric: "auto" }).format(-1, "day");
      } catch (e) {
      }
      return `${yesterday} ${hm}`;
    }
    const dateFormatter = this._date;
    const datePreference = this._datePreference;
    let date = dateFormatter.format(d);
    if (["DMY", "MDY", "YMD"].includes(datePreference)) {
      const parts = dateFormatter.formatToParts(d);
      const values = Object.fromEntries(parts.filter((part) => part.type !== "literal").map((part) => [part.type, part.value]));
      const separator = parts.find((part) => part.type === "literal")?.value || "/";
      const order = datePreference === "DMY" ? ["day", "month", "year"] : datePreference === "MDY" ? ["month", "day", "year"] : ["year", "month", "day"];
      date = order.map((part) => values[part]).join(separator);
    }
    return `${date} ${hm}`;
  }
  /** Inline style for a company badge; falls back to theme colors. */
  _badge(co) {
    const c = companyColors(co);
    return c ? `background:${c.bg};color:${c.fg};border-color:${c.bg}` : `background:var(--secondary-background-color);color:var(--primary-text-color);border-color:var(--divider-color)`;
  }
  // Share HA's button sizing, pressed state and check icon across filters and the timeline.
  _choice(item, selected, index) {
    const { co } = item;
    const timeline = index !== void 0;
    const name = this._companyLabel(item);
    const label = timeline ? this._when(item.t) : `${name} (${item.count})`;
    const brand = companyColors(co);
    const colors = brand ? `data-branded style="--wa-color-fill-normal:${brand.bg};--wa-color-on-normal:${brand.fg}"` : "";
    const data = timeline ? `data-i="${index}" title="${escapeHtml(name)}"` : `data-co="${escapeHtml(co)}"`;
    const kind = timeline ? "pill" : co ? "chip" : "chip all";
    const accent = selected && !brand;
    return `<ha-button class="${kind}${selected ? " on" : ""}" size="s" aria-pressed="${selected}"
      variant="${accent ? "brand" : "neutral"}" appearance="${accent ? "accent" : "filled"}" ${colors} ${data}>${selected ? '<ha-icon slot="start" icon="mdi:check" aria-hidden="true"></ha-icon>' : ""}${escapeHtml(label)}</ha-button>`;
  }
  _snapshot(ev, thumbnail = false, selected = false) {
    const alt = this._t(thumbnail ? "eventThumbnail" : "eventSnapshot", { company: this._companyLabel(ev) });
    return `<img${thumbnail ? ' loading="lazy"' : ""} class="${selected ? "on" : ""}" data-fallback="${escapeHtml(this._thumb(ev.id))}" alt="${escapeHtml(alt)}" src="${escapeHtml(this._img(ev.id))}">`;
  }
  _build() {
    const r = this.attachShadow({ mode: "open" });
    r.innerHTML = `<style>
      :host{display:block;width:100%;max-width:100%;min-width:0;height:100%;container-type:inline-size}
      *,*::before,*::after{box-sizing:border-box}
      ha-card{width:100%;max-width:100%;min-width:0;height:100%;overflow:hidden}
      #body{--media-inset:var(--ha-space-4,16px)}
      @media (max-width:600px){
        #body{--media-inset:var(--ha-space-2,8px)}
      }
      #body:has(.chips,.tl){padding-block:var(--media-inset)}
      #body,#body>*{min-width:0}
      .chips,.tl,.thumbs{display:flex;padding-inline:var(--media-inset);gap:var(--ha-space-1,4px)}
      .chips{flex-wrap:wrap}
      .chip,.pill{min-width:0;max-width:100%;white-space:nowrap}
      .pill{flex:none}
      ha-button[data-branded]{--button-color-fill-normal-hover:color-mix(in srgb,var(--wa-color-fill-normal),var(--wa-color-on-normal) 10%);
        --button-color-fill-normal-active:color-mix(in srgb,var(--wa-color-fill-normal),var(--wa-color-on-normal) 16%)}
      .badge{min-width:0;max-width:48%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:var(--ha-font-weight-bold,700);font-size:var(--ha-font-size-s,12px);
        border-radius:var(--ha-border-radius-pill,999px);padding:2px var(--ha-space-2,8px);border:1px solid transparent;flex:none}
      /* Fade scrolling content inside the media gutters, as in HA's weather forecast. */
      .thumbs,.tl,ha-card.fixed-height .chips{
        flex:none;overflow-x:auto;overflow-y:hidden;scroll-padding-inline:var(--media-inset);
        mask-image:linear-gradient(90deg,transparent,black var(--media-inset),black calc(100% - var(--media-inset)),transparent)}
      .tl{scrollbar-width:none}
      .stage{position:relative;min-width:0;margin:clamp(7px,2cqi,10px) var(--media-inset);border-radius:var(--ha-card-border-radius,12px);overflow:hidden;
        aspect-ratio:16/9;background:var(--secondary-background-color);cursor:pointer}
      .stage:last-child{margin-bottom:0}
      .stage img{width:100%;height:100%;object-fit:cover;display:block}
      :is(.stage,.lb) img[data-swipe]{touch-action:pan-y pinch-zoom}
      .cap{position:absolute;z-index:1;inset-inline:0;bottom:0;min-width:0;padding-block:clamp(16px,4cqi,20px) clamp(7px,2cqi,10px);padding-inline:var(--edge);color:#fff;font-size:var(--ha-font-size-m,14px);font-weight:var(--ha-font-weight-medium,500);
        background:linear-gradient(transparent,rgba(0,0,0,.72));display:flex;gap:8px;justify-content:space-between;align-items:baseline;pointer-events:none}
      .cap>span:last-child{min-width:0;max-width:58%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:end}
      .stage,.lb{container-type:size;--edge:var(--ha-space-2,8px)}
      :is(.stage,.lb) ha-icon-button{position:absolute;z-index:2;top:var(--edge);
        --ha-icon-button-size:40px;--mdc-icon-size:22px;
        --ha-icon-button-background:rgba(0,0,0,.5);--ha-icon-button-border-radius:50%;color:white}
      .stage :is(.fs,.play){--step:calc(var(--ha-icon-button-size,40px) + var(--ha-space-1,4px));inset-inline-end:var(--edge)}
      .stage .fs:has(+ .play){margin-inline-end:var(--step)}
      /* Leave the native iOS fullscreen and volume controls in the corners unobstructed. */
      .stage .back{inset-inline:0;margin-inline:auto;width:max-content}
      :is(.stage,.lb) .nav{top:50%;transform:translateY(-50%)}
      .prev{inset-inline-start:var(--edge)}
      .next{inset-inline-end:var(--edge)}
      :host(:dir(rtl)) .nav ha-icon{transform:scaleX(-1)}
      @media (hover:hover) and (pointer:fine){
        :is(.stage,.lb):not(:hover,:focus-within) ha-icon-button{opacity:0}
      }
      @container (height < 144px){
        /* Leave a button's width for Next when it shares the top row. */
        .stage:has(.next) :is(.fs,.play){inset-inline-end:calc(var(--edge) + var(--step))}
        .stage .back{--ha-icon-button-size:var(--ha-space-8,32px);--ha-icon-button-padding-inline:0;top:var(--ha-space-1,4px)}
      }
      /* At half-card widths the four native buttons share a single row. */
      @container (width < 220px){
        .stage :is(.cap,ha-icon-button){--edge:var(--ha-space-1,4px)}
        .stage ha-icon-button{--ha-icon-button-size:var(--ha-space-8,32px);--ha-icon-button-padding-inline:0}
      }
      .thumbs{gap:clamp(5px,1.6cqi,8px);scrollbar-width:thin;scrollbar-color:var(--scrollbar-thumb-color) transparent}
      .thumbs button{background:none;border:none;padding:0;cursor:pointer;flex:none}
      .thumbs img{display:block;width:clamp(72px,22cqi,96px);height:clamp(40px,12.4cqi,54px);object-fit:cover;border-radius:var(--ha-border-radius-md,8px);opacity:.65;
        border:2px solid transparent}
      .thumbs img.on{opacity:1;border-color:var(--primary-color)}
      .empty{min-width:0;padding:var(--ha-space-6,24px) var(--ha-space-4,16px);text-align:center;color:var(--secondary-text-color);overflow-wrap:anywhere}
      ha-card.fixed-height{container-type:size}
      ha-card.fixed-height #body{--media-inset:var(--ha-space-2,8px);display:flex;flex-direction:column;width:100%;height:100%;min-width:0;min-height:0;overflow:hidden}
      ha-card.fixed-height .chips{flex-wrap:nowrap;scrollbar-width:thin}
      ha-card.fixed-height .chip{flex:0 0 auto;max-width:calc(100% - 16px)}
      ha-card.fixed-height :is(.chips,.tl,.thumbs){overscroll-behavior-inline:contain}
      ha-card.fixed-height .stage{flex:1 1 auto;min-height:96px;aspect-ratio:auto}
      ha-card.fixed-height .empty{display:flex;flex:1 1 auto;min-height:0;align-items:center;justify-content:center;overflow:auto}
      .lb{position:relative;width:100%;aspect-ratio:16/9;max-height:calc(90dvh - 112px);background:#000;display:grid;grid-template:100% / 100%;place-items:center}
      .lb img{width:100%;height:100%;min-height:0;min-width:0;object-fit:contain}
      /* Let HA size the player from the clip. Only cap it at the available viewer height. */
      .stage[data-clip]{display:grid;grid-template:100% / 100%;place-items:center;background:black;cursor:auto}
      ha-hls-player{width:100%;--video-max-height:100cqh}
      ha-hls-player.cover{height:100%}
      /* Same sheet and safe area as HA More Info. The drawer owns the header and bottom inset. */
      ha-adaptive-dialog[flexcontent]{
        --ha-bottom-sheet-height:calc(100dvh - max(var(--safe-area-inset-top,0px),48px));
        --ha-bottom-sheet-max-height:var(--ha-bottom-sheet-height);
        --dialog-content-padding:0;
      }
      ha-adaptive-dialog[flexcontent] .lb{flex:1;min-height:0;max-height:none;aspect-ratio:auto}
      [data-clip] ha-alert{margin-inline:var(--ha-space-14,56px);max-height:100%;overflow:auto}
      .stage[data-clip] ha-alert{align-self:end;max-height:calc(100% - var(--ha-space-14,56px));margin:0}
      ha-card:has(+ ha-adaptive-dialog) .stage ha-icon-button{visibility:hidden}
    </style><ha-card><div id="body"></div></ha-card>`;
    r.addEventListener("error", ({ target }) => {
      if (!(target instanceof HTMLImageElement) || !target.dataset.fallback) return;
      const fallback = target.dataset.fallback;
      delete target.dataset.fallback;
      target.src = fallback;
    }, true);
    r.host.addEventListener("pointerenter", (event) => {
      if (event.pointerType === "mouse") this._hover = true;
    });
    r.host.addEventListener("pointerleave", (event) => {
      if (event.pointerType === "mouse") this._hover = false;
    });
    r.querySelector("ha-card").classList.toggle("fixed-height", this._hasFixedGridRows());
    this._startResizeObserver();
  }
  // Browsing owns the strip until an explicit selection. Playback can resume
  // independently once the pointer and native momentum have settled.
  _resetStripBrowsing() {
    clearTimeout(this._stripIdle);
    this._stripIdle = null;
    this._stripPointer = null;
    this._stripInteracting = false;
    this._stripDetached = false;
    this._stripDirty = false;
  }
  _beginStripInteraction() {
    clearTimeout(this._stripIdle);
    this._stripIdle = null;
    this._stripInteracting = true;
  }
  _scheduleStripIdle() {
    if (!this._stripInteracting || this._stripPointer !== null) return;
    clearTimeout(this._stripIdle);
    this._stripIdle = setTimeout(() => {
      this._stripIdle = null;
      this._stripInteracting = false;
      if (this._stripDirty) this._render();
      this._restartSnapshotShow();
    }, 180);
  }
  _makeStrip(view) {
    const strip = document.createElement("div");
    strip.className = view === "timeline" ? "tl" : "thumbs";
    strip.addEventListener("pointerdown", (event) => {
      if (strip.scrollWidth <= strip.clientWidth || !event.isPrimary || event.button !== 0) return;
      this._beginStripInteraction();
      this._stripPointer = event.pointerId;
    }, true);
    strip.addEventListener("wheel", (event) => {
      if (strip.scrollWidth <= strip.clientWidth || !event.deltaX && !event.shiftKey) return;
      this._beginStripInteraction();
      this._scheduleStripIdle();
    }, { passive: true });
    strip.addEventListener("scroll", () => {
      if (!strip.isConnected) return;
      const expected = this._stripProgrammaticScroll;
      this._stripProgrammaticScroll = null;
      if (expected?.strip === strip && Math.abs(strip.scrollLeft - expected.left) < 1) return;
      if (!this._stripInteracting && strip.clientWidth !== this._stripWidth) return;
      this._beginStripInteraction();
      this._stripDetached = true;
      this._scheduleStripIdle();
    }, { passive: true });
    strip.addEventListener("click", (event) => {
      const choice = event.target.closest("[data-event-id]");
      if (!choice || choice.parentElement !== strip) return;
      const index = this._list().findIndex((item) => String(item.id) === choice.dataset.eventId);
      if (index >= 0) this._goTo(index, { fromStrip: true });
    });
    return strip;
  }
  _setStripScroll(strip, left) {
    if (strip.scrollLeft === left) return;
    strip.scrollLeft = left;
    this._stripProgrammaticScroll = { strip, left: strip.scrollLeft };
  }
  // Keep the first still-present visible event anchored when the list changes,
  // including when a selected timeline pill gains or loses its check icon.
  _stripAnchor(strip, list) {
    const ids = new Set(list.map((item) => String(item.id)));
    const row = strip.getBoundingClientRect();
    for (const item of strip.children) {
      const rect = item.getBoundingClientRect();
      if (ids.has(item.dataset.eventId) && rect.right > row.left && rect.left < row.right)
        return { id: item.dataset.eventId, left: rect.left - row.left };
    }
    return null;
  }
  _updateStrip(strip, markup, list) {
    const template = document.createElement("template");
    template.innerHTML = markup;
    const incoming = [...template.content.children];
    const existing = new Map([...strip.children].map((item) => [item.dataset.eventId, item]));
    const ids = new Set(list.map((item) => String(item.id)));
    for (const [id, item] of existing) if (!ids.has(id)) item.remove();
    incoming.forEach((next, index) => {
      const id = String(list[index].id);
      next.dataset.eventId = id;
      const item = existing.get(id) || next;
      if (item !== next) {
        for (const attr of [...item.attributes]) if (!next.hasAttribute(attr.name)) item.removeAttribute(attr.name);
        for (const attr of next.attributes)
          if (item.getAttribute(attr.name) !== attr.value) item.setAttribute(attr.name, attr.value);
        if (item.matches("button") && item.firstElementChild && next.firstElementChild) {
          item.firstElementChild.className = next.firstElementChild.className;
          item.firstElementChild.alt = next.firstElementChild.alt;
        } else if (item.innerHTML !== next.innerHTML) item.innerHTML = next.innerHTML;
      }
      if (strip.children[index] !== item) strip.insertBefore(item, strip.children[index] || null);
    });
  }
  // Only follow the selection on navigation or a width change, never while
  // manually browsing. A height-only layout update leaves the strip alone.
  _alignStrip(strip, follow = false, keepPosition = false) {
    if (!strip) return;
    const width = strip.clientWidth;
    if (!keepPosition && !this._stripInteracting && !this._stripDetached && (follow || width !== this._stripWidth)) {
      const offset = this._selectionOffset(strip);
      if (offset) this._setStripScroll(strip, strip.scrollLeft + offset);
    }
    this._stripWidth = width;
  }
  // Measure only the horizontal strip. Scrolling the whole dashboard would interrupt browsing.
  _selectionOffset(strip) {
    const selected = strip.querySelector('[aria-pressed="true"]');
    if (!selected) return 0;
    const item = selected.getBoundingClientRect();
    const row = strip.getBoundingClientRect();
    const inset = parseFloat(getComputedStyle(strip).paddingLeft) || 0;
    const left = item.left - row.left - inset;
    const right = item.right - row.right + inset;
    return left < -1 ? left : right > 1 ? right : 0;
  }
  _render(showSnapshot = false, keepStripPosition = false) {
    const b = this.shadowRoot && this.shadowRoot.getElementById("body");
    if (!b) return;
    if (this._snapshotGesture && !showSnapshot) {
      this._snapshotRefreshPending = true;
      return;
    }
    this._clearSnapshotGesture();
    const list = this._list();
    if (this._idx >= list.length) this._idx = 0;
    if (this._viewer) {
      const ev = list[this._idx];
      if (!ev) this._closeViewer();
      else if (this._viewer.dataset.eventId !== ev.id || !this._viewer.querySelector("ha-hls-player,ha-alert")) {
        this._renderViewer(ev, list.length);
      } else {
        this._updateViewerHeader(ev);
      }
    }
    const inline = b.querySelector("#stage[data-clip]");
    const keepPlayer = inline && !showSnapshot && inline.dataset.clip === list[this._idx]?.id;
    if (inline && !keepPlayer) this._startShow();
    this.shadowRoot.querySelector(".back")?.setAttribute("label", this._t("backToImage"));
    if (this._err && !keepPlayer) {
      this._resetStripBrowsing();
      b.replaceChildren(this._errorAlert(this._err));
      this._scheduleResizeCheck();
      return;
    }
    const focused = this.shadowRoot.activeElement;
    const view = this._cfg.view;
    let chips = "";
    if (this._events.length && view !== "timeline") {
      const groups = /* @__PURE__ */ new Map();
      for (const { co, label } of this._events) {
        if (!groups.has(co)) groups.set(co, { co, label, count: 0 });
        groups.get(co).count++;
      }
      const rank = ({ co }) => co === "other" ? 2 : co === "person" ? 1 : 0;
      const filters = [...groups.values()].sort((a, b2) => rank(a) - rank(b2));
      if (this._cfg.show_all !== false) filters.unshift({ co: "", label: this._t("all"), count: this._events.length });
      chips = `<div class="chips">${filters.map(
        (item) => this._choice(item, (this._filter || "") === item.co)
      ).join("")}</div>`;
    }
    if (!list.length) {
      this._resetStripBrowsing();
      b.innerHTML = chips + `<div class="empty">${escapeHtml(this._emptyMessage())}</div>`;
    } else {
      const ev = list[this._idx];
      const previousStrip = b.querySelector(view === "timeline" ? ".tl" : ".thumbs");
      const scrollLeft = previousStrip?.scrollLeft || 0;
      const follow = showSnapshot || !previousStrip || !this._selectionOffset(previousStrip);
      const strip = previousStrip || this._makeStrip(view);
      const anchor = previousStrip && (this._stripDetached || keepStripPosition) ? this._stripAnchor(strip, list) : null;
      const stage = `
        <div class="stage" id="stage">
          ${this._snapshot(ev)}
          <div class="cap"><span class="badge" style="${this._badge(ev.co)}">${escapeHtml(this._companyLabel(ev))}</span><span>${escapeHtml(this._when(
        ev.t
      ))} &#183; ${this._idx + 1}/${list.length}</span></div>
        </div>`;
      for (const child of [...b.children])
        if (child !== strip && !(keepPlayer && child === inline)) child.remove();
      if (chips) b.insertAdjacentHTML("afterbegin", chips);
      if (!previousStrip) b.insertBefore(strip, view === "timeline" && keepPlayer ? inline : null);
      if (!keepPlayer) {
        strip.insertAdjacentHTML(view === "timeline" ? "afterend" : "beforebegin", stage);
        this._snapshotControls(b.querySelector("#stage"), ev, list.length);
      }
      if (this._stripInteracting && previousStrip) {
        this._stripDirty = true;
      } else {
        const markup = view === "timeline" ? list.map((e, i) => this._choice(e, i === this._idx, i)).join("") : list.map(
          (e, i) => `<button type="button" aria-pressed="${i === this._idx}" data-i="${i}">${this._snapshot(e, true, i === this._idx)}</button>`
        ).join("");
        this._updateStrip(strip, markup, list);
        this._stripDirty = false;
        if (anchor) {
          const item = [...strip.children].find((child) => child.dataset.eventId === anchor.id);
          if (item) this._setStripScroll(strip, strip.scrollLeft + item.getBoundingClientRect().left - strip.getBoundingClientRect().left - anchor.left);
        } else if (previousStrip && strip.scrollLeft !== scrollLeft) {
          this._setStripScroll(strip, scrollLeft);
        }
        this._alignStrip(strip, follow, keepStripPosition);
      }
    }
    b.querySelectorAll(".chip").forEach(
      (el) => el.onclick = () => {
        const co = el.dataset.co || null;
        this._resetStripBrowsing();
        this._filter = co === this._filter ? null : co;
        this._idx = 0;
        this._render(true);
        this._restartSnapshotShow();
      }
    );
    if (focused?.matches(".chip, .pill, .thumbs button") && !focused.isConnected) {
      const current = focused.matches(".chip") ? [...b.querySelectorAll(".chip")].find((item) => item.dataset.co === focused.dataset.co) : b.querySelector('[data-i][aria-pressed="true"]');
      current?.focus({ preventScroll: true });
    }
    this._scheduleResizeCheck();
  }
  _closeViewer() {
    if (!this._viewer) return;
    const pending = this._snapshotGesture && this._viewer.contains(this._snapshotGesture.image) && this._snapshotRefreshPending;
    if (this._snapshotGesture && this._viewer.contains(this._snapshotGesture.image)) this._clearSnapshotGesture();
    this._viewer.remove();
    this._viewer = null;
    if (this.isConnected) this._startShow();
    if (pending && this.isConnected) this._render();
  }
  async _openViewer(ev) {
    if (this._viewer) return;
    const frame = this.shadowRoot.getElementById("stage");
    if (!customElements.get("ha-adaptive-dialog")) {
      try {
        await this._loadCameraControl("ha-adaptive-dialog", frame);
      } catch {
        if (!frame.isConnected || frame.dataset.clip || this._viewer) return;
        frame.parentElement.querySelector("ha-alert")?.remove();
        frame.after(this._errorAlert(this._t("viewerUnavailable")));
        return;
      }
      if (!frame.isConnected || frame.dataset.clip || this._viewer) return;
    }
    this._stopShow();
    frame.parentElement.querySelector("ha-alert")?.remove();
    const dialog = document.createElement("ha-adaptive-dialog");
    dialog.width = "large";
    dialog.addEventListener("closed", () => {
      if (dialog === this._viewer) this._closeViewer();
    });
    this._viewer = dialog;
    this.shadowRoot.appendChild(dialog);
    dialog.flexContent = dialog.mode === "bottom-sheet";
    this._renderViewer(ev, this._list().length);
    dialog.open = true;
  }
  _updateViewerHeader(ev) {
    this._viewer.headerTitle = this._companyLabel(ev);
    this._viewer.headerSubtitle = [ev.camera, this._when(ev.t)].filter(Boolean).join(" · ");
  }
  _renderViewer(ev, count) {
    const dialog = this._viewer;
    dialog.dataset.eventId = ev.id;
    this._updateViewerHeader(ev);
    const frame = document.createElement("div");
    frame.className = "lb";
    dialog.replaceChildren(frame);
    frame.innerHTML = this._snapshot(ev);
    this._snapshotControls(frame, ev, count);
  }
  _playClip(frame, ev, poster) {
    const inline = frame.id === "stage";
    this._clearSnapshotGesture();
    this._stopShow();
    frame.dataset.clip = ev.id;
    frame.replaceChildren();
    const back = this._mediaButton("backToImage", "image-outline", "back", () => {
      const focused = this.shadowRoot.activeElement === back;
      if (inline) this._render(true);
      else {
        const list = this._list();
        this._renderViewer(list[this._idx], list.length);
      }
      if (focused) this.shadowRoot.querySelector(inline ? "#play" : "ha-adaptive-dialog .play")?.focus({ preventScroll: true });
    });
    this._mediaSwitch(frame, back);
    const player = document.createElement("ha-hls-player");
    player.posterUrl = poster;
    player.fitMode = this._cfg.fit_mode;
    if (player.fitMode === "cover") player.classList.add("cover");
    frame.appendChild(player);
    this._loadClip(player, ev);
  }
}
customElements.define("frigate-delivery-card", FrigateDeliveryCard);
if (!customElements.get("delivery-reel-card")) {
  customElements.define("delivery-reel-card", class extends FrigateDeliveryCard {
  });
}
window.customCards = window.customCards || [];
const registrationCopy = getTranslations();
window.customCards.push({
  type: "frigate-delivery-card",
  name: "Frigate Delivery Card",
  description: registrationCopy.customCardDescription
});
window.customCards.push({
  type: "delivery-reel-card",
  name: registrationCopy.legacyCardName,
  description: registrationCopy.legacyCardDescription
});
console.info(
  `%c FRIGATE-DELIVERY-CARD %c v${FDC_VERSION} `,
  "color:#fff;background:#03a9f4;font-weight:700",
  "color:#03a9f4;background:#fff;font-weight:700"
);
