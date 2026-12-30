/**
 * Master Parametric 3D Knock-Down V8 Engine Rig (Three.js r128)
 * Faithfully models the 270+ piece Dr. STEM / Playz V8 Model Engine Kit:
 *   - Blue Display/Speaker/Battery Base + Clear Lower Crankcase
 *   - Clear 90-Degree V8 Cylinder Block with authentic longitudinal bank offset
 *   - 4-Throw Cross-Plane Crankshaft (0, 90, 270, 180 deg) + Counterweights
 *   - 8 Pistons + Wrist Pins + Paired Connecting Rods & Bolted Rod Caps (exact slider-crank kinematics)
 *   - 8 Internal Combustion Gas Glow Chambers + Side Red LED Spark Plugs & Blue Boots
 *   - Left & Right Clear Cylinder Heads (1-4 & 5-8) + 16 Poppet Valves + 16 Coil Springs
 *   - Twin D-Shaft Overhead Camshafts (16 Cam Lobes) + Clear Rocker Carriers + 16 Red Rocker Arms
 *   - Front Red Crank Gear, 2 Red Cam Gears, 4 Red Idler Rollers & Black Toothed Timing Belt
 *     (Supports toggling between Playz Toy 17:14 gear ratio and Real V8 1:2 4-stroke timing!)
 *   - Clear Front Timing Cover, 7-Blade Cooling Fan (with Screw A flange), Harmonic Balancer & Fan Belt
 *   - Rear Grey Electric Gearbox Motor, Black Notched Motor Cover, Twin Rear Cam-Driven Distributors & Wires
 *   - Black 4-Runner Side Exhaust Manifolds, Clear Rocker Covers, Clear Valley Plenum & Red Top Intake Cover
 */
(function (global) {
  "use strict";

  function makeMaterials(THREE) {
    return {
      clearAcrylic: new THREE.MeshPhysicalMaterial({
        color: 0xd8ecff,
        transparent: true,
        opacity: 0.26,
        roughness: 0.12,
        metalness: 0.05,
        reflectivity: 0.9,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
      clearAcrylicEdge: new THREE.MeshPhysicalMaterial({
        color: 0x9ad0ff,
        transparent: true,
        opacity: 0.42,
        roughness: 0.18,
        metalness: 0.1,
        depthWrite: false,
      }),
      smokedCover: new THREE.MeshPhysicalMaterial({
        color: 0xc8ddf2,
        transparent: true,
        opacity: 0.30,
        roughness: 0.14,
        metalness: 0.08,
        depthWrite: false,
      }),
      forgedSteel: new THREE.MeshStandardMaterial({
        color: 0x8a95a5,
        metalness: 0.82,
        roughness: 0.26,
      }),
      chromeRod: new THREE.MeshStandardMaterial({
        color: 0xdde5f0,
        metalness: 0.92,
        roughness: 0.14,
      }),
      pistonAlloy: new THREE.MeshStandardMaterial({
        color: 0xbac4d2,
        metalness: 0.72,
        roughness: 0.28,
      }),
      camGrey: new THREE.MeshStandardMaterial({
        color: 0x7b8492,
        metalness: 0.55,
        roughness: 0.36,
      }),
      playzRed: new THREE.MeshStandardMaterial({
        color: 0xe63329,
        metalness: 0.22,
        roughness: 0.32,
      }),
      playzGearRed: new THREE.MeshStandardMaterial({
        color: 0xee3b2b,
        metalness: 0.28,
        roughness: 0.30,
      }),
      playzBlueBase: new THREE.MeshStandardMaterial({
        color: 0x2b5885,
        metalness: 0.25,
        roughness: 0.42,
      }),
      darkCharcoal: new THREE.MeshStandardMaterial({
        color: 0x232830,
        metalness: 0.22,
        roughness: 0.48,
      }),
      rubberBelt: new THREE.MeshStandardMaterial({
        color: 0x15181d,
        metalness: 0.08,
        roughness: 0.78,
      }),
      motorGrey: new THREE.MeshStandardMaterial({
        color: 0x6f7782,
        metalness: 0.40,
        roughness: 0.42,
      }),
      sparkBootBlue: new THREE.MeshStandardMaterial({
        color: 0x1e78d6,
        metalness: 0.2,
        roughness: 0.35,
      }),
      brassScrew: new THREE.MeshStandardMaterial({
        color: 0xd8dee8,
        metalness: 0.88,
        roughness: 0.2,
      }),
      goldLayer: new THREE.MeshStandardMaterial({
        color: 0xf4b942,
        metalness: 0.65,
        roughness: 0.25,
        emissive: 0x3d2800,
      }),
      cyanLayer: new THREE.MeshStandardMaterial({
        color: 0x3ad8ff,
        metalness: 0.45,
        roughness: 0.25,
        emissive: 0x002b3d,
      }),
      emeraldLayer: new THREE.MeshStandardMaterial({
        color: 0x38e595,
        metalness: 0.45,
        roughness: 0.25,
        emissive: 0x00331b,
      }),
      coralLayer: new THREE.MeshStandardMaterial({
        color: 0xff5a4e,
        metalness: 0.40,
        roughness: 0.28,
        emissive: 0x3b0a05,
      }),
    };
  }

  function createToothedGear(THREE, radius, thickness, teeth, mat, hubRadius) {
    const group = new THREE.Group();
    const body = new THREE.Mesh(
      new THREE.CylinderGeometry(radius * 0.88, radius * 0.88, thickness, Math.max(20, teeth * 2)),
      mat
    );
    body.rotation.x = Math.PI / 2;
    group.add(body);

    const recess = new THREE.Mesh(
      new THREE.CylinderGeometry(radius * 0.62, radius * 0.62, thickness * 1.04, 20),
      mat
    );
    recess.rotation.x = Math.PI / 2;
    group.add(recess);

    const toothW = (2 * Math.PI * radius) / (teeth * 2.1);
    const toothH = radius * 0.20;
    const toothGeo = new THREE.BoxGeometry(toothW, toothH, thickness * 0.96);
    for (let i = 0; i < teeth; i++) {
      const a = (i / teeth) * Math.PI * 2;
      const t = new THREE.Mesh(toothGeo, mat);
      t.position.set(Math.cos(a) * (radius * 0.90), Math.sin(a) * (radius * 0.90), 0);
      t.rotation.z = a - Math.PI / 2;
      group.add(t);
    }
    if (hubRadius) {
      const hub = new THREE.Mesh(
        new THREE.CylinderGeometry(hubRadius, hubRadius, thickness * 1.45, 16),
        mat
      );
      hub.rotation.x = Math.PI / 2;
      group.add(hub);
    }
    return group;
  }

  function createCoilSpring(THREE, radius, height, turns, wireRadius, mat) {
    const pts = [];
    const segs = turns * 14;
    for (let i = 0; i <= segs; i++) {
      const u = i / segs;
      const ang = u * turns * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(ang) * radius, (u - 0.5) * height, Math.sin(ang) * radius));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    const geo = new THREE.TubeGeometry(curve, segs, wireRadius, 6, false);
    return new THREE.Mesh(geo, mat);
  }

  function buildPlayzV8Rig(THREE, parentScene) {
    const mats = makeMaterials(THREE);
    const root = new THREE.Group();
    parentScene.add(root);

    // Core V8 dimensional constants (world units: 1 unit ~ 18mm)
    const crankR = 0.62;          // crank throw radius
    const rodLen = 2.15;          // connecting rod center-to-center length
    const boreR = 0.66;           // cylinder bore radius
    const zPitch = 1.56;          // longitudinal cylinder spacing
    const bankOffset = 0.34;      // authentic longitudinal bank offset for paired rods!
    const throwAngles = [0, Math.PI * 0.5, Math.PI * 1.5, Math.PI]; // Cross-plane 0, 90, 270, 180
    // Real V8 720-deg firing phases (1-8-4-3-6-5-7-2 mapped across 8 cylinders)
    const firingPhaseDeg = [0, 270, 270, 180, 450, 540, 630, 90];

    // Registry of explodable parts: { obj, basePos, explodeVec, layer, origMats }
    const explodables = [];
    function registerPart(obj, explodeVec, layer) {
      obj.userData.basePos = obj.position.clone();
      obj.userData.explodeVec = explodeVec.clone();
      obj.userData.layer = layer;
      explodables.push(obj);
      return obj;
    }

    // 1. BLUE DISPLAY / BATTERY / SOUND BASE (Step 5 & 36)
    const baseGroup = new THREE.Group();
    const baseMain = new THREE.Mesh(new THREE.BoxGeometry(5.8, 1.05, 8.2), mats.playzBlueBase);
    baseMain.position.set(0, -2.55, 0.1);
    baseGroup.add(baseMain);
    const baseBevel = new THREE.Mesh(new THREE.BoxGeometry(5.3, 0.25, 7.7), mats.playzBlueBase);
    baseBevel.position.set(0, -1.95, 0.1);
    baseGroup.add(baseBevel);
    // Speaker grille & Start button on side of blue base
    const speaker = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.08, 20), mats.darkCharcoal);
    speaker.rotation.z = Math.PI / 2;
    speaker.position.set(2.91, -2.52, 0.2);
    baseGroup.add(speaker);
    const startBtn = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.14, 20), mats.sparkBootBlue);
    startBtn.position.set(2.35, -1.98, 2.75);
    baseGroup.add(startBtn);
    root.add(registerPart(baseGroup, new THREE.Vector3(0, -3.2, 0), "ignition_air"));

    // 2. CLEAR LOWER CRANKCASE / OIL PAN (Step 4)
    const crankcaseGroup = new THREE.Group();
    const panMesh = new THREE.Mesh(new THREE.BoxGeometry(4.5, 1.25, 6.9), mats.clearAcrylic);
    panMesh.position.set(0, -1.25, 0.0);
    crankcaseGroup.add(panMesh);
    const panWire = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(4.5, 1.25, 6.9)),
      new THREE.LineBasicMaterial({ color: 0x8cc8ff, transparent: true, opacity: 0.42 })
    );
    panWire.position.copy(panMesh.position);
    crankcaseGroup.add(panWire);
    root.add(registerPart(crankcaseGroup, new THREE.Vector3(0, -1.9, 0), "bottom_end"));

    // 3. CRANKSHAFT (Step 2)
    const crankWrapper = new THREE.Group();
    const crankSpin = new THREE.Group();
    crankWrapper.add(crankSpin);

    // Main central shaft + front snout (5-pin front = +Z) & rear drive stub (-Z)
    const mainShaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.24, 8.9, 20),
      mats.forgedSteel
    );
    mainShaft.rotation.x = Math.PI / 2;
    mainShaft.position.z = 0.25;
    crankSpin.add(mainShaft);

    for (let t = 0; t < 4; t++) {
      const zCenter = -2.35 + t * zPitch;
      const ang = throwAngles[t];
      const pinX = Math.sin(ang) * crankR;
      const pinY = Math.cos(ang) * crankR;

      // Crankpin journal (wide enough for 2 paired connecting rods side-by-side!)
      const pin = new THREE.Mesh(
        new THREE.CylinderGeometry(0.21, 0.21, 0.74, 18),
        mats.chromeRod
      );
      pin.rotation.x = Math.PI / 2;
      pin.position.set(pinX, pinY, zCenter);
      crankSpin.add(pin);

      // Webs & Counterweights flanking each throw
      for (const dz of [-0.44, 0.44]) {
        const web = new THREE.Mesh(
          new THREE.BoxGeometry(0.56, crankR + 0.58, 0.14),
          mats.forgedSteel
        );
        web.position.set(pinX * 0.42, pinY * 0.42, zCenter + dz);
        web.rotation.z = -ang;
        crankSpin.add(web);

        const cw = new THREE.Mesh(
          new THREE.CylinderGeometry(0.76, 0.76, 0.13, 18, 1, false, -ang + Math.PI * 0.62, Math.PI * 0.76),
          mats.forgedSteel
        );
        cw.rotation.x = Math.PI / 2;
        cw.position.set(0, 0, zCenter + dz);
        crankSpin.add(cw);
      }
    }
    // Rear crankshaft spur gear (Step 26)
    const rearSpur = createToothedGear(THREE, 0.46, 0.22, 14, mats.darkCharcoal, 0.25);
    rearSpur.position.set(0, 0, -3.75);
    crankSpin.add(rearSpur);

    root.add(registerPart(crankWrapper, new THREE.Vector3(0, -0.75, 0), "bottom_end"));

    // 4. CLEAR 90-DEGREE V8 CYLINDER BLOCK (Step 3)
    const blockGroup = new THREE.Group();
    for (const side of [-1, 1]) {
      // side = -1 -> Bank 1-4 (tilted -45 deg in X/Y? Note: in Three.js, rotating around Z by -side*45deg tilts +Y axis toward +X for side=+1 and -X for side=-1)
      const bankAngle = -side * (Math.PI / 4);
      const bankZShift = side === -1 ? -bankOffset * 0.5 : bankOffset * 0.5;
      const bankBox = new THREE.Group();
      bankBox.rotation.z = bankAngle;

      const outerShell = new THREE.Mesh(
        new THREE.BoxGeometry(1.75, 2.35, 6.55),
        mats.clearAcrylic
      );
      outerShell.position.set(0, 2.22, bankZShift);
      bankBox.add(outerShell);

      const shellEdges = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(1.75, 2.35, 6.55)),
        new THREE.LineBasicMaterial({ color: 0x99d4ff, transparent: true, opacity: 0.48 })
      );
      shellEdges.position.copy(outerShell.position);
      bankBox.add(shellEdges);

      for (let c = 0; c < 4; c++) {
        const zCyl = -2.35 + c * zPitch + bankZShift;
        const liner = new THREE.Mesh(
          new THREE.CylinderGeometry(boreR, boreR, 2.32, 24, 1, true),
          mats.clearAcrylicEdge
        );
        liner.position.set(0, 2.22, zCyl);
        bankBox.add(liner);
      }
      blockGroup.add(bankBox);
    }
    root.add(registerPart(blockGroup, new THREE.Vector3(0, 0.25, 0), "bottom_end"));

    // 5. 8 PISTONS, WRIST PINS, CONNECTING RODS, COMBUSTION CHAMBERS & SPARK LEDS (Steps 1-2 & 29-30)
    const pistonsData = [];
    for (let t = 0; t < 4; t++) {
      for (const side of [-1, 1]) {
        // side -1: Left Bank (Cylinders 1..4 rear-to-front), side +1: Right Bank (Cylinders 5..8 rear-to-front)
        const cylIdx = side === -1 ? t : 4 + t;
        const bankAngle = -side * (Math.PI / 4); // axis dir = (side*sin45, cos45)
        const zCyl = -2.35 + t * zPitch + (side === -1 ? -bankOffset * 0.5 : bankOffset * 0.5);

        const assyGroup = new THREE.Group();
        const explodeDir = new THREE.Vector3(side * 1.45, 1.45, 0);
        root.add(registerPart(assyGroup, explodeDir, "bottom_end"));

        // Piston crown & skirt (with subtle split-seam line + ring grooves!)
        const pistonGroup = new THREE.Group();
        pistonGroup.rotation.z = bankAngle;
        const crown = new THREE.Mesh(
          new THREE.CylinderGeometry(boreR * 0.95, boreR * 0.95, 0.76, 24),
          mats.pistonAlloy
        );
        pistonGroup.add(crown);
        // Ring grooves
        for (const ry of [0.24, 0.12]) {
          const ring = new THREE.Mesh(
            new THREE.TorusGeometry(boreR * 0.955, 0.018, 8, 24),
            mats.forgedSteel
          );
          ring.rotation.x = Math.PI / 2;
          ring.position.y = ry;
          pistonGroup.add(ring);
        }
        // Grey Wrist Pin (Step 1)
        const wristPin = new THREE.Mesh(
          new THREE.CylinderGeometry(0.11, 0.11, 1.16, 14),
          mats.camGrey
        );
        wristPin.rotation.x = Math.PI / 2;
        wristPin.position.y = -0.06;
        pistonGroup.add(wristPin);
        assyGroup.add(pistonGroup);

        // Connecting Rod + Bolted Rod Cap (Step 2)
        const rodGroup = new THREE.Group();
        const rodBeam = new THREE.Mesh(
          new THREE.BoxGeometry(0.22, rodLen, 0.24),
          mats.pistonAlloy
        );
        rodBeam.position.y = -rodLen * 0.5;
        rodGroup.add(rodBeam);

        const bigEnd = new THREE.Mesh(
          new THREE.CylinderGeometry(0.35, 0.35, 0.28, 18),
          mats.pistonAlloy
        );
        bigEnd.rotation.x = Math.PI / 2;
        bigEnd.position.y = -rodLen;
        rodGroup.add(bigEnd);
        assyGroup.add(rodGroup);

        // 4-Stroke Combustion Gas Glow Volume inside top of cylinder bore
        const gasMat = new THREE.MeshBasicMaterial({
          color: 0x3ad8ff,
          transparent: true,
          opacity: 0.0,
          depthWrite: false,
        });
        const gasMesh = new THREE.Mesh(
          new THREE.CylinderGeometry(boreR * 0.91, boreR * 0.91, 1.0, 20),
          gasMat
        );
        const gasGroup = new THREE.Group();
        gasGroup.rotation.z = bankAngle;
        gasGroup.add(gasMesh);
        blockGroup.add(gasGroup);

        pistonsData.push({
          cylIdx,
          throwIdx: t,
          side,
          bankAngle,
          zCyl,
          assyGroup,
          pistonGroup,
          rodGroup,
          gasGroup,
          gasMesh,
          gasMat,
          firingOffsetDeg: firingPhaseDeg[cylIdx],
        });
      }
    }

    // 6. CYLINDER HEADS, 16 VALVES + SPRINGS, TWIN CAMSHAFTS, CLEAR ROCKER CARRIERS & 16 RED ROCKERS (Steps 6-15)
    const banksValvetrain = [];
    for (const side of [-1, 1]) {
      const bankAngle = -side * (Math.PI / 4);
      const bankZShift = side === -1 ? -bankOffset * 0.5 : bankOffset * 0.5;
      const normalVec = new THREE.Vector3(side * Math.SQRT1_2, Math.SQRT1_2, 0);

      // 6A. Clear Cylinder Head + 8 Spring-Loaded Poppet Valves (Steps 6-9)
      const headWrapper = new THREE.Group();
      const headLocal = new THREE.Group();
      headLocal.rotation.z = bankAngle;
      headWrapper.add(headLocal);

      const headBox = new THREE.Mesh(
        new THREE.BoxGeometry(1.78, 0.78, 6.60),
        mats.clearAcrylic
      );
      headBox.position.set(0, 3.80, bankZShift);
      headLocal.add(headBox);

      const headEdges = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(1.78, 0.78, 6.60)),
        new THREE.LineBasicMaterial({ color: 0xaee0ff, transparent: true, opacity: 0.52 })
      );
      headEdges.position.copy(headBox.position);
      headLocal.add(headEdges);

      const valves = [];
      const sparkLeds = [];
      for (let c = 0; c < 4; c++) {
        const zBase = -2.35 + c * zPitch + bankZShift;
        // Side LED Spark Plug + Blue Boot (Steps 29-30)
        const ledMat = new THREE.MeshBasicMaterial({ color: 0x441111 });
        const ledBulb = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 12), ledMat);
        ledBulb.position.set(side * 0.68, 3.50, zBase);
        headLocal.add(ledBulb);

        const blueBoot = new THREE.Mesh(
          new THREE.CylinderGeometry(0.10, 0.12, 0.36, 12),
          mats.sparkBootBlue
        );
        blueBoot.rotation.z = Math.PI / 2;
        blueBoot.position.set(side * 0.96, 3.50, zBase);
        headLocal.add(blueBoot);
        sparkLeds.push(ledMat);

        // 2 Valves per cylinder (Intake & Exhaust)
        for (let v = 0; v < 2; v++) {
          const zValve = zBase + (v === 0 ? -0.34 : 0.34);
          const vGroup = new THREE.Group();
          vGroup.position.set(side * 0.28, 3.85, zValve);

          const stem = new THREE.Mesh(
            new THREE.CylinderGeometry(0.055, 0.055, 1.05, 10),
            mats.camGrey
          );
          vGroup.add(stem);

          const headCap = new THREE.Mesh(
            new THREE.CylinderGeometry(0.24, 0.10, 0.12, 16),
            mats.darkCharcoal
          );
          headCap.position.y = -0.52;
          vGroup.add(headCap);

          const spring = createCoilSpring(THREE, 0.13, 0.56, 5, 0.022, mats.chromeRod);
          spring.position.y = 0.06;
          vGroup.add(spring);

          headLocal.add(vGroup);
          valves.push({ vGroup, baseY: 3.85, lobePhase: (c * 1.57) + v * 1.65 + (side === 1 ? 0.8 : 0.0) });
        }
      }
      root.add(registerPart(headWrapper, normalVec.clone().multiplyScalar(2.2), "heads_valves"));

      // 6B. Overhead Camshaft on D-Rod (Steps 10-11 & 14)
      const camWrapper = new THREE.Group();
      const camBankTilt = new THREE.Group();
      camBankTilt.rotation.z = bankAngle;
      camWrapper.add(camBankTilt);

      const camSpin = new THREE.Group();
      camSpin.position.set(-side * 0.12, 4.35, bankZShift);
      camBankTilt.add(camSpin);

      const dRod = new THREE.Mesh(
        new THREE.CylinderGeometry(0.085, 0.085, 7.75, 14),
        mats.chromeRod
      );
      dRod.rotation.x = Math.PI / 2;
      camSpin.add(dRod);

      const lobeShape = new THREE.Shape();
      lobeShape.absarc(0, 0, 0.17, Math.PI, Math.PI * 2, false);
      lobeShape.quadraticCurveTo(0.16, 0.22, 0, 0.30);
      lobeShape.quadraticCurveTo(-0.16, 0.22, -0.17, 0);
      const lobeGeo = new THREE.ExtrudeGeometry(lobeShape, {
        depth: 0.20,
        bevelEnabled: true,
        bevelThickness: 0.018,
        bevelSize: 0.015,
        bevelSegments: 2,
        curveSegments: 20,
      });
      lobeGeo.translate(0, 0, -0.10);

      for (let l = 0; l < 8; l++) {
        const c = Math.floor(l / 2);
        const v = l % 2;
        const zLobe = (-2.35 + c * zPitch) + (v === 0 ? -0.34 : 0.34);
        const lobeGroup = new THREE.Group();
        lobeGroup.position.z = zLobe;
        lobeGroup.rotation.z = valves[l].lobePhase;
        lobeGroup.add(new THREE.Mesh(lobeGeo, mats.camGrey));
        camSpin.add(lobeGroup);
      }
      root.add(registerPart(camWrapper, normalVec.clone().multiplyScalar(3.15), "timing_cooling"));

      // 6C. Clear Rocker Carrier + 8 Bright-Red Rocker Arms (Steps 12-13 & 15)
      const rockerWrapper = new THREE.Group();
      const rockerTilt = new THREE.Group();
      rockerTilt.rotation.z = bankAngle;
      rockerWrapper.add(rockerTilt);

      const carrierBox = new THREE.Mesh(
        new THREE.BoxGeometry(1.66, 0.42, 6.50),
        mats.clearAcrylic
      );
      carrierBox.position.set(0, 4.52, bankZShift);
      rockerTilt.add(carrierBox);

      const rockerShaft = new THREE.Mesh(
        new THREE.CylinderGeometry(0.065, 0.065, 6.35, 12),
        mats.chromeRod
      );
      rockerShaft.rotation.x = Math.PI / 2;
      rockerShaft.position.set(side * 0.08, 4.58, bankZShift);
      rockerTilt.add(rockerShaft);

      const rockers = [];
      for (let l = 0; l < 8; l++) {
        const c = Math.floor(l / 2);
        const v = l % 2;
        const zRocker = (-2.35 + c * zPitch + bankZShift) + (v === 0 ? -0.34 : 0.34);
        const rPivot = new THREE.Group();
        rPivot.position.set(side * 0.08, 4.58, zRocker);

        const arm = new THREE.Mesh(
          new THREE.BoxGeometry(0.68, 0.16, 0.19),
          mats.playzRed
        );
        rPivot.add(arm);
        rockerTilt.add(rPivot);
        rockers.push(rPivot);
      }
      root.add(registerPart(rockerWrapper, normalVec.clone().multiplyScalar(3.95), "heads_valves"));

      // 6D. Clear Rocker / Valve Cover (Steps 34-35)
      const vCoverWrapper = new THREE.Group();
      const vCoverTilt = new THREE.Group();
      vCoverTilt.rotation.z = bankAngle;
      vCoverWrapper.add(vCoverTilt);
      const vCover = new THREE.Mesh(
        new THREE.BoxGeometry(1.70, 0.62, 6.52),
        mats.smokedCover
      );
      vCover.position.set(0, 5.05, bankZShift);
      vCoverTilt.add(vCover);
      const vCoverEdges = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(1.70, 0.62, 6.52)),
        new THREE.LineBasicMaterial({ color: 0xbbe2ff, transparent: true, opacity: 0.45 })
      );
      vCoverEdges.position.copy(vCover.position);
      vCoverTilt.add(vCoverEdges);
      root.add(registerPart(vCoverWrapper, normalVec.clone().multiplyScalar(4.85), "ignition_air"));

      // 6E. Black 4-Runner Exhaust Manifold on Outer Flank (Steps 31-33)
      const exhWrapper = new THREE.Group();
      const exhTilt = new THREE.Group();
      exhTilt.rotation.z = bankAngle;
      exhWrapper.add(exhTilt);
      const collector = new THREE.Mesh(
        new THREE.CylinderGeometry(0.24, 0.24, 6.2, 16),
        mats.darkCharcoal
      );
      collector.rotation.x = Math.PI / 2;
      collector.position.set(side * 1.25, 3.35, bankZShift);
      exhTilt.add(collector);
      for (let c = 0; c < 4; c++) {
        const zP = -2.35 + c * zPitch + bankZShift;
        const runner = new THREE.Mesh(
          new THREE.CylinderGeometry(0.17, 0.17, 0.55, 14),
          mats.darkCharcoal
        );
        runner.rotation.z = Math.PI / 2;
        runner.position.set(side * 1.02, 3.45, zP);
        exhTilt.add(runner);
      }
      root.add(registerPart(exhWrapper, new THREE.Vector3(side * 2.8, 0.4, 0), "ignition_air"));

      banksValvetrain.push({
        side,
        bankAngle,
        bankZShift,
        camSpin,
        valves,
        rockers,
        sparkLeds,
      });
    }

    // 7. FRONT TIMING GEARS, 4 IDLERS & TOOTHED TIMING BELT (Steps 16-18)
    const timingGroup = new THREE.Group();
    const zTiming = 3.68;
    const crankTimingGear = createToothedGear(THREE, 0.68, 0.26, 17, mats.playzGearRed, 0.28);
    crankTimingGear.position.set(0, 0, zTiming);
    timingGroup.add(crankTimingGear);

    // Compute world X,Y of the two overhead camshaft axes
    const camLeftPos = new THREE.Vector2(
      -Math.SQRT1_2 * 4.35 + Math.SQRT1_2 * 0.12,
      Math.SQRT1_2 * 4.35 + Math.SQRT1_2 * 0.12
    );
    const camRightPos = new THREE.Vector2(
      Math.SQRT1_2 * 4.35 - Math.SQRT1_2 * 0.12,
      Math.SQRT1_2 * 4.35 + Math.SQRT1_2 * 0.12
    );

    const camGearL = createToothedGear(THREE, 0.62, 0.26, 14, mats.playzGearRed, 0.24);
    camGearL.position.set(camLeftPos.x, camLeftPos.y, zTiming);
    timingGroup.add(camGearL);

    const camGearR = createToothedGear(THREE, 0.62, 0.26, 14, mats.playzGearRed, 0.24);
    camGearR.position.set(camRightPos.x, camRightPos.y, zTiming);
    timingGroup.add(camGearR);

    const idlerCoords = [
      [-1.15, 1.05],
      [-0.72, 1.82],
      [0.72, 1.82],
      [1.15, 1.05],
    ];
    const idlers = [];
    for (const [ix, iy] of idlerCoords) {
      const idl = new THREE.Group();
      const roller = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.24, 24), mats.playzGearRed);
      roller.rotation.x = Math.PI / 2;
      idl.add(roller);
      for (const fz of [-0.11, 0.11]) {
        const fl = new THREE.Mesh(new THREE.CylinderGeometry(0.37, 0.37, 0.03, 24), mats.playzGearRed);
        fl.rotation.x = Math.PI / 2;
        fl.position.z = fz;
        idl.add(fl);
      }
      const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.30, 16), mats.chromeRod);
      pin.rotation.x = Math.PI / 2;
      idl.add(pin);
      idl.position.set(ix, iy, zTiming);
      timingGroup.add(idl);
      idlers.push(idl);
    }

    // Closed Toothed Rubber Timing Belt Curve around crank, idlers, and twin cam gears
    const beltPts = [
      new THREE.Vector3(0, -0.70, zTiming),
      new THREE.Vector3(-0.68, -0.15, zTiming),
      new THREE.Vector3(-1.45, 0.98, zTiming),
      new THREE.Vector3(camLeftPos.x - 0.56, camLeftPos.y + 0.34, zTiming),
      new THREE.Vector3(camLeftPos.x + 0.42, camLeftPos.y + 0.48, zTiming),
      new THREE.Vector3(-0.65, 2.15, zTiming),
      new THREE.Vector3(0.0, 1.65, zTiming),
      new THREE.Vector3(0.65, 2.15, zTiming),
      new THREE.Vector3(camRightPos.x - 0.42, camRightPos.y + 0.48, zTiming),
      new THREE.Vector3(camRightPos.x + 0.56, camRightPos.y + 0.34, zTiming),
      new THREE.Vector3(1.45, 0.98, zTiming),
      new THREE.Vector3(0.68, -0.15, zTiming),
    ];
    const beltCurve = new THREE.CatmullRomCurve3(beltPts, true);
    const beltMesh = new THREE.Mesh(
      new THREE.TubeGeometry(beltCurve, 96, 0.11, 8, true),
      mats.rubberBelt
    );
    timingGroup.add(beltMesh);
    root.add(registerPart(timingGroup, new THREE.Vector3(0, 0, 2.6), "timing_cooling"));

    // 8. CLEAR FRONT TIMING COVER, 7-BLADE COOLING FAN, HARMONIC BALANCER & FAN BELT (Steps 19-24)
    const fanCoverGroup = new THREE.Group();
    const zCover = 4.18;
    const tCover = new THREE.Mesh(
      new THREE.BoxGeometry(5.6, 3.8, 0.32),
      mats.clearAcrylic
    );
    tCover.position.set(0, 1.85, zCover);
    fanCoverGroup.add(tCover);

    const fanSpin = new THREE.Group();
    fanSpin.position.set(0, 2.15, zCover + 0.48);
    const fanHub = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.42, 0.42, 20),
      mats.darkCharcoal
    );
    fanHub.rotation.x = Math.PI / 2;
    fanSpin.add(fanHub);
    // Single Flanged Screw A inside hub!
    const screwA = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.16, 0.48, 14),
      mats.brassScrew
    );
    screwA.rotation.x = Math.PI / 2;
    fanSpin.add(screwA);

    for (let b = 0; b < 7; b++) {
      const ba = (b / 7) * Math.PI * 2;
      const bladePivot = new THREE.Group();
      bladePivot.rotation.z = ba;
      const blade = new THREE.Mesh(
        new THREE.BoxGeometry(0.42, 1.52, 0.06),
        mats.darkCharcoal
      );
      blade.position.y = 1.02;
      blade.rotation.y = 0.38;
      bladePivot.add(blade);
      fanSpin.add(bladePivot);
    }
    fanCoverGroup.add(fanSpin);

    // Lower Crank Pulley / Harmonic Balancer (Step 23)
    const balancerSpin = new THREE.Group();
    balancerSpin.position.set(0, 0, zCover + 0.36);
    const balCyl = new THREE.Mesh(
      new THREE.CylinderGeometry(0.50, 0.50, 0.32, 24),
      mats.darkCharcoal
    );
    balCyl.rotation.x = Math.PI / 2;
    balancerSpin.add(balCyl);
    fanCoverGroup.add(balancerSpin);

    // Smooth Front Serpentine / Fan Belt (Step 19 & 24)
    const fBeltPts = [
      new THREE.Vector3(0, -0.50, zCover + 0.34),
      new THREE.Vector3(-0.48, 1.05, zCover + 0.34),
      new THREE.Vector3(0, 2.55, zCover + 0.34),
      new THREE.Vector3(0.48, 1.05, zCover + 0.34),
    ];
    const fBelt = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(fBeltPts, true), 48, 0.075, 8, true),
      mats.rubberBelt
    );
    fanCoverGroup.add(fBelt);
    root.add(registerPart(fanCoverGroup, new THREE.Vector3(0, 0, 4.6), "timing_cooling"));

    // 9. REAR TWIN CAM-DRIVEN DISTRIBUTOR PODS & ELECTRIC DRIVE MOTOR (Steps 25-28)
    const rearMotorGroup = new THREE.Group();
    const zRear = -3.85;
    for (const cx of [camLeftPos.x, camRightPos.x]) {
      const pod = new THREE.Mesh(
        new THREE.CylinderGeometry(0.62, 0.62, 0.68, 22),
        mats.darkCharcoal
      );
      pod.rotation.x = Math.PI / 2;
      pod.position.set(cx, camLeftPos.y, zRear);
      rearMotorGroup.add(pod);
    }
    const bridgeBar = new THREE.Mesh(
      new THREE.BoxGeometry(Math.abs(camRightPos.x - camLeftPos.x), 0.36, 0.36),
      mats.darkCharcoal
    );
    bridgeBar.position.set(0, camLeftPos.y - 0.55, zRear);
    rearMotorGroup.add(bridgeBar);

    // Step 27 Grey Electric Gearbox + Step 28 Black Cylindrical Motor Cover
    const motorBox = new THREE.Mesh(
      new THREE.BoxGeometry(1.15, 1.35, 0.95),
      mats.motorGrey
    );
    motorBox.position.set(0, -0.35, zRear - 0.35);
    rearMotorGroup.add(motorBox);

    const motorCan = new THREE.Mesh(
      new THREE.CylinderGeometry(0.88, 0.88, 1.45, 24),
      mats.darkCharcoal
    );
    motorCan.rotation.x = Math.PI / 2;
    motorCan.position.set(0, -0.45, zRear - 1.25);
    rearMotorGroup.add(motorCan);
    root.add(registerPart(rearMotorGroup, new THREE.Vector3(0, 0, -3.6), "rear_motor"));

    // 10. CLEAR V-VALLEY PLENUM & RED TOP INTAKE MANIFOLD COVER (Steps 40-41)
    const intakeGroup = new THREE.Group();
    const clearPlenum = new THREE.Mesh(
      new THREE.BoxGeometry(2.55, 0.95, 5.85),
      mats.clearAcrylic
    );
    clearPlenum.position.set(0, 3.65, 0);
    intakeGroup.add(clearPlenum);

    const redTop = new THREE.Mesh(
      new THREE.BoxGeometry(2.75, 0.52, 6.05),
      mats.playzRed
    );
    redTop.position.set(0, 4.35, 0);
    intakeGroup.add(redTop);

    // Ribbed fins on red top intake cover
    for (let r = -2; r <= 2; r++) {
      const fin = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, 0.14, 5.65),
        mats.playzGearRed
      );
      fin.position.set(r * 0.45, 4.64, 0);
      intakeGroup.add(fin);
    }
    root.add(registerPart(intakeGroup, new THREE.Vector3(0, 3.9, 0), "ignition_air"));

    // Cache original materials per mesh for layer color-coding & X-ray highlighting
    const allMeshes = [];
    explodables.forEach((partObj) => {
      partObj.traverse((child) => {
        if (child.isMesh) {
          child.userData.origMat = child.material;
          child.userData.partLayer = partObj.userData.layer;
          allMeshes.push(child);
        }
      });
    });

    // Kinematic update: exact slider-crank geometry + 4-stroke color glow + 1:2 vs Playz 17:14 gear ratio!
    let useReal2To1Timing = true;
    const colIntake = new THREE.Color(0x28c8ff);
    const colCompress = new THREE.Color(0xffb02e);
    const colPower = new THREE.Color(0xff4518);
    const colExhaust = new THREE.Color(0x6e7b8b);

    function setCrankAngle(crankRad, showCombustionGlow = true) {
      crankSpin.rotation.z = crankRad;
      crankTimingGear.rotation.z = crankRad;
      balancerSpin.rotation.z = crankRad;
      fanSpin.rotation.z = crankRad * 1.18;
      idlers.forEach((idl, idx) => {
        idl.rotation.z = -crankRad * (idx % 2 === 0 ? 1.8 : 1.5);
      });

      const camRatio = useReal2To1Timing ? 0.5 : (17.0 / 14.0);
      const camRad = crankRad * camRatio;
      camGearL.rotation.z = camRad;
      camGearR.rotation.z = camRad;

      // Update all 8 pistons & connecting rods via exact slider-crank kinematics in tilted bank frames
      for (const p of pistonsData) {
        const pinWorldAngle = crankRad + throwAngles[p.throwIdx];
        // World crankpin center (since crankSpin.rotation.z = crankRad, local (sin a, cos a) rotated by +crankRad around Z):
        // Wait: Three.js rotation.z = +crankRad maps local (x, y) -> (x cos - y sin, x sin + y cos).
        // Local pin is (crankR * sin(a0), crankR * cos(a0)).
        // Rotated by +crankRad:
        // wx = crankR * (sin(a0)cos(crankRad) - cos(a0)sin(crankRad)) = crankR * sin(a0 - crankRad)
        // wy = crankR * (sin(a0)sin(crankRad) + cos(a0)cos(crankRad)) = crankR * cos(a0 - crankRad)
        const aEff = throwAngles[p.throwIdx] - crankRad;
        const wx = crankR * Math.sin(aEff);
        const wy = crankR * Math.cos(aEff);

        // Cylinder bank axis unit vector u = (side * sin45, cos45), perp v = (cos45, -side * sin45)
        // Notice bankAngle = -side * PI/4: local +Y rotated by bankAngle is (-sin(bankAngle), cos(bankAngle)) = (side*sin45, cos45)!
        const ux = p.side * Math.SQRT1_2;
        const uy = Math.SQRT1_2;
        const vx = Math.SQRT1_2;
        const vy = -p.side * Math.SQRT1_2;

        const projAlong = wx * ux + wy * uy;
        const projPerp = wx * vx + wy * vy;
        const rootTerm = Math.sqrt(Math.max(0.01, rodLen * rodLen - projPerp * projPerp));
        const sPiston = projAlong + rootTerm; // distance of wrist pin from crank origin along cylinder axis

        // Place piston along cylinder axis (plus any current explode offset handled on assyGroup)
        p.pistonGroup.position.set(ux * sPiston, uy * sPiston, p.zCyl);

        // Orient connecting rod from wrist pin straight to crankpin (wx, wy)
        p.rodGroup.position.set(ux * sPiston, uy * sPiston, p.zCyl);
        const dx = wx - ux * sPiston;
        const dy = wy - uy * sPiston;
        // rodBeam extends along local -Y of rodGroup, so local -Y should point along (dx, dy)
        p.rodGroup.rotation.z = Math.atan2(dy, dx) + Math.PI / 2;

        // 4-Stroke Combustion Gas Glow & Spark Flash
        const deg720 = ((((crankRad * 180) / Math.PI) + p.firingOffsetDeg) % 720 + 720) % 720;
        const clearanceTop = 3.38;
        const chamberH = Math.max(0.18, clearanceTop - (sPiston + 0.36));
        p.gasGroup.position.set(0, 0, p.zCyl);
        p.gasMesh.position.set(0, clearanceTop - chamberH * 0.5, 0);
        p.gasMesh.scale.set(1, chamberH, 1);

        let ledSpark = false;
        if (!showCombustionGlow) {
          p.gasMat.opacity = 0.0;
        } else if (deg720 < 180) {
          // Stroke 1: Intake (Cool Blue)
          p.gasMat.color.copy(colIntake);
          p.gasMat.opacity = 0.24 * Math.sin((deg720 / 180) * Math.PI);
        } else if (deg720 < 360) {
          // Stroke 2: Compression (Amber building intensity)
          const u = (deg720 - 180) / 180;
          p.gasMat.color.copy(colCompress);
          p.gasMat.opacity = 0.16 + 0.34 * u;
          if (deg720 > 346) ledSpark = true;
        } else if (deg720 < 540) {
          // Stroke 3: Power / Bang! (Bright Fireball fading as piston descends)
          const u = (deg720 - 360) / 180;
          p.gasMat.color.copy(colPower);
          p.gasMat.opacity = 0.68 * Math.pow(1.0 - u, 1.5);
          if (deg720 < 388) ledSpark = true;
        } else {
          // Stroke 4: Exhaust (Slate grey)
          const u = (deg720 - 540) / 180;
          p.gasMat.color.copy(colExhaust);
          p.gasMat.opacity = 0.22 * (1.0 - u);
        }

        const bankVT = banksValvetrain[p.side === -1 ? 0 : 1];
        const localCyl = p.cylIdx % 4;
        if (bankVT && bankVT.sparkLeds[localCyl]) {
          bankVT.sparkLeds[localCyl].color.setHex(ledSpark ? 0xff3b14 : 0x3b1212);
        }
      }

      // Update camshafts, 16 valves, and 16 red rocker arms
      for (const bvt of banksValvetrain) {
        bvt.camSpin.rotation.z = camRad;
        for (let i = 0; i < 8; i++) {
          const vInfo = bvt.valves[i];
          const phase = ((camRad + vInfo.lobePhase) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
          // Smooth cam lobe bump centered near phase = PI/2
          const diff = Math.abs(phase - Math.PI * 0.5);
          const lift = diff < 0.72 ? Math.pow(Math.cos((diff / 0.72) * (Math.PI * 0.5)), 2) * 0.26 : 0.0;
          vInfo.vGroup.position.y = vInfo.baseY - lift;
          bvt.rockers[i].rotation.z = -bvt.side * (lift * 1.15);
        }
      }
    }

    function setExplode(amount) {
      const e = Math.max(0, Math.min(1.5, amount));
      for (const obj of explodables) {
        obj.position.copy(obj.userData.basePos).addScaledVector(obj.userData.explodeVec, e);
      }
    }

    function setLayerMode(mode, activeSubLayer) {
      // mode: "normal" | "four_color_roadmap" | "solo"
      for (const m of allMeshes) {
        const layer = m.userData.partLayer;
        m.visible = true;
        if (mode === "normal") {
          m.material = m.userData.origMat;
        } else if (mode === "four_color_roadmap") {
          const mapMat =
            layer === "bottom_end"
              ? mats.goldLayer
              : layer === "heads_valves"
              ? mats.cyanLayer
              : layer === "timing_cooling"
              ? mats.emeraldLayer
              : mats.coralLayer;
          if (!activeSubLayer || activeSubLayer === "all" || activeSubLayer === layer || (activeSubLayer === "ignition_air" && layer === "rear_motor")) {
            m.material = m.userData.origMat === mats.clearAcrylic ? m.userData.origMat : mapMat;
          } else {
            m.material = mats.clearAcrylic;
          }
        } else if (mode === "solo") {
          if (activeSubLayer === layer) {
            m.material = m.userData.origMat;
          } else {
            m.visible = false;
          }
        }
      }
    }

    function setTimingMode(real2To1) {
      useReal2To1Timing = !!real2To1;
    }

    setCrankAngle(0);
    return {
      root,
      mats,
      explodables,
      pistonsData,
      banksValvetrain,
      fanCoverGroup,
      timingGroup,
      rearMotorGroup,
      setCrankAngle,
      setExplode,
      setLayerMode,
      setTimingMode,
    };
  }

  global.V8EngineRig = {
    buildPlayzV8Rig,
  };
})(typeof window !== "undefined" ? window : this);
