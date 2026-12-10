---
title: Project Endgame
eyebrow: Race chassis
status: Testing phase
tagline: A karting-derived electric raceboard built around real racing tires, a CNC-milled aluminium chassis, and motorsport-grade suspension geometry.
summary: Project Endgame is a competition platform built as one system — condition-specific race tires, a structural billet chassis, and load-reactive truck geometry. Electronics are enclosed inside the deck, with a 20S6P tabless battery on tap.
heroImage: ../../assets/products/project-endgame/project-endgame-complete.png
heroAlt: Top view of the complete Project Endgame board with a billet aluminium chassis, karting race tires, and gold anodized hubs.
heroCaption: Project Endgame — complete assembly.
highlights:
  - value: 20–48 kW
    label: Peak power
    note: Package dependent
  - value: 20S6P
    label: Battery architecture
    note: Tabless cells / copper interconnects
  - value: 4WD
    label: Drive
    note: 4 inrunners / 4 Reachers, package dependent
  - value: '2'
    label: Tire options
    note: Kart 10×4.5–5 / PMT 110/55R6.5
sections:
  - id: chassis
    eyebrow: Chassis
    title: Billet structure, sealed electronics.
    body: >-
      The chassis is CNC-milled from billet aluminium and paired with a
      structural sheet metal enclosure. A torsion-box structure gives the
      chassis zero torsional flex, so rider input translates directly into
      turning. The result is direct, predictable, and consistent steering
      response. Battery, controllers, and wiring sit inside the chassis,
      keeping the top surface clear and mass low.
    features:
      - CNC-milled billet aluminium chassis and structural sheet metal enclosure
      - Torsion-box chassis with zero torsional flex
      - Direct, predictable, consistent steering response
      - Tito Duality trucks with Riptide bushings
      - 'Tire options: kart 10×4.5–5 / PMT 110/55R6.5 R'
      - Swingarm suspension provides precise, adaptive turning geometry
    imageLayout: stack
    images:
      - src: ../../assets/products/project-endgame/project-endgame-chassis-gear-drive.png
        alt: Side view of the Project Endgame chassis with front and rear gear drives fitted.
        caption: Chassis with gear drives.
      - src: ../../assets/products/project-endgame/project-endgame-chassis-trucks-side.png
        alt: Side profile of the Project Endgame chassis with trucks fitted.
        caption: Truck side profile.
      - src: ../../assets/products/project-endgame/project-endgame-chassis-trucks-front.png
        alt: Front view of the Project Endgame chassis with Tito Duality trucks.
        caption: Front truck assembly.
  - id: tires
    eyebrow: Tires
    title: Two tire options.
    body: >-
      Tire selection follows surface and ambient temperature. The 10×4.5–5
      kart tire is the high-grip option for abrasive surfaces when ambient
      temperatures are 20 °C and above. Under optimal conditions, up to ~2 G
      lateral grip has been measured using Mojo D5 for testing. The PMT
      pocketbike 110/55R6.5 R slick is reserved for challenging conditions:
      cold weather, indoor concrete tracks, and worn nonabrasive asphalt.
    features:
      - 'Kart tire: 10×4.5–5 — abrasive surfaces, ambient 20 °C and above'
      - 'Measured lateral grip: up to ~2 G, optimal conditions (Mojo D5)'
      - 'PMT pocketbike slick: 110/55R6.5 R — cold, indoor concrete, worn nonabrasive asphalt'
      - 'Tire choice follows surface and ambient temperature'
    imageLayout: grid
    images:
      - src: ../../assets/products/project-endgame/tires-kart.png
        alt: Project Endgame rear axle fitted with 10×4.5–5 kart tires outdoors.
        caption: Kart tires — 10×4.5–5.
      - src: ../../assets/products/project-endgame/tires-pmt.png
        alt: Project Endgame rear axle fitted with PMT 110/55R6.5 R pocketbike slick tires indoors.
        caption: PMT pocketbike slicks — 110/55R6.5 R.
  - id: gear-drive
    eyebrow: Drivetrain
    title: Two-stage gear drive.
    body: >-
      A compact two-stage reduction developed for the Project Endgame platform
      and reserved for the Expert race package; the Pro race package uses a
      simpler drive system. The hybrid-module gear train uses a 1.25 module
      high-speed stage and a 1.75 module high-torque stage to balance tooth
      stress. The gear teeth are case hardened to 55–60 HRC for wear
      resistance, with a fixed 16.5:1 final ratio. The rear axle is designed to
      put down ~1 G of acceleration on 254 mm (10 in) tires. The board
      typically runs an 80:20 or 75:25 power split: the front wheels contribute
      less traction under acceleration, and the rear wheels contribute less
      under braking. The 120 mm effective case diameter keeps clearance for
      off-road use, while the integrated 20 mm carbon fiber tube serves as a
      handle and crashbar. The current design targets long-term operation with
      minimal servicing.
    features:
      - 'Fixed final ratio: 16.5:1'
      - 'Hybrid module: 1.25 high-speed stage / 1.75 high-torque stage'
      - 'Case-hardened gear teeth: 55–60 HRC'
      - Designed for 40,000 rpm and 7 Nm input; 115 Nm output per drive
      - 'Rear axle acceleration target: ~1 G'
      - 'Typical power split: 80:20 / 75:25 front/rear'
      - 'Theoretical top speed: ~100–110 km/h on 254 mm (10 in) tires'
      - 120 mm effective case diameter for off-road ground clearance
      - 240 mm Tito Duality trucks; Tito Systems kart hubs as output
      - 'Primary motor: TP Power 5870 (58 × 122 mm), 490 Kv'
      - 'Theoretical service life: ~60,000 km (gear wear and bearings)'
      - 'Recommended grease change: every ~2,000–3,000 km'
    imageLayout: grid
    images:
      - src: ../../assets/products/open-gd/externals.png
        alt: Exterior view of the Project Endgame two-stage gear drive with a black TP Power motor, billet aluminium case, carbon fiber crashbar, and Tito kart hub output.
        caption: Complete gear drive — motor, case, handle/crashbar, and kart hub output.
      - src: ../../assets/products/open-gd/internals.png
        alt: Cutaway view of the two-stage gear drive showing the high-speed and high-torque gear stages inside the billet case.
        caption: Two-stage gear train — 1.25 / 1.75 module stages.
  - id: swingarm
    eyebrow: Suspension geometry
    title: Low angle, more turn under load.
    body: >-
      The swingarms emulate the tip-angle flex of a mountainboard deck while
      the rigid chassis eliminates torsional flex. The main benefit is a
      lower-than-usual truck angle for most of the time; steering forces
      preload the suspension and increase truck angle to provide turn-in in
      high-G corners. This allows a stable low-angle setup without giving up
      turning. More weight in a corner means more turning, and compression or
      decompression into and out of a corner fine-tunes the line. The effect is
      opposite to slip-angle generation and benefits predictability and
      precision with low-slip tires such as kart tires.
    features:
      - Billet swingarm with a serviceable pivot
      - Emulates mountainboard tip-angle flex without torsional flex
      - 'Low truck angle for most riding; increases under steering load'
      - Stable low-angle setup without sacrificing turn-in
      - Compression and decompression intuitively fine-tune the corner line
      - Suspension stiffness is adjustable by a simple bushing change
    imageLayout: grid
    images:
      - src: ../../assets/products/project-endgame/project-endgame-swingarm.png
        alt: Billet aluminium swingarm with red bushing and pivot.
        caption: Swingarm — pivot and bushing.
      - src: ../../assets/products/project-endgame/project-endgame-swingarm-onboard.png
        alt: Swingarm mounted to the Project Endgame chassis.
        caption: Swingarm mounted to the chassis.
  - id: internals
    eyebrow: Packaging
    title: Built around the pack.
    body: >-
      The chassis is built around a 20S6P tabless-cell pack with welded copper
      interconnects. Controllers and wiring are distributed front and rear
      inside the enclosure.
    features:
      - 20S6P tabless-cell battery
      - Welded copper interconnects
      - Electronics distributed inside the chassis
      - No external top-mounted enclosure
    imageLayout: stack
    images:
      - src: ../../assets/products/project-endgame/project-endgame-internals.png
        alt: Project Endgame chassis internals showing battery cells and electronics packaged inside the deck.
        caption: 20S6P pack and electronics inside the chassis.
electronics:
  eyebrow: Electronics
  title: Two race packages.
  body: >-
    Both packages share the exact same 20S6P tabless-cell battery with welded
    copper interconnects. Custom ESCs with package-specific power outputs are
    expected in 2027 H2. Batteries and electronics will normally only be
    offered once the ESCs are ready. However, please contact us if you want
    something sooner.
  note: >-
    Peak power is calculated from battery current, not phase current. The
    expert package is intended for top riders only. Traction control, ABS,
    torque vectoring, and advanced telemetry are reserved for the complete
    electronics package.
  setups:
    - name: Expert race package
      subtitle: Top riders only
      items:
        - 'Battery current target: 400–600 A (~32–48 kW)'
        - '~100–110 km/h top speed on 254 mm kart tires'
        - 'Electronics headroom target: rider is the limit, not the board'
        - Full throttle intentionally difficult to reach, even for experts
        - Motor temperature headroom retained under race use
        - 'Custom ESC, expected 2027 H2'
    - name: Pro race package
      subtitle: Short and medium tracks
      items:
        - 'Motor controllers limited to ~250 A battery current (~20 kW)'
        - '~0.7 G 4WD acceleration'
        - '~80 km/h top speed'
        - 'Custom ESC, expected 2027 H2'
timeline:
  eyebrow: Expected timeline
  title: From chassis production to the full package.
  body: >-
    The chassis is in the testing phase. Production starts after the CNC mill
    moves to the new workshop in Q1 2027. Dates below are expected targets and
    may shift as testing progresses.
  note: >-
    ABS, traction control, and torque vectoring require the full telemetry
    package and custom ESCs.
  items:
    - date: Mid-February 2027
      title: Bare / rolling chassis preorders open
      body: >-
        Preorders open for bare and rolling chassis builds.
    - date: End of March 2027
      title: Chassis shipping begins
      body: >-
        First chassis orders are expected to start shipping, with support to
        fit the telemetry package once it is released.
    - date: Q2 2027
      title: Telemetry package enters testing
      body: >-
        The telemetry package enters the testing phase to gather data for
        further development.
    - date: H2 2027
      title: ESCs enter field testing
      body: >-
        Custom ESCs are expected to enter field testing. Once the design is
        proven, complete boards will be offered for sale with these soon after.
    - date: Q4 2027
      title: ABS and traction control field testing
      body: >-
        ABS and traction control are expected to enter field testing. Both
        require the full telemetry package and custom ESCs.
    - date: H1 2028
      title: Torque vectoring release
      body: >-
        Torque vectoring is expected to release. It requires the full telemetry
        package and custom ESCs.
  ctaText: >-
    Want a complete board but don't want to wait until the full package is
    ready? Send us a message and we will see what we can arrange.
  ctaLabel: Send us a message
developer:
  name: Bence Visztra
  bio: >-
    Professional racer and engineer. 2026 XERACE season champion with many
    podium finishes; extensive race experience informs the platform's
    geometry.
  image: ../../assets/extra pictures/trophy.jpg
  imageAlt: Bence Visztra holding the 2026 XERACE season championship trophy on a race podium, with a Pro package prototype board.
  imageCaption: 2026 XERACE season championship trophy — Pro package prototype on the podium.
---
