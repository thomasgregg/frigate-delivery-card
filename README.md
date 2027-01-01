# Frigate Delivery Card

[![Open in Home Assistant Marketplace](https://img.shields.io/badge/Home%20Assistant-Marketplace-03a9f4)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=thomasgregg&repository=frigate-delivery-card&category=plugin)
[![Latest release](https://img.shields.io/github/v/release/thomasgregg/frigate-delivery-card)](https://github.com/thomasgregg/frigate-delivery-card/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

A Home Assistant dashboard card for Frigate. Browse deliveries by courier or time, view snapshots and watch recordings.

[Installation](#installation) · [Visual editor](#visual-editor) · [Examples](#examples) · [Configuration](#configuration) · [Troubleshooting](#troubleshooting)

![Frigate Delivery Card showing a DHL van, courier filters and thumbnails of recent visits](docs/hero.jpg)

## Features

![The same DHL visit in Reel with courier filters and thumbnails on the left, and in Timeline with color-coded timestamps on the right](docs/reel-and-timeline.png)

- **Reel** combines a snapshot slideshow, thumbnails and event counts by courier.
- **Timeline** shows each visit as a color-coded timestamp.
- **Swipe navigation** moves between snapshots on touch devices, in both the card and the enlarged viewer.
- **Filters** support Frigate+ courier logos, custom sub-labels, objects and zones. Optional categories include people and cars without a recognized logo.
- **History** covers today or a rolling time window. Event times follow your Home Assistant profile.

## Snapshots and recordings

Swipe left or right on a snapshot or use the arrows to browse visits. Tap the snapshot to see it up close.

The slideshow pauses while you scroll through the thumbnails or timeline. When you stop scrolling, the slideshow resumes, but the list stays where you left it. Select a thumbnail or time to continue the slideshow from that visit.

Select **Play** to watch a recording on your dashboard. If you’ve already opened the snapshot, use the video camera icon in the top right.

![The same Frigate snapshot in a desktop dialog and a phone sheet, with the video button in each header](docs/viewer.webp)

## Installation

The card uses snapshots and recordings managed by [Frigate](https://frigate.video/) through the [Frigate integration for Home Assistant](https://docs.frigate.video/integrations/home-assistant/).

| Feature | Requirements |
|---|---|
| Full snapshots | Snapshots enabled for the camera. The event thumbnail serves as a fallback. |
| Courier recognition | A Frigate+ model with the relevant logos in `objects.track`. Custom sub-labels also work. |
| Video playback | Recording enabled in Frigate and **Enable the media browser** selected in the integration options. |

### Install from the Home Assistant Marketplace

[![Open Frigate Delivery Card in the Home Assistant Marketplace](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=thomasgregg&repository=frigate-delivery-card&category=plugin)

1. Use the button above or go to **Settings → Marketplace** and search for **Frigate Delivery Card**.
2. Select **Install** and confirm.
3. Reload your dashboard, enter edit mode and select **Add card**.
4. Choose **Frigate Delivery Card**, enter your Frigate camera name (for example, `entrance`) and select **Save**.

<details>
<summary>Manual installation</summary>

1. Download `frigate-delivery-card.js` from the [latest release](https://github.com/thomasgregg/frigate-delivery-card/releases/latest).
2. Copy the file to `/config/www/frigate-delivery-card.js`.
3. Under **Settings → Dashboards → ⋮ → Resources**, add `/local/frigate-delivery-card.js` as a **JavaScript module**.
4. Reload the dashboard and add the card as described above.

</details>

## Visual editor

The visual editor supports a single Frigate camera, preset couriers and custom sub-labels. [Multi-camera configurations](#recognized-vehicles-across-two-cameras) use YAML.

![Home Assistant visual editor with the camera name, courier picker and five settings sections](docs/editor.webp)

The card follows the dashboard theme and preserves courier brand colors. The card and editor support English and German, with English as the fallback.

### Sections dashboard sizing

**Fit height to content** preserves the 16:9 snapshot and lets filters wrap. Fixed-height cards use horizontal scrolling for filters and previews. Snapshot overlay controls use Home Assistant’s native camera player dimensions and adapt to narrow cards, with the courier badge and timestamp aligned to the controls.

| View | Default size | Minimum size |
|---|---|---|
| Reel | 12 columns, automatic height | 6 columns × 4 rows |
| Timeline | 12 columns, automatic height | 6 columns × 3 rows |

## Examples

### Deliveries in the last 24 hours

The default Reel shows the newest event first and refreshes every two minutes.

```yaml
type: custom:frigate-delivery-card
camera: entrance
```

### Today’s timeline

```yaml
type: custom:frigate-delivery-card
camera: entrance
view: timeline
period: today
```

### Selected couriers and unmarked vehicles

A daily view of DHL, DPD and UPS deliveries plus cars that stopped for at least 45 seconds without a sub-label.

```yaml
type: custom:frigate-delivery-card
camera: entrance
sub_labels: [dhl, dpd, ups]
period: today
unrecognized: true
unrecognized_min_duration: 45
```

### People at the mailbox

Person events in the mailbox zone over the last 48 hours, with the slideshow and video playback disabled.

```yaml
type: custom:frigate-delivery-card
camera: entrance
sub_labels: []
labels: [person]
zones: [mailbox]
hours: 48
slideshow: 0
clips: false
```

### Recognized vehicles across two cameras

The `cameras` list combines events from both cameras. The sub-labels are vehicle names saved by Frigate.

```yaml
type: custom:frigate-delivery-card
cameras: [entrance, carport]
sub_labels: [Flitzer, Volvo]
hours: 72
```

## Configuration

Only `type: custom:frigate-delivery-card` and a camera selection (`camera` or `cameras`) are required.

### Events and filters

| Option | Default | Description |
|---|---|---|
| `camera` | Required for one camera | Frigate camera name. |
| `cameras` | — | List of camera names for a multi-camera card. Use YAML. |
| `sub_labels` | 14 courier labels | List of exact Frigate sub-labels. Set `[]` to remove this filter. |
| `labels` | All objects | Object labels for the main query, such as `[car]` or `[person]`. |
| `zones` | All zones | Frigate zone names applied to all queries. |
| `persons` | `false` | Add a separate query for person events. |
| `unrecognized` | `false` | Add a separate query for cars with no sub-label. |
| `unrecognized_min_duration` | `30` | Minimum stop in seconds for **Other**. |
| `instance_id` | `frigate` | Frigate instance ID for installations with multiple instances. |

**Person** and **Other** add events only when `sub_labels` contains at least one entry. With `sub_labels: []`, use `labels` to choose which objects appear. For example, `labels: [person]` shows people alone.

<details>
<summary>Default courier labels and colors</summary>

```yaml
sub_labels: [dhl, dpd, gls, ups, amazon, fedex, usps, postnl,
             postnord, royal_mail, an_post, canada_post, purolator, nzpost]
```

The card uses brand colors for these labels and for `hermes` if you add it manually. Other custom labels use your theme. Recognition depends on the model and tracking settings in Frigate.

</details>

### View and playback

| Option | Default | Description |
|---|---|---|
| `view` | `reel` | Choose `reel` for filters and thumbnails or `timeline` for event times. |
| `sort` | `newest` | Choose `newest` or `oldest` first. |
| `show_all` | `true` | Show the **All** filter in Reel. You can always clear a filter by selecting it again. |
| `clips` | `true` | Show playback actions for events with recordings. |
| `fit_mode` | `contain` | Show the full video with `contain` or crop it to fill the player with `cover`. |
| `slideshow` | `6` | Seconds between snapshots. Manual scrolling briefly pauses automatic advance without resetting the strip. Set `0` to disable automatic advance. |

### Time range and refresh

| Option | Default | Description |
|---|---|---|
| `period` | `hours` | Use `hours` for a rolling window or `today` for events since midnight. |
| `hours` | `24` | Length of the rolling window in hours. |
| `limit` | `100` | Maximum events per query. Extra categories can bring the combined total above this limit. |
| `refresh` | `120` | Seconds between event queries. |

## Frigate settings and notifications

The [Frigate setup guide](docs/frigate.md) covers logo tracking, snapshot and recording retention, camera tuning and an optional [phone notification automation](docs/frigate.md#delivery-notifications). The card works independently of the automation.

## Troubleshooting

| Symptom | What to check |
|---|---|
| No matching events | In Frigate **Explore**, check the camera, time range and exact sub-label spelling. Try `sub_labels: []` to see events without the courier filter. |
| A courier appears in lowercase | The card preserves Frigate’s spelling. If both `DHL` and `dhl` are returned, they share one filter. The first event in display order supplies its name. |
| Play is missing | Check `clips` and whether Frigate has a recording for that event. A snapshot can exist without a recording. |
| A recording won’t play | Try the same clip under **Media → Frigate → Clips** with **Web browser** selected. Check **Enable the media browser** in the integration options and Home Assistant’s [Media Source](https://www.home-assistant.io/integrations/media_source/). |
| History ends early | Check the time range, per-query limit and what Frigate still retains. |
| A filter clears on refresh | When the last matching event leaves the time range, the card shows the remaining events. |
| Unable to find Frigate instance | Check `instance_id` against your Frigate integration. |
| Unknown card type | Check the dashboard resource and hard-refresh your browser. |

## Privacy

The card displays events through Home Assistant. Before sharing a dashboard or screenshot, check the footage for people, license plates and private areas. To exclude an area from recordings, adjust the camera angle or use a camera privacy mask and verify the saved video. Frigate’s [motion masks](https://docs.frigate.video/configuration/masks/) and [zones](https://docs.frigate.video/configuration/zones/) control detection and event handling. They do not obscure recorded pixels. Check the rules that apply where you live.

## Credits and license

Built on the [Frigate Home Assistant integration](https://github.com/blakeblackshear/frigate-hass-integration). Inspired by the [discussion about sub-label filtering in Advanced Camera Card](https://github.com/dermotduffy/advanced-camera-card/issues/2255).

[MIT License](LICENSE)

---

[⭐ **Star Frigate Delivery Card on GitHub**](https://github.com/thomasgregg/frigate-delivery-card) to help other Home Assistant users find it.
