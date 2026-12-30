import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
// Exercise the exact self-contained artifact that HACS downloads.
import "../frigate-delivery-card.js";

type CardElement = HTMLElement & {
  hass: Record<string, unknown>;
  setConfig(config: Record<string, unknown>): void;
};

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
    expect(card.shadowRoot?.querySelector("video#clipvid")).not.toBeNull();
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
      expect(root.querySelector(".lb video")).not.toBeNull();
      (root.querySelector(".lbclose") as HTMLButtonElement).click();
      expect(root.querySelector(".lb")).toBeNull();
      (root.querySelector("#play") as HTMLButtonElement).click();
      expect(root.querySelector(".stage video")).not.toBeNull();
      expect(root.querySelector("style")?.textContent).toContain(
        `.stage video,.lb video{width:100%;height:100%;object-fit:${fitMode === "cover" ? "cover" : "contain"};background:#000`
      );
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
    hass.callWS.mockResolvedValue(events);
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
    const video = viewer.querySelector("video")!;
    const pause = vi.spyOn(video, "pause");
    active = video;
    video.dispatchEvent(new Event("fullscreenchange", { bubbles: true }));
    expect(root.querySelector(".lb")).toBe(viewer);
    expect(request).toHaveBeenCalledTimes(1);
    active = null;
    viewer.dispatchEvent(new Event("fullscreenchange"));
    expect(pause).toHaveBeenCalledOnce();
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
    const video = root.querySelector<HTMLVideoElement>(".lb video");
    await vi.advanceTimersByTimeAsync(2000);
    expect(video?.src).toContain("/middle/clip.mp4");
    expect(root.querySelector(".lb video")).toBe(video);
    expect(root.querySelector(".lb .nav")).toBeNull();
    click(".lbclose");
    click("#play");
    expect(root.querySelector(".stage .nav")).toBeNull();
    click("#play");
    expect(root.querySelectorAll(".stage .nav")).toHaveLength(2);
  });

  it.each(["inline", "fullscreen"])("uses a single native player with the visible poster in %s", async (mode) => {
    const { root, click } = await mount();
    const fullscreen = mode === "fullscreen";
    if (fullscreen) click("#fs");
    const area = fullscreen ? ".lb" : ".stage";
    const image = root.querySelector<HTMLImageElement>(area + " img")!;
    image.src = "/api/frigate/notifications/latest/thumbnail.jpg";
    const play = fullscreen ? ".lbplay" : "#play";
    expect(root.querySelector(play + " ha-icon")?.getAttribute("icon")).toBe("mdi:play");
    click(play);
    const video = root.querySelector<HTMLVideoElement>(area + " video")!;
    expect(root.querySelectorAll("video")).toHaveLength(1);
    expect(video.poster).toBe(image.src);
    await Promise.resolve();
    expect(video.controls && !video.paused && video.playsInline).toBe(true);
    expect(video.src).toContain("/latest/clip.mp4");
    video.click();
    expect(video.isConnected).toBe(true);
    click(fullscreen ? ".lbclose" : "#play");
    expect(video.isConnected).toBe(false);
    expect(video.hasAttribute("src")).toBe(false);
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
    expect(root.querySelector(".stage > video[controls]")).not.toBeNull();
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
    const video = dialog.querySelector("video")!;
    await Promise.resolve();
    expect(video.controls).toBe(true);
    dialog.dispatchEvent(new Event("closed"));
    expect(video.hasAttribute("src")).toBe(false);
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

  it("lets a sheet close during signing without starting the late clip or leaving the slideshow paused", async () => {
    vi.useFakeTimers();
    const { root, click, snapshot, hass } = await mount({ slideshow: 2 });
    mockAdaptiveDialog("bottom-sheet");
    vi.spyOn(HTMLVideoElement.prototype, "canPlayType").mockReturnValue("maybe");
    let finish!: (value: { path: string }) => void;
    const pending = new Promise<{ path: string }>((resolve) => { finish = resolve; });
    hass.callWS.mockReturnValueOnce(pending);
    click(".stage img");
    click(".lbplay");
    const dialog = root.querySelector("ha-adaptive-dialog")!;
    const video = dialog.querySelector("video")!;
    dialog.dispatchEvent(new Event("closed"));
    finish({ path: "/late.m3u8" });
    await vi.advanceTimersByTimeAsync(2000);
    expect(video.hasAttribute("src")).toBe(false);
    expect(snapshot(".stage")).toContain("/middle/");
  });

  it("plays from the enlarged snapshot without first starting a clip on the card", async () => {
    const { root, click } = await mount();
    click(".stage img");
    click(".lb .next");
    expect(root.querySelector("dialog[open] .lbplay")?.getAttribute("label")).toBe("Clip abspielen");
    click(".lbplay");
    expect(root.querySelector<HTMLVideoElement>("dialog video")?.src).toContain("/middle/clip.mp4");
    expect(root.querySelector(".stage video")).toBeNull();
    click(".lbclose");
    expect(root.querySelector("video")).toBeNull();
  });

  it.each(["inline", "fullscreen"])("shows loading instead of a second Play prompt in %s", async (mode) => {
    const { root, click } = await mount();
    let started!: () => void;
    const pending = new Promise<void>((resolve) => { started = resolve; });
    const play = vi.spyOn(HTMLVideoElement.prototype, "play").mockReturnValue(pending);
    if (mode === "fullscreen") click("#fs");
    click(mode === "fullscreen" ? ".lbplay" : "#play");
    const video = root.querySelector("video")!;
    expect(play).toHaveBeenCalledOnce();
    expect(video.controls).toBe(false);
    expect(video.nextElementSibling?.localName).toBe("ha-spinner");
    expect(video.parentElement!.querySelector('ha-icon[icon="mdi:play"]')).toBeNull();
    started();
    await pending;
    expect(video.controls).toBe(true);
    expect(root.querySelector("ha-spinner")).toBeNull();
  });

  it("leaves native Play available when the browser requires a direct tap", async () => {
    vi.useFakeTimers();
    vi.spyOn(HTMLVideoElement.prototype, "canPlayType").mockReturnValue("maybe");
    const { root, hass, click } = await mount();
    hass.callWS.mockResolvedValueOnce({ path: "/gesture.m3u8" });
    vi.spyOn(HTMLVideoElement.prototype, "play").mockRejectedValue(new DOMException("Blocked", "NotAllowedError"));
    click("#fs");
    click(".lbplay");
    await vi.advanceTimersByTimeAsync(20000);
    expect(root.querySelector("video")?.controls).toBe(true);
    expect(root.querySelector("video")?.src).toContain("/gesture.m3u8");
    expect(root.querySelector("ha-spinner, ha-alert")).toBeNull();
  });

  it("falls back to MP4 only once and keeps the selected poster and controls", async () => {
    vi.spyOn(HTMLVideoElement.prototype, "canPlayType").mockReturnValue("maybe");
    vi.spyOn(HTMLVideoElement.prototype, "play").mockReturnValue(new Promise<void>(() => {}));
    const { root, hass, click } = await mount();
    hass.callWS.mockResolvedValueOnce({ path: "/playlist.m3u8" });
    click("#fs");
    click(".lb .next");
    click(".lbplay");
    const video = root.querySelector<HTMLVideoElement>(".lb video")!;
    await vi.waitFor(() => expect(video.src).toContain("playlist.m3u8"));
    expect(hass.callWS).toHaveBeenLastCalledWith(expect.objectContaining({
      type: "auth/sign_path", path: "/api/frigate/vod/event/middle/index.m3u8",
    }));
    video.dispatchEvent(new Event("error"));
    expect(root.querySelector(".lb video")).toBe(video);
    expect(video.poster).toContain("/middle/snapshot.jpg");
    expect(video.src).toContain("/middle/clip.mp4");
    video.dispatchEvent(new Event("error"));
    expect(root.querySelector(".lb video")).toBeNull();
    expect(root.querySelector("ha-spinner")).toBeNull();
    expect(root.querySelector(".lb ha-alert")?.getAttribute("alert-type")).toBe("error");
    click(".lbclose");
    expect(root.querySelector(".stage img")?.getAttribute("src")).toContain("/middle/");
  });

  it.each(["signing", "playlist"])("recovers from a stalled %s request without a late restart", async (step) => {
    vi.useFakeTimers();
    vi.spyOn(HTMLVideoElement.prototype, "canPlayType").mockReturnValue("maybe");
    const play = vi.spyOn(HTMLVideoElement.prototype, "play");
    if (step === "playlist") play.mockReturnValueOnce(new Promise<void>(() => {}));
    const { root, click, hass } = await mount();
    let finish!: (value: { path: string }) => void;
    const pending = new Promise<{ path: string }>((resolve) => { finish = resolve; });
    hass.callWS.mockReturnValueOnce(pending);
    click("#fs");
    click(".lbplay");
    const video = root.querySelector("video")!;
    if (step === "playlist") finish({ path: "/slow.m3u8" });
    await vi.advanceTimersByTimeAsync(14999);
    expect(video.controls).toBe(false);
    expect(root.querySelector("ha-spinner")).not.toBeNull();
    expect(video.src).not.toContain("clip.mp4");
    await vi.advanceTimersByTimeAsync(1);
    finish({ path: "/late.m3u8" });
    await vi.advanceTimersByTimeAsync(30000);
    expect(root.querySelector("video")).toBe(video);
    expect(video.src).toContain("/latest/clip.mp4");
    expect(video.controls).toBe(true);
    expect(root.querySelector("ha-spinner")).toBeNull();
    expect(play).toHaveBeenCalledTimes(step === "playlist" ? 2 : 1);
  });

  it("does not switch sources when a playing clip buffers or the user pauses", async () => {
    vi.useFakeTimers();
    vi.spyOn(HTMLVideoElement.prototype, "canPlayType").mockReturnValue("probably");
    const { root, click, hass } = await mount();
    hass.callWS.mockResolvedValueOnce({ path: "/playing.m3u8" });
    click("#play");
    await vi.advanceTimersByTimeAsync(1000);
    const video = root.querySelector("video")!;
    video.dispatchEvent(new Event("waiting"));
    video.pause();
    await vi.advanceTimersByTimeAsync(20000);
    expect(video.src).toContain("/playing.m3u8");
    expect(video.paused).toBe(true);
    expect(video.controls).toBe(true);
  });

  it("keeps a playing clip across language changes and resumes on MP4 after an HLS error", async () => {
    vi.spyOn(HTMLVideoElement.prototype, "canPlayType").mockReturnValue("probably");
    const { root, hass, click } = await mount();
    hass.callWS.mockResolvedValueOnce({ path: "/playlist.m3u8" });
    click("#play");
    const video = root.querySelector<HTMLVideoElement>("#clipvid")!;
    await vi.waitFor(() => expect(video.src).toContain("playlist.m3u8"));
    video.dispatchEvent(new Event("loadeddata"));
    card.hass = makeHass("en");
    expect(root.querySelector("#clipvid")).toBe(video);
    expect(video.src).toContain("/playlist.m3u8");
    video.currentTime = 4;
    video.dispatchEvent(new Event("error"));
    expect(video.src).toContain("/latest/clip.mp4");
    expect(root.querySelector(".stage ha-alert")).toBeNull();
    Object.defineProperty(video, "duration", { configurable: true, value: 30 });
    video.currentTime = 0;
    video.dispatchEvent(new Event("loadedmetadata"));
    expect(video.currentTime).toBe(4);
    video.dispatchEvent(new Event("error"));
    expect(root.querySelector(".stage ha-alert")).not.toBeNull();
    expect(video.hasAttribute("src")).toBe(false);
    click("#play");
    expect(root.querySelector(".stage img")).not.toBeNull();
  });

  it("falls back when HLS fails between the first frame and playback", async () => {
    vi.spyOn(HTMLVideoElement.prototype, "canPlayType").mockReturnValue("maybe");
    vi.spyOn(HTMLVideoElement.prototype, "play").mockReturnValueOnce(new Promise<void>(() => {}));
    const { root, click, hass } = await mount();
    hass.callWS.mockResolvedValueOnce({ path: "/playlist.m3u8" });
    click("#fs");
    click(".lbplay");
    const video = root.querySelector("video")!;
    await vi.waitFor(() => expect(video.src).toContain("playlist.m3u8"));
    video.dispatchEvent(new Event("loadeddata"));
    video.dispatchEvent(new Event("error"));
    await vi.waitFor(() => expect(video.controls).toBe(true));
    expect(video.src).toContain("/latest/clip.mp4");
    expect(root.querySelector("ha-alert, ha-spinner")).toBeNull();
  });

  it("does not resume a paused clip on a fatal stream error", async () => {
    vi.spyOn(HTMLVideoElement.prototype, "canPlayType").mockReturnValue("maybe");
    const play = vi.spyOn(HTMLVideoElement.prototype, "play");
    const { root, click, hass } = await mount();
    hass.callWS.mockResolvedValueOnce({ path: "/playlist.m3u8" });
    click("#play");
    const video = root.querySelector("video")!;
    await vi.waitFor(() => expect(video.controls).toBe(true));
    video.pause();
    video.dispatchEvent(new Event("error"));
    expect(video.src).toContain("/latest/clip.mp4");
    expect(video.paused && video.controls).toBe(true);
    expect(play).toHaveBeenCalledOnce();
    expect(root.querySelector("ha-spinner")).toBeNull();
  });

  it.each(["inline", "fullscreen"])("retries the same event in %s without blaming recording settings", async (mode) => {
    const { root, click } = await mount();
    if (mode === "fullscreen") click("#fs");
    const area = mode === "fullscreen" ? ".lb" : ".stage";
    click(area + " .next");
    click(area + (mode === "fullscreen" ? " .lbplay" : " #play"));
    const video = root.querySelector("video")!;
    const poster = video.poster;
    for (let i = 0; i < 2; i++) {
      await vi.waitFor(() => expect(video.controls).toBe(true));
      video.dispatchEvent(new Event("error"));
      const alert = root.querySelector(area + " ha-alert")!;
      expect(alert.textContent).toContain("Der Clip konnte nicht abgespielt werden.");
      expect(alert.textContent).not.toContain("Frigate");
      const retry = alert.querySelector<HTMLElement>('ha-button[slot="action"]')!;
      expect(retry.textContent).toBe("Erneut versuchen");
      retry.click();
      expect(root.querySelector(area + " video")).toBe(video);
      expect(video.src).toContain("/middle/clip.mp4");
      expect(video.poster).toBe(poster);
      expect(root.querySelector("ha-alert")).toBeNull();
    }
    click(mode === "fullscreen" ? ".lbclose" : "#play");
    expect(root.querySelector("video, ha-spinner")).toBeNull();
  });

  it("uses MP4 when playlist signing fails", async () => {
    vi.spyOn(HTMLVideoElement.prototype, "canPlayType").mockReturnValue("maybe");
    const { root, hass, click } = await mount();
    hass.callWS.mockRejectedValueOnce(new Error("Playlist unavailable"));
    click("#play");
    await vi.waitFor(() => expect(root.querySelector<HTMLVideoElement>("#clipvid")?.src).toContain("/latest/clip.mp4"));
  });

  it("ignores a late playlist when fullscreen closes and another event starts", async () => {
    vi.spyOn(HTMLVideoElement.prototype, "canPlayType").mockReturnValue("probably");
    const { root, hass, click } = await mount();
    let finish!: (value: { path: string }) => void;
    const pending = new Promise<{ path: string }>((resolve) => { finish = resolve; });
    hass.callWS.mockReturnValueOnce(pending).mockResolvedValueOnce({ path: "/second.m3u8" });
    click("#fs");
    click(".lbplay");
    const old = root.querySelector<HTMLVideoElement>(".lb video")!;
    expect(old.poster).toContain("/latest/snapshot.jpg");
    click(".lbclose");
    click(".stage .next");
    click("#play");
    finish({ path: "/old.m3u8" });
    await pending;
    const current = root.querySelector<HTMLVideoElement>("#clipvid")!;
    expect(old.hasAttribute("src")).toBe(false);
    expect(current.src).toContain("/second.m3u8");
    card.remove();
    expect(current.hasAttribute("src")).toBe(false);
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
