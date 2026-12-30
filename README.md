# Frigate Delivery Card

[![HACS Default](https://img.shields.io/badge/HACS-Default-41BDF5.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=thomasgregg&repository=frigate-delivery-card&category=plugin)
[![Latest release](https://img.shields.io/github/v/release/thomasgregg/frigate-delivery-card)](https://github.com/thomasgregg/frigate-delivery-card/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

**See who stopped by, when they arrived and where they left your parcel.** Browse Frigate snapshots and play recordings directly on your Home Assistant dashboard.

![Reel with DHL selected and Timeline showing the same visit at 1:51 PM](docs/views.webp)

[Installation](#installation) · [Visual editor](#visual-editor) · [Examples](#examples) · [Configuration](#configuration) · [Troubleshooting](#troubleshooting)

## Find a visit

**Reel** is the default view. Select a courier to see just its visits, then pick a thumbnail. The number beside each name counts events. Select the same filter again or choose **All** to clear it.

**Timeline** puts the event times above the picture. If the doorbell rang around 2 PM, pick the closest time to go straight to that snapshot.

- **Filter by courier.** With Frigate+ logo recognition, you can follow Amazon, DHL, FedEx, UPS and other couriers. The card uses the labels Frigate saves and groups different capitalizations together.
- **Include unmarked vehicles and visitors.** Turn on **Other** for cars that stopped without a sub-label, or **Person** for people walking up to the door. Frigate can record a driver and a van as two separate events.
- **Choose a time range.** Show events since midnight or look back a fixed number of hours. **Today** and event times follow your Home Assistant profile’s time zone.
- **Browse at your own pace.** The slideshow pauses while you watch a clip. Your browser can defer off-screen previews, and a background refresh preserves your scroll position.

The selected event stays in view when you rotate your phone or resize the dashboard. You can keep watching a clip without restarting it.

The card reads events from the [Frigate integration](https://docs.frigate.video/integrations/home-assistant/). Frigate manages the snapshots and recordings, so there are no extra folders or cleanup automations to maintain.

If the card helps you keep track of deliveries, [⭐ **give it a star on GitHub**](https://github.com/thomasgregg/frigate-delivery-card) to help other Home Assistant users find it.

## Snapshots and recordings

Select **Play** to watch a clip in the card. Tap the snapshot or choose **Expand** for a larger view. On a desktop, move the pointer over the picture to reveal the controls.

![The same Frigate snapshot in a desktop dialog and a phone sheet, with the video button in each header](docs/viewer.webp)

| Action | On the dashboard | In the enlarged viewer |
|---|---|---|
| Play a recording | Select **Play** beside **Expand**. | Select the video icon in the header. |
| Return to the snapshot | Select the photo icon above the video. | Select the photo icon in the header. |
| Browse other events | Choose a thumbnail, a time or a snapshot arrow. | Use **Previous** or **Next** on the snapshot. |
| End your review | Return to the snapshot or select another event. | Close the dialog or swipe down on the phone sheet. The card keeps your selection. |

Both views use Home Assistant’s HLS player. Use its controls to pause, seek or enter video fullscreen. During playback the event arrows disappear so they stay clear of the video controls. Selecting a different event stops the current recording.

## Installation

You need a camera in [Frigate](https://frigate.video/) and the [Frigate integration for Home Assistant](https://github.com/blakeblackshear/frigate-hass-integration).

| To use | Set up |
|---|---|
| Full snapshots | Enable snapshots for the camera in Frigate. If a snapshot is missing, the card tries the event thumbnail. |
| Courier filters | Use a Frigate+ model that recognizes the logos you want and include them in `objects.track`. You can also supply your own sub-labels. |
| Video playback | Enable recording in Frigate and **Enable the media browser** in the Frigate integration options. Check that the clip plays under **Media → Frigate → Clips**. |

### Install with HACS

[![Open Frigate Delivery Card in HACS](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=thomasgregg&repository=frigate-delivery-card&category=plugin)

1. Open **HACS**, search for **Frigate Delivery Card** and select **Download**.
2. Reload the dashboard. HACS registers the card resource automatically.
3. Edit your dashboard, select **Add card** and search for **Frigate Delivery Card**.
4. Enter the camera name from your Frigate configuration, such as `entrance`, and select **Save**.

<details>
<summary>Manual installation</summary>

1. Download `frigate-delivery-card.js` from the [latest release](https://github.com/thomasgregg/frigate-delivery-card/releases/latest).
2. Copy the file to `/config/www/frigate-delivery-card.js`.
3. Under **Settings → Dashboards → ⋮ → Resources**, add `/local/frigate-delivery-card.js` as a **JavaScript module**.
4. Reload the dashboard and add the card as described above.

</details>

## Visual editor

Enter the camera name as it appears in Frigate. For example, use `entrance` for a camera named `entrance`, even if Home Assistant calls the entity `camera.entrance`.

Under **Couriers / sub labels**, keep the defaults, select individual couriers or type your own values. Clear the list to browse events by object or zone alone.

![Home Assistant visual editor with the camera name, courier picker and five settings sections](docs/editor.webp)

| Section | What you can change |
|---|---|
| **View & playback** | Choose Reel or Timeline, sort events, show or hide All and Play, and set slideshow and refresh intervals. |
| **Appearance** | Choose **Fit entire video** to see every edge, or **Crop to fill** to remove black bars by cropping the video. |
| **Time range** | Choose Today or a rolling window and set the event limit. |
| **Additional event categories** | Include people and cars without sub-labels. Set how long a car must stop to count. |
| **Advanced** | Restrict the main query by object, filter by zone or select a Frigate instance. |

The card follows your dashboard theme. Known couriers keep their brand colors. Home Assistant supplies shared control labels, and the card and editor provide English and German text with English as the fallback. Date and time formatting follows your profile.

### Sections dashboard sizing

Choose **Fit height to content** to keep a 16:9 snapshot and allow filters to wrap. With a fixed height, the media fills the available space and the filters and previews scroll horizontally.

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

Include cars that stopped for at least 45 seconds without a sub-label.

```yaml
type: custom:frigate-delivery-card
camera: entrance
sub_labels: [dhl, dpd, ups]
period: today
unrecognized: true
unrecognized_min_duration: 45
```

### People at the mailbox

Clear the courier list to see people in the mailbox zone, including anyone without a recognized logo. This example keeps the current snapshot on screen and hides playback controls.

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

Use **Show code editor** to replace `camera` with `cameras`. Replace the example sub-labels with names saved by Frigate.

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
| `slideshow` | `6` | Seconds between snapshots. Set `0` to disable automatic advance. |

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
