import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
// Exercise the exact self-contained artifact that HACS downloads.
import "../frigate-delivery-card.js";

type CardElement = HTMLElement & {
  hass: Record<string, unknown>;
  setConfig(config: Record<string, unknown>): void;
};

// The HA component owns its internal <video>. These tests exercise its public API.
class HlsPlayer extends HTMLElement {
  url?: string;
  fitMode?: string;
  posterUrl?: string;
  controls = false;
  autoPlay = false;
  playsInline = false;
}
customElements.define("ha-hls-player", HlsPlayer);

class AdaptiveDialog extends HTMLElement {
  open = false;
  width = "medium";
  flexContent = false;
  get mode() { return "dialog"; }
  headerTitle = "";
  headerSubtitle = "";
}
customElements.define("ha-adaptive-dialog", AdaptiveDialog);

function dismiss(root: ShadowRoot) {
  root.querySelector("ha-adaptive-dialog")!.dispatchEvent(new Event("closed"));
}

function resolvedClip(id: string) {
  return { url: `/resolved/${id}/index.m3u8?authSig=example`, mime_type: "application/x-mpegURL" };
}

function makeHass(language = "en") {
  return {
    language,
    locale: {
      language,
      date_format: "DMY",
      time_format: "24",
    },
    callWS: vi.fn().mockResolvedValue([
      {
        id: "event-1",
        start_time: Date.now() / 1000,
        sub_label: "dhl",
      },
    ]),
  };
}

describe("Frigate Delivery Card localization", () => {
  const mounted: HTMLElement[] = [];

  beforeEach(() => {
    document.documentElement.lang = "en";
  });

  afterEach(() => {
    mounted.splice(0).forEach((element) => element.remove());
  });

  it("keeps the existing reel structure and behavior defaults", async () => {
    const Card = customElements.get("frigate-delivery-card") as CustomElementConstructor;
    const card = new Card() as CardElement;
    card.setConfig({ camera: "entrance" });
    document.body.append(card);
    mounted.push(card);
    const hass = makeHass();
    card.hass = hass;

    await vi.waitFor(() => expect(card.shadowRoot?.querySelector(".stage")).not.toBeNull());
    expect(hass.callWS).toHaveBeenCalledWith({
      type: "frigate/events/get",
      instance_id: "frigate",
      cameras: ["entrance"],
      after: expect.any(Number),
      limit: 100,
      sub_labels: [
        "dhl", "dpd", "gls", "ups", "amazon", "fedex", "usps", "postnl",
        "postnord", "royal_mail", "an_post", "canada_post", "purolator", "nzpost",
      ],
    });
    expect(card.shadowRoot?.querySelector(".thumbs")).not.toBeNull();
    expect(card.shadowRoot?.querySelector("#play")?.getAttribute("label")).toBe("Play clip");
    expect(card.shadowRoot?.querySelector("#fs")?.getAttribute("label")).toBe("Enlarge image");
    expect(card.shadowRoot?.querySelector(".chip.all")?.textContent).toContain("All (1)");

    (card.shadowRoot?.querySelector("#play") as HTMLButtonElement).click();
    expect(card.shadowRoot?.querySelector(".stage ha-hls-player")).not.toBeNull();
    expect(card.shadowRoot?.querySelector("ha-adaptive-dialog")).toBeNull();
    card.shadowRoot!.querySelector<HTMLElement>(".back")!.click();
    expect(card.shadowRoot?.querySelector(".stage > img")).not.toBeNull();
  });

  it("keeps timeline mode separate from reel-only controls", async () => {
    const Card = customElements.get("frigate-delivery-card") as CustomElementConstructor;
    const card = new Card() as CardElement;
    card.setConfig({ camera: "entrance", view: "timeline" });
    document.body.append(card);
    mounted.push(card);
    card.hass = makeHass();

    await vi.waitFor(() => expect(card.shadowRoot?.querySelector(".tl .pill")).not.toBeNull());
    expect(card.shadowRoot?.querySelector(".chips")).toBeNull();
    expect(card.shadowRoot?.querySelector(".thumbs")).toBeNull();
  });

  it("localizes the card from the Home Assistant profile language", async () => {
    const Card = customElements.get("frigate-delivery-card") as CustomElementConstructor;
    const card = new Card() as CardElement;
    card.setConfig({ camera: "entrance" });
    document.body.append(card);
    mounted.push(card);
    card.hass = makeHass("en");

    await vi.waitFor(() => expect(card.shadowRoot?.querySelector(".chip.all")?.textContent).toContain("All (1)"));
    card.hass = makeHass("de-AT");

    await vi.waitFor(() => expect(card.shadowRoot?.querySelector(".chip.all")?.textContent).toContain("Alle (1)"));
    expect(card.shadowRoot?.querySelector("#play")?.getAttribute("label")).toBe("Clip abspielen");
    expect(card.shadowRoot?.querySelector("#fs")?.getAttribute("label")).toBe("Bild vergrößern");
  });

  it("localizes the graphical editor without changing stored values", () => {
    const Editor = customElements.get("frigate-delivery-card-editor") as CustomElementConstructor;
    const editor = new Editor() as CardElement;
    editor.setConfig({ camera: "entrance", view: "reel" });
    document.body.append(editor);
    mounted.push(editor);
    editor.hass = makeHass("en");

    const form = editor.querySelector("ha-form") as HTMLElement & {
      computeLabel: (schema: { name: string }) => string;
      schema: Array<Record<string, unknown>>;
    };
    expect(form.computeLabel({ name: "camera" })).toContain("Frigate camera name");

    editor.hass = makeHass("de-DE");
    expect(form.computeLabel({ name: "camera" })).toContain("Frigate-Kameraname");
    expect(form.computeLabel({ name: "labels" })).toBe("Objekt-Labels (Hauptabfrage)");
    expect(JSON.stringify(form.schema)).toContain('"value":"reel"');
    expect(JSON.stringify(form.schema)).toContain("Diashow + Vorschaubildleiste");
    expect(JSON.stringify(form.schema)).toContain("Zusätzliche Ereigniskategorien");
  });
  it.each([undefined, "contain", "cover", "invalid", "cover; color:red"])(
    "uses safe video fit %s from either Play button", async (fitMode) => {
      const Card = customElements.get("frigate-delivery-card") as CustomElementConstructor;
      const card = new Card() as CardElement;
      card.setConfig({ camera: "entrance", fit_mode: fitMode, slideshow: 0 });
      document.body.append(card);
      mounted.push(card);
      card.hass = makeHass();
      await vi.waitFor(() => expect(card.shadowRoot?.querySelector("#fs")).not.toBeNull());
      const root = card.shadowRoot!;
      (root.querySelector("#fs") as HTMLButtonElement).click();
      (root.querySelector("ha-adaptive-dialog .play") as HTMLButtonElement).click();
      const expected = fitMode === "cover" ? "cover" : "contain";
      expect(root.querySelector<HlsPlayer>(".lb ha-hls-player")?.fitMode).toBe(expected);
      expect(Boolean(root.querySelector(".lb ha-hls-player.cover"))).toBe(expected === "cover");
      dismiss(root);
      expect(root.querySelector(".lb")).toBeNull();
      root.querySelector<HTMLElement>("#play")!.click();
      expect(root.querySelector<HlsPlayer>(".stage ha-hls-player")?.fitMode).toBe(expected);
      expect(Boolean(root.querySelector(".stage ha-hls-player.cover"))).toBe(expected === "cover");
      expect(root.querySelector(".stage > img, ha-adaptive-dialog")).toBeNull();
    }
  );

  it("offers and saves video fit in the Appearance group", () => {
    const Editor = customElements.get("frigate-delivery-card-editor") as CustomElementConstructor;
    const editor = new Editor() as CardElement;
    editor.setConfig({ camera: "entrance", view: "timeline" });
    document.body.append(editor);
    mounted.push(editor);
    editor.hass = makeHass();
    const form = editor.querySelector("ha-form") as HTMLElement & {
      data: Record<string, unknown>;
      schema: Array<{title?: string; schema?: Array<{name: string; selector: unknown}>}>;
      computeLabel: (s: {name: string}) => string;
    };
    expect(form.data.fit_mode).toBe("contain");
    const group = form.schema.find(group => group.title === "Appearance");
    expect(group?.schema?.map(field => field.name)).toEqual(["fit_mode"]);
    expect(JSON.stringify(group)).toContain("Crop to fill");
    const changed = vi.fn();
    editor.addEventListener("config-changed", changed);
    form.dispatchEvent(new CustomEvent("value-changed", {detail: {value: {...form.data, fit_mode: "cover"}}}));
    expect(changed.mock.calls[0][0].detail.config).toMatchObject({camera: "entrance", view: "timeline", fit_mode: "cover"});
    editor.hass = makeHass("de");
    expect(form.data.fit_mode).toBe("cover");
    expect(form.computeLabel({name: "fit_mode"})).toBe("Videoanpassung");
    expect(JSON.stringify(form.schema)).toContain("Darstellung");
  });

});

describe("Shared event navigation", () => {
  const events = [
    { id: "latest", start_time: 300, sub_label: "dhl" },
    { id: "middle", start_time: 200, sub_label: "ups" },
    { id: "first", start_time: 100, sub_label: "dhl" },
  ];
  let card: CardElement;

  async function mount(config: Record<string, unknown> = {}, records: Record<string, unknown>[] = events) {
    const hass = makeHass("de");
    hass.callWS.mockImplementation(async (request) => request.type === "media_source/resolve_media"
      ? resolvedClip(request.media_content_id.split("/").pop())
      : records);
    card = document.createElement("frigate-delivery-card") as CardElement;
    card.setConfig({ camera: "entrance", slideshow: 0, ...config });
    document.body.append(card);
    card.hass = hass;
    const root = card.shadowRoot!;
    await vi.waitFor(() => expect(root.querySelector(".stage img")).not.toBeNull());
    const click = (selector: string) => root.querySelector<HTMLElement>(selector)!.click();
    const snapshot = (selector: string) => root.querySelector(selector + " > img")?.getAttribute("src");
    return { hass, root, click, snapshot };
  }

  afterEach(() => {
    card.remove();
    vi.useRealTimers();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("uses HA action labels in other languages and falls back when a key is missing", async () => {
    const { root, click, hass } = await mount();
    const labels: Record<string, string> = {
      "ui.common.next": "Suivant", "ui.common.expand": "Agrandir",
      "ui.components.media-browser.play": "Lire", "ui.common.back": "Retour",
    };
    card.hass = { ...hass, locale: { ...hass.locale, language: "fr-FR" },
      localize: (key: string) => labels[key] ?? key };
    expect(root.querySelector("#fs")?.getAttribute("label")).toBe("Agrandir");
    expect(root.querySelector(".stage .prev")?.getAttribute("label")).toBe("Previous event");
    expect(root.querySelector(".chip.all")?.textContent).toContain("All (3)");
    click("#fs");
    expect(root.querySelector(".lb .next")?.getAttribute("label")).toBe("Suivant");
    expect(root.querySelector("ha-adaptive-dialog .play")?.getAttribute("label")).toBe("Lire");
    click("ha-adaptive-dialog .play");
    expect(root.querySelector(".back")?.getAttribute("label")).toBe("Retour");
  });

  it("updates profile formatting in the open viewer without restarting playback", async () => {
    const { root, click, hass } = await mount();
    const locale = { ...hass.locale, language: "en-US", time_zone: "server", time_format: "12" };
    const config = { time_zone: "America/New_York" };
    card.hass = { ...hass, locale, config };
    click("#fs");
    click("ha-adaptive-dialog .play");
    const dialog = root.querySelector<AdaptiveDialog>("ha-adaptive-dialog")!;
    const player = root.querySelector("ha-hls-player");
    expect(dialog.headerSubtitle).toContain("31/12/1969 7:05 PM");
    card.hass = { ...hass, config, locale: { ...locale, time_format: "24", date_format: "YMD" } };
    expect(dialog.headerSubtitle).toContain("1969/12/31 19:05");
    expect(root.querySelector(".cap")?.textContent).toContain("1969/12/31 19:05");
    expect(root.querySelector("ha-hls-player")).toBe(player);
  });

  it.each([
    ["2026-03-29T12:00Z", "2026-03-28T23:00Z", "2026-03-29T22:00Z"],
    ["2026-10-25T12:00Z", "2026-10-24T22:00Z", "2026-10-25T23:00Z"],
  ])("rolls Today over at HA server midnight across DST on %s", async (now, start, next) => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(now));
    const { hass } = await mount({ period: "today", refresh: 100000 });
    card.hass = { ...hass, locale: { ...hass.locale, time_zone: "server" }, config: { time_zone: "Europe/Berlin" } };
    expect(hass.callWS).toHaveBeenLastCalledWith(expect.objectContaining({ after: Date.parse(start) / 1000 }));
    hass.callWS.mockClear();
    await vi.advanceTimersByTimeAsync(Date.parse(next) - Date.now() - 1);
    expect(hass.callWS).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(5001);
    expect(hass.callWS).toHaveBeenLastCalledWith(expect.objectContaining({ after: Date.parse(next) / 1000 }));
  });

  it("inherits theme typography and leaves neutral buttons to HA during a theme switch", async () => {
    const { root, click, hass } = await mount();
    const style = root.querySelector("style")!.textContent;
    expect(style).toContain("var(--ha-font-size-m");
    expect(style).toContain("var(--ha-font-weight-medium");
    expect(root.querySelector(".chip.all")?.hasAttribute("style")).toBe(false);
    click("#play");
    const player = root.querySelector("ha-hls-player");
    for (const darkMode of [true, false]) {
      card.hass = { ...hass, themes: { darkMode } };
      expect(root.querySelector("ha-hls-player")).toBe(player);
    }
  });

  it("groups labels by lowercase key while preserving each event's Frigate spelling", async () => {
    const { root, click } = await mount({}, [
      { ...events[2], sub_label: "dhl" },
      { ...events[1], sub_label: ["My_Courier & Co", 0.9] },
      { ...events[0], sub_label: " DHL,second " },
    ]);
    const filter = '.chip[data-co="dhl"]';
    expect(root.querySelectorAll(filter)).toHaveLength(1);
    expect(root.querySelector(filter)?.textContent?.trim()).toBe("DHL (2)");
    expect(root.querySelector(filter)?.getAttribute("style")).toContain("#FFCC00");
    expect(root.querySelector('.chip[data-co="my_courier & co"]')?.textContent?.trim()).toBe("My_Courier & Co (1)");
    expect(root.querySelector('.thumbs button[data-i="1"] img')?.getAttribute("alt")).toContain("My_Courier & Co");
    expect(root.querySelector("style")?.textContent).not.toMatch(/text-transform:\s*uppercase/i);
    click(filter);
    expect(root.querySelectorAll(".thumbs button")).toHaveLength(2);
    expect(root.querySelector(".badge")?.textContent).toBe("DHL");
    click("#fs");
    const dialog = root.querySelector<AdaptiveDialog>("ha-adaptive-dialog")!;
    expect(dialog.headerTitle).toBe("DHL");
    click(".lb .next");
    expect(dialog.headerTitle).toBe("dhl");
    expect(root.querySelector(".badge")?.textContent).toBe("dhl");
    expect(root.querySelector(".lb img")?.getAttribute("alt")).toContain("dhl");
  });

  it("keeps the original fallback label in the timeline and localizes the built-in categories", async () => {
    const { root, click, hass } = await mount({ view: "timeline", sub_labels: [] }, [
      { id: "custom", start_time: 300, label: "My_Pickup" },
      { id: "person", start_time: 200, label: "person" },
      { id: "other", start_time: 100, label: "other" },
    ]);
    const titles = () => Array.from(root.querySelectorAll(".pill"), (pill) => pill.getAttribute("title"));
    expect(titles()).toEqual(["My_Pickup", "Person", "Sonstige"]);
    click('.pill[data-i="2"]');
    expect(root.querySelector(".badge")?.textContent).toBe("Sonstige");
    card.hass = { ...hass, locale: { ...hass.locale, language: "en" } };
    expect(titles()).toEqual(["My_Pickup", "Person", "Other"]);
    expect(root.querySelector(".badge")?.textContent).toBe("Other");
  });

  it("uses native HA toggle buttons with one selected filter and a keyboard-accessible thumbnail", async () => {
    const { root, click, snapshot } = await mount();
    expect(root.querySelectorAll("ha-button.chip")).toHaveLength(3);
    expect(root.querySelector('.chip[aria-pressed="true"]')?.getAttribute("data-co")).toBe("");
    click('.chip[data-co="dhl"]');
    expect(root.querySelectorAll('.chip[aria-pressed="true"]')).toHaveLength(1);
    expect(root.querySelector('.chip[data-co="dhl"] ha-icon')?.getAttribute("slot")).toBe("start");
    expect(root.querySelectorAll(".thumbs button")).toHaveLength(2);
    click('.thumbs button[data-i="1"]');
    expect(snapshot(".stage")).toContain("/first/");
    expect(root.querySelector('.thumbs button[aria-pressed="true"]')?.getAttribute("data-i")).toBe("1");
    click('.chip[data-co="dhl"]');
    expect(root.querySelectorAll(".thumbs button")).toHaveLength(3);
  });

  it("keeps the active time and its pressed state in sync for timeline navigation", async () => {
    const { root, click } = await mount({ view: "timeline" });
    expect(root.querySelectorAll("ha-button.pill")).toHaveLength(3);
    click(".stage .next");
    expect(root.querySelectorAll('.pill[aria-pressed="true"]')).toHaveLength(1);
    expect(root.querySelector('.pill[aria-pressed="true"]')?.getAttribute("data-i")).toBe("1");
  });

  it("falls back to the Frigate thumbnail only once on each surface", async () => {
    const { root, click } = await mount();
    click("#fs");
    for (const selector of [".stage img", ".thumbs img", ".lb img"]) {
      const image = root.querySelector<HTMLImageElement>(selector)!;
      image.dispatchEvent(new Event("error"));
      expect(image.src).toContain("/latest/thumbnail.jpg");
      expect(image.hasAttribute("data-fallback")).toBe(false);
      expect(image.hasAttribute("onerror")).toBe(false);
    }
  });

  it("presents event failures as a native HA alert and clears it on recovery", async () => {
    vi.useFakeTimers();
    const { root, hass } = await mount({ refresh: 2 });
    hass.callWS.mockRejectedValueOnce(new Error("Cannot fetch <events>"));
    await vi.advanceTimersByTimeAsync(2000);
    expect(root.querySelector('ha-alert[alert-type="error"]')?.textContent).toBe("Cannot fetch <events>");
    await vi.advanceTimersByTimeAsync(2000);
    expect(root.querySelector("ha-alert")).toBeNull();
    expect(root.querySelector(".stage img")).not.toBeNull();
  });

  it.each(["reel", "timeline"])("shares one outer vertical inset in %s at both heights", async (view) => {
    const { root, click } = await mount({ view });
    const style = (selector: string) => getComputedStyle(root.querySelector(selector)!);
    const inset = () => style("#body").getPropertyValue("padding-block");
    expect(inset()).toBe("16px");
    expect(style(".chips,.tl").paddingTop || "0px").toBe("0px");
    if (view === "reel") expect(style(".thumbs").paddingBottom || "0px").toBe("0px");
    else expect(style(".stage").marginBottom).toBe("0px");
    root.querySelector("ha-card")!.classList.add("fixed-height");
    expect(inset()).toBe("8px");
    click("#play");
    expect(inset()).toBe("8px");
  });

  it("defers thumbnail requests but loads both full snapshots immediately", async () => {
    const { root, click } = await mount();
    expect(root.querySelectorAll('.thumbs img[loading="lazy"]')).toHaveLength(events.length);
    click("#fs");
    expect(root.querySelectorAll(".stage img, .lb img")).toHaveLength(2);
    expect(root.querySelector('.stage img[loading="lazy"], .lb img[loading="lazy"]')).toBeNull();
  });

  it.each(["reel", "timeline"])("keeps the selection visible without resetting a manually scrolled %s", async (view) => {
    vi.useFakeTimers();
    const { root, click, hass } = await mount({ view, refresh: 2 });
    const strip = () => root.querySelector<HTMLElement>(".thumbs, .tl")!;
    // Two 80px entries fit. Model horizontal positions only, leaving the dashboard stationary.
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (this: HTMLElement) {
      if (this === strip()) return new DOMRect(0, 0, 160, 40);
      return new DOMRect(Number(this.dataset.i || 0) * 80 - strip().scrollLeft, 0, 80, 40);
    });
    strip().scrollLeft = 80;
    await vi.advanceTimersByTimeAsync(2000);
    expect(strip().scrollLeft).toBe(80);
    click('[data-i="2"]');
    expect(strip().scrollLeft).toBe(80);
    hass.callWS.mockResolvedValueOnce([{ ...events[0], id: "new", start_time: 400 }, ...events]);
    await vi.advanceTimersByTimeAsync(2000);
    expect(strip().scrollLeft).toBe(160);
    click(".stage .next");
    expect(strip().scrollLeft).toBe(0);
    click("#fs");
    click(".lb .prev");
    expect(strip().scrollLeft).toBe(160);
  });

  // Model the browser's horizontal viewport and deliver scroll events explicitly.
  // The actual strip and choice elements must survive slideshow ticks and refreshes.
  function browsingStrip(root: ShadowRoot, initialWidth = 80) {
    const row = root.querySelector<HTMLElement>(".thumbs, .tl")!;
    let width = initialWidth;
    Object.defineProperty(row, "clientWidth", { get: () => width });
    Object.defineProperty(row, "scrollWidth", { get: () => row.children.length * 80 });
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (this: HTMLElement) {
      if (this === row) return new DOMRect(0, 0, width, 40);
      if (this.parentElement === row)
        return new DOMRect(Number(this.dataset.i) * 80 - row.scrollLeft, 0, 80, 40);
      return new DOMRect();
    });
    const scroll = (left: number) => {
      row.scrollLeft = left;
      row.dispatchEvent(new Event("scroll"));
    };
    const press = () => row.dispatchEvent(new PointerEvent("pointerdown", {
      pointerId: 7, pointerType: "touch", isPrimary: true, button: 0, bubbles: true,
    }));
    const release = (type = "pointerup") => window.dispatchEvent(new PointerEvent(type, {
      pointerId: 7, pointerType: "touch", isPrimary: true,
    }));
    return { row, scroll, press, release, setWidth: (value: number) => { width = value; } };
  }

  it.each(["reel", "timeline"])("pauses while browsing %s, then advances independently until a selection restores following", async (view) => {
    vi.useFakeTimers();
    const { root, click, snapshot } = await mount({ view, slideshow: 2 });
    const { row, scroll, press, release } = browsingStrip(root);
    await vi.advanceTimersByTimeAsync(32);
    const first = row.firstElementChild;
    await vi.advanceTimersByTimeAsync(2000);
    expect(snapshot(".stage")).toContain("/middle/");
    expect(row.scrollLeft).toBe(80);
    row.dispatchEvent(new Event("scroll")); // the card's own scroll must not detach it
    await vi.advanceTimersByTimeAsync(2000);
    expect(snapshot(".stage")).toContain("/first/");
    expect(row.scrollLeft).toBe(160);
    row.dispatchEvent(new Event("scroll"));

    press();
    scroll(0);
    await vi.advanceTimersByTimeAsync(4000);
    expect(snapshot(".stage")).toContain("/first/");
    release("pointercancel"); // the browser takes over the native swipe
    await vi.advanceTimersByTimeAsync(100);
    scroll(40); // momentum after the pointer is released
    await vi.advanceTimersByTimeAsync(100);
    scroll(80);
    await vi.advanceTimersByTimeAsync(180 + 1999);
    expect(snapshot(".stage")).toContain("/first/");
    await vi.advanceTimersByTimeAsync(1);
    expect(snapshot(".stage")).toContain("/latest/");
    expect(row.scrollLeft).toBe(80); // wrapping must not pull the browser back
    expect(root.querySelector(".thumbs, .tl")).toBe(row);
    expect(row.firstElementChild).toBe(first);

    click('[data-event-id="middle"]');
    expect(snapshot(".stage")).toContain("/middle/");
    expect(row.scrollLeft).toBe(80);
    await vi.advanceTimersByTimeAsync(1000);
    click('[data-event-id="middle"]'); // even choosing the current event resets the interval
    await vi.advanceTimersByTimeAsync(1999);
    expect(snapshot(".stage")).toContain("/middle/");
    await vi.advanceTimersByTimeAsync(1);
    expect(snapshot(".stage")).toContain("/first/");
    expect(row.scrollLeft).toBe(160);
  });

  it.each(["reel", "timeline"])("keeps %s events anchored through a refresh and resize during manual browsing", async (view) => {
    vi.useFakeTimers();
    let resize!: () => void;
    vi.stubGlobal("ResizeObserver", class {
      constructor(callback: () => void) { resize = callback; }
      observe() {}
      disconnect() {}
    });
    const { root, hass, snapshot } = await mount({ view, slideshow: 2, refresh: 2 });
    const { row, scroll, press, release, setWidth } = browsingStrip(root);
    await vi.advanceTimersByTimeAsync(32);
    press();
    scroll(80);
    const middle = row.querySelector('[data-event-id="middle"]');
    hass.callWS.mockResolvedValue([{ ...events[0], id: "new", start_time: 400 }, ...events]);
    await vi.advanceTimersByTimeAsync(2100);
    expect(root.querySelector(".thumbs, .tl")).toBe(row);
    expect(row.children).toHaveLength(3); // do not disrupt native momentum/drag
    expect(snapshot(".stage")).toContain("/latest/");
    release();
    await vi.advanceTimersByTimeAsync(180);
    expect(row.children).toHaveLength(4);
    expect(row.querySelector('[data-event-id="middle"]')).toBe(middle);
    expect(row.scrollLeft).toBe(160); // keep the same visible event after prepending
    setWidth(120);
    resize();
    await vi.advanceTimersByTimeAsync(32);
    expect(row.scrollLeft).toBe(160);
    await vi.advanceTimersByTimeAsync(2000);
    expect(snapshot(".stage")).toContain("/middle/");
    expect(row.scrollLeft).toBe(160);
    expect(root.querySelector(".thumbs, .tl")).toBe(row);
  });

  it.each(["reel", "timeline"])("selects the event by ID if %s receives new deliveries during a gesture", async (view) => {
    vi.useFakeTimers();
    const { root, hass, click, snapshot } = await mount({ view, slideshow: 2, refresh: 2 });
    const { row, press, scroll, release } = browsingStrip(root);
    await vi.advanceTimersByTimeAsync(32);
    press();
    scroll(80);
    hass.callWS.mockResolvedValue([{ ...events[0], id: "new", start_time: 400 }, ...events]);
    await vi.advanceTimersByTimeAsync(2000);
    release();
    click('[data-i="1"]'); // still the old middle event, not the new index 1
    expect(snapshot(".stage")).toContain("/middle/");
    expect(row.scrollLeft).toBe(160);
    expect(row.querySelector('[aria-pressed="true"]')?.getAttribute("data-event-id")).toBe("middle");
    await vi.advanceTimersByTimeAsync(1999);
    expect(snapshot(".stage")).toContain("/middle/");
    await vi.advanceTimersByTimeAsync(1);
    expect(snapshot(".stage")).toContain("/first/");
  });

  it.each(["reel", "timeline"])("does not start a disabled slideshow when browsing %s", async (view) => {
    vi.useFakeTimers();
    const { root, click, snapshot } = await mount({ view, slideshow: 0 });
    const { row, scroll } = browsingStrip(root);
    await vi.advanceTimersByTimeAsync(32);
    row.dispatchEvent(new WheelEvent("wheel", { deltaX: 80 }));
    scroll(80);
    await vi.advanceTimersByTimeAsync(5000);
    expect(snapshot(".stage")).toContain("/latest/");
    click('[data-event-id="middle"]');
    await vi.advanceTimersByTimeAsync(5000);
    expect(snapshot(".stage")).toContain("/middle/");
    expect(row.scrollLeft).toBe(80);
  });

  it("preserves desktop hover pauses without a sticky touch hover after selecting an event", async () => {
    vi.useFakeTimers();
    const { click, snapshot } = await mount({ slideshow: 2 });
    card.dispatchEvent(new PointerEvent("pointerenter", { pointerType: "mouse" }));
    await vi.advanceTimersByTimeAsync(4000);
    expect(snapshot(".stage")).toContain("/latest/");
    card.dispatchEvent(new PointerEvent("pointerleave", { pointerType: "mouse" }));
    card.dispatchEvent(new PointerEvent("pointerenter", { pointerType: "touch" }));
    click('[data-event-id="middle"]');
    await vi.advanceTimersByTimeAsync(2000);
    expect(snapshot(".stage")).toContain("/first/");
  });

  it("recovers from an interrupted drag without restarting a disconnected card", async () => {
    vi.useFakeTimers();
    const { root, snapshot } = await mount({ slideshow: 2 });
    const { row, press, scroll } = browsingStrip(root);
    await vi.advanceTimersByTimeAsync(32);
    press();
    scroll(80);
    window.dispatchEvent(new Event("blur"));
    await vi.advanceTimersByTimeAsync(2180);
    expect(snapshot(".stage")).toContain("/middle/");
    expect(row.scrollLeft).toBe(80);
    press();
    scroll(160);
    card.remove();
    window.dispatchEvent(new Event("blur"));
    await vi.advanceTimersByTimeAsync(6000);
    expect(snapshot(".stage")).toContain("/middle/");
  });

  it.each(["reel", "timeline"])("does not resume playback while a video is open after browsing %s", async (view) => {
    vi.useFakeTimers();
    const { root, click, snapshot } = await mount({ view, slideshow: 2 });
    const { scroll } = browsingStrip(root);
    await vi.advanceTimersByTimeAsync(32);
    scroll(80);
    click("#play");
    const player = root.querySelector("ha-hls-player");
    await vi.advanceTimersByTimeAsync(5000);
    expect(root.querySelector("ha-hls-player")).toBe(player);
    click(".back");
    expect(snapshot(".stage")).toContain("/latest/");
    await vi.advanceTimersByTimeAsync(2000);
    expect(snapshot(".stage")).toContain("/middle/");
  });

  it.each(["reel", "timeline"])("keeps the selected %s entry visible across width changes without restarting playback", async (view) => {
    vi.useFakeTimers();
    let resize!: () => void;
    vi.stubGlobal("ResizeObserver", class {
      constructor(callback: () => void) { resize = callback; }
      observe() {}
      disconnect() {}
    });
    const { root, click, hass } = await mount({ view, grid_options: { rows: 4 } });
    click('[data-i="2"]');
    click("#play");
    const player = root.querySelector("ha-hls-player")!;
    const row = root.querySelector<HTMLElement>(".thumbs, .tl")!;
    const selected = row.querySelector<HTMLElement>('[aria-pressed="true"]')!;
    let width = 300;
    Object.defineProperty(row, "clientWidth", { get: () => width });
    vi.spyOn(row, "getBoundingClientRect").mockImplementation(() => new DOMRect(0, 0, width, 40));
    vi.spyOn(selected, "getBoundingClientRect").mockImplementation(() =>
      new DOMRect(200 - row.scrollLeft, 0, 100, 40));
    const layout = async (nextWidth: number) => {
      width = nextWidth;
      resize();
      await vi.advanceTimersByTimeAsync(32);
    };
    await layout(300);
    expect(row.scrollLeft).toBe(0);
    await layout(160);
    expect(row.scrollLeft).toBe(140);
    row.scrollLeft = 0;
    await layout(160); // A height-only update must respect manual browsing.
    expect(row.scrollLeft).toBe(0);
    await layout(300);
    await layout(160);
    expect(row.scrollLeft).toBe(140);
    expect(root.querySelector("ha-hls-player")).toBe(player);
    expect(hass.callWS).toHaveBeenCalledTimes(2);
  });

  it.each([true, false])("clears an expired filter only after a successful refresh (show_all=%s)", async (show_all) => {
    vi.useFakeTimers();
    const { root, click, hass, snapshot } = await mount({ show_all, refresh: 2 });
    click('.chip[data-co="ups"]');
    hass.callWS.mockRejectedValueOnce(new Error("offline"));
    await vi.advanceTimersByTimeAsync(4000);
    expect(snapshot(".stage")).toContain("/middle/");
    hass.callWS.mockResolvedValueOnce([events[0]]);
    await vi.advanceTimersByTimeAsync(2000);
    expect(snapshot(".stage")).toContain("/latest/");
    expect(root.querySelector(".empty")).toBeNull();
    await vi.advanceTimersByTimeAsync(2000);
    expect(root.querySelectorAll(".thumbs button")).toHaveLength(3);
  });

  it.each(["success", "failure"])("ignores an older refresh's late %s", async (result) => {
    vi.useFakeTimers();
    const { root, hass, snapshot } = await mount({ refresh: 2 });
    let finish!: () => void;
    hass.callWS.mockReturnValueOnce(new Promise((resolve, reject) => {
      finish = () => result === "success" ? resolve([events[0]]) : reject(new Error("stale"));
    })).mockResolvedValueOnce([events[1]]);
    await vi.advanceTimersByTimeAsync(4000);
    expect(snapshot(".stage")).toContain("/middle/");
    finish();
    await vi.advanceTimersByTimeAsync(0);
    expect(root.querySelector("ha-alert")).toBeNull();
    expect(snapshot(".stage")).toContain("/middle/");
  });

  it("discards a superseded vehicle response before requesting more categories", async () => {
    vi.useFakeTimers();
    const { hass, snapshot } = await mount({ refresh: 2, persons: true, unrecognized: true });
    let finish!: (value: unknown[]) => void;
    hass.callWS.mockClear().mockResolvedValueOnce([events[0]])
      .mockReturnValueOnce(new Promise(resolve => { finish = resolve; }))
      .mockResolvedValueOnce([events[1]]).mockResolvedValueOnce([]).mockResolvedValueOnce([]);
    await vi.advanceTimersByTimeAsync(4000);
    finish([]);
    await vi.advanceTimersByTimeAsync(0);
    expect(hass.callWS).toHaveBeenCalledTimes(5);
    expect(snapshot(".stage")).toContain("/middle/");
  });

  it("keeps thumbnails horizontally scrollable with HA's thin themed scrollbar", async () => {
    const { root } = await mount();
    const strip = root.querySelector(".thumbs")!;
    for (const color of ["#c2c2c2", "#6e6e6e"]) {
      card.style.setProperty("--scrollbar-thumb-color", color);
      const style = getComputedStyle(strip);
      expect(style.overflowX).toBe("auto");
      expect(style.getPropertyValue("scrollbar-width")).toBe("thin");
      expect(style.getPropertyValue("scrollbar-color")).toBe(`${color} transparent`);
    }
  });

  it.each(["reel", "timeline"])("fades scrolling rows in %s while leaving wrapped filters clear", async (view) => {
    const { root } = await mount({ view });
    const rules = Array.from(root.querySelector("style")!.sheet!.cssRules)
      .filter((rule): rule is CSSStyleRule => "selectorText" in rule);
    const fade = rules.find(rule => rule.style.getPropertyValue("mask-image").includes("linear-gradient"))!;
    const fades = (selector: string) => Array.from(root.querySelectorAll(fade.selectorText)).includes(root.querySelector(selector)!);
    const row = view === "reel" ? ".thumbs" : ".tl";
    expect(fades(row)).toBe(true);
    if (view === "reel") expect(fades(".chips")).toBe(false);
    root.querySelector("ha-card")!.classList.add("fixed-height");
    expect(fades(row)).toBe(true);
    if (view === "reel") expect(fades(".chips")).toBe(true);
  });

  it("uses HA buttons and icons for every floating control on both snapshots", async () => {
    const { root, click } = await mount();
    click("#fs");
    for (const selector of [".stage", ".lb"]) {
      const area = root.querySelector(selector)!;
      const icons = Array.from(area.querySelectorAll("ha-icon-button ha-icon"), el => el.getAttribute("icon"));
      expect(icons).toEqual(["mdi:chevron-left", "mdi:chevron-right",
        ...(selector === ".stage" ? ["mdi:fullscreen", "mdi:play"] : [])]);
      expect(root.querySelector('ha-adaptive-dialog > .play[slot="headerActionItems"] ha-icon')?.getAttribute("icon")).toBe("mdi:video-outline");
      expect(area.querySelector("button, [style*='icon-button-size']")).toBeNull();
      expect(area.querySelectorAll("ha-icon-button[label]")).toHaveLength(icons.length);
    }
    expect(root.querySelector(".stage + .thumbs")).not.toBeNull();
  });

  it("uses the native camera player's media button dimensions and keeps compact cards compact", async () => {
    const { root, click } = await mount();
    click("#fs");
    const rules = Array.from(root.querySelector("style")!.sheet!.cssRules)
      .filter((rule): rule is CSSStyleRule => "selectorText" in rule);
    const nativeSize = rules.find(rule => rule.style.getPropertyValue("--ha-icon-button-size") === "40px")!;
    expect(nativeSize.style.getPropertyValue("--mdc-icon-size")).toBe("22px");
    for (const selector of [".stage .prev", ".stage #play", ".stage #fs", ".lb .next"])
      expect(root.querySelector(selector)?.matches(nativeSize.selectorText)).toBe(true);
    expect(root.querySelector('ha-adaptive-dialog > .play')?.matches(nativeSize.selectorText)).toBe(false);
    const styles = root.querySelector("style")!.textContent!;
    expect(styles).toContain("@container (width < 220px)");
    expect(styles).toContain("--ha-icon-button-size:var(--ha-space-8,32px)");
    expect(styles).toContain("@container (height < 144px)");
    expect(styles).toContain("--step:calc(var(--ha-icon-button-size,40px)");
    expect(root.querySelector(".chip")?.getAttribute("size")).toBe("s");
  });

  it.each(["reel", "timeline"])("aligns the snapshot caption and outer controls in %s with HA spacing at both widths", async view => {
    const { root } = await mount({ view });
    const css = Array.from(root.querySelector("style")!.sheet!.cssRules);
    const rules = css.filter((rule): rule is CSSStyleRule => "selectorText" in rule);
    const value = (rule: CSSStyleRule, property: string) => rule.style.getPropertyValue(property).replace(/\s/g, "");
    const stage = root.querySelector(".stage")!;
    const caption = stage.querySelector(".cap")!;
    const badge = caption.querySelector(".badge")!;
    const timestamp = caption.querySelector("span:last-child")!;
    const edge = rules.find(rule => value(rule, "--edge") === "var(--ha-space-2,8px)")!;
    expect(stage.matches(edge.selectorText)).toBe(true);
    const padding = rules.find(rule => caption.matches(rule.selectorText) && value(rule, "padding-inline") === "var(--edge)")!;
    expect(value(padding, "inset-inline")).toBe("0");
    expect(value(padding, "justify-content")).toBe("space-between");
    expect(caption.firstElementChild).toBe(badge);
    expect(caption.lastElementChild).toBe(timestamp);
    const prev = stage.querySelector(".prev")!;
    const next = stage.querySelector(".next")!;
    const expand = stage.querySelector("#fs")!;
    const play = stage.querySelector("#play")!;
    expect(rules.some(rule => prev.matches(rule.selectorText) && value(rule, "inset-inline-start") === "var(--edge)")).toBe(true);
    for (const control of [next, expand, play])
      expect(rules.some(rule => control.matches(rule.selectorText) && value(rule, "inset-inline-end") === "var(--edge)")).toBe(true);
    const compact = css.find(rule => rule.cssText.startsWith("@container (width < 220px)")) as CSSGroupingRule;
    const compactRules = Array.from(compact.cssRules).filter((rule): rule is CSSStyleRule => "selectorText" in rule);
    const compactEdge = compactRules.find(rule => value(rule, "--edge") === "var(--ha-space-1,4px)")!;
    for (const element of [caption, prev, next, expand, play])
      expect(element.matches(compactEdge.selectorText)).toBe(true);
    expect(root.querySelector(".chips,.tl")!.matches(compactEdge.selectorText)).toBe(false);
  });

  // Use real DOM event propagation with synthetic touch coordinates. Browser
  // scrolling, click synthesis and the HA sheet remain owned by their hosts.
  const finger = (x: number, y: number, id = 1) => ({ clientX: x, clientY: y, identifier: id });
  function touch(image: Element, type: string, touches: ReturnType<typeof finger>[], changedTouches = touches) {
    const event = new Event(type, { bubbles: true, composed: true, cancelable: true });
    Object.defineProperties(event, {
      touches: { value: touches },
      changedTouches: { value: changedTouches },
    });
    image.dispatchEvent(event);
    return event;
  }
  function swipe(image: Element, dx: number, dy = 0) {
    touch(image, "touchstart", [finger(100, 100)]);
    touch(image, "touchmove", [finger(100 + dx, 100 + dy)]);
    return touch(image, "touchend", [], [finger(100 + dx, 100 + dy)]);
  }

  it.each(["reel", "timeline"])("swipes between the large %s snapshots and preserves the existing arrows and order", async (view) => {
    const { root, snapshot, click } = await mount({ view, sort: "oldest" });
    const image = () => root.querySelector(".stage > img")!;
    expect(image().hasAttribute("data-swipe")).toBe(true);
    expect(snapshot(".stage")).toContain("/first/");
    expect(swipe(image(), -65).defaultPrevented).toBe(true);
    expect(snapshot(".stage")).toContain("/middle/");
    expect(root.querySelector("[data-event-id='middle']")?.getAttribute("aria-pressed")).toBe("true");
    expect(root.querySelector("ha-adaptive-dialog")).toBeNull();
    swipe(image(), 65);
    expect(snapshot(".stage")).toContain("/first/");
    swipe(image(), 65);
    expect(snapshot(".stage")).toContain("/latest/");
    click(".stage .next");
    expect(snapshot(".stage")).toContain("/first/");
    expect(root.querySelectorAll(".stage .nav")).toHaveLength(2);
  });

  it("honors the current filter and the visual direction in RTL", async () => {
    const { root, click, snapshot } = await mount();
    click('.chip[data-co="dhl"]');
    let image = root.querySelector<HTMLElement>(".stage > img")!;
    swipe(image, -60);
    expect(snapshot(".stage")).toContain("/first/");
    image = root.querySelector<HTMLElement>(".stage > img")!;
    image.style.direction = "rtl";
    swipe(image, 60);
    expect(snapshot(".stage")).toContain("/latest/");
    expect(root.querySelector(".thumbs")?.children).toHaveLength(2);
  });

  it.each(["dialog", "bottom-sheet"])("swipes enlarged snapshots without taking over native vertical dismissal in %s", async (mode) => {
    vi.useFakeTimers();
    const { root, click, snapshot } = await mount({ slideshow: 2 });
    vi.spyOn(AdaptiveDialog.prototype, "mode", "get").mockReturnValue(mode);
    click("#fs");
    const dialog = root.querySelector("ha-adaptive-dialog")!;
    const image = () => root.querySelector(".lb > img")!;
    const moves = vi.fn();
    const starts = vi.fn();
    const ends = vi.fn();
    document.addEventListener("touchmove", moves);
    document.addEventListener("touchstart", starts);
    document.addEventListener("touchend", ends);
    try {
      touch(image(), "touchstart", [finger(100, 100)]);
      touch(image(), "touchmove", [finger(103, 103)]); // undecided slop
      expect(touch(image(), "touchmove", [finger(32, 113)]).defaultPrevented).toBe(false);
      expect(touch(image(), "touchend", [], [finger(30, 114)]).defaultPrevented).toBe(true);
      expect(moves).not.toHaveBeenCalled(); // HA must not drag the sheet on a horizontal swipe
      expect(starts).toHaveBeenCalledTimes(1);
      expect(ends).toHaveBeenCalledTimes(1); // HA can still clean up its gesture
      expect(root.querySelector("ha-adaptive-dialog")).toBe(dialog);
      expect(snapshot(".lb")).toContain("/middle/");
      expect(snapshot(".stage")).toContain("/middle/");
      await vi.advanceTimersByTimeAsync(5000);
      expect(snapshot(".lb")).toContain("/middle/");

      expect(swipe(image(), 5, 65).defaultPrevented).toBe(false);
      expect(moves).toHaveBeenCalledTimes(1);
      expect(ends).toHaveBeenCalledTimes(2);
      expect(snapshot(".lb")).toContain("/middle/");
      dismiss(root);
      await vi.advanceTimersByTimeAsync(2000);
      expect(snapshot(".stage")).toContain("/first/");
    } finally {
      document.removeEventListener("touchmove", moves);
      document.removeEventListener("touchstart", starts);
      document.removeEventListener("touchend", ends);
    }
  });

  it("does not navigate on a tap, pinch, ambiguous diagonal, short drag or cancelled swipe", async () => {
    const { root, snapshot } = await mount();
    const image = root.querySelector<HTMLElement>(".stage > img")!;
    expect(swipe(image, -20).defaultPrevented).toBe(true);
    expect(swipe(image, -60, 58).defaultPrevented).toBe(false);
    touch(image, "touchstart", [finger(100, 100)]);
    expect(touch(image, "touchmove", [finger(80, 100)]).defaultPrevented).toBe(false);
    touch(image, "touchstart", [finger(100, 100), finger(120, 120, 2)]);
    expect(touch(image, "touchmove", [finger(30, 100), finger(180, 120, 2)]).defaultPrevented).toBe(false);
    expect(touch(image, "touchend", [], [finger(30, 100), finger(180, 120, 2)]).defaultPrevented).toBe(false);
    touch(image, "touchstart", [finger(100, 100)]);
    touch(image, "touchmove", [finger(20, 100)]);
    touch(image, "touchcancel", [], [finger(20, 100)]);
    expect(snapshot(".stage")).toContain("/latest/");
    expect(root.querySelector("ha-adaptive-dialog")).toBeNull();
    expect(swipe(image, 0).defaultPrevented).toBe(false);
    image.click(); // the undisturbed native tap
    expect(snapshot(".lb")).toContain("/latest/");
  });

  it("pauses the slideshow during a snapshot swipe and restarts it from the selected event", async () => {
    vi.useFakeTimers();
    const { root, snapshot } = await mount({ slideshow: 2, refresh: 2 });
    const { row, scroll } = browsingStrip(root);
    await vi.advanceTimersByTimeAsync(32);
    scroll(80); // manual browsing detaches timeline following
    await vi.advanceTimersByTimeAsync(180);
    const image = root.querySelector(".stage > img")!;
    touch(image, "touchstart", [finger(100, 100)]);
    await vi.advanceTimersByTimeAsync(5000);
    expect(root.querySelector(".stage > img")).toBe(image);
    expect(snapshot(".stage")).toContain("/latest/");
    touch(image, "touchmove", [finger(30, 100)]);
    touch(image, "touchend", [], [finger(30, 100)]);
    expect(snapshot(".stage")).toContain("/middle/");
    expect(row.scrollLeft).toBe(80);
    await vi.advanceTimersByTimeAsync(1999);
    expect(snapshot(".stage")).toContain("/middle/");
    await vi.advanceTimersByTimeAsync(1);
    expect(snapshot(".stage")).toContain("/first/");
    expect(row.scrollLeft).toBe(160);
  });

  it("keeps the snapshot in place during a refresh and navigates relative to its event ID", async () => {
    vi.useFakeTimers();
    const { root, hass, snapshot } = await mount({ slideshow: 2, refresh: 2 });
    const image = root.querySelector(".stage > img")!;
    touch(image, "touchstart", [finger(100, 100)]);
    hass.callWS.mockResolvedValue([{ ...events[0], id: "new", start_time: 400 }, ...events]);
    await vi.advanceTimersByTimeAsync(2100);
    expect(root.querySelector(".stage > img")).toBe(image);
    expect(snapshot(".stage")).toContain("/latest/");
    touch(image, "touchmove", [finger(30, 100)]);
    touch(image, "touchend", [], [finger(30, 100)]);
    expect(snapshot(".stage")).toContain("/middle/");
    expect(root.querySelector("[data-event-id='middle']")?.getAttribute("aria-pressed")).toBe("true");
  });

  it("does not navigate from an event that expired while swiping", async () => {
    vi.useFakeTimers();
    const { root, hass, snapshot } = await mount({ slideshow: 2, refresh: 2 });
    const image = root.querySelector(".stage > img")!;
    touch(image, "touchstart", [finger(100, 100)]);
    hass.callWS.mockResolvedValue(events.slice(1));
    await vi.advanceTimersByTimeAsync(2100);
    touch(image, "touchmove", [finger(30, 100)]);
    touch(image, "touchend", [], [finger(30, 100)]);
    await vi.advanceTimersByTimeAsync(32);
    expect(snapshot(".stage")).toContain("/middle/");
    expect(root.querySelector("[data-event-id='latest']")).toBeNull();
  });

  it("keeps a native tap working when a refresh completes during the touch", async () => {
    vi.useFakeTimers();
    const { root, hass, snapshot } = await mount({ slideshow: 2, refresh: 2 });
    const image = root.querySelector<HTMLElement>(".stage > img")!;
    touch(image, "touchstart", [finger(100, 100)]);
    hass.callWS.mockResolvedValue([{ ...events[0], id: "new", start_time: 400 }, ...events]);
    await vi.advanceTimersByTimeAsync(2100);
    expect(touch(image, "touchend", [], [finger(100, 100)]).defaultPrevented).toBe(false);
    image.click();
    await vi.advanceTimersByTimeAsync(32);
    expect(snapshot(".lb")).toContain("/latest/");
    expect(root.querySelector("[data-event-id='new']")).not.toBeNull();
  });

  it("does not attach swipe handlers to a single-event snapshot", async () => {
    const { root, click, snapshot } = await mount({ slideshow: 0 }, [events[0]]);
    const image = root.querySelector(".stage > img")!;
    expect(image.hasAttribute("data-swipe")).toBe(false);
    expect(swipe(image, -65).defaultPrevented).toBe(false);
    expect(snapshot(".stage")).toContain("/latest/");
    click("#fs");
    expect(root.querySelector(".lb > img")?.hasAttribute("data-swipe")).toBe(false);
  });

  it.each(["card", "viewer"])("leaves native video gestures alone in the %s", async (surface) => {
    const { root, click } = await mount({ slideshow: 2 });
    if (surface === "viewer") click("#fs");
    const scope = surface === "viewer" ? "ha-adaptive-dialog" : ".stage";
    click(scope + " .play");
    const player = root.querySelector(scope + " ha-hls-player")!;
    expect(swipe(player, -65).defaultPrevented).toBe(false);
    expect(root.querySelector(scope + " ha-hls-player")).toBe(player);
    expect(root.querySelector(scope + " [data-swipe]")).toBeNull();
  });

  it("resumes a cancelled snapshot gesture but does not restart a disconnected card", async () => {
    vi.useFakeTimers();
    const { root, snapshot } = await mount({ slideshow: 2, refresh: 2 });
    let image = root.querySelector(".stage > img")!;
    touch(image, "touchstart", [finger(100, 100)]);
    await vi.advanceTimersByTimeAsync(2100);
    touch(image, "touchcancel", [], [finger(100, 100)]);
    await vi.advanceTimersByTimeAsync(2000);
    expect(snapshot(".stage")).toContain("/middle/");
    image = root.querySelector(".stage > img")!;
    touch(image, "touchstart", [finger(100, 100)]);
    card.remove();
    touch(image, "touchcancel", [], [finger(100, 100)]);
    await vi.advanceTimersByTimeAsync(6000);
    expect(snapshot(".stage")).toContain("/middle/");
  });

  it.each([true, false])("groups snapshot actions at the trailing edge with clips=%s", async clips => {
    const { root, click } = await mount({ clips });
    const expand = root.querySelector<HTMLElement>(".stage #fs")!;
    expect(Boolean(root.querySelector(".stage #fs + #play"))).toBe(clips);
    const rules = Array.from(root.querySelector("style")!.sheet!.cssRules)
      .filter((rule): rule is CSSStyleRule => "selectorText" in rule);
    const edge = rules.find(rule => rule.style.getPropertyValue("inset-inline-end") === "var(--edge)" && expand.matches(rule.selectorText));
    expect(edge).toBeDefined();
    if (clips) {
      expect(root.querySelector("#play")!.matches(edge!.selectorText)).toBe(true);
      click("#play");
      expect(root.querySelector(".stage .back")!.matches(edge!.selectorText)).toBe(false);
      click(".stage .back");
    }
    click("#fs");
    expect(Boolean(root.querySelector('ha-adaptive-dialog > .play[slot="headerActionItems"]'))).toBe(clips);
  });

  it.each(["inline", "bottom-sheet", "dialog"])(
    "keeps arrows on snapshots only throughout %s playback", async mode => {
      vi.useFakeTimers();
      const { root, click, hass } = await mount({ refresh: 2 });
      const inline = mode === "inline";
      const area = inline ? ".stage" : "ha-adaptive-dialog";
      if (!inline) {
        vi.spyOn(AdaptiveDialog.prototype, "mode", "get").mockReturnValue(mode);
        click("#fs");
      }
      const arrows = () => root.querySelectorAll(area + " .nav");
      expect(arrows()).toHaveLength(2);
      click(area + " .play");
      expect(arrows()).toHaveLength(0);
      const player = root.querySelector<HlsPlayer>(area + " ha-hls-player")!;
      card.hass = { ...hass, locale: { ...hass.locale, language: "en" } };
      await vi.advanceTimersByTimeAsync(2000);
      expect(player.controls).toBe(true);
      expect(root.querySelector(area + " ha-hls-player")).toBe(player);
      expect(arrows()).toHaveLength(0);
      expect(root.querySelector(area + " .back")?.getAttribute("label")).toBe("Back to image");
      click(area + " .back");
      expect(player.isConnected).toBe(false);
      expect(arrows()).toHaveLength(2);
      expect(root.querySelector(area + " .prev")?.getAttribute("label")).toBe("Previous event");
      click(area + " .next");
      expect(root.querySelector(area + " img")?.getAttribute("src")).toContain("/middle/");
    }
  );

  it("ignores an outstanding media request when disconnected", async () => {
    const { root, click, hass } = await mount({ slideshow: 2 });
    let finish!: (value: ReturnType<typeof resolvedClip>) => void;
    hass.callWS.mockReturnValueOnce(new Promise((resolve) => { finish = resolve; }));
    click("#play");
    const player = root.querySelector<HlsPlayer>("ha-hls-player")!;
    card.remove();
    finish(resolvedClip("late"));
    await Promise.resolve();
    expect(player.url).toBeUndefined();
    expect(root.querySelector("ha-adaptive-dialog")).toBeNull();
  });

  it("uses the same localized controls, wraps within the filter and keeps the selected event on close", async () => {
    const { root, click, snapshot } = await mount();
    click('.chip[data-co="dhl"]');
    click(".stage img");
    for (const selector of [".stage", ".lb"]) {
      expect(root.querySelector(selector + " .nav.prev")?.getAttribute("label")).toBe("Vorheriges Ereignis");
      expect(root.querySelector(selector + " .nav.next")?.getAttribute("label")).toBe("Nächstes Ereignis");
    }
    click(".lb .prev");
    expect(snapshot(".lb")).toContain("/first/");
    click(".lb .next");
    expect(snapshot(".lb")).toContain("/latest/");
    click(".lb .next");
    expect(snapshot(".lb")).toContain("/first/");
    dismiss(root);
    expect(root.querySelector(".lb")).toBeNull();
    expect(snapshot(".stage")).toContain("/first/");
    expect(root.querySelector(".thumbs .on")?.getAttribute("src")).toBe(snapshot(".stage"));
    click(".stage .next");
    expect(snapshot(".stage")).toContain("/latest/");
    click('.chip[data-co="ups"]');
    click("#fs");
    expect(root.querySelector(".nav")).toBeNull();
  });

  it("follows timeline order, pauses the slideshow and restarts it from the selected snapshot", async () => {
    vi.useFakeTimers();
    const { root, click, snapshot } = await mount({ view: "timeline", sort: "oldest", slideshow: 2, clips: false });
    click(".pill[data-i='1']");
    click("#fs");
    expect(snapshot(".lb")).toContain("/middle/");
    expect(root.querySelector("ha-adaptive-dialog .play")).toBeNull();
    click(".lb .next");
    await vi.advanceTimersByTimeAsync(8000);
    expect(snapshot(".lb")).toContain("/latest/");
    expect(root.querySelector(".pill.on")?.getAttribute("data-i")).toBe("2");
    dismiss(root);
    expect(root.querySelector(".lb")).toBeNull();
    await vi.advanceTimersByTimeAsync(2000);
    expect(snapshot(".stage")).toContain("/first/");
  });

  it("preserves the player across a refresh and restores event navigation on return", async () => {
    vi.useFakeTimers();
    const { root, click } = await mount({ refresh: 2 });
    click("#fs");
    click(".lb .next");
    click("ha-adaptive-dialog .play");
    const video = root.querySelector<HlsPlayer>(".lb ha-hls-player");
    await vi.advanceTimersByTimeAsync(2000);
    expect(video?.url).toBe(resolvedClip("middle").url);
    expect(root.querySelector(".lb ha-hls-player")).toBe(video);
    expect(root.querySelector("ha-adaptive-dialog .nav")).toBeNull();
    click("ha-adaptive-dialog .back");
    expect(root.querySelectorAll(".lb .nav")).toHaveLength(2);
    click(".lb .prev");
    expect(video?.isConnected).toBe(false);
    expect(root.querySelector(".lb img")?.getAttribute("src")).toContain("/latest/");
  });

  it.each(["bottom-sheet", "dialog"])("leaves player height and aspect ratio to HA in %s", async (mode) => {
    const { root, click } = await mount();
    vi.spyOn(AdaptiveDialog.prototype, "mode", "get").mockReturnValue(mode);
    click("#fs");
    click("ha-adaptive-dialog .play");
    const player = root.querySelector<HlsPlayer>("ha-hls-player")!;
    expect(player.hasAttribute("aspect-ratio")).toBe(false);
    expect(player).not.toHaveProperty("aspectRatio");
    const rules = Array.from(root.querySelector("style")!.sheet!.cssRules)
      .filter((rule): rule is CSSStyleRule => "selectorText" in rule && player.matches(String(rule.selectorText)));
    expect(rules.some(rule => rule.style.getPropertyValue("--video-max-height") === "100cqh")).toBe(true);
    expect(rules.some(rule => rule.style.height || rule.style.aspectRatio)).toBe(false);
  });

  it.each(["card", "viewer"])("uses a single native player with the visible poster in %s", async (mode) => {
    const { root, click, hass } = await mount();
    const enlarged = mode === "viewer";
    if (enlarged) click("#fs");
    const area = enlarged ? ".lb" : ".stage";
    const image = root.querySelector<HTMLImageElement>(area + " img")!;
    image.src = "/api/frigate/notifications/latest/thumbnail.jpg";
    const play = enlarged ? "ha-adaptive-dialog .play" : "#play";
    expect(root.querySelector(play + " ha-icon")?.getAttribute("icon")).toBe(enlarged ? "mdi:video-outline" : "mdi:play");
    click(play);
    const player = root.querySelector<HlsPlayer>(area + " ha-hls-player")!;
    expect(Boolean(root.querySelector("ha-adaptive-dialog"))).toBe(enlarged);
    expect(root.querySelectorAll("ha-hls-player")).toHaveLength(1);
    expect(root.querySelector("video, ha-spinner, ha-adaptive-dialog .play")).toBeNull();
    expect(player.posterUrl).toBe(image.src);
    await vi.waitFor(() => expect(player.url).toBe(resolvedClip("latest").url));
    expect(hass.callWS).toHaveBeenLastCalledWith({
      type: "media_source/resolve_media",
      media_content_id: "media-source://frigate/frigate/event/clips/entrance/latest",
    });
    expect(player.controls && player.autoPlay && player.playsInline).toBe(true);
    player.click();
    expect(player.isConnected).toBe(true);
    click((enlarged ? "ha-adaptive-dialog" : ".stage") + " .back");
    expect(player.isConnected).toBe(false);
  });

  it.each(["reel", "timeline"])("switches between clip and image on the same surface in %s", async (view) => {
    const { root, click, snapshot } = await mount({ view, grid_options: { rows: 4 } });
    for (const area of [".stage", ".lb"]) {
      if (area === ".lb") click("#fs");
      const surface = area === ".lb" ? "ha-adaptive-dialog" : ".stage";
      click(surface + " .play");
      const back = root.querySelector(surface + " ha-icon-button.back")!;
      expect(back.getAttribute("label")).toBe("Zurück zum Bild");
      expect(back.querySelector("ha-icon")?.getAttribute("icon")).toBe("mdi:image-outline");
      expect(back.getAttribute("slot")).toBe(area === ".lb" ? "headerActionItems" : null);
      expect(root.querySelector(surface + " .play")).toBeNull();
      expect(root.querySelector(area + " :is(.play,.fs,.cap)")).toBeNull();
      await Promise.resolve();
      expect(root.querySelector<HlsPlayer>(area + " > ha-hls-player")?.controls).toBe(true);
      click(surface + " .back");
      expect(snapshot(area)).toContain("/latest/");
      expect(root.querySelector(".back, ha-hls-player")).toBeNull();
      expect(Boolean(root.querySelector("ha-adaptive-dialog"))).toBe(area === ".lb");
    }
  });

  it.each(["reel", "timeline"])("keeps inline video through polling and pauses the slideshow in %s", async view => {
    vi.useFakeTimers();
    const { root, click, hass, snapshot } = await mount({ view, refresh: 2, slideshow: 2 });
    click("#play");
    const player = root.querySelector<HlsPlayer>(".stage ha-hls-player")!;
    const added = { ...events[0], id: "new", start_time: 400 };
    hass.callWS.mockResolvedValueOnce([added, ...events]);
    await vi.advanceTimersByTimeAsync(2000);
    expect(root.querySelector("ha-hls-player")).toBe(player);
    expect(player.url).toBe(resolvedClip("latest").url);
    expect(root.querySelectorAll(view === "reel" ? ".thumbs button" : ".pill")).toHaveLength(4);
    hass.callWS.mockRejectedValueOnce(new Error("offline"));
    await vi.advanceTimersByTimeAsync(2000);
    expect(root.querySelector("ha-hls-player")).toBe(player);
    await vi.advanceTimersByTimeAsync(2000);
    expect(root.querySelector("ha-hls-player")).toBe(player);
    click(".stage .back");
    expect(snapshot(".stage")).toContain("/latest/");
    await vi.advanceTimersByTimeAsync(2000);
    expect(snapshot(".stage")).toContain("/middle/");
  });

  it.each(['.thumbs button[data-i="1"]', '.chip[data-co="ups"]'])(
    "stops inline playback when selecting an event with %s", async selector => {
      const { root, click, snapshot } = await mount();
      click("#play");
      const player = root.querySelector("ha-hls-player")!;
      click(selector);
      expect(player.isConnected).toBe(false);
      expect(snapshot(".stage")).toContain("/middle/");
      expect(root.querySelector("ha-adaptive-dialog")).toBeNull();
    }
  );

  it.each(["bottom-sheet", "dialog"])("lets HA handle %s presentation and dismissal", async (mode) => {
    const { root, click, snapshot } = await mount();
    vi.spyOn(AdaptiveDialog.prototype, "mode", "get").mockReturnValue(mode);
    click("#fs");
    const dialog = root.querySelector<AdaptiveDialog>("ha-adaptive-dialog")!;
    expect(dialog.mode).toBe(mode);
    expect(dialog.open).toBe(true);
    expect(dialog.width).toBe("large");
    expect(dialog.flexContent).toBe(mode === "bottom-sheet");
    const styles = root.querySelector("style")!.textContent!;
    expect(styles).toContain("--ha-bottom-sheet-height:calc(100dvh - max(var(--safe-area-inset-top,0px),48px))");
    expect(styles).toContain("--ha-bottom-sheet-max-height:var(--ha-bottom-sheet-height)");
    expect(root.querySelector("dialog, .lbclose")).toBeNull();
    const title = dialog.headerTitle;
    click(".lb .next");
    expect(dialog.headerTitle).not.toBe(title);
    expect(dialog.headerSubtitle).toContain("entrance");
    click("ha-adaptive-dialog .play");
    const video = dialog.querySelector<HlsPlayer>("ha-hls-player")!;
    await Promise.resolve();
    expect(video.controls).toBe(true);
    dismiss(root);
    expect(video.isConnected).toBe(false);
    expect(root.querySelector(".lb")).toBeNull();
    expect(snapshot(".stage")).toContain("/middle/");
  });

  it("loads HA's dialog on a cold dashboard before opening a single viewer", async () => {
    const { root, click } = await mount();
    const get = customElements.get.bind(customElements);
    let loaded = false;
    vi.spyOn(customElements, "get").mockImplementation(name =>
      name === "ha-adaptive-dialog" && !loaded ? undefined : get(name));
    const importMoreInfoControl = vi.fn(() => { loaded = true; });
    vi.stubGlobal("loadCardHelpers", async () => ({ importMoreInfoControl }));
    vi.spyOn(customElements, "whenDefined").mockResolvedValue(AdaptiveDialog);
    click("#fs");
    click("#fs");
    await vi.waitFor(() => expect(root.querySelectorAll("ha-adaptive-dialog")).toHaveLength(1));
    expect(importMoreInfoControl).toHaveBeenCalledWith("camera");
    expect(root.querySelector(".lb img")).not.toBeNull();
  });

  it("leaves the dashboard usable when HA cannot provide the adaptive dialog", async () => {
    const { root, click, snapshot } = await mount();
    const get = customElements.get.bind(customElements);
    const unavailable = vi.spyOn(customElements, "get").mockImplementation(name =>
      name === "ha-adaptive-dialog" ? undefined : get(name));
    vi.stubGlobal("loadCardHelpers", async () => { throw new Error("offline"); });
    click("#fs");
    await vi.waitFor(() => expect(root.querySelector("ha-alert")).not.toBeNull());
    expect(root.querySelector("dialog, ha-hls-player")).toBeNull();
    expect(snapshot(".stage")).toContain("/latest/");
    unavailable.mockRestore();
    click("#fs");
    expect(root.querySelector("ha-alert")).toBeNull();
    expect(snapshot(".lb")).toContain("/latest/");
  });

  it("keeps event arrows out of the viewer when the event count changes during playback", async () => {
    vi.useFakeTimers();
    const { root, click, hass } = await mount({ refresh: 2 });
    click("#fs");
    click("ha-adaptive-dialog .play");
    const player = root.querySelector("ha-hls-player");
    expect(root.querySelector("ha-adaptive-dialog .nav")).toBeNull();
    hass.callWS.mockResolvedValueOnce([events[0]]);
    await vi.advanceTimersByTimeAsync(2000);
    expect(root.querySelector(".nav")).toBeNull();
    expect(root.querySelector("ha-hls-player")).toBe(player);
    await vi.advanceTimersByTimeAsync(2000);
    expect(root.querySelector("ha-adaptive-dialog .nav")).toBeNull();
    expect(root.querySelector("ha-hls-player")).toBe(player);
    hass.callWS.mockResolvedValueOnce([events[1]]);
    await vi.advanceTimersByTimeAsync(2000);
    expect(player?.isConnected).toBe(false);
    expect(root.querySelector(".lb img")?.getAttribute("src")).toContain("/middle/");
  });

  it("hides Play when Frigate explicitly reports no clip", async () => {
    vi.useFakeTimers();
    const { hass, root, click } = await mount({ refresh: 2 });
    hass.callWS.mockResolvedValueOnce([{ ...events[1], has_clip: false }]);
    await vi.advanceTimersByTimeAsync(2000);
    click("#fs");
    expect(root.querySelector(".play, .nav")).toBeNull();
    expect(root.querySelector(".lb img")).not.toBeNull();
  });

  it("drops a late resolution when the sheet closes and resumes the slideshow", async () => {
    vi.useFakeTimers();
    const { root, click, snapshot, hass } = await mount({ slideshow: 2 });
    let finish!: (value: ReturnType<typeof resolvedClip>) => void;
    hass.callWS.mockReturnValueOnce(new Promise((resolve) => { finish = resolve; }));
    click(".stage img");
    click("ha-adaptive-dialog .play");
    const dialog = root.querySelector("ha-adaptive-dialog")!;
    const player = dialog.querySelector<HlsPlayer>("ha-hls-player")!;
    dialog.dispatchEvent(new Event("closed"));
    finish(resolvedClip("late"));
    await vi.advanceTimersByTimeAsync(2000);
    expect(player.url).toBeUndefined();
    expect(player.isConnected).toBe(false);
    expect(snapshot(".stage")).toContain("/middle/");
  });

  it("loads HA's camera controls on demand on a fresh dashboard", async () => {
    const { root, click, hass } = await mount();
    const get = customElements.get.bind(customElements);
    let loaded = false;
    vi.spyOn(customElements, "get").mockImplementation((name) =>
      name === "ha-hls-player" && !loaded ? undefined : get(name));
    const importMoreInfoControl = vi.fn(() => { loaded = true; });
    vi.stubGlobal("loadCardHelpers", async () => ({ importMoreInfoControl }));
    const registered = vi.spyOn(customElements, "whenDefined").mockResolvedValue(HlsPlayer);
    expect(importMoreInfoControl).not.toHaveBeenCalled();
    click("#fs");
    click(".lb .next");
    click("ha-adaptive-dialog .play");
    await vi.waitFor(() => expect(root.querySelector<HlsPlayer>(".lb ha-hls-player")?.url).toBe(resolvedClip("middle").url));
    expect(importMoreInfoControl).toHaveBeenCalledWith("camera");
    expect(registered).toHaveBeenCalledWith("more-info-camera");
    expect(hass.callWS).toHaveBeenCalledTimes(2);
    expect(root.querySelector(".stage ha-hls-player")).toBeNull();
    dismiss(root);
    click("#play");
    expect(importMoreInfoControl).toHaveBeenCalledOnce();
  });

  it("uses the source camera and configured instance for a multi-camera event", async () => {
    vi.useFakeTimers();
    const { root, click, hass } = await mount({ cameras: ["entrance", "side"], instance_id: "garage", refresh: 2 });
    expect(root.querySelector("#play")).toBeNull(); // ambiguous event data
    hass.callWS.mockResolvedValueOnce([{ ...events[1], camera: "side" }]);
    await vi.advanceTimersByTimeAsync(2000);
    click("#play");
    expect(hass.callWS).toHaveBeenLastCalledWith({
      type: "media_source/resolve_media",
      media_content_id: "media-source://frigate/garage/event/clips/side/middle",
    });
  });

  it("requests a fresh HA URL each time the same clip opens", async () => {
    const { root, click, hass } = await mount();
    for (const id of ["one", "two"]) {
      hass.callWS.mockResolvedValueOnce(resolvedClip(id));
      click("#fs");
      click("ha-adaptive-dialog .play");
      const player = root.querySelector<HlsPlayer>("ha-hls-player")!;
      await vi.waitFor(() => expect(player.url).toBe(resolvedClip(id).url));
      dismiss(root);
      expect(player.isConnected).toBe(false);
    }
    expect(hass.callWS.mock.calls[1]).toEqual(hass.callWS.mock.calls[2]);
  });

  it("does not start a clip when the viewer closes while HA loads its controls", async () => {
    const { root, click, hass } = await mount();
    const get = customElements.get.bind(customElements);
    vi.spyOn(customElements, "get").mockImplementation((name) =>
      name === "ha-hls-player" ? undefined : get(name));
    const importMoreInfoControl = vi.fn();
    vi.stubGlobal("loadCardHelpers", async () => ({ importMoreInfoControl }));
    click("#fs");
    click("ha-adaptive-dialog .play");
    dismiss(root);
    await Promise.resolve();
    expect(importMoreInfoControl).not.toHaveBeenCalled();
    expect(hass.callWS).toHaveBeenCalledOnce();
    expect(root.querySelector("ha-hls-player")).toBeNull();
  });

  it("keeps the snapshot accessible if HA cannot load the camera module", async () => {
    const { root, click, hass } = await mount();
    const get = customElements.get.bind(customElements);
    vi.spyOn(customElements, "get").mockImplementation((name) =>
      name === "ha-hls-player" ? undefined : get(name));
    vi.stubGlobal("loadCardHelpers", async () => { throw new Error("Unavailable"); });
    click("#play");
    await vi.waitFor(() => expect(root.querySelector(".stage ha-alert")).not.toBeNull());
    expect(hass.callWS).toHaveBeenCalledOnce();
    click(".back");
    expect(root.querySelector(".stage img")).not.toBeNull();
  });

  it.each(["card", "viewer"])("reports resolver failures without switching players in %s", async (mode) => {
    const { root, click, hass } = await mount();
    hass.callWS.mockRejectedValueOnce(new Error("Unknown or disallowed identifier"));
    if (mode === "viewer") click("#fs");
    click(mode === "viewer" ? "ha-adaptive-dialog .play" : "#play");
    await vi.waitFor(() => expect(root.querySelector("ha-alert")?.textContent).toContain("Medien"));
    expect(root.querySelector("ha-hls-player, video, ha-spinner, ha-alert ha-button")).toBeNull();
    expect(hass.callWS).toHaveBeenCalledTimes(2);
    if (mode === "viewer") dismiss(root);
    else click(".stage .back");
    expect(root.querySelector(".stage img")).not.toBeNull();
    expect(root.querySelector("ha-alert")).toBeNull();
  });

  it("stops a late inline resolution from taking over the enlarged view", async () => {
    const { root, click, hass } = await mount();
    let finish!: (value: ReturnType<typeof resolvedClip>) => void;
    hass.callWS.mockReturnValueOnce(new Promise((resolve) => { finish = resolve; }));
    click("#play");
    const old = root.querySelector<HlsPlayer>(".stage ha-hls-player")!;
    click(".stage .back");
    click("#fs");
    click(".lb .next");
    click("ha-adaptive-dialog .play");
    finish(resolvedClip("latest"));
    await vi.waitFor(() => expect(root.querySelector<HlsPlayer>(".lb ha-hls-player")?.url).toBe(resolvedClip("middle").url));
    expect(old.url).toBeUndefined();
    expect(root.querySelectorAll("ha-hls-player")).toHaveLength(1);
  });

  it("stops inline playback if the event disappears during polling", async () => {
    vi.useFakeTimers();
    const { root, click, hass, snapshot } = await mount({ refresh: 2 });
    click("#play");
    const old = root.querySelector<HlsPlayer>(".stage ha-hls-player")!;
    hass.callWS.mockResolvedValueOnce([events[1]]);
    await vi.advanceTimersByTimeAsync(2000);
    expect(old.isConnected).toBe(false);
    expect(snapshot(".stage")).toContain("/middle/");
  });

  it("keeps a second event playing if the first resolution returns late", async () => {
    const { root, click, hass } = await mount();
    let finish!: (value: ReturnType<typeof resolvedClip>) => void;
    hass.callWS.mockReturnValueOnce(new Promise((resolve) => { finish = resolve; }));
    click("#play");
    const old = root.querySelector<HlsPlayer>("ha-hls-player")!;
    click('.thumbs button[data-i="1"]');
    click("#play");
    const current = root.querySelector<HlsPlayer>("ha-hls-player")!;
    finish(resolvedClip("latest"));
    await vi.waitFor(() => expect(current.url).toBe(resolvedClip("middle").url));
    expect(old.url).toBeUndefined();
    expect(old.isConnected).toBe(false);
    card.hass = makeHass("en");
    expect(root.querySelector("ha-hls-player")).toBe(current);
    card.remove();
    expect(current.isConnected).toBe(false);
  });

  it("keeps the selection by ID when events arrive and handles one or no remaining events", async () => {
    vi.useFakeTimers();
    const { hass, root, click, snapshot } = await mount({ refresh: 2 });
    click("#fs");
    hass.callWS.mockRejectedValueOnce(new Error("Temporary connection loss"));
    await vi.advanceTimersByTimeAsync(2000);
    click(".lb .next");
    expect(snapshot(".lb")).toContain("/middle/");
    click(".lb .prev");
    const arrival = { id: "new", start_time: 400, sub_label: "dhl" };
    hass.callWS.mockResolvedValue([arrival, ...events]);
    await vi.advanceTimersByTimeAsync(2000);
    expect(snapshot(".lb")).toContain("/latest/");
    click(".lb .prev");
    expect(snapshot(".lb")).toContain("/new/");
    hass.callWS.mockResolvedValue([events[1]]);
    await vi.advanceTimersByTimeAsync(2000);
    expect(snapshot(".lb")).toContain("/middle/");
    expect(root.querySelector(".nav")).toBeNull();
    hass.callWS.mockResolvedValue([]);
    await vi.advanceTimersByTimeAsync(2000);
    expect(root.querySelector(".lb")).toBeNull();
    expect(root.querySelector(".empty")).not.toBeNull();
  });
});
