---
title: Street Board
eyebrow: Street platform
status: In development
tagline: A 2-in-1 street raceboard with an 81 mm FTW race setup and a 125 mm Kegel-core daily setup, built on a low, narrow LDP-derived chassis.
summary: One chassis, two wheel systems. Run the FTW 81 for the planned spec race series, or the SR125 for daily comfort and grip. A compact two-stage drivetrain and custom ESC development sit underneath.
heroImage: ../../assets/products/street-ftw81/ftw-back-side.png
heroAlt: Rear three-quarter view of the Street Board in its FTW 81 configuration, with a billet aluminium chassis and blue urethane wheels.
heroCaption: Early development render — FTW 81 setup. Not final production geometry.
highlights:
  - value: "~60 km/h"
    label: Target top speed
    note: 85% duty, full charge
  - value: 2.59–4.25
    label: Two-stage gear ratio
    note: Compact gear drives
  - value: 152 kV
    label: Reacher 6475 motors
    note: Street drivetrain
  - value: 81 / 125
    label: mm wheel options
    note: FTW / SR125
notice:
  eyebrow: Development status
  title: Early development state.
  body: >-
    The pictures on this page show an early development state for this teaser.
    Trucks, LDP-style brackets, and the chassis still need to be redesigned to
    final, production-ready parts.
  items:
    - Final construction is likely a carbon fibre unibody.
    - A slimmed-down Project Endgame-style swingarm is under consideration; it has not been designed yet.
    - These renders are illustrative and do not represent final geometry.
comparison:
  id: options
  eyebrow: Wheel systems
  title: Two setups. One platform.
  body: >-
    Run the FTW 81 for the planned spec race series, or the SR125 for daily
    comfort and grip. Other Kegel-core wheel sizes between the two are also
    supported, with a quick rebuild between configurations.
  note: Changing wheel diameter requires a quick drivetrain rebuild to match the selected setup.
  items:
    - tag: Race
      name: FTW 81
      subtitle: La Paulade FTW
      image: ../../assets/products/street-ftw81/ftw-front.png
      alt: Front three-quarter view of the Street Board on 81 mm La Paulade FTW wheels.
      body: >-
        The pure-performance setup and the intended basis for the spec race
        series. Low to the ground, direct, and built around a race-focused PU
        wheel.
      features:
        - 81 mm La Paulade FTW wheels
        - Spec race series intent
        - Lowest ride height of the two setups
        - Race-focused PU construction
    - tag: Daily
      name: SR125
      subtitle: Radium SR125
      image: ../../assets/products/street-sr125/sr125-front.png
      alt: Front three-quarter view of the Street Board on 125 mm Radium SR125 Kegel-core wheels.
      body: >-
        The daily setup: more comfort and predictable grip from a 125 mm
        Kegel-core wheel, with a quick rebuild between configurations.
      features:
        - 125 mm Radium SR125 wheels
        - Kegel core
        - Other Kegel-core sizes supported
        - Daily comfort and reliable grip
sections:
  - id: chassis
    eyebrow: Chassis & geometry
    title: Low, narrow, LDP-derived.
    body: >-
      The chassis is built around race-optimized geometry: a low ride height,
      a narrow truck stance, and LDP-style construction. The target is
      stability at speed without giving up turn-in. Trucks are a collaboration
      with Tito Systems.
    features:
      - Race-optimized geometry
      - Low ride height
      - Narrow truck stance
      - LDP-style construction
      - Tito Systems truck collaboration
      - "Handling targets: stability and manoeuvrability"
    imageLayout: stack
    images:
      - src: ../../assets/products/street-ftw81/ftw-side.png
        alt: Side profile of the Street Board on 81 mm FTW wheels, showing the low, narrow stance.
        caption: FTW 81 — race stance.
      - src: ../../assets/products/street-sr125/sr125-side.png
        alt: Side profile of the Street Board on 125 mm SR125 wheels, showing the daily stance.
        caption: SR125 — daily stance.
  - id: drivetrain
    eyebrow: Drivetrain
    title: Reacher 6475. Two compact stages.
    body: >-
      Reacher 6475 motors run through super-compact two-stage gear drives. The
      2.59–4.25 ratio range is sized to reach roughly 60 km/h at 85% duty cycle
      on a full charge with either wheel setup.
    features:
      - Reacher 6475 motors, 152 kV
      - Super-compact two-stage gear drives
      - 2.59–4.25:1 ratio range
      - ~60 km/h target at 85% duty, full charge
    imageLayout: grid
    images:
      - src: ../../assets/products/street-ftw81/ftw-back.png
        alt: Rear three-quarter view of the Street Board's FTW drivetrain with Reacher motors and gear drives.
        caption: FTW drivetrain — rear assembly.
      - src: ../../assets/products/street-sr125/sr125-back.png
        alt: Rear three-quarter view of the Street Board's SR125 drivetrain with Reacher motors and gear drives.
        caption: SR125 drivetrain — rear assembly.
      - src: ../../assets/products/street-gd/gd-internal.png
        alt: Internal view of the compact two-stage gear drive, showing spur gears, bearings, and the motor shaft.
        caption: Two-stage gear drive — internal layout.
        wide: true
  - id: handling
    eyebrow: Ride targets
    title: Medium-high power, low mass.
    body: >-
      The target is medium-high street power in a relatively lightweight
      package, with acceleration set around 0.5 G. Final output and tuning will
      be confirmed after testing.
    features:
      - ~0.5 G target acceleration — testing pending
      - Medium-high street power
      - Lightweight construction target
      - Stable at speed, quick to transition
electronics:
  eyebrow: Power & control
  title: Custom ESCs in development.
  body: >-
    The battery is still being decided between 18S2P and 20S2P. Custom ESCs are
    in development with adaptive, equal acceleration for every racer — a core
    requirement for the planned spec series.
  note: >-
    ~0.5 G is a target, not a confirmed output. Battery, ESC, and drivetrain
    specifications are subject to change.
  setups:
    - name: Battery
      subtitle: Configuration to be decided
      items:
        - 18S2P / 20S2P architecture
        - Final configuration to be decided
        - Medium-high street power target
        - Testing required before release
    - name: Control
      subtitle: Custom ESC development
      items:
        - Fully custom ESCs in development
        - Adaptive, equal acceleration for every racer
        - Spec-race oriented control
        - Final tuning pending testing
gallery:
  eyebrow: Development views
  title: More SR125 views.
  body: >-
    Additional views of the daily setup. These renders are an early development
    state, not final production geometry.
  items:
    - src: ../../assets/products/street-sr125/sr125-bottom.png
      alt: Underside view of the Street Board showing the chassis and drive packaging on SR125 wheels.
      caption: SR125 — underside and drive packaging.
    - src: ../../assets/products/street-sr125/sr125-top.png
      alt: Top view of the Street Board showing the deck outline, narrow trucks, and SR125 wheels.
      caption: SR125 — top view.
    - src: ../../assets/products/street-sr125/sr125-back-side.png
      alt: Rear three-quarter view of the Street Board on 125 mm SR125 wheels.
      caption: SR125 — rear three-quarter.
developer:
  name: Bence Visztra
  bio: >-
    Professional racer and engineer. 2026 XERACE season champion with multiple
    podium finishes; race experience informs the platform's geometry and
    packaging.
  image: ../../assets/extra pictures/trophy.jpg
  imageAlt: Bence Visztra holding the 2026 XERACE season championship trophy on a race podium.
  imageCaption: 2026 XERACE season championship trophy.
---
