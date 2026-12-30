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
    expect(card.shadowRoot?.querySelector("#fs")?.getAttribute("label")).toBe("Fullscreen");
    expect(card.shadowRoot?.querySelector(".chip.all")?.textContent).toContain("All (1)");

    (card.shadowRoot?.querySelector("#play") as HTMLButtonElement).click();
    expect(card.shadowRoot?.querySelector(".stage ha-hls-player")).not.toBeNull();
    (card.shadowRoot?.querySelector("#play") as HTMLButtonElement).click();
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
    expect(card.shadowRoot?.querySelector("#fs")?.getAttribute("label")).toBe("Vollbild");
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
    "uses safe video fit %s in inline and fullscreen playback", async (fitMode) => {
      const Card = customElements.get("frigate-delivery-card") as CustomElementConstructor;
      const card = new Card() as CardElement;
      card.setConfig({ camera: "entrance", fit_mode: fitMode, slideshow: 0 });
      document.body.append(card);
      mounted.push(card);
      card.hass = makeHass();
      await vi.waitFor(() => expect(card.shadowRoot?.querySelector("#fs")).not.toBeNull());
      const root = card.shadowRoot!;
      (root.querySelector("#fs") as HTMLButtonElement).click();
      (root.querySelector(".lbplay") as HTMLButtonElement).click();
      const expected = fitMode === "cover" ? "cover" : "contain";
      expect(root.querySelector<HlsPlayer>(".lb ha-hls-player")?.fitMode).toBe(expected);
      (root.querySelector(".lbclose") as HTMLButtonElement).click();
      expect(root.querySelector(".lb")).toBeNull();
      (root.querySelector("#play") as HTMLButtonElement).click();
      expect(root.querySelector<HlsPlayer>(".stage ha-hls-player")?.fitMode).toBe(expected);
      (root.querySelector("#play") as HTMLButtonElement).click();
      expect(root.querySelector(".stage > img")).not.toBeNull();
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

  async function mount(config: Record<string, unknown> = {}) {
    const hass = makeHass("de");
    hass.callWS.mockImplementation(async (request) => request.type === "media_source/resolve_media"
      ? resolvedClip(request.media_content_id.split("/").pop())
      : events);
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
    Reflect.deleteProperty(document, "fullscreenEnabled");
    vi.useRealTimers();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  // happy-dom has native dialog handling but no Fullscreen API.
  function mockFullscreen(request: () => Promise<void>) {
    const stub = vi.fn(request);
    const create = document.createElement.bind(document);
    vi.spyOn(document, "createElement").mockImplementation((tag) => {
      const el = create(tag);
      if (tag === "div") el.requestFullscreen = stub;
      return el;
    });
    return stub;
  }

  it("keeps one native fullscreen session across navigation and releases playback on browser exit", async () => {
    const { root, click, snapshot } = await mount();
    const request = mockFullscreen(async () => {});
    click("#fs");
    const viewer = root.querySelector<HTMLElement>(".lb")!;
    expect(request.mock.contexts).toEqual([viewer]);
    let active: Element | null = viewer;
    Object.defineProperty(root, "fullscreenElement", { get: () => active });
    viewer.dispatchEvent(new Event("fullscreenchange"));
    click(".lb .next");
    click(".lbplay");
    const video = viewer.querySelector("ha-hls-player")!;
    active = video;
    video.dispatchEvent(new Event("fullscreenchange", { bubbles: true }));
    expect(root.querySelector(".lb")).toBe(viewer);
    expect(request).toHaveBeenCalledTimes(1);
    active = null;
    viewer.dispatchEvent(new Event("fullscreenchange"));
    expect(video.isConnected).toBe(false);
    expect(root.querySelector("dialog")).toBeNull();
    expect(snapshot(".stage")).toContain("/middle/");
  });

  it("keeps the native modal usable when fullscreen is denied and handles native dismissal", async () => {
    const { root, click, snapshot } = await mount();
    mockFullscreen(async () => { throw new TypeError("Denied"); });
    click(".stage img");
    await Promise.resolve();
    const dialog = root.querySelector("dialog")!;
    expect(dialog.open).toBe(true);
    click(".lb .prev");
    expect(snapshot(".lb")).toContain("/first/");
    dialog.close();
    await vi.waitFor(() => expect(root.querySelector("dialog")).toBeNull());
    expect(snapshot(".stage")).toContain("/first/");
  });

  it("removes the modal when disconnected while a fullscreen request is pending", async () => {
    const { root, click } = await mount({ slideshow: 2 });
    let deny!: () => void;
    mockFullscreen(() => new Promise((_, reject) => { deny = reject; }));
    click("#fs");
    card.remove();
    deny();
    await Promise.resolve();
    expect(root.querySelector("dialog")).toBeNull();
  });

  it("uses the same localized controls, wraps within the filter and keeps the selected event on close", async () => {
    const { root, click, snapshot } = await mount();
    click('.chip[data-co="dhl"]');
    click(".stage img");
    for (const selector of [".stage", ".lb"]) {
      expect(root.querySelector(selector + " .nav.prev")?.getAttribute("aria-label")).toBe("Vorheriges Ereignis");
      expect(root.querySelector(selector + " .nav.next")?.getAttribute("title")).toBe("Nächstes Ereignis");
    }
    click(".lb .prev");
    expect(snapshot(".lb")).toContain("/first/");
    click(".lb .next");
    expect(snapshot(".lb")).toContain("/latest/");
    click(".lb .next");
    expect(snapshot(".lb")).toContain("/first/");
    click(".lbclose");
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
    expect(root.querySelector(".lbplay")).toBeNull();
    click(".lb .next");
    await vi.advanceTimersByTimeAsync(8000);
    expect(snapshot(".lb")).toContain("/latest/");
    expect(root.querySelector(".pill.on")?.getAttribute("data-i")).toBe("2");
    click(".lb img");
    expect(root.querySelector(".lb")).toBeNull();
    await vi.advanceTimersByTimeAsync(2000);
    expect(snapshot(".stage")).toContain("/first/");
  });

  it("plays the new selection and keeps navigation hidden during playback, even across a refresh", async () => {
    vi.useFakeTimers();
    const { root, click } = await mount({ refresh: 2 });
    click("#fs");
    click(".lb .next");
    click(".lbplay");
    const video = root.querySelector<HlsPlayer>(".lb ha-hls-player");
    await vi.advanceTimersByTimeAsync(2000);
    expect(video?.url).toBe(resolvedClip("middle").url);
    expect(root.querySelector(".lb ha-hls-player")).toBe(video);
    expect(root.querySelector(".lb .nav")).toBeNull();
    click(".lbclose");
    click("#play");
    expect(root.querySelector(".stage .nav")).toBeNull();
    click("#play");
    expect(root.querySelectorAll(".stage .nav")).toHaveLength(2);
  });

  it.each(["inline", "fullscreen"])("uses a single native player with the visible poster in %s", async (mode) => {
    const { root, click, hass } = await mount();
    const fullscreen = mode === "fullscreen";
    if (fullscreen) click("#fs");
    const area = fullscreen ? ".lb" : ".stage";
    const image = root.querySelector<HTMLImageElement>(area + " img")!;
    image.src = "/api/frigate/notifications/latest/thumbnail.jpg";
    const play = fullscreen ? ".lbplay" : "#play";
    expect(root.querySelector(play + " ha-icon")?.getAttribute("icon")).toBe("mdi:play");
    click(play);
    const player = root.querySelector<HlsPlayer>(area + " ha-hls-player")!;
    expect(root.querySelectorAll("ha-hls-player")).toHaveLength(1);
    expect(root.querySelector("video, ha-spinner, .playbtn.lbplay")).toBeNull();
    expect(player.posterUrl).toBe(image.src);
    await vi.waitFor(() => expect(player.url).toBe(resolvedClip("latest").url));
    expect(hass.callWS).toHaveBeenLastCalledWith({
      type: "media_source/resolve_media",
      media_content_id: "media-source://frigate/frigate/event/clips/entrance/latest",
    });
    expect(player.controls && player.autoPlay && player.playsInline).toBe(true);
    player.click();
    expect(player.isConnected).toBe(true);
    click(fullscreen ? ".lbclose" : "#play");
    expect(player.isConnected).toBe(false);
  });

  it.each(["reel", "timeline"])("leaves all native video controls unobstructed in %s", async (view) => {
    const { root, click, snapshot } = await mount({ view, grid_options: { rows: 4 } });
    click("#play");
    const strip = root.querySelector(view === "reel" ? ".thumbs" : ".tl")!;
    const back = root.querySelector("ha-icon-button#play")!;
    expect(back.parentElement).toBe(strip.parentElement);
    expect(back.getAttribute("label")).toBe("Zurück zum Bild");
    await Promise.resolve();
    expect(root.querySelector(".stage")!.children).toHaveLength(1);
    expect(root.querySelector<HlsPlayer>(".stage > ha-hls-player")?.controls).toBe(true);
    click("ha-icon-button#play");
    expect(snapshot(".stage")).toContain("/latest/");
    expect(root.querySelector(".events ha-icon-button")).toBeNull();
  });

  function mockAdaptiveDialog(mode: "bottom-sheet" | "dialog", fullscreenEnabled = true) {
    const get = customElements.get.bind(customElements);
    const create = document.createElement.bind(document);
    const request = vi.fn(async () => {});
    vi.spyOn(customElements, "get").mockImplementation((name) =>
      name === "ha-adaptive-dialog" ? class extends HTMLElement {} : get(name)
    );
    vi.spyOn(document, "createElement").mockImplementation((tag) => {
      const element = create(tag);
      if (tag === "ha-adaptive-dialog") Object.assign(element, { mode });
      if (tag === "div") element.requestFullscreen = request;
      return element;
    });
    Object.defineProperty(document, "fullscreenEnabled", { configurable: true, value: fullscreenEnabled });
    return request;
  }

  it.each(["bottom-sheet", "dialog"] as const)("uses HA's %s and lets HA dismiss the viewer", async (mode) => {
    const { root, click, snapshot } = await mount();
    const request = mockAdaptiveDialog(mode, mode === "bottom-sheet");
    click("#fs");
    const dialog = root.querySelector("ha-adaptive-dialog") as HTMLElement & {
      open: boolean; headerTitle: string; flexContent: boolean;
    };
    expect(dialog.open).toBe(true);
    expect(dialog.flexContent).toBe(true);
    expect(request).not.toHaveBeenCalled();
    expect(root.querySelector("dialog")).toBeNull();
    expect(dialog.querySelector(".lbclose")).toBeNull();
    const title = dialog.headerTitle;
    click(".lb .next");
    expect(dialog.headerTitle).not.toBe(title);
    click(".lbplay");
    const video = dialog.querySelector<HlsPlayer>("ha-hls-player")!;
    await Promise.resolve();
    expect(video.controls).toBe(true);
    dialog.dispatchEvent(new Event("closed"));
    expect(video.isConnected).toBe(false);
    expect(root.querySelector(".lb")).toBeNull();
    expect(snapshot(".stage")).toContain("/middle/");
  });

  it("keeps the desktop fullscreen gesture when HA selects dialog mode", async () => {
    const { root, click } = await mount();
    const request = mockAdaptiveDialog("dialog");
    click("#fs");
    expect(request).toHaveBeenCalledOnce();
    expect(root.querySelector("ha-adaptive-dialog")).toBeNull();
    expect(root.querySelector("dialog[open] .lbplay")).not.toBeNull();
    click(".lbclose");
  });

  it("drops a late resolution when the sheet closes and resumes the slideshow", async () => {
    vi.useFakeTimers();
    const { root, click, snapshot, hass } = await mount({ slideshow: 2 });
    mockAdaptiveDialog("bottom-sheet");
    let finish!: (value: ReturnType<typeof resolvedClip>) => void;
    hass.callWS.mockReturnValueOnce(new Promise((resolve) => { finish = resolve; }));
    click(".stage img");
    click(".lbplay");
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
    click(".lbplay");
    await vi.waitFor(() => expect(root.querySelector<HlsPlayer>(".lb ha-hls-player")?.url).toBe(resolvedClip("middle").url));
    expect(importMoreInfoControl).toHaveBeenCalledWith("camera");
    expect(registered).toHaveBeenCalledWith("more-info-camera");
    expect(hass.callWS).toHaveBeenCalledTimes(2);
    expect(root.querySelector(".stage ha-hls-player")).toBeNull();
    click(".lbclose");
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
      click(".lbplay");
      const player = root.querySelector<HlsPlayer>("ha-hls-player")!;
      await vi.waitFor(() => expect(player.url).toBe(resolvedClip(id).url));
      click(".lbclose");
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
    click(".lbplay");
    click(".lbclose");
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
    click("#play");
    expect(root.querySelector(".stage img")).not.toBeNull();
  });

  it.each(["inline", "fullscreen"])("reports resolver failures without switching players in %s", async (mode) => {
    const { root, click, hass } = await mount();
    hass.callWS.mockRejectedValueOnce(new Error("Unknown or disallowed identifier"));
    if (mode === "fullscreen") click("#fs");
    click(mode === "fullscreen" ? ".lbplay" : "#play");
    await vi.waitFor(() => expect(root.querySelector("ha-alert")?.textContent).toContain("Medien"));
    expect(root.querySelector("ha-hls-player, video, ha-spinner, ha-alert ha-button")).toBeNull();
    expect(hass.callWS).toHaveBeenCalledTimes(2);
    click(mode === "fullscreen" ? ".lbclose" : "#play");
    expect(root.querySelector(".stage img")).not.toBeNull();
    expect(root.querySelector("ha-alert")).toBeNull();
  });

  it("keeps a second event playing if the first resolution returns late", async () => {
    const { root, click, hass } = await mount();
    let finish!: (value: ReturnType<typeof resolvedClip>) => void;
    hass.callWS.mockReturnValueOnce(new Promise((resolve) => { finish = resolve; }));
    click("#play");
    const old = root.querySelector<HlsPlayer>("ha-hls-player")!;
    click(".thumbs img[data-i='1']");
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
