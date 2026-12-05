---
title: Open Race
eyebrow: Race chassis
status: In development
tagline: A karting-derived electric raceboard built around real racing tires, a CNC-milled aluminium chassis, and motorsport-grade suspension geometry.
summary: Open Race is a competition platform built as one system — karting tires, a structural billet chassis, and load-reactive truck geometry. Electronics are enclosed inside the deck, with 20S power on tap.
heroImage: ../../assets/products/open-race/open-race-complete.png
heroAlt: Top view of the complete Open Race board with a billet aluminium chassis, karting race tires, and gold anodized hubs.
heroCaption: Open Race — complete assembly.
highlights:
  - value: 30–50 kW
    label: Peak power
    note: Battery-current limited
  - value: 20S
    label: Battery architecture
    note: 5P / 6P tabless
  - value: 4WD
    label: Drive
    note: Four inrunner motors
  - value: 10×4.5–5
    label: Karting race tires
    note: Karting spec
sections:
  - id: chassis
    eyebrow: Chassis
    title: Billet structure, sealed electronics.
    body: >-
      The deck is machined from billet aluminium and doubles as the electronics
      enclosure. Battery, controllers, and wiring sit inside the chassis,
      keeping the top surface clear and mass low.
    features:
      - CNC-milled billet aluminium chassis and enclosure
      - Tito Duality trucks with Riptide bushings
      - Karting racing tires — 10×4.5–5
      - No top-mounted electronics
    imageLayout: stack
    images:
      - src: ../../assets/products/open-race/open-race-chassis-gear-drive.png
        alt: Side view of the Open Race chassis with front and rear gear drives fitted.
        caption: Chassis with gear drives.
      - src: ../../assets/products/open-race/open-race-chassis-trucks-side.png
        alt: Side profile of the Open Race chassis with trucks fitted.
        caption: Truck side profile.
      - src: ../../assets/products/open-race/open-race-chassis-trucks-front.png
        alt: Front view of the Open Race chassis with Tito Duality trucks.
        caption: Front truck assembly.
  - id: swingarm
    eyebrow: Suspension geometry
    title: Turn-in that builds with load.
    body: >-
      The truck-angle-altering swingarms rotate the hanger as cornering load
      builds. Steering angle increases when the board is loaded, without making
      the platform nervous at rest.
    features:
      - Billet swingarm with a serviceable pivot
      - Truck angle changes under cornering load
      - More turn-in at the limit
      - Red Riptide bushing interface
    imageLayout: grid
    images:
      - src: ../../assets/products/open-race/open-race-swingarm.png
        alt: Billet aluminium swingarm with red bushing and pivot.
        caption: Swingarm — pivot and bushing.
      - src: ../../assets/products/open-race/open-race-swingarm-onboard.png
        alt: Swingarm mounted to the Open Race chassis.
        caption: Swingarm mounted to the chassis.
  - id: internals
    eyebrow: Packaging
    title: Built around the pack.
    body: >-
      The chassis accepts a 20S5P or 20S6P tabless-cell pack, or ten 4S 9.5 Ah
      LiPo packs wired for 20S. Controllers and wiring are distributed front and
      rear inside the enclosure.
    features:
      - 20S5P / 20S6P tabless-cell battery
      - 10× 4S 9.5 Ah LiPo packs for a 20S configuration
      - Electronics distributed inside the chassis
      - No external top-mounted enclosure
    imageLayout: stack
    images:
      - src: ../../assets/products/open-race/open-race-internals.png
        alt: Open Race chassis internals showing battery cells and electronics packaged inside the deck.
        caption: 20S pack and electronics inside the chassis.
electronics:
  eyebrow: Electronics
  title: Two build levels.
  body: >-
    Both configurations share a 20S architecture. Choose the output level that
    matches your racing class and risk tolerance.
  note: >-
    Peak power is calculated from battery current, not phase current. The
    30–50 kW configuration is intended for experienced riders.
  setups:
    - name: Maximum output
      subtitle: Experienced riders
      items:
        - 30–50 kW peak, depending on battery configuration
        - 20S5P / 20S6P tabless cells, or 10× 4S 9.5 Ah LiPo
        - MakerX G300 / 2G300 VESCs
        - 4× SSS 56154 inrunners — 280 / 330 KV
        - Custom two-stage gear drives, released after the chassis
    - name: Pro race
      subtitle: Competitive on most tracks
      items:
        - 20S5P / 20S6P tabless-cell pack
        - 4× Reacher motors — 6385 front, 6395 rear
        - D100s / SKP Solo VESCs
developer:
  name: Bence Visztra
  bio: >-
    Professional racer and engineer. Multiple racing podiums inform the
    platform's geometry and packaging.
---
