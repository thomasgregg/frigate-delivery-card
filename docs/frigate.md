# Frigate settings for delivery events

[Back to Frigate Delivery Card](../README.md)

Use version 5 or later of the Frigate integration for Home Assistant. Start with one camera. In **Frigate → Explore**, find a recent delivery and check the object label, sub-label, snapshot and recording. A car with the sub-label `dhl` is enough to test the DHL filter. If you have no courier labels yet, try the [mailbox example](../README.md#people-at-the-mailbox) with a zone from your own setup.

## Track courier logos

A courier logo is an attribute of a tracked object. Use a model that recognizes the logos you want and include those labels in the camera’s tracking list. The card can filter only on labels that Frigate actually saved.

The example below combines logo tracking with 14 days of snapshot and recording retention and 15 seconds of footage after an alert or detection. Adapt it to your model, camera and available storage. Merge the relevant keys into your existing Frigate configuration and validate it in Frigate before saving. Replace `your_camera` with the camera name you use in Frigate.

```yaml
objects:
  track:
    - person
    - car
    - package
    - license_plate
    # Keep only the labels supported by your model.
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
          min_area: 20000
    snapshots:
      enabled: true
      retain:
        default: 14

record:
  enabled: true
  alerts:
    post_capture: 15
    retain:
      days: 14
  detections:
    post_capture: 15
    retain:
      days: 14
```

## Tune the camera

- **Snapshots.** Set [snapshot retention](https://docs.frigate.video/configuration/snapshots/) to cover the history you want to review. A longer look-back window in the card cannot recover a deleted image.
- **Recordings.** Set [recording retention](https://docs.frigate.video/configuration/record/) separately. Increase `post_capture` if clips end before the driver reaches the door. Check that the event is included in your alert or detection rules.
- **Vehicle size.** At a detection resolution of 1280 × 720, a `min_area` of 20,000 pixels is about 2% of the frame. It can filter out a sliver of a van at the edge, but can also exclude a distant car. Use Frigate’s debug view to choose a threshold for your camera.
- **Logo detail.** Check a delivery frame at the resolution used for detection. If the logo occupies only a few pixels, review the camera angle and detection resolution before changing card filters.

## How the card retrieves events

The card sends `frigate/events/get` to the [Home Assistant integration](https://github.com/blakeblackshear/frigate-hass-integration) with the selected cameras, time range and filters. When the sub-label list is populated, enabling **Person** or **Other** adds a query for each selected category. The card removes duplicate event IDs and sorts the combined result.

Home Assistant serves snapshots and thumbnails through the Frigate notification proxy. For clips, the card asks `media_source/resolve_media` for the event recording and passes the HLS stream to `ha-hls-player`. Your browser only needs access to Home Assistant.

## Delivery notifications

This optional Home Assistant automation listens for an event whose sub-label changes from a missing or unlisted value to a courier in the list. It sends the event snapshot to your phone. The five-minute cooldown suppresses all other matching notifications during that time, including a second delivery.

Before using it, configure [Frigate MQTT](https://docs.frigate.video/integrations/mqtt/), replace `entrance` and `notify.mobile_app_your_phone`, and adjust the topic, courier list and hours. The example uses the default MQTT topic prefix.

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
      title: "{{ company | upper }} has arrived!"
      message: "Frigate detected the {{ company | upper }} logo at the entrance."
      data:
        image: "/api/frigate/notifications/{{ trigger.payload_json.after.id }}/snapshot.jpg"
  - delay:
      minutes: 5
```
