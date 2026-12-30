# Frigate Delivery Card

Find a courier visit, check the snapshot and play the recording on your Home Assistant dashboard. **Reel** lets you filter by courier and browse thumbnails. **Timeline** lets you jump straight to a time.

![Reel and Timeline showing the same visit](docs/views.webp)

## Getting started

1. Set up [Frigate and its Home Assistant integration](https://docs.frigate.video/integrations/home-assistant/). Enable snapshots on the camera.
2. Add **Frigate Delivery Card** to your dashboard and enter your Frigate camera name.
3. Choose the courier sub-labels your model recognizes, or clear the list to browse all events.

For video, enable recording in Frigate and **Enable the media browser** in the Frigate integration options. Check playback under **Media → Frigate → Clips**. Select **Play** to watch in the card, or tap a snapshot to open a larger view.

## Layout

Use **Fit height to content** to keep a 16:9 snapshot and allow filters to wrap. Both views default to 12 columns in Sections. Reel needs at least 6 columns × 4 rows and Timeline needs 6 columns × 3 rows. At a fixed height the filters and previews scroll horizontally.

The card and visual editor support English and German and follow your Home Assistant profile’s date and time preferences.

[Read the setup guide and configuration examples](README.md)
