# Frigate Delivery Card

[![HACS Default](https://img.shields.io/badge/HACS-Default-41BDF5.svg)](https://github.com/hacs/default)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://github.com/thomasgregg/frigate-delivery-card/blob/main/LICENSE)
![GitHub release (latest by date)](https://img.shields.io/github/v/release/thomasgregg/frigate-delivery-card)

See **which delivery companies visited your home, when they arrived, and what happened** — all from your Home Assistant dashboard. Frigate Delivery Card turns your camera events into a simple, browsable history with snapshots and video clips, so it is easy to check whether a parcel arrived, identify the courier, or review missed activity.

It works especially well with Frigate+ logo recognition for couriers such as DHL, DPD, GLS, UPS, Amazon, and FedEx. Everything is gathered automatically from Frigate, with no extra snapshot automations, folders, or cleanup jobs to manage.

![Screenshot of the Frigate Delivery Card](https://raw.githubusercontent.com/thomasgregg/frigate-delivery-card/main/docs/screenshot.png)

## Features

- **Sub_label filtering** — show only events with specific sub_labels (delivery companies, recognized faces, license plates)
- **Two views** — `reel` (slideshow + thumbnail strip) and `timeline` (brand-colored time pills above the slideshow)
- **Brand-colored badges** for every courier the Frigate+ model supports (DHL, DPD, GLS, UPS, Amazon, Hermes, FedEx, USPS, PostNL, PostNord, Royal Mail, An Post, Canada Post, Purolator, NZ Post) on captions, chips and timeline pills; unknown couriers fall back to theme colors
- **Sort order** — newest first (default) or oldest first
- **Clip playback** — select Play to watch the recording directly in the card. The photo button returns to the snapshot. Use the player’s fullscreen control for video fullscreen. Set `clips: false` to hide clip actions.
- **Enlarged view** — tap the snapshot or Expand to open a swipeable Home Assistant sheet on phones or a dialog on larger screens. The video icon in the header starts the recording. The same button changes to a photo icon to return to the snapshot. Close with × or swipe the sheet down.
- **Event navigation** — both views use the same Home Assistant HLS player and pause the slideshow during playback. Switching events stops the recording and shows the selected snapshot. On small videos, use the thumbnails or timeline in the card and the header arrows in the enlarged view.
- **"Other" stops** (optional, `unrecognized: true`) — also show vehicles that stopped without any courier logo, as a gray **OTHER** category. Catches unbranded subcontractor vans (looking at you, Amazon DSPs) that no logo model can identify. The minimum stop duration (`unrecognized_min_duration`, default 30 s) filters out drive-bys
- **PERSON category** (optional, `persons: true`) — also show every person event as its own teal **PERSON** chip: couriers walking to the door, visitors, passers-by. Note that person and vehicle events are separate objects in Frigate, so a delivery shows up as both a courier event and a person event
- **Thumbnail fallback** — events without a saved snapshot (e.g. brief drive-by detections) are still shown using Frigate's always-available event thumbnail
- **Visual editor** — full UI configuration in the dashboard card editor, no YAML required; options are grouped into collapsible sections (View & playback, Time range, OTHER stops, Advanced)
- **English and German** — the card and visual editor automatically follow each user's Home Assistant profile language; regional variants and formatting preferences are respected, with English fallback
- **Auto-advancing slideshow** with configurable interval, pauses on hover
- **Filter chips** per company/sub_label with live event counts; tapping the active chip clears the filter, the OTHER chip always comes last, and the ALL chip can be hidden with `show_all: false`
- **Time-range based** — rolling window (e.g. last 24 h) or **today only** (since midnight in the profile time zone); retention is handled entirely by your Frigate settings
- **Auto-refresh** (default every 2 minutes)
- Also filters by `labels` and `zones`, so it doubles as e.g. a *"person at the mailbox"* card
- Theme-aware styling, no runtime dependencies, ~13 KB compressed

## How it works

The card talks to the [Frigate Home Assistant integration](https://github.com/blakeblackshear/frigate-hass-integration)'s websocket API (`frigate/events/get`), which natively supports `sub_labels` filtering. The integration serves snapshots through its notification proxy. For playback the card sends the event, camera and instance to Home Assistant’s `media_source/resolve_media` and passes the resulting URL to `ha-hls-player`. Everything stays inside Home Assistant — the browser never talks to the Frigate server directly.

## Requirements

- [Frigate](https://frigate.video) with snapshots enabled for the relevant camera
- The [Frigate Home Assistant integration](https://github.com/blakeblackshear/frigate-hass-integration) (v5+)
- For delivery company recognition: a [Frigate+](https://frigate.video/plus/) model that assigns company sub_labels, with the labels listed under `objects: track:` in your Frigate config
- Clip playback requires recordings in Frigate and **Enable the media browser** in the Frigate integration’s options. The player is an internal Home Assistant frontend component, so availability can vary with the installed frontend.

## Themes and languages

The card inherits the dashboard theme. Filters and timeline entries use Home
Assistant buttons. Courier colors stay recognizable in light and dark themes.
White controls on a dark background keep the arrows visible over camera images.

Home Assistant supplies the shared navigation and playback labels. The card
and editor translate Frigate-specific text into **English and German**, with
English as the fallback. Regional language variants such as `de-AT` retain their
own date and time formatting.

Event times and the **Today** filter follow your Home Assistant profile. If you
choose the server time zone, midnight stays aligned with your home while you
travel. A rolling window always covers the configured number of hours.

Configuration keys and values remain unchanged and untranslated, so existing
YAML continues to work in every language.

## Installation

### HACS (recommended)

[![Open Frigate Delivery Card in HACS](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=thomasgregg&repository=frigate-delivery-card&category=plugin)

1. Open **HACS** in Home Assistant
2. Search for **Frigate Delivery Card** and download it
3. Reload your browser (HACS registers the resource automatically)

Frigate Delivery Card is included in the HACS default repository list; no custom repository setup is needed. Existing installations continue to receive updates through HACS without reinstalling.

### Manual

1. Download `frigate-delivery-card.js` from the [latest release](https://github.com/thomasgregg/frigate-delivery-card/releases)
2. Copy it to `/config/www/frigate-delivery-card.js`
3. Add a dashboard resource: **Settings → Dashboards → ⋮ → Resources → Add**, URL `/local/frigate-delivery-card.js`, type **JavaScript module**

## Configuration

To configure the card visually, edit your dashboard, select **Add card**, and search for **Frigate Delivery Card**. Select it and use the visual editor to enter your Frigate camera name and adjust the options below. YAML configuration is also supported.

| Option | Type | Default | Description |
|---|---|---|---|
| `type` | string | **required** | `custom:frigate-delivery-card` |
| `camera` | string | **required*** | Frigate camera name (as in your Frigate config) |
| `cameras` | list | – | Multiple Frigate camera names (*alternative to `camera`) |
| `sub_labels` | list | all supported couriers | Sub_labels to show. Defaults to every courier the Frigate+ model supports. Set `[]` to disable sub_label filtering |
| `labels` | list | – | Optional Frigate object-label filter that restricts the main event query, e.g. `[person]`; unlike `persons`, it does not add a separate category query |
| `zones` | list | – | Optional zone filter, e.g. `[mailbox]` |
| `view` | string | `reel` | `reel` or `timeline` |
| `fit_mode` | string | `contain` | Video fit in Appearance: `contain` shows the entire recording; `cover` crops to fill the player |
| `sort` | string | `newest` | Event order: `newest` or `oldest` first |
| `clips` | boolean | `true` | Show the ▶ clip-playback button (requires Frigate recordings and Media Browser) |
| `show_all` | boolean | `true` | Show the ALL filter chip (total count + one-tap filter reset). With `false`, tap the active chip to clear the filter |
| `unrecognized` | boolean | `false` | Also show vehicle stops without a courier logo as an "unrecognized" category |
| `unrecognized_min_duration` | number | `30` | Minimum stop duration in seconds to count as an OTHER stop |
| `persons` | boolean | `false` | Also show all person events as a PERSON category |
| `period` | string | `hours` | Time range: `hours` (rolling look-back window) or `today` (since midnight in the profile time zone) |
| `hours` | number | `24` | Look-back window in hours (only used when `period: hours`) |
| `limit` | number | `100` | Maximum events to fetch |
| `slideshow` | number | `6` | Auto-advance interval in seconds, `0` to disable |
| `refresh` | number | `120` | Refetch interval in seconds |
| `instance_id` | string | `frigate` | Frigate instance / client id (only needed for multi-instance setups) |

### Sections dashboard sizing

The card uses automatic height by default, preserving the natural 16:9 snapshot area and allowing company filters to wrap. In a Sections dashboard you can resize it down to these supported minimums:

| View | Default size | Minimum size |
|---|---:|---:|
| Reel | 12 columns × automatic height | 6 columns × 4 rows |
| Timeline | 12 columns × automatic height | 6 columns × 3 rows |

When you choose a fixed row height, the card automatically switches to a compact layout: the media area uses the remaining height, filters and thumbnails scroll horizontally, and the overlay adapts to the available space. The minimums prevent combinations where content would be clipped or too small to read or tap. Wider cards still need the listed minimum row count—for example, Reel at 12 × 4—because width and height are resized independently.

### Examples

**Delivery reel — last 24 h:**

```yaml
type: custom:frigate-delivery-card
camera: entrance
hours: 24
```

**Timeline — brand-colored time pills, deliveries today only (resets at midnight in the profile time zone):**

```yaml
type: custom:frigate-delivery-card
camera: entrance
view: timeline
period: today
```

**Only specific couriers:**

```yaml
type: custom:frigate-delivery-card
camera: entrance
sub_labels:
  - dhl
  - dpd
  - ups
period: today
```

**Who was at the mailbox (zone + label instead of sub_label):**

```yaml
type: custom:frigate-delivery-card
camera: entrance
sub_labels: []
labels:
  - person
zones:
  - mailbox
hours: 48
slideshow: 0
```

**Recognized license plates across two cameras:**

```yaml
type: custom:frigate-delivery-card
cameras:
  - entrance
  - carport
sub_labels:
  - Flitzer
  - Volvo
hours: 72
```

## Recommended Frigate settings

The card only shows what Frigate keeps, so a few Frigate settings make a big difference:

```yaml
objects:
  track:
    - person
    - car
    - package
    - license_plate
    # every delivery logo the Frigate+ model supports:
    - dhl
    - dpd
    - gls
    - ups
    - amazon
    - fedex
    - usps
    - postnl
    - postnord
    - royal_mail
    - an_post
    - canada_post
    - purolator
    - nzpost

cameras:
  your_camera:
    objects:
      filters:
        car:
          min_area: 20000   # see note below
    snapshots:
      enabled: true
      retain:
        default: 14         # see note below

record:
  enabled: true
  alerts:
    post_capture: 15        # see note below
    retain:
      days: 14
  detections:
    post_capture: 15
    retain:
      days: 14
```

Why these settings:

- **Track every courier logo** — attribute labels that aren't in `objects: track:` are silently discarded, and a weaker false-positive from another courier may win instead. Tracking unused couriers costs nothing.
- **`snapshots: retain:` controls the card's history** — Frigate deletes the *event itself* when its snapshot retention expires, so with `retain: default: 1` your card can never look back more than a day, regardless of the card's `hours` setting. Match it to your record retention.
- **`min_area` on car** — Frigate saves the snapshot from the frame with the highest detection confidence. High-resolution detection can score a half-out-of-frame van at the image edge higher than the nicely framed one; a `min_area` filter (~2 % of the frame at 1280×720) makes those sliver detections ineligible, so snapshots show the van properly framed. Tune to your camera: the value is in pixels of the detect resolution.
- **`post_capture: 15`** — extends each event clip 15 s past the detection, so the clip actually shows where the package was left, not just the van arriving.
- **Detect at a decent resolution** (e.g. 1280×720) — logo recognition needs pixels; very low detect resolutions miss small or distant logos.

## Example automation

The card pairs nicely with a notification automation on the same events. This one listens to Frigate's MQTT topic and fires exactly once per delivery — when the courier sub_label is *newly* assigned to the vehicle:

```yaml
alias: Delivery Driver
description: Announce and notify when a courier logo is detected
mode: single
max_exceeded: silent
triggers:
  - trigger: mqtt
    topic: frigate/events
conditions:
  - condition: time
    after: "07:00:00"
    before: "22:00:00"
  - condition: template
    # Fire only when the courier sub_label is NEWLY assigned. Frigate re-publishes
    # updates for tracked objects continuously - without this transition check, a
    # parked van with a visible logo re-triggers on every update.
    value_template: >
      {% set p = trigger.payload_json %}
      {% set targets = ['dhl', 'dpd', 'gls', 'ups', 'amazon', 'fedex', 'usps',
                        'postnl', 'postnord', 'royal_mail', 'an_post',
                        'canada_post', 'purolator', 'nzpost'] %}
      {% set sl = p.after.sub_label %}
      {% set a = ((sl[0] if sl is not string else sl) | lower | trim) if sl is not none else '' %}
      {% set bsl = p.before.sub_label if p.before is defined and p.before else none %}
      {% set b = ((bsl[0] if bsl is not string else bsl) | lower | trim) if bsl is not none else '' %}
      {{ p.after.camera == 'entrance' and a in targets and b not in targets }}
actions:
  - variables:
      company: >-
        {{ (trigger.payload_json.after.sub_label[0]
            if trigger.payload_json.after.sub_label is not string
            else trigger.payload_json.after.sub_label) | lower | trim }}
  - action: notify.mobile_app_your_phone
    data:
      title: "🚚 {{ company | upper }} has arrived!"
      message: "Frigate detected the {{ company | upper }} logo at the entrance."
      data:
        # Use the EVENT SNAPSHOT (the best detection frame - the same image the
        # card shows), NOT a live camera grab: the logo is often confirmed only
        # after the vehicle has moved on, so a live image may show an empty street.
        image: "/api/frigate/notifications/{{ trigger.payload_json.after.id }}/snapshot.jpg"
  - delay:
      minutes: 5
```

`mode: single` plus the final delay acts as a cooldown, so one delivery produces one notification even while the van stays in view.

## Troubleshooting

- **"No matching events"** — check that events in the window actually carry the sub_label (Frigate UI → Explore → filter by sub label).
- **Card shows fewer days than expected** — your Frigate `snapshots: retain:` is shorter than the card's look-back window (see recommended settings above).
- **Card doesn't load / unknown card type** — hard-refresh the browser (Ctrl+Shift+R) after installation.
- **"Unable to find Frigate instance"** — set `instance_id` to your Frigate client id (only relevant with multiple Frigate instances).
- **Sub_labels are case-sensitive as stored by Frigate** — the card lowercases companies for chips, but the query filter must match what Frigate stores (Frigate+ logo labels are lowercase).
- **A clip won’t open** — try the same event in **Media → Frigate → Clips** with **Web browser** selected. If Frigate is missing, check **Enable the media browser** in the integration options. The card no longer switches to a separate MP4 URL.

## A note on privacy & legality

Camera surveillance is regulated differently around the world. In many countries (including Germany and much of the EU), **recording public streets, sidewalks, or your neighbor's property is restricted or illegal** — video surveillance is generally only permitted on your own private grounds, and areas beyond it may need to be excluded. Before pointing a camera at your entrance, check your local laws, consider masking out public areas (Frigate supports motion masks and zones for this), and be transparent with visitors where required. This project only displays what your Frigate installation records — the legal responsibility for what you record lies with you.

## Credits

Inspired by the sub_label filtering gap in the excellent [Advanced Camera Card](https://github.com/dermotduffy/advanced-camera-card) ([issue #2255](https://github.com/dermotduffy/advanced-camera-card/issues/2255)). Built on the [Frigate HA integration](https://github.com/blakeblackshear/frigate-hass-integration) websocket API.

## License

[MIT](https://github.com/thomasgregg/frigate-delivery-card/blob/main/LICENSE)
