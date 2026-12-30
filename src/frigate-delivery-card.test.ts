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
    expect(card.shadowRoot?.querySelector("#play")?.getAttribute("title")).toBe("Play clip");
    expect(card.shadowRoot?.querySelector("#fs")?.getAttribute("title")).toBe("Fullscreen");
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
    expect(card.shadowRoot?.querySelector("#play")?.getAttribute("title")).toBe("Clip abspielen");
    expect(card.shadowRoot?.querySelector("#fs")?.getAttribute("aria-label")).toBe("Vollbild");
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
      expect(root.querySelector(".lb video")?.classList.contains("crop")).toBe(fitMode === "cover");
      (root.querySelector(".lbclose") as HTMLButtonElement).click();
      expect(root.querySelector(".lb")).toBeNull();
      (root.querySelector("#play") as HTMLButtonElement).click();
      expect(root.querySelector(".stage video")).not.toBeNull();
      expect(root.querySelector("style")?.textContent).toContain(
        `object-fit:${fitMode === "cover" ? "cover" : "contain"};background:#000`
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
    vi.useRealTimers();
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
