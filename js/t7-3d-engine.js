// ============================================================================
// VW Multivan T7 Short (LHD, Panoramic Glass Roof ZV8) — Shared 3D WebGL Engine
// Powers ALL Customization Portal Scenarios on One Unified Vehicle Model:
//   - Scenario 1 (fitcamx): 4K Dashcam, 5.5m Cable, Pried Trims & 3D Clips
//   - Scenario 2 (ambient-light): 6-Zone RGBIC Optical Fiber & Roof Halo LEDs
//   - Scenario 3 (camper-bed): Multiflex Board, 3-Fold Mattress, Kitchen & Shades
// ============================================================================
(function () {
  let currentStep = 1;
  let activeScenarioId = 'fitcamx';
  let activeStepConfig = null;

  let frontDoorsOpen = 0, targetFrontDoorsOpen = 0;
  let slidingDoorsOpen = 0, targetSlidingDoorsOpen = 0;
  let tailgateOpen = 0, targetTailgateOpen = 0;
  let pryOpen = 1, targetPryOpen = 1;
  let clipZoomActive = false;

  // Scenario 2, 3 & 4 Shared Interactive States
  let nightMode = false;
  let ambColor = [0.10, 0.72, 1.00, 1.0];
  let bedUnfold = 0, targetBedUnfold = 0;
  let bedFrameMode = 'alu_slat'; // 'alu_slat' (OEM T7 Gute-Nacht-Paket 4-fold aluminum ladder) | 'multiflex'
  let mattressOn = true;         // Toggle mattress visibility to inspect bare aluminum slatted ladder mechanics
  let drawerPull = 0, targetDrawerPull = 0;
  let shadesOn = false;

  // Exterior Tailgate Folding Aluminum Carrier (VW Logo / Fiamma Carry-Bike Heckträger)
  let rackMounted = false;
  let rackFold = 0, targetRackFold = 0; // 0 = 90° folded up like aluminum ladder | 1 = 90° unfolded horizontal platform
  let rackLoad = 'none';                // 'none' | 'bikes' | 'cargo'
  let showerTentOn = false;             // Rear open-tailgate shower / privacy tent cabin

    const SEAT_CONFIGS = {
      '7_std': {
        r2: { active: true,  x: 0.30, yaw: 0 },
        r3Side: { active: true, x: 1.42 },
        r3Center: { active: true, x: 1.42 },
        suggestTable: null
      },
      '7_visavis': {
        r2: { active: true,  x: 0.14, yaw: Math.PI },
        r3Side: { active: true, x: 1.46 },
        r3Center: { active: true, x: 1.46 },
        suggestTable: { slider: 58, mode: 'table' }
      },
      '6_vip': {
        r2: { active: true,  x: 0.32, yaw: 0 },
        r3Side: { active: true, x: 1.44 },
        r3Center: { active: false, x: 1.44 },
        suggestTable: null
      },
      '5_luggage': {
        r2: { active: false, x: 0.30, yaw: 0 },
        r3Side: { active: true, x: 0.58 },
        r3Center: { active: true, x: 0.58 },
        suggestTable: { slider: 0, mode: 'console' }
      },
      '4_limo': {
        r2: { active: true,  x: 0.98, yaw: 0 },
        r3Side: { active: false, x: 1.44 },
        r3Center: { active: false, x: 1.44 },
        suggestTable: { slider: 44, mode: 'table' }
      },
      '2_cargo': {
        r2: { active: false, x: 0.30, yaw: 0 },
        r3Side: { active: false, x: 1.44 },
        r3Center: { active: false, x: 1.44 },
        suggestTable: { slider: 0, mode: 'console' }
      }
    };
    const seatSlots = [
      { id: 'r1R', x: -0.74, tx: -0.74, z: -0.49, yaw: 0, tyaw: 0, fold: 0, tfold: 0, hasTrayBack: false, active: true, railHalf: 0.150, wHalf: 0.212, armrests: true,  beltSide: 0  },
      { id: 'r1L', x: -0.74, tx: -0.74, z:  0.49, yaw: 0, tyaw: 0, fold: 0, tfold: 0, hasTrayBack: false, active: true, railHalf: 0.150, wHalf: 0.212, armrests: true,  beltSide: 0  },
      { id: 'r2R', x:  0.30, tx:  0.30, z: -0.49, yaw: 0, tyaw: 0, fold: 0, tfold: 0, hasTrayBack: true,  active: true, railHalf: 0.150, wHalf: 0.205, armrests: true,  beltSide: -1 },
      { id: 'r2L', x:  0.30, tx:  0.30, z:  0.49, yaw: 0, tyaw: 0, fold: 0, tfold: 0, hasTrayBack: true,  active: true, railHalf: 0.150, wHalf: 0.205, armrests: true,  beltSide:  1 },
      { id: 'r3R', x:  1.42, tx:  1.42, z: -0.49, yaw: 0, tyaw: 0, fold: 0, tfold: 0, hasTrayBack: true,  active: true, railHalf: 0.150, wHalf: 0.195, armrests: false, beltSide: 0  },
      { id: 'r3C', x:  1.42, tx:  1.42, z:  0.00, yaw: 0, tyaw: 0, fold: 0, tfold: 0, hasTrayBack: true,  active: true, railHalf: 0.115, wHalf: 0.182, armrests: false, beltSide:  1 },
      { id: 'r3L', x:  1.42, tx:  1.42, z:  0.49, yaw: 0, tyaw: 0, fold: 0, tfold: 0, hasTrayBack: true,  active: true, railHalf: 0.150, wHalf: 0.195, armrests: false, beltSide: 0  }
    ];
    let seatPresetId = '7_std';
    let seatFoldMode = 'upright';
    let tableMode = 'console';
    let tableSliderT = 0.0;
    let tableX = -0.74, targetTableX = -0.74;
    let tableOpen = 0.0, targetTableOpen = 0.0;
    const PAINT_PRESETS = [
      { id: 'starlight_blue', label: '🎨 Starlight Blue',     upper: [0.095, 0.220, 0.420], lower: [0.088, 0.205, 0.400] }, // Starlight Blue Metallic (LH5X)
      { id: 'twotone_blue',   label: '🎨 Çift Renk: Mavi',    upper: [0.810, 0.840, 0.890], lower: [0.095, 0.220, 0.420] }, // Reflex Silver + Starlight Blue
      { id: 'twotone_orange', label: '🎨 Bulli: Turuncu',     upper: [0.820, 0.850, 0.890], lower: [0.800, 0.300, 0.080] }, // Reflex Silver + Energetic Orange
      { id: 'reflex_silver',  label: '🎨 Refleks Gümüş',      upper: [0.790, 0.830, 0.880], lower: [0.780, 0.820, 0.870] }, // Classic Reflex Silver Metallic
      { id: 'indium_grey',    label: '🎨 İndiyum Gri',        upper: [0.360, 0.400, 0.460], lower: [0.350, 0.390, 0.450] }  // Indium Grey Metallic
    ];
    let paintIndex = 0;
    function cyclePaintPreset() {
      paintIndex = (paintIndex + 1) % PAINT_PRESETS.length;
      const btn = document.getElementById('btn-paint');
      if (btn) btn.textContent = PAINT_PRESETS[paintIndex].label;
      meshDirty = true;
      requestRender();
    }

    // Camera state: spherical orbit around (tx, ty, tz)
    // eye = [tx + dist*cos(el)*cos(az), ty + dist*sin(el), tz + dist*cos(el)*sin(az)]
    let cam = { az: -2.22, el: 0.38, dist: 6.4, tx: 0.05, ty: 0.96, tz: -0.05 };
    let targetCam = { ...cam };

    // =========================================================================
    // 2. CAD-GRADE AUTOMOTIVE WEBGL 3D ENGINE (v7)
    //    - Sculpted VW Multivan T7 Exterior + Bulli Two-Tone & Metallic Paint
    //    - 2-Part Panoramic Glass Roof (ZV8) + Curved Silver Roof Rails + Spoiler
    //    - Wraparound Bumpers, 3D IQ.LIGHT Matrix Headlamps & LED Taillights
    //    - Thick-Walled Pry Trims + Exact 3D Clips + Animated 3D Blue POM Pry Lever
    // =========================================================================
    const glCanvas = document.getElementById('gl-canvas');
    const gl = glCanvas.getContext('webgl', { antialias: true, alpha: false });

    // Interleaved 12 floats/vertex (48 bytes): [x,y,z, nx,ny,nz, r,g,b,a, mat, ao]
    // mat: 0=Textured ABS/Fabric/EPDM, 1=Metallic Clearcoat Paint, 2=Low-E/Laminated Glass,
    //      3=Spring-Steel/Chrome/Alloy, 4=Emissive/LED/Cable, 5=Blue Nylon POM Pry Tool
    const VS_SRC = `
      attribute vec3 aPos;
      attribute vec3 aNorm;
      attribute vec4 aCol;
      attribute float aMat;
      attribute float aAO;
      uniform mat4 uMVP;
      varying vec3 vNorm;
      varying vec3 vPos;
      varying vec4 vCol;
      varying float vMat;
      varying float vAO;
      void main() {
        vPos = aPos;
        vNorm = aNorm;
        vCol = aCol;
        vMat = aMat;
        vAO = aAO;
        gl_Position = uMVP * vec4(aPos, 1.0);
      }
    `;
    const FS_SRC = `
      precision highp float;
      varying vec3 vNorm;
      varying vec3 vPos;
      varying vec4 vCol;
      varying float vMat;
      varying float vAO;
      uniform vec3 uEye;

      // High-Contrast Automotive Design Studio Environment Map (Softboxes + Horizon Belt)
      vec3 studioEnv(vec3 R) {
        float y = clamp(R.y, -1.0, 1.0);
        vec3 skyTop = vec3(0.76, 0.85, 0.97);
        vec3 skyHor = vec3(0.98, 0.99, 1.00);
        vec3 darkHorizon = vec3(0.32, 0.38, 0.48);
        vec3 ground = vec3(0.68, 0.74, 0.82);
        vec3 base = y >= 0.0
          ? mix(skyHor, skyTop, pow(y, 0.50))
          : mix(darkHorizon, ground, smoothstep(0.0, 0.36, -y));
        // Twin overhead studio LED softbox strips + lateral highlight tube
        float sb1 = smoothstep(0.48, 0.68, y) * (1.0 - smoothstep(0.18, 0.50, abs(R.z - 0.34))) * (1.0 - smoothstep(0.76, 0.96, abs(R.x)));
        float sb2 = smoothstep(0.42, 0.64, y) * (1.0 - smoothstep(0.16, 0.46, abs(R.z + 0.38))) * (1.0 - smoothstep(0.76, 0.96, abs(R.x)));
        float sideTube = exp(-pow((y - 0.13) * 12.0, 2.0)) * 0.32;
        return base + vec3(0.50) * (sb1 + sb2) + vec3(sideTube);
      }

      void main() {
        // 4: Emissive / LEDs / Neon Cable / CAD Callout Rings & Studio Floor Shadow
        if (vMat > 3.5 && vMat < 4.5) {
          vec3 N0 = normalize(gl_FrontFacing ? vNorm : -vNorm);
          vec3 V0 = normalize(uEye - vPos);
          float tubeShade = 0.78 + 0.22 * max(dot(N0, V0), 0.0);
          gl_FragColor = vec4(min(vCol.rgb * tubeShade * vAO, vec3(1.0)), vCol.a);
          return;
        }

        vec3 N = normalize(gl_FrontFacing ? vNorm : -vNorm);
        vec3 V = normalize(uEye - vPos);

        vec3 L1 = normalize(vec3(-0.46, 0.85, -0.52));
        vec3 L2 = normalize(vec3( 0.60, 0.56,  0.56));
        vec3 L3 = normalize(vec3(-0.08, 0.28, -0.95));

        float d1 = max(dot(N, L1), 0.0);
        float d2 = max(dot(N, L2), 0.0);
        float d3 = max(dot(N, L3), 0.0);
        float hemi = 0.5 + 0.5 * N.y;
        float heightAO = 0.76 + 0.24 * smoothstep(0.05, 0.85, vPos.y);
        float ao = heightAO * clamp(vAO, 0.08, 1.0);

        vec3 R = reflect(-V, N);
        float ndv = max(dot(N, V), 0.0);
        float fresnel = pow(1.0 - ndv, 4.0);
        vec3 H1 = normalize(L1 + V);
        vec3 H2 = normalize(L2 + V);

        vec3 color = vCol.rgb;
        float alpha = vCol.a;

        if (vMat < 0.5) {
          // 0: Textured ABS Interior Trim, Molded Headliner Fabric, EPDM Seal & Tire
          float grain = 0.978 + 0.022 * sin(vPos.x * 540.0 + vPos.z * 370.0) * cos(vPos.y * 510.0 - vPos.x * 290.0);
          float spec = pow(max(dot(N, H1), 0.0), 26.0) * 0.09 + pow(max(dot(N, H2), 0.0), 20.0) * 0.045;
          color = vCol.rgb * grain * (0.35 + 0.47 * d1 + 0.23 * d2 + 0.11 * d3 + 0.12 * hemi) * ao + vec3(spec * vAO);
        } else if (vMat < 1.5) {
          // 1: Metallic Flop Basecoat + High-Gloss Clearcoat + Shut-Line Cavity AO
          float sparkle = 0.986 + 0.014 * sin(vPos.x * 920.0) * sin(vPos.y * 920.0 + vPos.z * 920.0);
          vec3 flopCol = mix(vCol.rgb * 1.06, vCol.rgb * 0.74, pow(1.0 - ndv, 1.55));
          float flakeSpec = pow(max(dot(N, H1), 0.0), 22.0) * 0.28 + pow(max(dot(N, H2), 0.0), 16.0) * 0.15;
          float coatSpec  = pow(max(dot(N, H1), 0.0), 145.0) * 0.68 + pow(max(dot(N, H2), 0.0), 98.0) * 0.32;
          vec3 baseLit = flopCol * sparkle * (0.28 + 0.52 * d1 + 0.24 * d2 + 0.10 * d3 + 0.14 * hemi) * ao + flopCol * flakeSpec * ao;
          vec3 env = studioEnv(R);
          float reflMix = clamp((0.09 + 0.50 * fresnel) * clamp(vAO * 1.15, 0.15, 1.0), 0.0, 0.68);
          color = mix(baseLit, env, reflMix) + vec3(coatSpec * alpha * clamp(vAO, 0.2, 1.0));
        } else if (vMat < 2.5) {
          // 2: Laminated Tinted Glass & UV/Low-E Panoramic Skylight
          vec3 env = studioEnv(R);
          vec3 lowETint = mix(vec3(1.0), vec3(0.86, 0.92, 1.06), fresnel);
          float gSpec = pow(max(dot(N, H1), 0.0), 150.0) * 0.74 + pow(max(dot(N, H2), 0.0), 105.0) * 0.36;
          color = mix(vCol.rgb * (0.52 + 0.48 * hemi) * vAO, env * lowETint, clamp(0.26 + 0.66 * fresnel, 0.0, 0.92)) + vec3(gSpec);
          alpha = clamp(vCol.a + fresnel * 0.32, 0.08, 0.90);
        } else if (vMat < 3.5) {
          // 3: Spring-Steel V-Clips, Stamped Body Steel, Brushed Chrome & Cast Aluminum
          vec3 env = studioEnv(R);
          float cSpec = pow(max(dot(N, H1), 0.0), 92.0) * 0.72 + pow(max(dot(N, H2), 0.0), 68.0) * 0.38;
          vec3 metalBase = vCol.rgb * (0.32 + 0.48 * d1 + 0.26 * d2) * ao;
          color = mix(metalBase, env * (vCol.rgb * 0.58 + 0.46) * clamp(vAO, 0.25, 1.0), 0.64) + vec3(cSpec * clamp(vAO, 0.25, 1.0));
        } else {
          // 5: Satin-Blue Nylon (POM) Trim Pry Lever
          float pSpec = pow(max(dot(N, H1), 0.0), 46.0) * 0.34 + pow(max(dot(N, H2), 0.0), 34.0) * 0.18;
          float rim = pow(1.0 - ndv, 2.6) * 0.18;
          color = vCol.rgb * (0.40 + 0.46 * d1 + 0.24 * d2 + 0.12 * d3) * ao + vec3(pSpec + rim);
        }

        gl_FragColor = vec4(min(color, vec3(1.0)), alpha);
      }
    `;

    function compileShader(type, src) {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return sh;
    }
    const prog = gl.createProgram();
    gl.attachShader(prog, compileShader(gl.VERTEX_SHADER, VS_SRC));
    gl.attachShader(prog, compileShader(gl.FRAGMENT_SHADER, FS_SRC));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const aPosLoc  = gl.getAttribLocation(prog, 'aPos');
    const aNormLoc = gl.getAttribLocation(prog, 'aNorm');
    const aColLoc  = gl.getAttribLocation(prog, 'aCol');
    const aMatLoc  = gl.getAttribLocation(prog, 'aMat');
    const aAOLoc   = gl.getAttribLocation(prog, 'aAO');
    const uMVPLoc  = gl.getUniformLocation(prog, 'uMVP');
    const uEyeLoc  = gl.getUniformLocation(prog, 'uEye');

    const vboOpaque     = gl.createBuffer();
    const vboTransGlass = gl.createBuffer();
    const vboTransPry   = gl.createBuffer();
    let meshDirty = true;
    let cachedOpaqueVerts     = 0;
    let cachedTransGlassVerts = 0;
    let cachedTransPryVerts   = 0;

    // Matrix & Vector Helpers
    function mat4Mul(a, b) {
      const out = new Float32Array(16);
      for (let c = 0; c < 4; c++) {
        for (let r = 0; r < 4; r++) {
          out[c*4 + r] =
            a[0*4 + r]*b[c*4 + 0] +
            a[1*4 + r]*b[c*4 + 1] +
            a[2*4 + r]*b[c*4 + 2] +
            a[3*4 + r]*b[c*4 + 3];
        }
      }
      return out;
    }
    function mat4Perspective(fovY, aspect, near, far) {
      const f = 1.0 / Math.tan(fovY / 2);
      const nf = 1.0 / (near - far);
      return new Float32Array([
        f / aspect, 0, 0, 0,
        0, f, 0, 0,
        0, 0, (far + near) * nf, -1,
        0, 0, (2 * far * near) * nf, 0
      ]);
    }
    function add3(a, b) { return [a[0]+b[0], a[1]+b[1], a[2]+b[2]]; }
    function sub3(a, b) { return [a[0]-b[0], a[1]-b[1], a[2]-b[2]]; }
    function scale3(a, s) { return [a[0]*s, a[1]*s, a[2]*s]; }
    function cross3(a, b) { return [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]]; }
    function norm3(v) { const l = Math.hypot(v[0],v[1],v[2]) || 1; return [v[0]/l, v[1]/l, v[2]/l]; }
    function dot3(a, b) { return a[0]*b[0] + a[1]*b[1] + a[2]*b[2]; }
    function lerp3(a, b, t) { return [a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t, a[2]+(b[2]-a[2])*t]; }

    function mat4LookAt(eye, target, up) {
      const f = norm3(sub3(target, eye));
      const s = norm3(cross3(f, up));
      const u = cross3(s, f);
      return new Float32Array([
         s[0],  u[0], -f[0], 0,
         s[1],  u[1], -f[1], 0,
         s[2],  u[2], -f[2], 0,
        -dot3(s, eye), -dot3(u, eye), dot3(f, eye), 1
      ]);
    }

    // Vertex Pushers (12 floats/vert: pos3, norm3, col4, mat1, ao1)
    function pushVert(arr, p, n, col, mat, ao = 1.0) {
      arr.push(p[0], p[1], p[2], n[0], n[1], n[2], col[0], col[1], col[2], col[3], mat, ao);
    }
    function pushTri(arr, p0, p1, p2, col, mat = 0, nOverride = null, ao = 1.0) {
      const n = nOverride || norm3(cross3(sub3(p1, p0), sub3(p2, p0)));
      pushVert(arr, p0, n, col, mat, ao);
      pushVert(arr, p1, n, col, mat, ao);
      pushVert(arr, p2, n, col, mat, ao);
    }
    function pushQuad(arr, p0, p1, p2, p3, col, mat = 0, ao = 1.0) {
      const n = norm3(cross3(sub3(p1, p0), sub3(p2, p0)));
      pushTri(arr, p0, p1, p2, col, mat, n, ao);
      pushTri(arr, p0, p2, p3, col, mat, n, ao);
    }
    function pushQuadAO(arr, p0, p1, p2, p3, col, mat, ao0, ao1, ao2, ao3) {
      const n = norm3(cross3(sub3(p1, p0), sub3(p2, p0)));
      pushVert(arr, p0, n, col, mat, ao0);
      pushVert(arr, p1, n, col, mat, ao1);
      pushVert(arr, p2, n, col, mat, ao2);
      pushVert(arr, p0, n, col, mat, ao0);
      pushVert(arr, p2, n, col, mat, ao2);
      pushVert(arr, p3, n, col, mat, ao3);
    }
    function pushBox(arr, x0, y0, z0, x1, y1, z1, col, mat = 0, ao = 1.0) {
      const lx0 = Math.min(x0, x1), lx1 = Math.max(x0, x1);
      const ly0 = Math.min(y0, y1), ly1 = Math.max(y0, y1);
      const lz0 = Math.min(z0, z1), lz1 = Math.max(z0, z1);
      pushQuad(arr, [lx0,ly0,lz1],[lx1,ly0,lz1],[lx1,ly1,lz1],[lx0,ly1,lz1], col, mat, ao);
      pushQuad(arr, [lx1,ly0,lz0],[lx0,ly0,lz0],[lx0,ly1,lz0],[lx1,ly1,lz0], col, mat, ao);
      pushQuad(arr, [lx0,ly1,lz1],[lx1,ly1,lz1],[lx1,ly1,lz0],[lx0,ly1,lz0], col, mat, ao);
      pushQuad(arr, [lx0,ly0,lz0],[lx1,ly0,lz0],[lx1,ly0,lz1],[lx0,ly0,lz1], col, mat, ao);
      pushQuad(arr, [lx1,ly0,lz1],[lx1,ly0,lz0],[lx1,ly1,lz0],[lx1,ly1,lz1], col, mat, ao);
      pushQuad(arr, [lx0,ly0,lz0],[lx0,ly0,lz1],[lx0,ly1,lz1],[lx0,ly1,lz0], col, mat, ao);
    }

    // Oriented 3D Box in arbitrary local frame (enforces right-handed outward CCW winding)
    function pushOrientedBox(arr, center, axX, axY, axZ, hx, hy, hz, col, mat = 0, ao = 1.0) {
      const effZ = dot3(cross3(axX, axY), axZ) < 0 ? scale3(axZ, -1) : axZ;
      const pt = (sx, sy, sz) => [
        center[0] + axX[0]*sx*hx + axY[0]*sy*hy + effZ[0]*sz*hz,
        center[1] + axX[1]*sx*hx + axY[1]*sy*hy + effZ[1]*sz*hz,
        center[2] + axX[2]*sx*hx + axY[2]*sy*hy + effZ[2]*sz*hz
      ];
      const p000=pt(-1,-1,-1), p100=pt(1,-1,-1), p110=pt(1,1,-1), p010=pt(-1,1,-1);
      const p001=pt(-1,-1, 1), p101=pt(1,-1, 1), p111=pt(1,1, 1), p011=pt(-1,1, 1);
      pushQuad(arr, p001, p101, p111, p011, col, mat, ao);
      pushQuad(arr, p100, p000, p010, p110, col, mat, ao);
      pushQuad(arr, p011, p111, p110, p010, col, mat, ao);
      pushQuad(arr, p000, p100, p101, p001, col, mat, ao);
      pushQuad(arr, p101, p100, p110, p111, col, mat, ao);
      pushQuad(arr, p000, p001, p011, p010, col, mat, ao);
    }

    // Compute smooth grid normals
    function computeGridNormals(grid, flip = false) {
      const nu = grid.length, nv = grid[0].length;
      const norms = Array.from({ length: nu }, () => new Array(nv));
      for (let i = 0; i < nu; i++) {
        const i0 = Math.max(0, i - 1), i1 = Math.min(nu - 1, i + 1);
        for (let j = 0; j < nv; j++) {
          const j0 = Math.max(0, j - 1), j1 = Math.min(nv - 1, j + 1);
          const du = sub3(grid[i1][j], grid[i0][j]);
          const dv = sub3(grid[i][j1], grid[i][j0]);
          norms[i][j] = norm3(flip ? cross3(dv, du) : cross3(du, dv));
        }
      }
      return norms;
    }

    // Smooth-Normal Lofted Surface Grid: grid[i][j] = [x,y,z]
    function pushSmoothGrid(arr, grid, col, mat = 1, flip = false, aoGrid = null) {
      const nu = grid.length, nv = grid[0].length;
      const norms = computeGridNormals(grid, flip);
      for (let i = 0; i < nu - 1; i++) {
        for (let j = 0; j < nv - 1; j++) {
          const p00 = grid[i][j],   p10 = grid[i+1][j],   p11 = grid[i+1][j+1],   p01 = grid[i][j+1];
          const n00 = norms[i][j],  n10 = norms[i+1][j],  n11 = norms[i+1][j+1],  n01 = norms[i][j+1];
          const a00 = aoGrid ? aoGrid[i][j]     : 1.0;
          const a10 = aoGrid ? aoGrid[i+1][j]   : 1.0;
          const a11 = aoGrid ? aoGrid[i+1][j+1] : 1.0;
          const a01 = aoGrid ? aoGrid[i][j+1]   : 1.0;
          if (!flip) {
            pushVert(arr, p00, n00, col, mat, a00); pushVert(arr, p10, n10, col, mat, a10); pushVert(arr, p11, n11, col, mat, a11);
            pushVert(arr, p00, n00, col, mat, a00); pushVert(arr, p11, n11, col, mat, a11); pushVert(arr, p01, n01, col, mat, a01);
          } else {
            pushVert(arr, p00, n00, col, mat, a00); pushVert(arr, p11, n11, col, mat, a11); pushVert(arr, p10, n10, col, mat, a10);
            pushVert(arr, p00, n00, col, mat, a00); pushVert(arr, p01, n01, col, mat, a01); pushVert(arr, p11, n11, col, mat, a11);
          }
        }
      }
    }

    // Solid Thick-Walled Molded Shell (Translucent inner & outer walls when in X-Ray pry highlight mode!)
    function pushThickShellGrid(arr, grid, thickness, colOuter, colInner, matOuter = 0, matInner = 0, flip = false) {
      const nu = grid.length, nv = grid[0].length;
      const norms = computeGridNormals(grid, flip);
      const backGrid = Array.from({ length: nu }, (_, i) =>
        Array.from({ length: nv }, (__, j) => add3(grid[i][j], scale3(norms[i][j], -thickness)))
      );
      const isTrans = colOuter[3] < 0.99;
      const effInnerCol = isTrans
        ? [colOuter[0]*0.65, colOuter[1]*0.75, colOuter[2]*0.85, colOuter[3]*0.28]
        : colInner;
      const effEdgeCol = isTrans
        ? [colOuter[0]*0.82, colOuter[1]*0.88, colOuter[2]*0.95, Math.min(0.85, colOuter[3]*1.35)]
        : colInner;
      const effInnerMat = isTrans ? 2 : matInner;
      pushSmoothGrid(arr, grid, colOuter, matOuter, flip);
      pushSmoothGrid(arr, backGrid, effInnerCol, effInnerMat, !flip);
      // Stitch 4 perimeter walls so molded plastic/trim has crisp 3D wall thickness
      for (let i = 0; i < nu - 1; i++) {
        pushQuad(arr, grid[i][0], grid[i+1][0], backGrid[i+1][0], backGrid[i][0], effEdgeCol, effInnerMat, 0.82);
        pushQuad(arr, grid[i+1][nv-1], grid[i][nv-1], backGrid[i][nv-1], backGrid[i+1][nv-1], effEdgeCol, effInnerMat, 0.82);
      }
      for (let j = 0; j < nv - 1; j++) {
        pushQuad(arr, grid[0][j+1], grid[0][j], backGrid[0][j], backGrid[0][j+1], effEdgeCol, effInnerMat, 0.82);
        pushQuad(arr, grid[nu-1][j], grid[nu-1][j+1], backGrid[nu-1][j+1], backGrid[nu-1][j], effEdgeCol, effInnerMat, 0.82);
      }
    }

    // Watertight 6-Face Contoured Cushion / Rounded Box with Exact Analytical Normals & CCW Winding
    const RB_QUADS = [
      { sx:  1, sz:  1, a0: 0 },
      { sx: -1, sz:  1, a0: Math.PI * 0.5 },
      { sx: -1, sz: -1, a0: Math.PI },
      { sx:  1, sz: -1, a0: Math.PI * 1.5 }
    ];
    const RB_COLS = [];
    for (const q of RB_QUADS) {
      for (let k = 0; k <= 2; k++) {
        const th = q.a0 + (k / 2) * (Math.PI * 0.5);
        RB_COLS.push({ sx: q.sx, sz: q.sz, ux: Math.cos(th), uz: Math.sin(th) });
      }
    }
    const RB_VPROF = [
      { sy: -1, cp: 0.0,           sp: -1.0 },
      { sy: -1, cp: Math.SQRT1_2,  sp: -Math.SQRT1_2 },
      { sy: -1, cp: 1.0,           sp:  0.0 },
      { sy:  1, cp: 1.0,           sp:  0.0 },
      { sy:  1, cp: Math.SQRT1_2,  sp:  Math.SQRT1_2 },
      { sy:  1, cp: 0.0,           sp:  1.0 }
    ];
    function pushRoundedBox(arr, cx, cy, cz, hx, hy, hz, r, col, mat = 0, tiltYZ = 0, ao = 1.0, yawY = 0) {
      const cr = Math.max(0.0004, Math.min(r, hx * 0.92, hy * 0.92, hz * 0.92));
      const rx = Math.max(0.0002, hx - cr);
      const ry = Math.max(0.0002, hy - cr);
      const rz = Math.max(0.0002, hz - cr);
      const ct = Math.cos(tiltYZ), st = Math.sin(tiltYZ);
      const cyw = Math.cos(yawY), syw = Math.sin(yawY);

      const xformP = (lx, ly, lz) => {
        const tx = lx * ct + ly * st;
        const ty = -lx * st + ly * ct;
        return [cx + tx * cyw - lz * syw, cy + ty, cz + tx * syw + lz * cyw];
      };
      const xformN = (nx, ny, nz) => {
        const tnx = nx * ct + ny * st;
        const tny = -nx * st + ny * ct;
        return [tnx * cyw - nz * syw, tny, tnx * syw + nz * cyw];
      };

      const nU = RB_COLS.length; // 12
      const nV = RB_VPROF.length; // 6
      const rings = new Array(nV);
      for (let iv = 0; iv < nV; iv++) {
        const vp = RB_VPROF[iv];
        const row = new Array(nU);
        for (let iu = 0; iu < nU; iu++) {
          const c = RB_COLS[iu];
          const lx = c.sx * rx + cr * vp.cp * c.ux;
          const ly = vp.sy * ry + cr * vp.sp;
          const lz = c.sz * rz + cr * vp.cp * c.uz;
          const nx = vp.cp * c.ux, ny = vp.sp, nz = vp.cp * c.uz;
          row[iu] = { p: xformP(lx, ly, lz), n: xformN(nx, ny, nz) };
        }
        rings[iv] = row;
      }

      // 4 Flat Sides + 12 Rounded Bevel Edges + 8 Rounded Corners (Outward CCW)
      for (let iv = 0; iv < nV - 1; iv++) {
        const r0 = rings[iv], r1 = rings[iv + 1];
        for (let iu = 0; iu < nU; iu++) {
          const nu = (iu + 1) % nU;
          const v00 = r0[iu], v10 = r1[iu], v11 = r1[nu], v01 = r0[nu];
          pushVert(arr, v00.p, v00.n, col, mat, ao);
          pushVert(arr, v10.p, v10.n, col, mat, ao);
          pushVert(arr, v11.p, v11.n, col, mat, ao);
          pushVert(arr, v00.p, v00.n, col, mat, ao);
          pushVert(arr, v11.p, v11.n, col, mat, ao);
          pushVert(arr, v01.p, v01.n, col, mat, ao);
        }
      }

      // Watertight Bottom Cap (-hy) & Top Cap (+hy) (Outward CCW)
      const pBot = xformP(0, -hy, 0), nBot = xformN(0, -1, 0);
      const pTop = xformP(0,  hy, 0), nTop = xformN(0,  1, 0);
      const rBot = rings[0], rTop = rings[nV - 1];
      for (let iu = 0; iu < nU; iu++) {
        const nu = (iu + 1) % nU;
        pushVert(arr, pBot, nBot, col, mat, ao * 0.90);
        pushVert(arr, rBot[iu].p, nBot, col, mat, ao * 0.92);
        pushVert(arr, rBot[nu].p, nBot, col, mat, ao * 0.92);

        pushVert(arr, pTop, nTop, col, mat, ao);
        pushVert(arr, rTop[nu].p, nTop, col, mat, ao);
        pushVert(arr, rTop[iu].p, nTop, col, mat, ao);
      }
    }

    // Smooth 3D Tube Extruder along a 3D Polyline (Parallel-Transport Frame + Outward CCW + End Caps)
    function pushTube(arr, pts, radius, col, sides = 10, mat = 0, ao = 1.0) {
      if (pts.length < 2) return;
      const rings = [];
      const tangs = [];
      let prevB1 = null;
      for (let i = 0; i < pts.length; i++) {
        const prev = pts[Math.max(0, i - 1)];
        const next = pts[Math.min(pts.length - 1, i + 1)];
        const tang = norm3(sub3(next, prev));
        tangs.push(tang);
        let b1;
        if (prevB1) {
          const proj = sub3(prevB1, scale3(tang, dot3(prevB1, tang)));
          const len = Math.hypot(proj[0], proj[1], proj[2]);
          b1 = len > 1e-4 ? [proj[0]/len, proj[1]/len, proj[2]/len] : norm3(cross3(tang, Math.abs(tang[1]) > 0.92 ? [1, 0, 0] : [0, 1, 0]));
        } else {
          const ref = Math.abs(tang[1]) > 0.92 ? [1, 0, 0] : [0, 1, 0];
          b1 = norm3(cross3(tang, ref));
        }
        prevB1 = b1;
        const b2 = norm3(cross3(tang, b1));
        const ring = [];
        for (let s = 0; s < sides; s++) {
          const a = (s / sides) * Math.PI * 2;
          const ca = Math.cos(a), sa = Math.sin(a);
          const nx = b1[0]*ca + b2[0]*sa;
          const ny = b1[1]*ca + b2[1]*sa;
          const nz = b1[2]*ca + b2[2]*sa;
          ring.push({
            p: [pts[i][0] + nx*radius, pts[i][1] + ny*radius, pts[i][2] + nz*radius],
            n: [nx, ny, nz]
          });
        }
        rings.push(ring);
      }
      for (let i = 0; i < rings.length - 1; i++) {
        const rA = rings[i], rB = rings[i + 1];
        for (let s = 0; s < sides; s++) {
          const ns = (s + 1) % sides;
          for (const v of [rA[s], rB[ns], rB[s], rA[s], rA[ns], rB[ns]]) {
            pushVert(arr, v.p, v.n, col, mat, ao);
          }
        }
      }
      const pFirst = pts[0], pLast = pts[pts.length - 1];
      const closed = Math.hypot(pFirst[0] - pLast[0], pFirst[1] - pLast[1], pFirst[2] - pLast[2]) < radius * 0.5;
      if (!closed) {
        const nStart = scale3(tangs[0], -1), nEnd = tangs[tangs.length - 1];
        const r0 = rings[0], rL = rings[rings.length - 1];
        for (let s = 0; s < sides; s++) {
          const ns = (s + 1) % sides;
          pushVert(arr, pFirst, nStart, col, mat, ao);
          pushVert(arr, r0[s].p, nStart, col, mat, ao);
          pushVert(arr, r0[ns].p, nStart, col, mat, ao);
          pushVert(arr, pLast, nEnd, col, mat, ao);
          pushVert(arr, rL[ns].p, nEnd, col, mat, ao);
          pushVert(arr, rL[s].p, nEnd, col, mat, ao);
        }
      }
    }

    // Catmull-Rom Spline Subdivider
    function smoothCurve(pts, sub = 4) {
      if (pts.length < 3) return pts;
      const out = [];
      for (let i = 0; i < pts.length - 1; i++) {
        const p0 = pts[Math.max(0, i - 1)];
        const p1 = pts[i];
        const p2 = pts[i + 1];
        const p3 = pts[Math.min(pts.length - 1, i + 2)];
        for (let s = 0; s < sub; s++) {
          const t = s / sub, t2 = t * t, t3 = t2 * t;
          const c = [0, 0, 0];
          for (let k = 0; k < 3; k++) {
            c[k] = 0.5 * (
              (2 * p1[k]) +
              (-p0[k] + p2[k]) * t +
              (2*p0[k] - 5*p1[k] + 4*p2[k] - p3[k]) * t2 +
              (-p0[k] + 3*p1[k] - 3*p2[k] + p3[k]) * t3
            );
          }
          out.push(c);
        }
      }
      out.push(pts[pts.length - 1]);
      return out;
    }

    // =========================================================================
    // 3D MECHANICAL CLIP, VOLUMETRIC PILLAR & BLUE NYLON PRY-TOOL PRIMITIVES
    // =========================================================================

    // Volumetric 3D Automotive Pillar (Outer skin + front/rear jamb return walls + inner steel + window seal)
    function pushVolumetricPillar(upperArr, opaqueArr, pB0, pB1, pT1, pT0, depthVec, colOuter, colJamb, colInnerSteel, matOuter = 1) {
      const iB0 = add3(pB0, depthVec), iB1 = add3(pB1, depthVec);
      const iT1 = add3(pT1, depthVec), iT0 = add3(pT0, depthVec);
      pushQuad(upperArr, pB0, pB1, pT1, pT0, colOuter, matOuter, 1.0);
      pushQuadAO(upperArr, pB0, pT0, iT0, iB0, colJamb, 0, 0.92, 0.92, 0.35, 0.35);
      pushQuadAO(upperArr, pB1, iB1, iT1, pT1, colJamb, 0, 0.92, 0.35, 0.35, 0.92);
      pushQuad(upperArr, iB1, iB0, iT0, iT1, colInnerSteel, 3, 0.65);
    }

    // 3D CAD Clip Callout Ring + Central Locator Pin
    function pushClipCalloutRing(opaqueArr, center, normalAxis, radius, colRing, activePin = true) {
      const ref = Math.abs(normalAxis[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
      const u = norm3(cross3(normalAxis, ref));
      const v = norm3(cross3(normalAxis, u));
      const ringPts = [];
      const segs = 18;
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        const ca = Math.cos(a) * radius, sa = Math.sin(a) * radius;
        ringPts.push([
          center[0] + u[0]*ca + v[0]*sa,
          center[1] + u[1]*ca + v[1]*sa,
          center[2] + u[2]*ca + v[2]*sa
        ]);
      }
      pushTube(opaqueArr, ringPts, activePin ? 0.0028 : 0.0020, colRing, 6, 4);
      if (activePin) {
        pushRoundedBox(opaqueArr, center[0], center[1], center[2], 0.0042, 0.0042, 0.0042, 0.0035, colRing, 4);
      }
    }

    // Authentic VW Spring-Steel V-Clip + Molded ABS Clip Tower + Stamped Steel Slot
    function pushVWMetalVClip(opaqueArr, slotPos, bossPos, axInsert, axWidth) {
      const uIns = norm3(axInsert); // points from trim boss -> into steel slot
      const uWid = norm3(axWidth);
      const uDep = norm3(cross3(uIns, uWid));

      // 1. Stamped Rectangular Steel Slot + Dark Cavity on Body Sheet Metal
      pushOrientedBox(opaqueArr, slotPos, uWid, uDep, uIns, 0.018, 0.010, 0.0022, [0.68, 0.73, 0.80, 1.0], 3, 0.82);
      pushOrientedBox(opaqueArr, add3(slotPos, scale3(uIns, 0.0018)), uWid, uDep, uIns, 0.012, 0.0055, 0.0028, [0.04, 0.05, 0.07, 1.0], 0, 0.10);

      // 2. Molded ABS Doghouse Clip Tower + Side Gusset Ribs on Trim Inner Face
      const towerCtr = add3(bossPos, scale3(uIns, 0.010));
      pushOrientedBox(opaqueArr, towerCtr, uWid, uDep, uIns, 0.013, 0.008, 0.010, [0.22, 0.25, 0.30, 1.0], 0, 0.90);
      pushOrientedBox(opaqueArr, add3(bossPos, scale3(uIns, 0.005)), uWid, uDep, uIns, 0.021, 0.0026, 0.005, [0.30, 0.34, 0.40, 1.0], 0, 0.86);

      // 3. Gleaming Wide-Blade Zinc/Chrome Spring-Steel V-Clip with Flared Locking Wings
      const base  = add3(bossPos, scale3(uIns, 0.017));
      const tip   = add3(bossPos, scale3(uIns, 0.042));
      const barbL = add3(add3(bossPos, scale3(uIns, 0.028)), scale3(uWid, -0.0115));
      const barbR = add3(add3(bossPos, scale3(uIns, 0.028)), scale3(uWid,  0.0115));
      const footL = add3(base, scale3(uWid, -0.0065));
      const footR = add3(base, scale3(uWid,  0.0065));
      for (const zOff of [-0.0032, 0.0032]) {
        const dOff = scale3(uDep, zOff);
        pushTube(opaqueArr, [add3(footL,dOff), add3(barbL,dOff), add3(tip,dOff), add3(barbR,dOff), add3(footR,dOff)], 0.0026, [0.95, 0.97, 1.00, 1.0], 6, 3);
      }
      pushOrientedBox(opaqueArr, tip, uWid, uDep, uIns, 0.0035, 0.0055, 0.0025, [0.95, 0.97, 1.00, 1.0], 3);
    }

    // Authentic VW 2-Stage Curtain-Airbag Metal Tether Clip (Step 3 Passenger Upper A-Pillar)
    function pushVWTetherClip2Stage(opaqueArr, slotPos, bossPos, axInsert, axUp) {
      const uIns = norm3(axInsert);
      const uUp  = norm3(axUp);
      const uFwd = norm3(cross3(uIns, uUp));

      // 1. Stamped Steel A-Pillar Rectangular Clip Aperture
      pushOrientedBox(opaqueArr, slotPos, uFwd, uUp, uIns, 0.018, 0.020, 0.0025, [0.68, 0.73, 0.80, 1.0], 3, 0.85);
      pushOrientedBox(opaqueArr, add3(slotPos, scale3(uIns, 0.002)), uFwd, uUp, uIns, 0.012, 0.014, 0.003, [0.04, 0.05, 0.08, 1.0], 0, 0.10);

      // 2. VW Ivory/Yellow Polyamide Doghouse Clip Retainer on Back of A-Pillar Trim
      const dogCtr = add3(bossPos, scale3(uIns, 0.008));
      pushOrientedBox(opaqueArr, dogCtr, uFwd, uUp, uIns, 0.014, 0.016, 0.008, [0.95, 0.85, 0.36, 1.0], 0, 0.95);

      // 3. Twin-Bar Captive Z-Bent Spring-Steel Tether Strap Spanning the ~2.5 cm Stage-1 Gap!
      const pTrim = add3(bossPos, scale3(uIns, 0.014));
      const pMid1 = add3(lerp3(pTrim, slotPos, 0.36), scale3(uUp,  0.0075));
      const pMid2 = add3(lerp3(pTrim, slotPos, 0.68), scale3(uUp, -0.0065));
      const pSlot = add3(slotPos, scale3(uIns, 0.002));
      for (const fOff of [-0.0035, 0.0035]) {
        const df = scale3(uFwd, fOff);
        pushTube(opaqueArr, [add3(pTrim,df), add3(pMid1,df), add3(pMid2,df), add3(pSlot,df)], 0.0028, [0.95, 0.97, 1.00, 1.0], 6, 3);
      }
      pushOrientedBox(opaqueArr, pSlot, uFwd, uUp, uIns, 0.009, 0.012, 0.0035, [0.92, 0.95, 0.99, 1.0], 3, 0.90);
    }

    // Fitcamx Dual-Ended Blue Nylon (POM) Trim Pry Lever (~16.5 cm Realistic Scale!)
    function pushBluePryTool3D(opaqueArr, tipPos, handleDir, widthDir, mode = 'wedge') {
      const uH = norm3(handleDir); // from active tip -> out along handle
      const uW = norm3(widthDir);
      const uT = norm3(cross3(uH, uW));
      const cPryTool  = [0.09, 0.48, 0.93, 1.0];
      const cPryGrip  = [0.06, 0.36, 0.76, 1.0];

      if (mode === 'wedge') {
        // Thin beveled flat wedge tip (0 -> 4.5 cm)
        const pT0L = add3(tipPos, scale3(uW, -0.0085)), pT0R = add3(tipPos, scale3(uW, 0.0085));
        const bMid = add3(tipPos, scale3(uH, 0.042));
        const pM1L = add3(add3(bMid, scale3(uW, -0.0105)), scale3(uT,  0.0028));
        const pM1R = add3(add3(bMid, scale3(uW,  0.0105)), scale3(uT,  0.0028));
        const pM2L = add3(add3(bMid, scale3(uW, -0.0105)), scale3(uT, -0.0028));
        const pM2R = add3(add3(bMid, scale3(uW,  0.0105)), scale3(uT, -0.0028));
        pushQuad(opaqueArr, pT0L, pT0R, pM1R, pM1L, cPryTool, 5);
        pushQuad(opaqueArr, pT0R, pT0L, pM2L, pM2R, cPryTool, 5);
        pushTri(opaqueArr, pT0L, pM1L, pM2L, cPryTool, 5);
        pushTri(opaqueArr, pT0R, pM2R, pM1R, cPryTool, 5);
      } else {
        // Curved V-fork clip lifter tip (0 -> 4.2 cm with 22-deg fulcrum bend)
        const forkL0 = add3(tipPos, scale3(uW, -0.0075)), forkL1 = add3(tipPos, scale3(uW, -0.0022));
        const forkR0 = add3(tipPos, scale3(uW,  0.0022)), forkR1 = add3(tipPos, scale3(uW,  0.0075));
        const heel = add3(add3(tipPos, scale3(uH, 0.024)), scale3(uT, -0.0055));
        pushOrientedBox(opaqueArr, lerp3(forkL0, heel, 0.5), uH, uW, uT, 0.013, 0.0028, 0.0020, cPryTool, 5);
        pushOrientedBox(opaqueArr, lerp3(forkR1, heel, 0.5), uH, uW, uT, 0.013, 0.0028, 0.0020, cPryTool, 5);
        const neck = add3(tipPos, scale3(uH, 0.044));
        pushTube(opaqueArr, [heel, neck], 0.0046, cPryTool, 8, 5);
      }

      // Main Ergonomic Shaft + Anti-Slip Grip Ribs (4.2 cm -> 16.2 cm)
      const shaftStart = add3(tipPos, scale3(uH, 0.042));
      const shaftEnd   = add3(tipPos, scale3(uH, 0.148));
      const tailEnd    = add3(add3(tipPos, scale3(uH, 0.166)), scale3(uT, 0.005));
      pushOrientedBox(opaqueArr, lerp3(shaftStart, shaftEnd, 0.5), uH, uW, uT, 0.054, 0.0085, 0.0036, cPryTool, 5);
      for (let g = 0; g < 4; g++) {
        const gp = lerp3(shaftStart, shaftEnd, 0.28 + g * 0.15);
        pushOrientedBox(opaqueArr, gp, uH, uW, uT, 0.0032, 0.0092, 0.0044, cPryGrip, 5);
      }
      pushOrientedBox(opaqueArr, lerp3(shaftEnd, tailEnd, 0.5), uH, uW, uT, 0.011, 0.0095, 0.0024, cPryTool, 5);
    }

    // =========================================================================
    // BUILD COMPLETE VW MULTIVAN T7 SHORT (PANORAMIC GLASS ROOF + 3D CLIPS)
    // =========================================================================
    function buildSceneMeshes() {
      const opaque     = [];
      const transGlass = [];
      const transPry   = [];

      const xray       = !!document.getElementById('chk-xray')?.checked;
      const showAirbag = document.getElementById('chk-airbag') ? document.getElementById('chk-airbag').checked : (activeScenarioId === 'fitcamx');
      const showClips  = document.getElementById('chk-clips') ? document.getElementById('chk-clips').checked : true;

      // Automotive Showroom Materials & VW Multivan T7 Two-Tone / Metallic Palette
      const preset        = PAINT_PRESETS[paintIndex] || PAINT_PRESETS[0];
      const cPaintUpper   = [preset.upper[0], preset.upper[1], preset.upper[2], 1.0];
      const cPaintLower   = [preset.lower[0], preset.lower[1], preset.lower[2], 1.0];
      const cPaint        = cPaintUpper;
      const cShutLine     = [0.05, 0.07, 0.10, 1.0]; // Deep body-in-white shut-line shadow
      const cBodySteel    = [0.64, 0.68, 0.74, 1.0]; // Stamped structural pinch-weld steel
      const cRoofXray     = [preset.upper[0], preset.upper[1], preset.upper[2], xray ? 0.19 : 1.0];
      const cPillarXray   = [preset.upper[0]*0.97, preset.upper[1]*0.97, preset.upper[2]*0.98, xray ? 0.25 : 1.0];
      const cBlackPillar  = [0.07, 0.09, 0.12, xray ? 0.26 : 1.0];
      const cGlossBlack   = [0.07, 0.09, 0.12, 1.0];
      const cSatinBlack   = [0.14, 0.16, 0.20, 1.0];
      const cEPDM         = [0.11, 0.13, 0.16, 1.0];
      const cSilverRail   = [0.84, 0.87, 0.92, xray ? 0.28 : 1.0];
      const cHeadliner    = [0.85, 0.86, 0.88, 1.0]; // VW Light Pearl-Grey Headliner
      const cHeadlinerRHS = [0.84, 0.86, 0.89, xray ? 0.26 : 1.0];
      const cTrimInner    = [0.24, 0.27, 0.32, 1.0]; // Molded ABS inner rib surface
      const cDashUpper    = [0.17, 0.19, 0.23, 1.0];
      const cDashMid      = [0.27, 0.30, 0.35, 1.0];
      const cSeatBolster  = [0.23, 0.26, 0.31, 1.0];
      const cSeatCenter   = [0.56, 0.58, 0.62, 1.0];
      const cFloorWood    = [0.27, 0.26, 0.25, 1.0];
      const cChrome       = [0.92, 0.95, 0.99, 1.0];
      const cBrakeDisc    = [0.64, 0.67, 0.72, 1.0];
      const cCaliper      = [0.18, 0.40, 0.78, 1.0];
      const cTire         = [0.10, 0.11, 0.13, 1.0];
      const cGlassFront   = [0.30, 0.49, 0.62, xray ? 0.11 : 0.34]; // Solar-Tinted Front Glazing
      const cGlassPrivacy = [0.08, 0.14, 0.19, xray ? 0.12 : 0.68]; // VW 65% Privacy Dark Rear Glazing
      const cWindowFrit   = [0.06, 0.08, 0.11, xray ? 0.16 : 0.96]; // Flush Ceramic Frit Window Border
      const cPanoGlass    = [0.08, 0.15, 0.24, xray ? 0.18 : 0.62]; // UV Low-E Tinted Panoramic Glass
      const cPanoFrit     = [0.06, 0.08, 0.11, xray ? 0.34 : 0.95]; // Black Ceramic Frit Perimeter
      const cHeadlight    = [0.96, 0.99, 1.00, 1.0];
      const cAmbientLED   = [0.92, 0.96, 1.00, 1.0];
      const cTaillight    = [0.94, 0.10, 0.15, 1.0];
      const cTailHousing  = [0.24, 0.04, 0.07, 1.0];
      const cD1130        = [0.14, 0.16, 0.20, 1.0];
      const cPryActive    = [0.04, 0.75, 0.93, xray ? 0.34 : 0.86];
      const cPryIdle      = [0.05, 0.66, 0.83, xray ? 0.26 : 0.80];
      const cClipActive   = [1.00, 0.66, 0.06, 1.0]; // Amber-Gold CAD Active Clip Ring
      const cClipLocked   = [0.92, 0.24, 0.26, 1.0]; // Red "Do Not Pry / Stay Seated" Clip Ring
      const cCable        = [0.10, 0.86, 0.34, 1.0];
      const cAirbagCloth  = [0.96, 0.96, 0.98, 1.0];
      const cAirbagRed    = [0.92, 0.20, 0.22, 1.0];

      // 0. SHOWROOM STUDIO TURNTABLE & SOFT UNDERBODY + 4-TIRE CONTACT SHADOWS
      const padSegs = 56;
      for (let i = 0; i < padSegs; i++) {
        const a0 = (i / padSegs) * Math.PI * 2, a1 = ((i + 1) / padSegs) * Math.PI * 2;
        const c0 = Math.cos(a0), s0 = Math.sin(a0), c1 = Math.cos(a1), s1 = Math.sin(a1);
        pushTri(opaque, [0, -0.004, 0], [c0*3.5, -0.004, s0*2.18], [c1*3.5, -0.004, s1*2.18], [0.92, 0.95, 0.98, 1.0], 4, [0,1,0]);
        pushQuad(opaque, [c0*3.47, -0.003, s0*2.15], [c1*3.47, -0.003, s1*2.15], [c1*3.52, -0.003, s1*2.19], [c0*3.52, -0.003, s0*2.19], [0.80, 0.85, 0.91, 1.0], 4);
      }
      for (let ring = 0; ring < 10; ring++) {
        const t0 = ring / 10, t1 = (ring + 1) / 10;
        const rx0 = 2.22 + t0 * 0.56, rz0 = 0.82 + t0 * 0.38;
        const rx1 = 2.22 + t1 * 0.56, rz1 = 0.82 + t1 * 0.38;
        const alpha = (1.0 - t0) * 0.26;
        if (ring === 0) {
          for (let i = 0; i < 36; i++) {
            const a0 = (i / 36) * Math.PI * 2, a1 = ((i + 1) / 36) * Math.PI * 2;
            pushTri(transGlass, [0, 0.002, 0], [Math.cos(a0)*rx0, 0.002, Math.sin(a0)*rz0], [Math.cos(a1)*rx0, 0.002, Math.sin(a1)*rz0], [0.06, 0.10, 0.16, 0.34], 4, [0,1,0]);
          }
        }
        for (let i = 0; i < 36; i++) {
          const a0 = (i / 36) * Math.PI * 2, a1 = ((i + 1) / 36) * Math.PI * 2;
          pushQuad(transGlass,
            [Math.cos(a0)*rx0, 0.002, Math.sin(a0)*rz0], [Math.cos(a1)*rx0, 0.002, Math.sin(a1)*rz0],
            [Math.cos(a1)*rx1, 0.002, Math.sin(a1)*rz1], [Math.cos(a0)*rx1, 0.002, Math.sin(a0)*rz1],
            [0.06, 0.10, 0.16, alpha], 4);
        }
      }
      // Crisp 4-Tire Ground Contact AO Shadow Patches
      for (const wx of [-1.562, 1.562]) {
        for (const wz of [-0.825, 0.825]) {
          for (let i = 0; i < 18; i++) {
            const a0 = (i / 18) * Math.PI * 2, a1 = ((i + 1) / 18) * Math.PI * 2;
            pushTri(transGlass, [wx, 0.003, wz], [wx + Math.cos(a0)*0.28, 0.003, wz + Math.sin(a0)*0.17], [wx + Math.cos(a1)*0.28, 0.003, wz + Math.sin(a1)*0.17], [0.03, 0.05, 0.09, 0.42], 4, [0,1,0]);
          }
        }
      }

      // 1. DETAILED CABIN INTERIOR: WALKTHROUGH FLOOR, 4 RAILS, INNOVISION COCKPIT & 7 SEATS
      // Flat VW Multivan T7 Wood-Optic Cabin Floor + Authentic 6-Rail Bodenschienen System
      pushBox(opaque, -2.18, 0.27, -0.87, 2.30, 0.325, 0.87, cFloorWood, 0, 0.90);
      for (let zp = -0.78; zp <= 0.79; zp += 0.12) {
        pushQuad(opaque, [-1.18, 0.3256, zp - 0.002], [2.22, 0.3256, zp - 0.002], [2.22, 0.3256, zp + 0.002], [-1.18, 0.3256, zp + 0.002], cGlossBlack, 0, 0.35);
      }
      const pushFloorRail = (x0, x1, rz) => {
        pushBox(opaque, x0, 0.325, rz - 0.019, x1, 0.333, rz + 0.019, cSilverRail, 3);
        pushBox(opaque, x0 + 0.010, 0.333, rz - 0.006, x1 - 0.010, 0.336, rz + 0.006, cGlossBlack, 0, 0.35);
        pushBox(opaque, x0 - 0.014, 0.325, rz - 0.021, x0 + 0.008, 0.335, rz + 0.021, cSatinBlack, 0, 0.78);
        pushBox(opaque, x1 - 0.008, 0.325, rz - 0.021, x1 + 0.014, 0.335, rz + 0.021, cSatinBlack, 0, 0.78);
      };
      for (const rz of [-0.640, -0.340, 0.340, 0.640]) {
        pushFloorRail(-0.96, -0.50, rz);
        pushFloorRail(-0.26,  2.16, rz);
      }
      for (const rz of [-0.115, 0.115]) {
        pushFloorRail(-0.98,  2.16, rz);
      }

      // Sculpted LHD VW T7 Dashboard
      const dashGrid = [];
      for (let iz = 0; iz <= 14; iz++) {
        const z = -0.86 + (iz / 14) * 1.72;
        const curve = 0.052 * (1.0 - (z / 0.86) * (z / 0.86));
        dashGrid.push([
          [-1.70, 1.13, z],
          [-1.44 + curve, 1.075, z],
          [-1.25 + curve, 0.985, z],
          [-1.23 + curve, 0.84, z],
          [-1.32 + curve, 0.62, z]
        ]);
      }
      pushSmoothGrid(opaque, dashGrid, cDashUpper, 0, true);
      pushBox(opaque, -1.25, 0.89, -0.84, -1.20, 0.92, 0.84, cChrome, 3);
      pushBox(opaque, -1.27, 0.65, -0.81, -1.22, 0.86, -0.18, cDashMid, 0, 0.92);
      // Curved Innovision Digital Cockpit + 10" Central Screen + Shift-by-wire pod
      pushRoundedBox(opaque, -1.24, 1.06, 0.22, 0.025, 0.105, 0.42, 0.015, cGlossBlack, 1, -0.15);
      pushQuad(opaque, [-1.21, 0.98, -0.16], [-1.21, 0.98, 0.20], [-1.23, 1.14, 0.20], [-1.23, 1.14, -0.16], [0.14, 0.42, 0.82, 1.0], 4);
      pushQuad(opaque, [-1.21, 0.99,  0.27], [-1.21, 0.99, 0.59], [-1.23, 1.13, 0.59], [-1.23, 1.13, 0.27], [0.10, 0.28, 0.58, 1.0], 4);
      pushRoundedBox(opaque, -1.19, 0.92, 0.16, 0.045, 0.035, 0.05, 0.012, cSatinBlack, 0, 0);

      // 3-Spoke Flat-Bottom VW Leather Steering Wheel on Driver Side (Z = +0.45)
      const swRing = [];
      for (let i = 0; i <= 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        const rFlat = Math.sin(a) < -0.72 ? 0.142 : 0.165;
        swRing.push([-1.09 + Math.sin(a)*0.055, 0.99 + Math.sin(a)*rFlat, 0.45 + Math.cos(a)*0.165]);
      }
      pushTube(opaque, swRing, 0.017, cSatinBlack, 10, 0);
      pushRoundedBox(opaque, -1.10, 0.985, 0.45, 0.028, 0.052, 0.055, 0.018, cSatinBlack, 0, -0.32);
      pushTube(opaque, [[-1.09, 0.99, 0.45], [-1.09, 0.98, 0.60]], 0.012, cSatinBlack, 6, 0);
      pushTube(opaque, [[-1.09, 0.99, 0.45], [-1.09, 0.98, 0.30]], 0.012, cSatinBlack, 6, 0);
      pushTube(opaque, [[-1.09, 0.99, 0.45], [-1.13, 0.85, 0.45]], 0.013, cSatinBlack, 6, 0);
      pushTube(opaque, [[-1.27, 0.91, 0.45], [-1.10, 0.99, 0.45]], 0.036, cDashUpper, 0);

      // Sliding & Transforming Multifunction Center Console / Table (7T0 861 171 on Twin Center Rails z = +-0.115)
      if (tableMode !== 'removed') {
        const r3CenterSeat = seatSlots[5];
        const effTableX = r3CenterSeat.active ? Math.min(tableX, r3CenterSeat.x - 0.56 - (r3CenterSeat.fold || 0) * 0.26) : tableX;
        const frontClearance = effTableX < -0.40 ? Math.max(0.0, (effTableX + 0.54) / 0.14) : 1.0;
        const effOpen = tableOpen * frontClearance;
        const topY = 0.585 + effOpen * 0.135;
        const cSandwick = [0.64, 0.63, 0.59, 1.0];

        for (const rz of [-0.115, 0.115]) {
          pushBox(opaque, effTableX - 0.265, 0.334, rz - 0.022, effTableX + 0.265, 0.358, rz + 0.022, cSatinBlack, 0, 0.82);
        }
        pushBox(opaque, effTableX - 0.282, 0.342, -0.055, effTableX - 0.262, 0.362, 0.055, [0.90, 0.36, 0.12, 1.0], 0);
        pushRoundedBox(opaque, effTableX, 0.448, 0.0, 0.258, 0.092, 0.106, 0.020, cDashUpper, 0, 0, 0.90);
        pushBox(opaque, effTableX - 0.155, 0.378, -0.108, effTableX + 0.155, 0.478, 0.108, cGlossBlack, 0, 0.24);
        pushRoundedBox(opaque, effTableX, 0.548, 0.0, 0.265, 0.022, 0.110, 0.010, cSandwick, 0, 0, 0.96);
        if (effOpen > 0.02) {
          pushBox(opaque, effTableX - 0.165, 0.555, -0.078, effTableX + 0.165, topY - 0.010, 0.078, cSatinBlack, 0, 0.85);
          for (const gz of [-0.055, 0.055]) {
            pushTube(opaque, [[effTableX - 0.12, 0.555, gz], [effTableX - 0.12, topY - 0.01, gz]], 0.008, cChrome, 8, 3);
            pushTube(opaque, [[effTableX + 0.12, 0.555, gz], [effTableX + 0.12, topY - 0.01, gz]], 0.008, cChrome, 8, 3);
          }
        }
        pushRoundedBox(opaque, effTableX, topY, 0.0, 0.276, 0.014, 0.112, 0.007, cDashUpper, 0, 0, 0.98);
        for (const cz of [-0.052, 0.052]) {
          const chRing = [];
          for (let i = 0; i <= 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            chRing.push([effTableX - 0.185 + Math.cos(a)*0.032, topY + 0.015, cz + Math.sin(a)*0.032]);
          }
          pushTube(opaque, chRing, 0.003, cChrome, 6, 3);
        }
        pushBox(opaque, effTableX + 0.225, topY + 0.012, -0.028, effTableX + 0.258, topY + 0.018, 0.028, cChrome, 3);
        const beta = (1.0 - effOpen) * (Math.PI * 0.5);
        for (const side of [-1, 1]) {
          const uSpan  = [0, -Math.sin(beta), side * Math.cos(beta)];
          const uThick = [0,  Math.cos(beta), side * Math.sin(beta)];
          const yH = topY - 0.002, zH = side * 0.110;
          const wCtr = [effTableX, yH + uSpan[1]*0.084 + uThick[1]*0.002, zH + uSpan[2]*0.084 + uThick[2]*0.002];
          pushOrientedBox(opaque, wCtr, [1, 0, 0], uThick, uSpan, 0.258, 0.007, 0.084, cDashMid, 0, 0.96);
          const trimCtr = [effTableX, yH + uSpan[1]*0.168 + uThick[1]*0.002, zH + uSpan[2]*0.168 + uThick[2]*0.002];
          pushOrientedBox(opaque, trimCtr, [1, 0, 0], uThick, uSpan, 0.256, 0.006, 0.004, cSandwick, 3, 1.0);
        }
      }

      // Configurable, 180-Deg Swiveling & 90-Deg Fold-Flat Table Seats Mounted Precisely on the 6 Floor Rails
      for (const s of seatSlots) {
        if (!s.active) continue;
        const sx = s.x, sz = s.z, yaw = s.yaw, f = s.fold || 0;
        const cyw = Math.cos(yaw), syw = Math.sin(yaw);
        const loc = (lx, ly, lz) => [sx + lx * cyw - lz * syw, ly, sz + lx * syw + lz * cyw];
        const uXs = [cyw, 0, syw], uZs = [-syw, 0, cyw];

        for (const rSide of [-1, 1]) {
          const rzOff = rSide * s.railHalf;
          pushOrientedBox(opaque, loc(-0.01, 0.346, rzOff), uXs, [0, 1, 0], uZs, 0.185, 0.012, 0.022, cSatinBlack, 0, 0.80);
          pushOrientedBox(opaque, loc( 0.18, 0.348, rzOff), uXs, [0, 1, 0], uZs, 0.016, 0.006, 0.014, [0.88, 0.22, 0.20, 1.0], 0, 0.95);
        }
        const baseCtr = loc(-0.035, 0.408, 0);
        pushRoundedBox(opaque, baseCtr[0], baseCtr[1], baseCtr[2], 0.155, 0.068, s.railHalf * 0.98, 0.018, cSatinBlack, 0, 0, 0.82, yaw);
        const cushCtr = loc(-0.028, 0.520, 0);
        pushRoundedBox(opaque, cushCtr[0], cushCtr[1], cushCtr[2], 0.218, 0.052, s.wHalf, 0.026, cSeatBolster, 0, 0.06, 0.96, yaw);
        for (const bSide of [-1, 1]) {
          const bolCush = loc(-0.024, 0.556, bSide * (s.wHalf * 0.79));
          pushRoundedBox(opaque, bolCush[0], bolCush[1], bolCush[2], 0.198, 0.026, s.wHalf * 0.21, 0.016, cSeatBolster, 0, 0.06, 1.0, yaw);
        }
        const cushIn = loc(-0.036, 0.548, 0);
        pushRoundedBox(opaque, cushIn[0], cushIn[1], cushIn[2], 0.178, 0.032, s.wHalf * 0.62, 0.016, cSeatCenter, 0, 0.06, 1.0, yaw);

        const ang = -0.17 + f * 1.72;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const uBx = [ca * cyw, sa, ca * syw];
        const uBy = [-sa * cyw, ca, -sa * syw];
        const uBz = uZs;
        const hingeW = loc(0.136 - f * 0.018, 0.586 + f * 0.048, 0);
        const bPt = (r, sp, w) => [
          hingeW[0] + uBx[0]*r + uBy[0]*sp + uBz[0]*w,
          hingeW[1] + uBx[1]*r + uBy[1]*sp + uBz[1]*w,
          hingeW[2] + uBx[2]*r + uBy[2]*sp + uBz[2]*w
        ];

        const backCtr = bPt(0.0, 0.285, 0);
        pushRoundedBox(opaque, backCtr[0], backCtr[1], backCtr[2], 0.054, 0.285, s.wHalf * 0.95, 0.026, cSeatBolster, 0, -ang, 0.97, yaw);
        for (const bSide of [-1, 1]) {
          const bolBack = bPt(-0.028, 0.278, bSide * (s.wHalf * 0.75));
          pushRoundedBox(opaque, bolBack[0], bolBack[1], bolBack[2], 0.036, 0.245, s.wHalf * 0.20, 0.016, cSeatBolster, 0, -ang, 1.0, yaw);
        }
        const backIn = bPt(-0.020, 0.275, 0);
        pushRoundedBox(opaque, backIn[0], backIn[1], backIn[2], 0.042, 0.228, s.wHalf * 0.58, 0.016, cSeatCenter, 0, -ang, 1.0, yaw);

        if (s.hasTrayBack) {
          pushOrientedBox(opaque, bPt(0.058, 0.285, 0), uBx, uBy, uBz, 0.005, 0.244, s.wHalf * 0.86, cSatinBlack, 0, 0.92);
          pushOrientedBox(opaque, bPt(0.062, 0.285, 0), uBx, uBy, uBz, 0.0025, 0.224, s.wHalf * 0.78, [0.09, 0.11, 0.14, 1.0], 0, 0.84);
          for (const rSide of [-1, 1]) {
            pushOrientedBox(opaque, bPt(0.065, 0.285, rSide * s.wHalf * 0.81), uBx, uBy, uBz, 0.0045, 0.238, 0.011, [0.22, 0.26, 0.32, 1.0], 0, 0.94);
          }
          pushOrientedBox(opaque, bPt(0.065, 0.054, 0), uBx, uBy, uBz, 0.0045, 0.011, s.wHalf * 0.84, [0.22, 0.26, 0.32, 1.0], 0, 0.94);
          pushOrientedBox(opaque, bPt(0.065, 0.516, 0), uBx, uBy, uBz, 0.0045, 0.011, s.wHalf * 0.84, [0.22, 0.26, 0.32, 1.0], 0, 0.94);
          pushOrientedBox(opaque, bPt(0.067, 0.084, 0), uBx, uBy, uBz, 0.0022, 0.0055, s.wHalf * 0.72, cChrome, 3);
          pushOrientedBox(opaque, bPt(0.065, 0.142, 0), uBx, uBy, uBz, 0.0030, 0.0075, s.wHalf * 0.62, [0.03, 0.04, 0.06, 1.0], 0, 0.35);
          for (const cSide of [-1, 1]) {
            const cw = cSide * s.wHalf * 0.43;
            pushOrientedBox(opaque, bPt(0.064, 0.430, cw), uBx, uBy, uBz, 0.0030, 0.030, 0.030, [0.03, 0.04, 0.06, 1.0], 0, 0.30);
            const cupRing = [];
            for (let ic = 0; ic <= 12; ic++) {
              const a2 = (ic / 12) * Math.PI * 2;
              cupRing.push(bPt(0.068, 0.430 + Math.cos(a2) * 0.033, cw + Math.sin(a2) * 0.033));
            }
            pushTube(opaque, cupRing, 0.0032, cChrome, 6, 3);
          }
          pushOrientedBox(opaque, bPt(0.060, 0.022, 0), uBx, uBy, uBz, 0.0035, 0.012, 0.020, [0.88, 0.20, 0.20, 1.0], 0, 0.95);
        }

        if (s.beltSide !== 0) {
          const bTop = bPt(-0.004, 0.555, s.beltSide * s.wHalf * 0.72);
          const bHip = loc(0.045, 0.555, -s.beltSide * s.wHalf * 0.82);
          pushOrientedBox(opaque, bTop, uBx, uBy, uBz, 0.022, 0.018, 0.026, cSatinBlack, 0, 0.92);
          pushTube(opaque, [bTop, bPt(-0.050, 0.275, 0), bHip], 0.0065, cGlossBlack, 6, 0);
        }
        const hrExt = 0.092 - f * 0.046;
        pushTube(opaque, [bPt(0.004, 0.555, -0.058), bPt(0.004, 0.555 + hrExt, -0.058)], 0.007, cChrome, 6, 3);
        pushTube(opaque, [bPt(0.004, 0.555,  0.058), bPt(0.004, 0.555 + hrExt,  0.058)], 0.007, cChrome, 6, 3);
        const hrCtr = bPt(-0.004, 0.555 + hrExt + 0.038, 0);
        pushRoundedBox(opaque, hrCtr[0], hrCtr[1], hrCtr[2], 0.046, 0.076, 0.110, 0.024, cSeatBolster, 0, -ang + 0.06, 1.0, yaw);
        if (s.armrests) {
          for (const aSide of [-1, 1]) {
            const armPos = loc(0.02 - f * 0.02, 0.765 - f * 0.155, aSide * (s.wHalf + 0.024));
            pushRoundedBox(opaque, armPos[0], armPos[1], armPos[2], 0.148, 0.025, 0.022, 0.012, cSeatBolster, 0, 0.04, 1.0, yaw);
          }
        }
      }

      // Fixed Rear Quarter Interior Wall + Structural Doorway Jambs & Chrome Sill Plates (visible when doors open!)
      for (const side of [-1, 1]) {
        const zIn = side * 0.865;
        pushBox(opaque, 1.22, 0.34, zIn, 2.22, 1.13, zIn + side * 0.026, cDashUpper, 0, 0.86);
        pushRoundedBox(opaque, -0.99, 1.778, side * 0.43, 0.085, 0.012, 0.185, 0.008, cHeadliner, 0, 0.10);
        pushBox(opaque, -1.155, 0.275, side*0.870, -1.078, 1.168, side*0.922, cSatinBlack, 0, 0.76);
        pushBox(opaque, -0.162, 0.275, side*0.870, -0.052, 1.168, side*0.922, cSatinBlack, 0, 0.78);
        pushBox(opaque,  1.148, 0.275, side*0.870,  1.242, 1.168, side*0.922, cSatinBlack, 0, 0.78);
        pushBox(opaque, -0.135, 0.765, side*0.920, -0.112, 0.805, side*0.930, cChrome, 3);
        pushBox(opaque,  1.155, 0.765, side*0.920,  1.178, 0.805, side*0.930, cChrome, 3);
        pushBox(opaque, -1.080, 0.268, side*0.840, -0.155, 0.318, side*0.918, cSatinBlack, 0, 0.72);
        pushBox(opaque, -0.055, 0.262, side*0.825,  1.150, 0.312, side*0.918, cSatinBlack, 0, 0.70);
        pushBox(opaque, -0.920, 0.319, side*0.878, -0.300, 0.324, side*0.910, cChrome, 3);
        pushBox(opaque,  0.080, 0.313, side*0.868,  0.960, 0.318, side*0.910, cChrome, 3);
      }
      // Driver-Side A-Pillar Interior Trim + Driver/Passenger C & D-Pillar Interior Trims
      const drvAGrid = [
        [[-1.165, 1.175, 0.902], [-1.075, 1.175, 0.902]],
        [[-1.115, 1.480, 0.838], [-1.030, 1.480, 0.838]],
        [[-1.060, 1.768, 0.768], [-0.980, 1.775, 0.768]]
      ];
      pushThickShellGrid(opaque, drvAGrid, 0.006, cHeadliner, cTrimInner, 0, 0, true);
      for (const side of [-1, 1]) {
        // Interior C-pillar & D-pillar upper trims (Passenger D-pillar upper lip leaves clean airbag/cable clearance)
        const cPilIn = [
          [[1.145, 1.14, side*0.862], [1.245, 1.14, side*0.862]],
          [[1.145, 1.48, side*0.822], [1.245, 1.48, side*0.822]],
          [[1.145, 1.765, side*0.778], [1.245, 1.765, side*0.778]]
        ];
        pushThickShellGrid(opaque, cPilIn, 0.006, cHeadliner, cTrimInner, 0, 0, side > 0);
        const dPilIn = [
          [[2.23, 1.14, side*0.862], [2.36, 1.14, side*0.862]],
          [[2.18, 1.48, side*0.825], [2.30, 1.48, side*0.825]],
          [[2.13, 1.755, side*0.782], [2.24, 1.755, side*0.782]]
        ];
        pushThickShellGrid(opaque, dPilIn, 0.006, cHeadliner, cTrimInner, 0, 0, side > 0);
      }

      // Exact VW Multivan T7 curved windshield surface X(y, z) helper (matches wsGrid)
      const wsSurfX = (y, z) => {
        const v = Math.max(0, Math.min(1, (y - 1.170) / 0.658));
        const zMax = (1 - v) * 0.89472 + v * 0.75360;
        const u = Math.max(-1, Math.min(1, z / zMax));
        const camber = 0.052 * (1 - u * u) * (1 - 0.32 * v);
        return (1 - v) * (-1.70) + v * (-1.125) - camber;
      };
      const uWsUp = [0.658, 0.753, 0];
      const uWsIn = [0.753, -0.658, 0];

      // Overhead SOS / Reading Console + Authentic VW T7 Frameless Auto-Dimming Mirror (7T0 857 511)
      pushRoundedBox(opaque, -0.91, 1.774, 0.0, 0.125, 0.022, 0.145, 0.012, cSatinBlack, 0, 0);
      pushQuad(opaque, [-0.95, 1.751, -0.09], [-0.85, 1.751, -0.09], [-0.85, 1.751, -0.03], [-0.95, 1.751, -0.03], cAmbientLED, 4);
      pushQuad(opaque, [-0.95, 1.751,  0.03], [-0.85, 1.751,  0.03], [-0.85, 1.751,  0.09], [-0.95, 1.751,  0.09], cAmbientLED, 4);

      const mirFootX = wsSurfX(1.668, 0.0) + 0.020;
      pushOrientedBox(opaque, [mirFootX, 1.668, 0.0], uWsUp, [0, 0, 1], uWsIn, 0.022, 0.024, 0.010, cSatinBlack, 0, 0.72);
      pushTube(opaque, [[mirFootX + 0.006, 1.666, 0.0], [-1.224, 1.640, 0.0], [-1.174, 1.604, 0.0]], 0.0115, cSatinBlack, 12, 0, 0.88);
      pushRoundedBox(opaque, -1.164, 1.598, 0.0, 0.013, 0.014, 0.017, 0.007, cSatinBlack, 0, 0, 0.85, 0.10);
      pushRoundedBox(opaque, -1.146, 1.590, 0.0, 0.012, 0.029, 0.124, 0.010, cSatinBlack, 0, -0.04, 0.94, 0.10);
      const uMirX = norm3([Math.cos(0.10), -0.04, Math.sin(0.10)]);
      const uMirZ = [-Math.sin(0.10), 0, Math.cos(0.10)];
      const uMirY = norm3(cross3(uMirZ, uMirX));
      pushOrientedBox(opaque, [-1.134, 1.590, 0.001], uMirX, uMirY, uMirZ, 0.0022, 0.0268, 0.1215, [0.78, 0.84, 0.91, 1.0], 3, 1.0);
      pushOrientedBox(opaque, [-1.131, 1.566, 0.001], uMirX, uMirY, uMirZ, 0.0018, 0.0022, 0.0045, cGlossBlack, 0, 0.65);

      // Fixed 56°-Aligned Black Ceramic Windshield Sensor Base Rails (4 female snap-slots & 2 front hook pockets)
      for (const side of [-1, 1]) {
        const zRail = side * 0.156;
        const yMid = 1.682;
        const railCtr = [wsSurfX(yMid, zRail) + 0.020 * uWsIn[0], yMid + 0.020 * uWsIn[1], zRail];
        pushOrientedBox(opaque, railCtr, uWsUp, [0, 0, 1], uWsIn, 0.094, 0.0075, 0.0055, cGlossBlack, 0, 0.65);
        for (const sOff of [-0.055, 0.055]) {
          const slotCtr = add3(railCtr, scale3(uWsUp, sOff));
          pushOrientedBox(opaque, slotCtr, uWsUp, [0, 0, 1], uWsIn, 0.013, 0.0095, 0.0065, cShutLine, 0, 0.14);
        }
        const yHookBase = 1.572, zHook = side * 0.086;
        const hookRecess = [wsSurfX(yHookBase, zHook) + 0.020 * uWsIn[0], yHookBase + 0.020 * uWsIn[1], zHook];
        pushOrientedBox(opaque, hookRecess, uWsUp, [0, 0, 1], uWsIn, 0.015, 0.012, 0.0065, cGlossBlack, 0, 0.45);
      }
      // Finned Cast-Aluminum VW IQ.DRIVE Lane-Assist Camera Module (56°-parallel)
      const laneCtr = [wsSurfX(1.692, 0.052) + 0.024, 1.692, 0.052];
      pushOrientedBox(opaque, laneCtr, uWsUp, [0, 0, 1], uWsIn, 0.046, 0.038, 0.012, [0.66, 0.70, 0.76, 1.0], 3, 0.92);
      for (let f = 0; f < 6; f++) {
        const finCtr = add3(laneCtr, [uWsIn[0]*0.013, uWsIn[1]*0.013, -0.030 + f * 0.012]);
        pushOrientedBox(opaque, finCtr, uWsUp, [0, 0, 1], uWsIn, 0.040, 0.0022, 0.004, cChrome, 3);
      }
      // Factory 3-Pin Rain/Light Sensor Socket + Latched Fitcamx Y-Cable + Foam Sleeve (RIGHT / Passenger Z < 0)
      const yPlugCtr = [wsSurfX(1.686, -0.064) + 0.024, 1.686, -0.064];
      pushOrientedBox(opaque, yPlugCtr, uWsUp, [0, 0, 1], uWsIn, 0.026, 0.024, 0.011, [0.95, 0.48, 0.10, 1.0], 0, 0.94);
      pushOrientedBox(opaque, add3(yPlugCtr, [uWsIn[0]*0.006, uWsIn[1]*0.006, -0.024]), uWsUp, [0, 0, 1], uWsIn, 0.011, 0.006, 0.008, [0.85, 0.18, 0.20, 1.0], 0);
      pushTube(opaque, [
        add3(yPlugCtr, [uWsIn[0]*0.012, uWsIn[1]*0.012, 0.0]),
        [-1.218, 1.646, -0.092],
        [-1.258, 1.602, -0.072],
        [-1.302, 1.576, -0.058]
      ], 0.0070, cSatinBlack, 8, 0);

      // 2. REALISTIC 19" TWO-TONE "HALMSTAD" DIAMOND-CUT ALLOY WHEELS, TIRES & BRAKES
      for (const wx of [-1.562, 1.562]) {
        for (const side of [-1, 1]) {
          const zOut = side * 0.936, zIn = side * 0.700;
          const rTire = 0.348, rRim = 0.240, rDisc = 0.174;
          const segs = 32;
          const tireProf = [
            [rRim,         zIn],
            [rTire - 0.022, zIn + side * 0.018],
            [rTire - 0.004, zIn + side * 0.048],
            [rTire,        (zIn + zOut) * 0.5],
            [rTire - 0.004, zOut - side * 0.044],
            [rTire - 0.020, zOut - side * 0.014],
            [rRim,         zOut]
          ];
          const tireGrid = [], tireAO = [];
          for (let i = 0; i <= segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            const ca = Math.cos(a), sa = Math.sin(a);
            const groundShade = 0.68 + 0.32 * Math.max(0, sa * 0.5 + 0.5);
            tireGrid.push(tireProf.map(([rr, zz]) => [wx + ca * rr, rTire + sa * rr, zz]));
            tireAO.push([0.45*groundShade, 0.60*groundShade, 0.85*groundShade, 0.92*groundShade, 0.95*groundShade, 0.92*groundShade, 0.88*groundShade]);
          }
          pushSmoothGrid(opaque, tireGrid, cTire, 0, side > 0, tireAO);

          // Gloss-black inner wheel barrel + ventilated steel brake rotor + VW blue caliper
          for (let i = 0; i < segs; i++) {
            const a0 = (i / segs) * Math.PI * 2, a1 = ((i + 1) / segs) * Math.PI * 2;
            const c0 = Math.cos(a0), s0 = Math.sin(a0), c1 = Math.cos(a1), s1 = Math.sin(a1);
            pushTri(opaque, [wx, rTire, zOut - side*0.058], [wx + c0*rRim, rTire + s0*rRim, zOut - side*0.058], [wx + c1*rRim, rTire + s1*rRim, zOut - side*0.058], cGlossBlack, 0, [0, 0, side], 0.24);
            pushQuad(opaque,
              [wx + c0*0.072, rTire + s0*0.072, zOut - side*0.038],
              [wx + c1*0.072, rTire + s1*0.072, zOut - side*0.038],
              [wx + c1*rDisc, rTire + s1*rDisc, zOut - side*0.038],
              [wx + c0*rDisc, rTire + s0*rDisc, zOut - side*0.038], cBrakeDisc, 3, 0.85);
            // Machined outer diamond-cut alloy flange + gloss-black inner pocket ring
            pushQuad(opaque,
              [wx + c0*(rRim-0.018), rTire + s0*(rRim-0.018), zOut + side*0.005],
              [wx + c1*(rRim-0.018), rTire + s1*(rRim-0.018), zOut + side*0.005],
              [wx + c1*rRim,         rTire + s1*rRim,         zOut + side*0.002],
              [wx + c0*rRim,         rTire + s0*rRim,         zOut + side*0.002], cChrome, 3);
            pushTri(opaque,
              [wx, rTire, zOut + side*0.010],
              [wx + c0*0.058, rTire + s0*0.058, zOut + side*0.006],
              [wx + c1*0.058, rTire + s1*0.058, zOut + side*0.006], cGlossBlack, 1, [0, 0, side]);
          }
          const calX = wx < 0 ? wx + 0.115 : wx - 0.115;
          pushRoundedBox(opaque, calX, rTire + 0.072, zOut - side*0.026, 0.044, 0.074, 0.020, 0.012, cCaliper, 1, 0);

          // 5 Twin-Branch Diamond-Cut Y-Spokes + Gloss-Black Side Chamfers + 5 Chrome Lug Bolts + VW Hub Ring
          for (let sp = 0; sp < 5; sp++) {
            const baseA = (sp / 5) * Math.PI * 2;
            const boltX = wx + Math.cos(baseA + 0.31) * 0.038, boltY = rTire + Math.sin(baseA + 0.31) * 0.038;
            pushRoundedBox(opaque, boltX, boltY, zOut + side*0.008, 0.006, 0.006, 0.004, 0.003, cChrome, 3);
            for (const branch of [-0.155, 0.155]) {
              const aIn = baseA + branch * 0.30, aOut = baseA + branch * 1.05;
              const wIn = 0.048, wOut = 0.034;
              pushQuad(opaque,
                [wx + Math.cos(aIn - wIn)*0.054,  rTire + Math.sin(aIn - wIn)*0.054,  zOut + side*0.008],
                [wx + Math.cos(aOut - wOut)*(rRim-0.016), rTire + Math.sin(aOut - wOut)*(rRim-0.016), zOut + side*0.005],
                [wx + Math.cos(aOut + wOut)*(rRim-0.016), rTire + Math.sin(aOut + wOut)*(rRim-0.016), zOut + side*0.005],
                [wx + Math.cos(aIn + wIn)*0.054,  rTire + Math.sin(aIn + wIn)*0.054,  zOut + side*0.008], cChrome, 3);
            }
          }
          const hubRing = [];
          for (let i = 0; i <= 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            hubRing.push([wx + Math.cos(a)*0.022, rTire + Math.sin(a)*0.022, zOut + side*0.011]);
          }
          pushTube(opaque, hubRing, 0.0025, cChrome, 6, 3);
        }
      }

      // =======================================================================
      // 3. SCULPTED WATERTIGHT VW MULTIVAN T7 BODYWORK, WRAPAROUND BUMPERS,
      //    CLAMSHELL HOOD, 3D IQ.LIGHT HEADLAMPS & HORIZONTAL LED TAILLIGHTS
      // =======================================================================
      const archCutY = x => {
        let yMin = 0.252;
        for (const wx of [-1.562, 1.562]) {
          const dx = x - wx;
          if (Math.abs(dx) < 0.406) {
            const archY = 0.348 + Math.sqrt(Math.max(0, 0.406*0.406 - dx*dx));
            if (archY > yMin) yMin = archY;
          }
        }
        return yMin;
      };

      const endTaperAt = x => {
        if (x < -1.967) return 0.076 * Math.pow((-1.967 - x) / 0.393, 2); // 0 at wheel arch -> 0.076 at headlamp corner (-2.360)
        if (x >  2.080) return 0.056 * Math.pow((x - 2.080) / 0.345, 2);  // 0 at rear axle -> 0.056 at D-pillar corner (+2.425)
        return 0.0;
      };

      const flareAt = x => {
        let fl = 0;
        for (const wx of [-1.562, 1.562]) {
          const d = Math.abs(x - wx);
          if (d < 0.50) fl = Math.max(fl, Math.cos((d / 0.50) * Math.PI * 0.5) * 0.022);
        }
        return fl;
      };

      const fenderTopY = x => {
        if (x >= -1.730) return 1.168;
        const t = Math.max(0, Math.min(1, (x + 2.360) / 0.630));
        return 0.962 + 0.206 * Math.pow(t, 0.86);
      };

      const frontBumperSeamY = x => {
        const t = Math.max(0, Math.min(1, (-1.967 - x) / 0.393));
        return 0.585 + 0.263 * t; // 0.585 at wheel arch -> 0.848 under headlamp corner
      };

      const rearBumperSeamY = x => {
        const t = Math.max(0, Math.min(1, (x - 1.967) / 0.458));
        return 0.555 - 0.045 * t; // 0.555 at wheel arch -> 0.510 at rear load sill
      };

      const bulliCreaseY = x => 0.925 + (x + 2.360) * 0.0052;

      const evalFlankStation = (x, side, insetZ = 0) => {
        const baseArch = archCutY(x);
        const yb = x < -1.967 ? Math.max(baseArch, frontBumperSeamY(x))
                 : (x > 1.967 ? Math.max(baseArch, rearBumperSeamY(x)) : baseArch);
        const taper = endTaperAt(x);
        const flare = flareAt(x);
        const yTop = fenderTopY(x);
        const yCrease = Math.min(yTop - 0.026, bulliCreaseY(x));
        const yUndercut = Math.max(yb + 0.015, Math.min(yCrease - 0.14, 0.420));
        const yMidLow = yb + (yUndercut - yb) * 0.52;
        const yBelly  = yUndercut + (yCrease - yUndercut) * 0.55;
        const yShelf  = yCrease + (yTop - yCrease) * 0.35;

        return {
          lower: [
            [x, yb,        side * (0.920 - taper + flare * 0.86 - insetZ)],
            [x, yMidLow,   side * (0.936 - taper + flare * 0.92 - insetZ)],
            [x, yUndercut, side * (0.948 - taper + flare * 0.96 - insetZ)],
            [x, yBelly,    side * (0.968 - taper + flare * 0.72 - insetZ)],
            [x, yCrease,   side * (0.962 - taper + flare * 0.30 - insetZ)]
          ],
          upper: [
            [x, yCrease,   side * (0.962 - taper + flare * 0.30 - insetZ)],
            [x, yShelf,    side * (0.948 - taper + flare * 0.12 - insetZ)],
            [x, yTop,      side * (0.932 - taper - insetZ)]
          ]
        };
      };

      // Hinged Front Door Transform (A2 Pillar Hinge x = -1.085, z = side * 0.932, swings outward up to 57.5 deg)
      const fdMaxAngle = 1.00;
      const xformFD = (pt, side) => {
        if (frontDoorsOpen <= 0.0005) return pt;
        const hx = -1.085, hz = side * 0.932;
        const a = side * frontDoorsOpen * fdMaxAngle;
        const c = Math.cos(a), s = Math.sin(a);
        const dx = pt[0] - hx, dz = pt[2] - hz;
        return [hx + dx * c - dz * s, pt[1], hz + dx * s + dz * c];
      };
      const rotFDDir = (v, side) => {
        if (frontDoorsOpen <= 0.0005) return v;
        const a = side * frontDoorsOpen * fdMaxAngle;
        const c = Math.cos(a), s = Math.sin(a);
        return [v[0] * c - v[2] * s, v[1], v[0] * s + v[2] * c];
      };

      // VW Multivan T7 2-Stage Sliding Door Transform (9.6 cm outward pop + 95 cm rearward track glide)
      const sdPopT = Math.min(1.0, slidingDoorsOpen / 0.24);
      const sdPopOut = sdPopT * (2.0 - sdPopT) * 0.096;
      const sdSlideT = Math.max(0.0, (slidingDoorsOpen - 0.10) / 0.90);
      const sdSlideX = sdSlideT * sdSlideT * (3.0 - 2.0 * sdSlideT) * 0.95;
      const xformSD = (pt, side) => {
        if (slidingDoorsOpen <= 0.0005) return pt;
        return [pt[0] + sdSlideX, pt[1], pt[2] + side * sdPopOut];
      };

      const sidePanels = [
        { x0: -2.360, x1: -1.096, nx: 16, bevStart: false, bevEnd: true,  kind: 'fixed' },
        { x0: -1.085, x1: -0.117, nx: 12, bevStart: true,  bevEnd: true,  kind: 'frontDoor' },
        { x0: -0.106, x1:  1.174, nx: 16, bevStart: true,  bevEnd: true,  kind: 'slidingDoor' },
        { x0:  1.185, x1:  2.425, nx: 16, bevStart: true,  bevEnd: false, kind: 'fixed' }
      ];

      for (const side of [-1, 1]) {
        const applyDoorXform = (pt, kind) =>
          kind === 'frontDoor' ? xformFD(pt, side) : (kind === 'slidingDoor' ? xformSD(pt, side) : pt);

        for (const pnl of sidePanels) {
          const xs = [];
          if (pnl.bevStart) { xs.push({ x: pnl.x0, ins: 0.0065, ao: 0.22 }); xs.push({ x: pnl.x0 + 0.005, ins: 0.001, ao: 0.90 }); }
          for (let i = 0; i <= pnl.nx; i++) {
            const t = i / pnl.nx;
            const xStart = pnl.bevStart ? pnl.x0 + 0.014 : pnl.x0;
            const xEnd   = pnl.bevEnd   ? pnl.x1 - 0.014 : pnl.x1;
            xs.push({ x: xStart + t * (xEnd - xStart), ins: 0.0, ao: 1.0 });
          }
          if (pnl.bevEnd) { xs.push({ x: pnl.x1 - 0.005, ins: 0.001, ao: 0.90 }); xs.push({ x: pnl.x1, ins: 0.0065, ao: 0.22 }); }

          const lowGrid = [], upGrid = [], lowAO = [], upAO = [];
          for (const st of xs) {
            const prof = evalFlankStation(st.x, side, st.ins);
            lowGrid.push(prof.lower.map(p => applyDoorXform(p, pnl.kind)));
            upGrid.push(prof.upper.map(p => applyDoorXform(p, pnl.kind)));
            lowAO.push(prof.lower.map((_, idx) => idx === 0 ? st.ao * 0.88 : st.ao));
            upAO.push(prof.upper.map((_, idx) => idx === 0 ? st.ao * 0.96 : st.ao));
          }
          pushSmoothGrid(opaque, lowGrid, cPaintLower, 1, side < 0, lowAO);
          pushSmoothGrid(opaque, upGrid,  cPaintUpper, 1, side < 0, upAO);

          const bSegs = 5;
          for (let i = 0; i < bSegs; i++) {
            const bx0 = pnl.x0 + (i / bSegs) * (pnl.x1 - pnl.x0);
            const bx1 = pnl.x0 + ((i + 1) / bSegs) * (pnl.x1 - pnl.x0);
            const bz0 = side * (0.964 - endTaperAt(bx0) + flareAt(bx0)*0.30);
            const bz1 = side * (0.964 - endTaperAt(bx1) + flareAt(bx1)*0.30);
            const by0 = bulliCreaseY(bx0), by1 = bulliCreaseY(bx1);
            pushQuad(opaque,
              applyDoorXform([bx0, by0 - 0.008, bz0], pnl.kind),
              applyDoorXform([bx1, by1 - 0.008, bz1], pnl.kind),
              applyDoorXform([bx1, by1 + 0.010, bz1 - side*0.002], pnl.kind),
              applyDoorXform([bx0, by0 + 0.010, bz0 - side*0.002], pnl.kind), cChrome, 3);
          }
          const wx0 = Math.max(-1.73, pnl.x0), wx1 = Math.min(2.26, pnl.x1);
          if (wx1 > wx0 + 0.02) {
            pushQuad(opaque,
              applyDoorXform([wx0, 1.164, side*0.935], pnl.kind), applyDoorXform([wx1, 1.164, side*0.935], pnl.kind),
              applyDoorXform([wx1, 1.175, side*0.933], pnl.kind), applyDoorXform([wx0, 1.175, side*0.933], pnl.kind), cGlossBlack, 0, 0.85);
            pushQuad(opaque,
              applyDoorXform([wx0, 1.160, side*0.936], pnl.kind), applyDoorXform([wx1, 1.160, side*0.936], pnl.kind),
              applyDoorXform([wx1, 1.166, side*0.935], pnl.kind), applyDoorXform([wx0, 1.166, side*0.935], pnl.kind), cChrome, 3);
          }
        }

        // 3D Thick Front Door Inner Trim Card, Armrest, Chrome Accent, Shut-Edges & Forged A2 Hinges
        {
          const zCard = side * 0.884, zSkin = side * 0.946;
          const fdQ = (a, b, c, d, col, mat = 0, ao = 1.0) => {
            if (side < 0) pushQuad(opaque, xformFD(a, side), xformFD(b, side), xformFD(c, side), xformFD(d, side), col, mat, ao);
            else          pushQuad(opaque, xformFD(b, side), xformFD(a, side), xformFD(d, side), xformFD(c, side), col, mat, ao);
          };
          fdQ([-1.072, 0.305, zCard], [-0.130, 0.305, zCard], [-0.130, 0.920, zCard], [-1.072, 0.920, zCard], cDashMid, 0, 0.90);
          fdQ([-1.072, 0.920, zCard], [-0.130, 0.920, zCard], [-0.130, 1.158, side*0.896], [-1.072, 1.158, side*0.896], cDashUpper, 0, 0.92);
          fdQ([-1.035, 0.928, zCard - side*0.004], [-0.165, 0.928, zCard - side*0.004], [-0.165, 0.944, zCard - side*0.004], [-1.035, 0.944, zCard - side*0.004], cChrome, 3);
          pushQuad(opaque, xformFD([-0.118, 0.275, zSkin], side), xformFD([-0.130, 0.305, zCard], side), xformFD([-0.130, 1.158, side*0.896], side), xformFD([-0.118, 1.164, side*0.932], side), cPaintLower, 1, 0.65);
          pushQuad(opaque, xformFD([-1.072, 0.305, zCard], side), xformFD([-1.084, 0.275, zSkin], side), xformFD([-1.084, 1.164, side*0.932], side), xformFD([-1.072, 1.158, side*0.896], side), cPaintLower, 1, 0.60);
          pushQuad(opaque, xformFD([-1.084, 0.275, zSkin], side), xformFD([-0.118, 0.275, zSkin], side), xformFD([-0.130, 0.305, zCard], side), xformFD([-1.072, 0.305, zCard], side), cPaintLower, 1, 0.55);
          const uXfd = rotFDDir([1, 0, 0], side), uZfd = rotFDDir([0, 0, 1], side);
          pushOrientedBox(opaque, xformFD([-0.58, 0.775, side * 0.856], side), uXfd, [0, 1, 0], uZfd, 0.28, 0.030, 0.028, cDashUpper, 0, 0.92);
          pushOrientedBox(opaque, xformFD([-0.72, 0.430, side * 0.868], side), uXfd, [0, 1, 0], uZfd, 0.26, 0.075, 0.018, cSatinBlack, 0, 0.55);
          if (frontDoorsOpen > 0.02) {
            for (const hy of [0.48, 0.92]) {
              pushTube(opaque, [[-1.095, hy, side*0.912], xformFD([-1.075, hy, side*0.908], side)], 0.011, cSatinBlack, 6, 0);
            }
          }
          pushOrientedBox(opaque, xformFD([-0.30, 0.972, side*0.955], side), uXfd, [0,1,0], uZfd, 0.072, 0.024, 0.008, cPaintUpper, 1, 0.32);
          pushOrientedBox(opaque, xformFD([-0.30, 0.972, side*0.972], side), uXfd, [0,1,0], uZfd, 0.098, 0.017, 0.014, cPaintUpper, 1, 1.00);
          pushOrientedBox(opaque, xformFD([-0.315, 0.973, side*0.986], side), uXfd, [0,1,0], uZfd, 0.063, 0.004, 0.002, cChrome, 3, 1.00);
          pushTube(opaque, [[-1.02, 1.072, side*0.934], [-1.07, 1.142, side*1.025], [-1.09, 1.152, side*1.052]].map(p => xformFD(p, side)), 0.015, cGlossBlack, 8, 1);
          pushOrientedBox(opaque, xformFD([-1.116, 1.182, side*1.096], side), uXfd, [0,1,0], uZfd, 0.066, 0.034, 0.086, cPaintUpper, 1, 1.0);
          pushOrientedBox(opaque, xformFD([-1.112, 1.148, side*1.094], side), uXfd, [0,1,0], uZfd, 0.062, 0.022, 0.082, cGlossBlack, 1, 0.95);
          pushTube(opaque, [[-1.178, 1.164, side*1.030], [-1.184, 1.166, side*1.110], [-1.165, 1.168, side*1.174]].map(p => xformFD(p, side)), 0.0042, cHeadlight, 6, 4);
          pushQuad(opaque,
            xformFD([-1.048, 1.138, side*1.032], side), xformFD([-1.048, 1.138, side*1.158], side),
            xformFD([-1.048, 1.188, side*1.158], side), xformFD([-1.048, 1.188, side*1.032], side), cChrome, 3);
        }

        // 3D Thick Sliding Side Door Inner Trim Card, Shut-Edges, Exterior Handle & Track Swing-Arm Carriers
        {
          const zCard = side * 0.892, zSkin = side * 0.948;
          const sdQ = (a, b, c, d, col, mat = 0, ao = 1.0) => {
            if (side < 0) pushQuad(opaque, xformSD(a, side), xformSD(b, side), xformSD(c, side), xformSD(d, side), col, mat, ao);
            else          pushQuad(opaque, xformSD(b, side), xformSD(a, side), xformSD(d, side), xformSD(c, side), col, mat, ao);
          };
          sdQ([-0.092, 0.305, zCard], [1.160, 0.305, zCard], [1.160, 0.920, zCard], [-0.092, 0.920, zCard], cDashMid, 0, 0.90);
          sdQ([-0.092, 0.920, zCard], [1.160, 0.920, zCard], [1.160, 1.158, side*0.902], [-0.092, 1.158, side*0.902], cDashUpper, 0, 0.92);
          sdQ([-0.040, 0.928, zCard - side*0.004], [1.110, 0.928, zCard - side*0.004], [1.110, 0.944, zCard - side*0.004], [-0.040, 0.944, zCard - side*0.004], cChrome, 3);
          pushQuad(opaque, xformSD([-0.092, 0.305, zCard], side), xformSD([-0.105, 0.275, zSkin], side), xformSD([-0.105, 1.164, side*0.932], side), xformSD([-0.092, 1.158, side*0.902], side), cPaintLower, 1, 0.68);
          pushQuad(opaque, xformSD([ 1.173, 0.275, zSkin], side), xformSD([ 1.160, 0.305, zCard], side), xformSD([ 1.160, 1.158, side*0.902], side), xformSD([ 1.173, 1.164, side*0.932], side), cPaintLower, 1, 0.68);
          pushQuad(opaque, xformSD([-0.105, 0.275, zSkin], side), xformSD([ 1.173, 0.275, zSkin], side), xformSD([ 1.160, 0.305, zCard], side), xformSD([-0.092, 0.305, zCard], side), cPaintLower, 1, 0.55);
          pushRoundedBox(opaque, ...xformSD([0.08, 0.82, side * 0.874], side), 0.022, 0.085, 0.016, 0.010, cDashUpper, 0);
          pushRoundedBox(opaque, ...xformSD([0.14, 0.972, side*0.955], side), 0.072, 0.024, 0.008, 0.006, cPaintUpper, 1, 0, 0.32);
          pushRoundedBox(opaque, ...xformSD([0.14, 0.972, side*0.972], side), 0.098, 0.017, 0.014, 0.008, cPaintUpper, 1, 0, 1.0);
          pushOrientedBox(opaque, xformSD([0.125, 0.973, side*0.986], side), [1,0,0], [0,1,0], [0,0,1], 0.063, 0.004, 0.002, cChrome, 3);
          if (slidingDoorsOpen > 0.02) {
            const trkX = Math.min(2.18, 1.185 + sdSlideX);
            pushTube(opaque, [xformSD([1.14, 1.138, side*0.915], side), [trkX, 1.138, side*0.930]], 0.009, cSatinBlack, 6, 0);
            pushTube(opaque, [xformSD([0.02, 0.295, side*0.905], side), [0.02 + sdSlideX, 0.295, side*0.895]], 0.009, cSatinBlack, 6, 0);
          }
        }

        if (frontDoorsOpen < 0.02) {
          const gx = -1.0905, yb = archCutY(gx);
          pushQuad(opaque, [gx - 0.009, yb, side * 0.935], [gx + 0.009, yb, side * 0.935], [gx + 0.009, 1.166, side * 0.924], [gx - 0.009, 1.166, side * 0.924], cShutLine, 0, 0.12);
        }
        if (frontDoorsOpen < 0.02 && slidingDoorsOpen < 0.02) {
          const gx = -0.1115, yb = archCutY(gx);
          pushQuad(opaque, [gx - 0.009, yb, side * 0.935], [gx + 0.009, yb, side * 0.935], [gx + 0.009, 1.166, side * 0.924], [gx - 0.009, 1.166, side * 0.924], cShutLine, 0, 0.12);
        }
        if (slidingDoorsOpen < 0.02) {
          const gx = 1.1795, yb = archCutY(gx);
          pushQuad(opaque, [gx - 0.009, yb, side * 0.935], [gx + 0.009, yb, side * 0.935], [gx + 0.009, 1.166, side * 0.924], [gx - 0.009, 1.166, side * 0.924], cShutLine, 0, 0.12);
        }

        pushQuadAO(opaque,
          [2.425, 0.510, side * 0.886], [2.425, 1.168, side * 0.876],
          [2.408, 1.168, side * 0.815], [2.408, 0.510, side * 0.815],
          cSatinBlack, 0, 0.82, 0.82, 0.30, 0.30);

        const fSeamPts = [], rSeamPts = [];
        for (let i = 0; i <= 8; i++) {
          const xf = -1.967 - (i / 8) * 0.393;
          fSeamPts.push([xf, frontBumperSeamY(xf), side * (0.936 - endTaperAt(xf) + flareAt(xf)*0.86)]);
          const xr = 1.967 + (i / 8) * 0.458;
          rSeamPts.push([xr, rearBumperSeamY(xr), side * (0.936 - endTaperAt(xr) + flareAt(xr)*0.86)]);
        }
        pushTube(opaque, fSeamPts, 0.0022, cShutLine, 5, 0, 0.16);
        pushTube(opaque, rSeamPts, 0.0022, cShutLine, 5, 0, 0.16);

        if (side > 0) {
          const fx0 = 1.24, fx1 = 1.41, fy0 = 0.78, fy1 = 0.90, fz = side * 0.963;
          pushTube(opaque, [[fx0,fy0,fz],[fx1,fy0,fz],[fx1,fy1,fz],[fx0,fy1,fz],[fx0,fy0,fz]], 0.0020, cShutLine, 5, 0, 0.22);
        } else {
          const fx0 = -1.30, fx1 = -1.14, fy0 = 0.77, fy1 = 0.89, fz = side * 0.963;
          pushTube(opaque, [[fx0,fy0,fz],[fx1,fy0,fz],[fx1,fy1,fz],[fx0,fy1,fz],[fx0,fy0,fz]], 0.0020, cShutLine, 5, 0, 0.22);
        }

        pushQuadAO(opaque, [-1.16, 0.232, side*0.900], [1.16, 0.232, side*0.900], [1.16, 0.280, side*0.925], [-1.16, 0.280, side*0.925], cSatinBlack, 0, 0.45, 0.45, 0.90, 0.90);

        for (const wx of [-1.562, 1.562]) {
          const aSegs = 26;
          for (let i = 0; i < aSegs; i++) {
            const a0 = -0.14 + (i / aSegs) * (Math.PI + 0.28);
            const a1 = -0.14 + ((i + 1) / aSegs) * (Math.PI + 0.28);
            const x0 = wx + Math.cos(a0)*0.406, y0 = Math.max(0.242, 0.348 + Math.sin(a0)*0.406);
            const x1 = wx + Math.cos(a1)*0.406, y1 = Math.max(0.242, 0.348 + Math.sin(a1)*0.406);
            const x0i = wx + Math.cos(a0)*0.376, y0i = Math.max(0.242, 0.348 + Math.sin(a0)*0.376);
            const x1i = wx + Math.cos(a1)*0.376, y1i = Math.max(0.242, 0.348 + Math.sin(a1)*0.376);
            pushQuadAO(opaque, [x0, y0, side*0.950], [x1, y1, side*0.950], [x1i, y1i, side*0.922], [x0i, y0i, side*0.922], cPaintLower, 1, 0.98, 0.98, 0.42, 0.42);
            pushQuad(opaque, [x0i, y0i, side*0.922], [x1i, y1i, side*0.922], [x1i, y1i, side*0.66], [x0i, y0i, side*0.66], cGlossBlack, 0, 0.18);
          }
        }

        pushQuadAO(opaque, [1.185, 1.125, side*0.936], [2.20, 1.132, side*0.934], [2.20, 1.154, side*0.932], [1.185, 1.148, side*0.934], cGlossBlack, 1, 0.25, 0.25, 0.55, 0.55);
      }

      // CONTINUOUS 3D WRAPAROUND FRONT BUMPER & AERO FASCIA (Wheel-Arch to Wheel-Arch, Zero Flat Corner!)
      const nWrapF = 34;
      const wrapFrontGrid = [], wrapFrontAO = [];
      const evalFrontPlan = u => {
        // u in [-1, 1]: smooth superellipse nose (-2.512 at u=0 -> -2.360, +-0.856 at |u|=1)
        const sgn = u < 0 ? -1 : 1;
        const au = Math.abs(u);
        const z = sgn * 0.856 * Math.pow(au, 0.86);
        const x = -2.512 + 0.152 * Math.pow(au, 2.55);
        return [x, z];
      };
      for (let i = 0; i <= nWrapF; i++) {
        const s = (i / nWrapF) * 2 - 1; // -1 (RHS arch) -> 0 (center nose) -> +1 (LHS arch)
        const ab = Math.abs(s), sgn = s < 0 ? -1 : 1;
        let xTop, zTop, yTop, yBot, bulge;
        if (ab <= 0.70) {
          const u = s / 0.70;
          const [px, pz] = evalFrontPlan(u);
          xTop = px;
          zTop = pz * 1.032; // matches lower flank flare at corner (-2.360, +-0.884)
          yTop = 0.848;
          yBot = 0.246;
          bulge = 0.022 * (1 - u * u * 0.5);
        } else {
          const w = (ab - 0.70) / 0.30; // 0 at corner (-2.360) -> 1 at front wheel arch (-1.967)
          xTop = -2.360 + w * (-1.967 - (-2.360));
          zTop = sgn * (0.936 - endTaperAt(xTop) + flareAt(xTop) * 0.88);
          yTop = frontBumperSeamY(xTop);
          yBot = archCutY(xTop);
          bulge = 0.022 * 0.5 * (1 - w);
        }
        const y1 = yBot + (yTop - yBot) * 0.18;
        const y2 = yBot + (yTop - yBot) * 0.54;
        const y3 = yBot + (yTop - yBot) * 0.84;
        wrapFrontGrid.push([
          [xTop + bulge*0.35, yBot, zTop * 0.972],
          [xTop - bulge*0.85, y1,   zTop * 0.994],
          [xTop - bulge*1.00, y2,   zTop * 1.004],
          [xTop - bulge*0.65, y3,   zTop * 1.000],
          [xTop,              yTop, zTop * 0.996]
        ]);
        wrapFrontAO.push([0.55, 0.92, 1.0, 1.0, ab > 0.70 ? 0.78 : 0.96]);
      }
      pushSmoothGrid(opaque, wrapFrontGrid, cPaintLower, 1, false, wrapFrontAO);

      // Recessed Dark Radiator Backing Core + Sculpted T7 Diamond-Capsule Aero Grille + Side Air Curtains + Lower Chin Splitter
      for (let i = 0; i < 16; i++) {
        const u0 = (i / 16) * 1.56 - 0.78, u1 = ((i + 1) / 16) * 1.56 - 0.78;
        const [x0, z0] = evalFrontPlan(u0), [x1, z1] = evalFrontPlan(u1);
        // Lower wide satin-black trapezoidal cooling intake + brushed silver chin splitter lip
        pushQuad(opaque, [x0 - 0.018, 0.252, z0], [x1 - 0.018, 0.252, z1], [x1 - 0.022, 0.365, z1], [x0 - 0.022, 0.365, z0], cSatinBlack, 0, 0.40);
        pushQuad(opaque, [x0 - 0.024, 0.242, z0*0.98], [x1 - 0.024, 0.242, z1*0.98], [x1 - 0.026, 0.262, z1*0.98], [x0 - 0.026, 0.262, z0*0.98], cSilverRail, 3, 0.88);
        // Slim upper gloss-black cooling slot below Bulli crossbar
        pushQuad(opaque, [x0 - 0.016, 0.785, z0*0.92], [x1 - 0.016, 0.785, z1*0.92], [x1 - 0.014, 0.818, z1*0.92], [x0 - 0.014, 0.818, z0*0.92], cGlossBlack, 1, 0.35);
      }
      // Central Gloss-Black ACC Radar Sensor + 3D Front EU/TR License Plate
      pushRoundedBox(opaque, -2.532, 0.308, 0.0, 0.010, 0.042, 0.068, 0.008, cGlossBlack, 1, 0);
      pushRoundedBox(opaque, -2.534, 0.415, 0.0, 0.012, 0.058, 0.255, 0.008, cGlossBlack, 0, 0, 0.75);
      pushQuad(opaque, [-2.548, 0.368, -0.242], [-2.548, 0.368, 0.205], [-2.548, 0.462, 0.205], [-2.548, 0.462, -0.242], [0.97, 0.98, 1.00, 1.0], 0);
      pushQuad(opaque, [-2.549, 0.368,  0.205], [-2.549, 0.368, 0.242], [-2.549, 0.462, 0.242], [-2.549, 0.462,  0.205], [0.06, 0.28, 0.74, 1.0], 0);
      // 3 Staggered Rows of Sculpted T7 Parametric Diamond-Capsule Intake Slots
      for (let row = 0; row < 3; row++) {
        const py = 0.515 + row * 0.072;
        for (let colIdx = -5; colIdx <= 5; colIdx++) {
          const u = (colIdx * 0.125 + (row % 2 ? 0.062 : 0));
          if (Math.abs(u) < 0.74) {
            const [px, pz] = evalFrontPlan(u);
            const xOut = px - 0.023 * (1 - u * u * 0.5);
            pushQuad(opaque, [xOut, py, pz - 0.036], [xOut, py - 0.021, pz], [xOut, py, pz + 0.036], [xOut, py + 0.021, pz], cGlossBlack, 0, 0.16);
          }
        }
      }
      // Flush Vertical Side Air-Curtain Corner Intakes
      for (const side of [-1, 1]) {
        const [cx0, cz0] = evalFrontPlan(side * 0.85), [cx1, cz1] = evalFrontPlan(side * 0.92);
        pushQuad(opaque, [cx0 - 0.015, 0.38, cz0*1.034], [cx1 - 0.013, 0.40, cz1*1.034], [cx1 - 0.013, 0.62, cz1*1.034], [cx0 - 0.015, 0.60, cz0*1.034], cGlossBlack, 0, 0.16);
      }

      // WATERTIGHT SCULPTED CLAMSHELL HOOD (Exact Mathematical Fit to Front Fender Top Flange!)
      const nzHood = 22, nxHood = 10;
      const hoodGrid = [], hoodAO = [];
      for (let iz = 0; iz <= nzHood; iz++) {
        const u = (iz / nzHood) * 2 - 1;
        const au = Math.abs(u);
        const [xNose] = evalFrontPlan(u);
        const edgeBevel = au > 0.93 ? 0.0045 : 0.0;
        const edgeAO    = au > 0.93 ? 0.28 : 1.0;
        const row = [], aRow = [];
        for (let ix = 0; ix <= nxHood; ix++) {
          const v = ix / nxHood; // 0 = curved front nose -> 1 = rear windshield cowl (-1.730)
          const xEdge = -2.360 + v * (-1.730 - (-2.360));
          const x = (1 - v) * (xNose + 0.095) + v * (-1.730);
          const zMax = 0.932 - endTaperAt(xEdge) - 0.002;
          const z = u * zMax;
          const yFender = fenderTopY(xEdge);
          const crown = 0.034 * (1 - u * u) * Math.sin(v * Math.PI * 0.82 + 0.16);
          const powerCrease = 0.0055 * Math.exp(-Math.pow((au - 0.58) * 8.0, 2)) * (1 - v * 0.35);
          row.push([x, yFender + crown + powerCrease - edgeBevel, z]);
          aRow.push((ix === 0 ? 0.72 : (ix === nxHood ? 0.78 : 1.0)) * edgeAO);
        }
        hoodGrid.push(row);
        hoodAO.push(aRow);
      }
      pushSmoothGrid(opaque, hoodGrid, cPaintUpper, 1, false, hoodAO);
      // Hood-to-fender dark shut-line seam tubes + recessed cowl & twin aero flat-blade wipers
      for (const side of [-1, 1]) {
        const hSeam = [];
        for (let ix = 0; ix <= 8; ix++) {
          const xh = -2.360 + (ix / 8) * (-1.730 - (-2.360));
          hSeam.push([xh, fenderTopY(xh) - 0.001, side * (0.932 - endTaperAt(xh))]);
        }
        pushTube(opaque, hSeam, 0.0024, cShutLine, 5, 0, 0.16);
      }
      pushBox(opaque, -1.745, 1.152, -0.90, -1.665, 1.176, 0.90, cSatinBlack, 0, 0.45);
      pushTube(opaque, [[-1.71, 1.178, 0.62], [-1.69, 1.192, 0.25], [-1.67, 1.202, -0.08]], 0.0075, cGlossBlack, 6, 0);
      pushTube(opaque, [[-1.71, 1.178, -0.04], [-1.69, 1.192, -0.38], [-1.67, 1.202, -0.72]], 0.0075, cGlossBlack, 6, 0);

      // WRAPAROUND IQ.LIGHT LED MATRIX HEADLAMPS + FULL-WIDTH LED CROSSBAR + FLUSH 3D VW EMBLEM
      for (let i = 0; i < 24; i++) {
        const u0 = (i / 24) * 2 - 1, u1 = ((i + 1) / 24) * 2 - 1;
        const [x0, z0] = evalFrontPlan(u0), [x1, z1] = evalFrontPlan(u1);
        const z0w = z0 * 1.032, z1w = z1 * 1.032;
        // Curved piano-black grille & headlamp band (sealing y = 0.848 -> hood nose 0.964)
        pushQuad(opaque, [x0 - 0.003, 0.848, z0w], [x1 - 0.003, 0.848, z1w], [x1 + 0.092, 0.964, z1*1.002], [x0 + 0.092, 0.964, z0*1.002], cGlossBlack, 1, 0.85);
        // Continuous Chrome Grille Lower Trim + Illuminated IQ.LIGHT Horizontal LED Lightbar
        pushQuad(opaque, [x0 - 0.006, 0.845, z0w], [x1 - 0.006, 0.845, z1w], [x1 - 0.004, 0.856, z1w], [x0 - 0.004, 0.856, z0w], cChrome, 3);
        const um = Math.abs((u0 + u1) * 0.5);
        if (um > 0.11 && um < 0.63) {
          pushQuad(opaque, [x0 + 0.036, 0.905, z0*1.01], [x1 + 0.036, 0.905, z1*1.01], [x1 + 0.049, 0.922, z1*1.01], [x0 + 0.049, 0.922, z0*1.01], cHeadlight, 4);
        }
      }
      // Swept Wraparound Headlamp Corner Extensions (-2.360 -> -2.185 meeting Bulli Chrome Strip!) + Flush Matrix Projectors
      for (const side of [-1, 1]) {
        const zCornerBot = side * 0.892, zCornerTop = side * 0.862;
        const zTip = side * (0.965 - endTaperAt(-2.185) + flareAt(-2.185)*0.30);
        const nCorner = norm3([-0.42, 0.06, side * 0.90]);
        pushTri(opaque, [-2.362, 0.848, zCornerBot], [-2.185, 0.918, zTip], [-2.185, 0.946, zTip - side*0.002], cGlossBlack, 1, nCorner, 0.85);
        pushTri(opaque, [-2.362, 0.848, zCornerBot], [-2.185, 0.946, zTip - side*0.002], [-2.362, 0.964, zCornerTop], cGlossBlack, 1, nCorner, 0.85);
        for (const uProj of [0.68, 0.84]) {
          const [px, pz] = evalFrontPlan(side * uProj);
          const xSurf = px + 0.036;
          pushQuad(opaque, [xSurf-0.005, 0.880, pz-0.034], [xSurf-0.005, 0.880, pz+0.034], [xSurf+0.008, 0.928, pz+0.034], [xSurf+0.008, 0.928, pz-0.034], cChrome, 3);
          pushQuad(opaque, [xSurf-0.007, 0.887, pz-0.025], [xSurf-0.007, 0.887, pz+0.025], [xSurf+0.004, 0.921, pz+0.025], [xSurf+0.004, 0.921, pz-0.025], cHeadlight, 4);
        }
        // Signature VW T7 Dual L-Underscore DRL Lightbar wrapping cleanly into the side corner!
        const [lx0, lz0] = evalFrontPlan(side * 0.63);
        const [lx1, lz1] = evalFrontPlan(side * 0.97);
        pushQuad(opaque, [lx0+0.015, 0.864, lz0*1.02], [lx1+0.012, 0.864, lz1*1.03], [lx1+0.018, 0.876, lz1*1.03], [lx0+0.020, 0.876, lz0*1.02], cHeadlight, 4);
        pushQuad(opaque, [-2.362, 0.864, zCornerBot], [-2.205, 0.920, zTip], [-2.205, 0.932, zTip], [-2.362, 0.878, zCornerBot], cHeadlight, 4);
      }
      // Flush 3D Front VW Emblem (Sleek gloss-black radar disk + crisp Chrome ring + V & W chevrons!)
      for (let i = 0; i < 24; i++) {
        const a0 = (i / 24) * Math.PI * 2, a1 = ((i + 1) / 24) * Math.PI * 2;
        const pC  = [-2.468, 0.908, 0.0];
        const pA0 = [-2.468 + Math.sin(a0)*0.026, 0.908 + Math.sin(a0)*0.062, Math.cos(a0)*0.062];
        const pA1 = [-2.468 + Math.sin(a1)*0.026, 0.908 + Math.sin(a1)*0.062, Math.cos(a1)*0.062];
        pushTri(opaque, pC, pA0, pA1, cGlossBlack, 1, [-0.92, 0.39, 0]);
      }
      const vwFrontRing = [];
      for (let i = 0; i <= 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        vwFrontRing.push([-2.471 + Math.sin(a)*0.026, 0.908 + Math.sin(a)*0.062, Math.cos(a)*0.062]);
      }
      pushTube(opaque, vwFrontRing, 0.0052, cChrome, 8, 3);
      pushTube(opaque, [[-2.456, 0.946, -0.026], [-2.474, 0.900, 0.0], [-2.456, 0.946, 0.026]], 0.0042, cChrome, 6, 3);
      pushTube(opaque, [[-2.464, 0.922, -0.042], [-2.484, 0.868, -0.017], [-2.473, 0.900, 0.0], [-2.484, 0.868, 0.017], [-2.464, 0.922, 0.042]], 0.0042, cChrome, 6, 3);

      // CONTINUOUS 3D WRAPAROUND REAR BUMPER, CHROME LOAD SILL & DIFFUSER (Wheel-Arch to Wheel-Arch!)
      const nWrapR = 30;
      const wrapRearGrid = [], wrapRearAO = [];
      const evalRearPlan = u => {
        const sgn = u < 0 ? -1 : 1;
        const au = Math.abs(u);
        const z = sgn * 0.876 * Math.pow(au, 0.88);
        const x = 2.492 - 0.067 * Math.pow(au, 2.4); // 2.492 at center -> 2.425 at corner (+-0.876)
        return [x, z];
      };
      for (let i = 0; i <= nWrapR; i++) {
        const s = (i / nWrapR) * 2 - 1;
        const ab = Math.abs(s), sgn = s < 0 ? -1 : 1;
        let xTop, zTop, yTop, yBot, stepOut;
        if (ab <= 0.68) {
          const u = s / 0.68;
          const [px, pz] = evalRearPlan(u);
          xTop = px;
          zTop = pz * 1.012;
          yTop = 0.510;
          yBot = 0.248;
          stepOut = 0.024 * (1 - u * u * 0.45);
        } else {
          const w = (ab - 0.68) / 0.32;
          xTop = 2.425 - w * (2.425 - 1.967);
          zTop = sgn * (0.936 - endTaperAt(xTop) + flareAt(xTop) * 0.88);
          yTop = rearBumperSeamY(xTop);
          yBot = archCutY(xTop);
          stepOut = 0.024 * 0.55 * (1 - w);
        }
        wrapRearGrid.push([
          [xTop - 0.018,    yBot,                  zTop * 0.975],
          [xTop + stepOut,  yBot + (yTop-yBot)*0.34, zTop * 0.996],
          [xTop + stepOut,  yTop - 0.015,          zTop * 1.002],
          [xTop - 0.012,    yTop,                  zTop * 0.996]
        ]);
        wrapRearAO.push([0.52, 0.94, 1.0, 0.86]);
      }
      pushSmoothGrid(opaque, wrapRearGrid, cPaintLower, 1, true, wrapRearAO);

      // Brushed-Chrome Rear Load-Sill Guard + Satin-Black Lower Diffuser + Flush Red Reflectors
      for (let i = 0; i < 16; i++) {
        const u0 = (i / 16) * 1.64 - 0.82, u1 = ((i + 1) / 16) * 1.64 - 0.82;
        const [x0, z0] = evalRearPlan(u0), [x1, z1] = evalRearPlan(u1);
        pushQuad(opaque, [x0 - 0.015, 0.512, z0*0.95], [x0 + 0.018, 0.502, z0*0.98], [x1 + 0.018, 0.502, z1*0.98], [x1 - 0.015, 0.512, z1*0.95], cChrome, 3);
        pushQuad(opaque, [x0 - 0.016, 0.246, z0], [x0 + 0.022, 0.338, z0], [x1 + 0.022, 0.338, z1], [x1 - 0.016, 0.246, z1], cSatinBlack, 0, 0.62);
      }
      for (const side of [-1, 1]) {
        const [rx0, rz0] = evalRearPlan(side * 0.58), [rx1, rz1] = evalRearPlan(side * 0.88);
        pushQuad(opaque, [rx0 + 0.024, 0.305, rz0], [rx0 + 0.025, 0.328, rz0], [rx1 + 0.022, 0.328, rz1], [rx1 + 0.021, 0.305, rz1], cTaillight, 4);
        // Tapered Outer Body Section of 2-Piece Wraparound 3D IQ.LIGHT LED Taillight (Proud of Quarter Panel!)
        const zQ0 = side * (0.965 - endTaperAt(2.245)), zQ1 = side * (0.964 - endTaperAt(2.425));
        pushQuad(opaque, [2.245, 0.956, zQ0], [2.426, 0.952, zQ1], [2.426, 1.046, zQ1 - side*0.012], [2.245, 1.026, zQ0 - side*0.008], cTailHousing, 1);
        pushQuad(opaque, [2.265, 0.968, zQ0 + side*0.002], [2.427, 0.964, zQ1 + side*0.002], [2.427, 1.032, zQ1 - side*0.010], [2.265, 1.016, zQ0 - side*0.006], cTaillight, 4);
      }

      // =======================================================================
      // 4. VOLUMETRIC 3D PILLARS, FLUSH CERAMIC-FRIT PRIVACY GLAZING, CURVED
      //    SILVER ROOF RAILS & 2-PART PANORAMIC GLASS ROOF (VW MULTIVAN T7 ZV8)
      // =======================================================================
      const upperArr = xray ? transGlass : opaque;
      const zBelt = 0.932, zRoof = 0.785;
      const zPano = 0.515;

      const roofCrownY = (x, z) => {
        const uX = Math.max(0, Math.min(1, (x + 1.13) / 3.38));
        const baseY = 1.848 + uX * 0.040 + Math.sin(uX * Math.PI) * 0.014;
        const uZ = Math.min(1.0, Math.abs(z) / zRoof);
        const edgeRoll = uZ > 0.84 ? Math.pow((uZ - 0.84) / 0.16, 2) * 0.036 : 0.0;
        // Smooth aerodynamic front header roll (-1.145 -> -0.92) & rear spoiler hinge seal (+2.08 -> +2.25)
        const frontRoll = x < -0.92 ? Math.pow((-0.92 - x) / 0.225, 2) * 0.046 : 0.0;
        const rearRoll  = x >  2.08 ? Math.pow((x - 2.08) / 0.170, 2) * 0.030 : 0.0;
        return baseY + 0.028 * (1 - uZ * uZ) - edgeRoll - frontRoll - rearRoll;
      };

      // Helper for flush automotive window with gloss-black ceramic frit perimeter band
      const pushFramedWindowQuad = (pB0, pB1, pT1, pT0, colGlass, topFritT = 0.085, botFritT = 0.035, sideFritT = 0.042) => {
        const mB0 = lerp3(pB0, pT0, botFritT), mB1 = lerp3(pB1, pT1, botFritT);
        const mT0 = lerp3(pT0, pB0, topFritT), mT1 = lerp3(pT1, pB1, topFritT);
        const iB0 = lerp3(mB0, mB1, sideFritT), iB1 = lerp3(mB1, mB0, sideFritT);
        const iT0 = lerp3(mT0, mT1, sideFritT), iT1 = lerp3(mT1, mT0, sideFritT);
        pushQuad(transGlass, iB0, iB1, iT1, iT0, colGlass, 2);
        pushQuad(upperArr, mT0, mT1, pT1, pT0, cWindowFrit, 1);
        pushQuad(upperArr, pB0, pB1, mB1, mB0, cWindowFrit, 1);
        pushQuad(upperArr, mB0, iB0, iT0, mT0, cWindowFrit, 1);
        pushQuad(upperArr, iB1, mB1, mT1, iT1, cWindowFrit, 1);
      };

      for (const side of [-1, 1]) {
        const zB = side * zBelt, zR = side * zRoof;
        const dVec = [0.0, -0.012, -side * 0.030];

        pushVolumetricPillar(upperArr, opaque, [-1.73,1.168,zB], [-1.63,1.168,zB], [-1.07,1.812,zR], [-1.145,1.808,zR], dVec, cBlackPillar, cSatinBlack, cBodySteel, 1);
        pushVolumetricPillar(upperArr, opaque, [-1.18,1.168,zB], [-1.08,1.168,zB], [-0.98,1.818,zR], [-1.06, 1.814,zR], dVec, cBlackPillar, cSatinBlack, cBodySteel, 1);
        pushVolumetricPillar(upperArr, opaque, [-0.16,1.168,zB], [-0.05,1.168,zB], [-0.05,1.838,zR], [-0.16, 1.834,zR], dVec, cBlackPillar, cSatinBlack, cBodySteel, 1);
        pushVolumetricPillar(upperArr, opaque, [ 1.14,1.168,zB], [ 1.25,1.168,zB], [ 1.25,1.848,zR], [ 1.14, 1.846,zR], dVec, cBlackPillar, cSatinBlack, cBodySteel, 1);
        pushVolumetricPillar(upperArr, opaque, [ 2.24,1.168,zB], [ 2.425,1.168,side*0.876], [ 2.26,1.846,zR], [ 2.14,1.852,zR], dVec, cPillarXray, cSatinBlack, cBodySteel, 1);

        // Smooth Curved Cantrail Arch Moulding (sealing roof crown down to top of windows!)
        const cantGrid = [];
        for (let ix = 0; ix <= 14; ix++) {
          const cx = -1.145 + (ix / 14) * (2.25 - (-1.145));
          const yWinTop = 1.808 + ((cx + 1.145) / 3.395) * 0.042;
          const yCrown  = roofCrownY(cx, zR);
          cantGrid.push([
            [cx, yWinTop, zR + side*0.002],
            [cx, (yWinTop + yCrown)*0.5, zR + side*0.004],
            [cx, yCrown + 0.002, zR]
          ]);
        }
        pushSmoothGrid(upperArr, cantGrid, cRoofXray, 1, side < 0);

        // Sleek Curved Anodized-Silver VW Multivan Roof Rails + 3 Satin-Black Aero Pedestals
        const railPts = [];
        for (let ix = 0; ix <= 16; ix++) {
          const rx = -0.92 + (ix / 16) * (2.04 - (-0.92));
          const endDip = (ix === 0 || ix === 16) ? -0.012 : 0.0;
          railPts.push([rx, roofCrownY(rx, side*0.715) + 0.022 + endDip, side * 0.715]);
        }
        pushTube(upperArr, railPts, 0.0115, cSilverRail, 8, 3);
        for (const px of [-0.88, 0.54, 1.98]) {
          const py = roofCrownY(px, side*0.715);
          pushRoundedBox(upperArr, px, py + 0.010, side*0.715, 0.048, 0.012, 0.014, 0.005, cGlossBlack, 1);
        }

        // Continuous Stamped Steel Door-Aperture Pinch-Weld Flange
        const pwPts = smoothCurve([
          [-1.01, 1.752, side*0.802],
          [-0.45, 1.766, side*0.802],
          [ 0.35, 1.776, side*0.802],
          [ 1.15, 1.782, side*0.802]
        ], 4);
        for (let i = 0; i < pwPts.length - 1; i++) {
          const p0 = pwPts[i], p1 = pwPts[i+1];
          pushQuadAO(opaque, [p0[0], p0[1]+0.022, p0[2]], [p1[0], p1[1]+0.022, p1[2]], [p1[0], p1[1]-0.008, p1[2]], [p0[0], p0[1]-0.008, p0[2]], cBodySteel, 3, 0.55, 0.55, 0.92, 0.92);
        }

        // Flush Laminated Side Windows (Solar-Tinted Front + 65% Privacy Dark Rear + Ceramic Frit Borders!)
        const qB0 = [-1.63,1.172,zB], qB1 = [-1.18,1.172,zB], qT = [-1.065,1.805,zR];
        pushTri(transGlass, lerp3(qB0,qT,0.05), lerp3(qB1,qT,0.05), lerp3(qT,qB0,0.08), cGlassFront, 2);
        pushQuad(upperArr, qB0, qB1, lerp3(qB1,qT,0.06), lerp3(qB0,qT,0.06), cWindowFrit, 1);
        const topFrit = xray ? 0.065 : 0.145;
        if (side > 0) {
          pushFramedWindowQuad(xformFD([-1.085,1.168,zB], side), xformFD([-0.120,1.168,zB], side), xformFD([-0.120,1.832,zR], side), xformFD([-0.985,1.816,zR], side), cGlassFront,   topFrit, 0.032, 0.052);
          pushFramedWindowQuad(xformSD([-0.100,1.168,zB], side), xformSD([ 1.168,1.168,zB], side), xformSD([ 1.168,1.845,zR], side), xformSD([-0.100,1.836,zR], side), cGlassPrivacy, topFrit, 0.032, 0.048);
          pushFramedWindowQuad([ 1.25,1.172,zB], [ 2.24,1.172,zB], [ 2.14,1.848,zR], [ 1.25,1.845,zR], cGlassPrivacy, topFrit, 0.032, 0.028);
        } else {
          pushFramedWindowQuad(xformFD([-0.120,1.168,zB], side), xformFD([-1.085,1.168,zB], side), xformFD([-0.985,1.816,zR], side), xformFD([-0.120,1.832,zR], side), cGlassFront,   topFrit, 0.032, 0.052);
          pushFramedWindowQuad(xformSD([ 1.168,1.168,zB], side), xformSD([-0.100,1.168,zB], side), xformSD([-0.100,1.836,zR], side), xformSD([ 1.168,1.845,zR], side), cGlassPrivacy, topFrit, 0.032, 0.048);
          pushFramedWindowQuad([ 2.24,1.172,zB], [ 1.25,1.172,zB], [ 1.25,1.845,zR], [ 2.14,1.848,zR], cGlassPrivacy, topFrit, 0.032, 0.028);
        }
      }

      const buildRoofPatch = (targetArr, x0, x1, nx, z0, z1, nz, col, mat, yOffset = 0, flip = true) => {
        const g = [];
        for (let ix = 0; ix <= nx; ix++) {
          const x = x0 + (ix / nx) * (x1 - x0);
          const row = [];
          for (let iz = 0; iz <= nz; iz++) {
            const z = z0 + (iz / nz) * (z1 - z0);
            row.push([x, roofCrownY(x, z) + yOffset, z]);
          }
          g.push(row);
        }
        pushSmoothGrid(targetArr, g, col, mat, flip);
      };

      // Cutout Exterior Roof Sheet Metal Sealing Smoothly into Windshield Header (-1.145) & Rear Spoiler Hinge (+2.245)!
      buildRoofPatch(upperArr, -1.145, -0.77, 6, -zRoof,  zRoof, 12, cRoofXray, 1, 0, true); // Curved Front Header
      buildRoofPatch(upperArr, -0.77,   1.80, 10,-zRoof, -zPano, 5,  cRoofXray, 1, 0, true); // Passenger Cantrail Roof
      buildRoofPatch(upperArr, -0.77,   1.80, 10, zPano,  zRoof, 5,  cRoofXray, 1, 0, true); // Driver Cantrail Roof
      buildRoofPatch(upperArr,  1.80,   2.245, 6,-zRoof,  zRoof, 12, cRoofXray, 1, 0, true); // Curved Rear Header
      buildRoofPatch(upperArr, -0.05,   0.13, 3, -zPano,  zPano, 6,  cBlackPillar, 1, 0.001, true);

      // 2-PART LOW-E PANORAMIC GLASS ROOF PANELS (Panel 1: Cockpit -0.77..-0.05, Panel 2: Lounge +0.13..+1.80)
      const panoPanels = [
        { x0: -0.77, x1: -0.05, nx: 6 }, // Panel 1: Front Cockpit Skylight
        { x0:  0.13, x1:  1.80, nx: 10 } // Panel 2: Large Rear Passenger Skylight
      ];
      for (const pp of panoPanels) {
        const fritW = 0.044;
        buildRoofPatch(transGlass, pp.x0 + fritW, pp.x1 - fritW, pp.nx, -zPano + fritW, zPano - fritW, 8, cPanoGlass, 2, -0.002, true);
        buildRoofPatch(upperArr, pp.x0, pp.x0 + fritW, 1, -zPano, zPano, 6, cPanoFrit, 1, -0.001, true);
        buildRoofPatch(upperArr, pp.x1 - fritW, pp.x1, 1, -zPano, zPano, 6, cPanoFrit, 1, -0.001, true);
        buildRoofPatch(upperArr, pp.x0 + fritW, pp.x1 - fritW, 4, -zPano, -zPano + fritW, 1, cPanoFrit, 1, -0.001, true);
        buildRoofPatch(upperArr, pp.x0 + fritW, pp.x1 - fritW, 4,  zPano - fritW,  zPano, 1, cPanoFrit, 1, -0.001, true);

        for (const side of [-1, 1]) {
          const zEdge = side * zPano;
          for (let ix = 0; ix < pp.nx; ix++) {
            const xa = pp.x0 + (ix / pp.nx) * (pp.x1 - pp.x0);
            const xb = pp.x0 + ((ix + 1) / pp.nx) * (pp.x1 - pp.x0);
            const yaTop = roofCrownY(xa, zEdge) - 0.003, ybTop = roofCrownY(xb, zEdge) - 0.003;
            const yaHL  = yaTop - 0.040,                 ybHL  = ybTop - 0.040;
            pushQuadAO(opaque, [xa, yaHL, zEdge + side*0.018], [xb, ybHL, zEdge + side*0.018], [xb, ybTop, zEdge], [xa, yaTop, zEdge], cHeadliner, 0, 0.94, 0.94, 0.62, 0.62);
            pushTube(opaque, [[xa, yaHL + 0.012, zEdge + side*0.012], [xb, ybHL + 0.012, zEdge + side*0.012]], 0.0022, cAmbientLED, 4, 4);
          }
        }
        for (const xEnd of [pp.x0, pp.x1]) {
          const isFront = (xEnd === pp.x0);
          const xOuter = isFront ? xEnd - 0.018 : xEnd + 0.018;
          for (let iz = 0; iz < 8; iz++) {
            const za = -zPano + (iz / 8) * (2 * zPano), zb = -zPano + ((iz + 1) / 8) * (2 * zPano);
            const yaTop = roofCrownY(xEnd, za) - 0.003, ybTop = roofCrownY(xEnd, zb) - 0.003;
            const yaHL  = roofCrownY(xOuter, za) - 0.043, ybHL = roofCrownY(xOuter, zb) - 0.043;
            pushQuadAO(opaque, [xOuter, yaHL, za], [xOuter, ybHL, zb], [xEnd, ybTop, zb], [xEnd, yaTop, za], cHeadliner, 0, 0.94, 0.94, 0.62, 0.62);
          }
        }
      }

      // 3D MOLDED INTERIOR HEADLINER PERIMETER & NARROW CANTRAIL TUNNELS
      buildRoofPatch(opaque, -1.105, -0.788, 3, -0.755, 0.755, 8, cHeadliner, 0, -0.043, false);
      buildRoofPatch(opaque, -0.032,  0.112, 2, -zPano - 0.018, zPano + 0.018, 6, cHeadliner, 0, -0.043, false);
      for (const side of [-1, 1]) {
        pushRoundedBox(opaque, 0.04, roofCrownY(0.04, side*0.36) - 0.045, side*0.36, 0.032, 0.006, 0.048, 0.004, cSatinBlack, 0);
        pushQuad(opaque, [0.02, roofCrownY(0.04, side*0.36) - 0.052, side*0.34], [0.06, roofCrownY(0.04, side*0.36) - 0.052, side*0.34], [0.06, roofCrownY(0.04, side*0.36) - 0.052, side*0.38], [0.02, roofCrownY(0.04, side*0.36) - 0.052, side*0.38], cAmbientLED, 4);
      }
      buildRoofPatch(opaque, -0.788, 1.818, 10, zPano + 0.018, 0.792, 3, cHeadliner, 0, -0.043, false);

      const rhsHLGrid = [];
      const rhsOuterFlex = (currentStep === 4 ? pryOpen * 0.019 : 0.0);
      for (let ix = 0; ix <= 12; ix++) {
        const x = -0.788 + (ix / 12) * (1.818 - (-0.788));
        const doorBell = (x > -0.95 && x < 1.15) ? Math.sin(Math.max(0, Math.min(1, (x + 0.95) / 2.10)) * Math.PI) : 0.0;
        const row = [];
        for (let iz = 0; iz <= 3; iz++) {
          const tZ = iz / 3;
          const z = -0.795 + tZ * (-zPano - 0.018 - (-0.795));
          const flexY = (1 - tZ) * rhsOuterFlex * (0.45 + 0.55 * doorBell);
          row.push([x, roofCrownY(x, z) - 0.043 - flexY, z]);
        }
        rhsHLGrid.push(row);
      }
      pushSmoothGrid(xray ? transPry : opaque, rhsHLGrid, cHeadlinerRHS, 0, false);

      buildRoofPatch(xray ? transPry : opaque, 1.818, 2.035, 3, -0.755, 0.755, 8, cHeadlinerRHS, 0, -0.043, false);
      pushRoundedBox(opaque, 2.125, 1.820, -0.24, 0.068, 0.008, 0.052, 0.006, [0.22, 0.24, 0.28, 1.0], 0, 0, 0.55);

      // Sculpted Gloss-Black Shark-Fin GPS Antenna + Rear Trunk Upper Steel Pinch-Weld Flange
      pushRoundedBox(upperArr, 1.98, 1.906, 0.0, 0.062, 0.010, 0.022, 0.006, cGlossBlack, 1);
      pushTri(upperArr, [1.915, 1.902, 0.0], [2.055, 1.902, -0.018], [2.035, 1.962, 0.0], cGlossBlack, 1);
      pushTri(upperArr, [1.915, 1.902, 0.0], [2.035, 1.962, 0.0], [2.055, 1.902,  0.018], cGlossBlack, 1);
      for (let iz = 0; iz < 10; iz++) {
        const za = -0.72 + (iz / 10) * 1.44, zb = -0.72 + ((iz + 1) / 10) * 1.44;
        const ya = 1.832 + 0.018 * (1 - (za/0.76)*(za/0.76));
        const yb = 1.832 + 0.018 * (1 - (zb/0.76)*(zb/0.76));
        pushQuadAO(opaque, [2.216, ya + 0.016, za], [2.216, yb + 0.016, zb], [2.216, yb - 0.010, zb], [2.216, ya - 0.010, za], cBodySteel, 3, 0.50, 0.50, 0.92, 0.92);
      }

      // Smoothly Cambered Front Windshield Glass (56-deg Rake) + Full Ceramic Frit Perimeter Band (Seals Top Header!)
      const wsGrid = [];
      for (let iu = 0; iu <= 8; iu++) {
        const v = iu / 8;
        const row = [];
        for (let iz = 0; iz <= 14; iz++) {
          const u = (iz / 14) * 2 - 1;
          const zMax = (1 - v) * (zBelt * 0.96) + v * (zRoof * 0.96);
          const z = u * zMax;
          const camber = 0.052 * (1 - u * u) * (1 - 0.32 * v);
          const x = (1 - v) * (-1.70) + v * (-1.125) - camber;
          const y = (1 - v) * 1.170 + v * 1.828;
          row.push([x, y, z]);
        }
        wsGrid.push(row);
      }
      pushSmoothGrid(transGlass, wsGrid, cGlassFront, 2, false);
      // Top & bottom black ceramic frit bands along curved windshield (zero roof header gap!)
      for (let iz = 0; iz < 14; iz++) {
        pushQuad(upperArr, wsGrid[7][iz], wsGrid[7][iz+1], wsGrid[8][iz+1], wsGrid[8][iz], cWindowFrit, 1);
        pushQuad(upperArr, wsGrid[0][iz], wsGrid[0][iz+1], wsGrid[1][iz+1], wsGrid[1][iz], cWindowFrit, 1);
      }
      const fritGrid = [];
      for (let iv = 0; iv <= 4; iv++) {
        const tv = iv / 4;
        const yf = 1.558 + tv * (1.824 - 1.558);
        const zHalf = 0.182 + tv * 0.036;
        const fRow = [];
        for (let iu = 0; iu <= 6; iu++) {
          const zf = ((iu / 6) * 2 - 1) * zHalf;
          fRow.push([wsSurfX(yf, zf) + 0.0028, yf, zf]);
        }
        fritGrid.push(fRow);
      }
      pushSmoothGrid(upperArr, fritGrid, cWindowFrit, 0, false);
      pushSmoothGrid(upperArr, fritGrid, cWindowFrit, 0, true);
      const adasB0 = [wsSurfX(1.690, -0.036) + 0.0018, 1.690, -0.036];
      const adasB1 = [wsSurfX(1.690,  0.036) + 0.0018, 1.690,  0.036];
      const adasT1 = [wsSurfX(1.758,  0.015) + 0.0018, 1.758,  0.015];
      const adasT0 = [wsSurfX(1.758, -0.015) + 0.0018, 1.758, -0.015];
      pushQuad(opaque, adasB0, adasB1, adasT1, adasT0, [0.06, 0.08, 0.12, 1.0], 1, 0.55);
      pushOrientedBox(opaque, [wsSurfX(1.716, 0.0) + 0.0032, 1.716, 0.0], uWsUp, [0, 0, 1], uWsIn, 0.009, 0.009, 0.002, [0.18, 0.38, 0.68, 1.0], 3);
      pushOrientedBox(opaque, [wsSurfX(1.642, 0.0) + 0.0020, 1.642, 0.0], uWsUp, [0, 0, 1], uWsIn, 0.015, 0.015, 0.0015, [0.10, 0.16, 0.30, 1.0], 3);

      // =======================================================================
      // ANIMATED HINGED SCULPTED TAILGATE, RECESSED PLATE PLINTH, 3D ROOF WING
      // SPOILER, D-PILLAR AERO FINS & INNER 3D IQ.LIGHT LED TAILLIGHTS
      // =======================================================================
      const tgAngle = tailgateOpen * 1.22;
      const rotTG = (x, y, z) => {
        const hx = 2.22, hy = 1.86;
        const dx = x - hx, dy = y - hy;
        const c = Math.cos(tgAngle), s = Math.sin(tgAngle);
        return [hx + dx*c - dy*s, hy + dx*s + dy*c, z];
      };

      // Sculpted Tailgate Sheet Metal (Exact Z(y) Match to Rear Quarter Flank + Recessed Trapezoidal License Plate Plinth!)
      const tgLowBodyGrid = [], tgUpBodyGrid = [], tgLowAO = [], tgGlassGrid = [];
      for (let iz = 0; iz <= 16; iz++) {
        const u = (iz / 16) * 2 - 1;
        const au = Math.abs(u);
        const camber = 0.056 * (1 - u * u);
        const plinthMask = Math.max(0, 1 - Math.pow(au / 0.42, 4));

        tgLowBodyGrid.push([
          rotTG(2.426 + camber,                       0.512, u * 0.866),
          rotTG(2.434 + camber - plinthMask * 0.020,  0.595, u * 0.892),
          rotTG(2.436 + camber - plinthMask * 0.022,  0.775, u * 0.908),
          rotTG(2.438 + camber,                       0.815, u * 0.909),
          rotTG(2.432 + camber,                       0.949, u * 0.904)
        ]);
        tgLowAO.push([0.85, 1.0 - plinthMask*0.28, 1.0 - plinthMask*0.42, 1.0, 0.96]);

        tgUpBodyGrid.push([
          rotTG(2.432 + camber,      0.949, u * 0.904),
          rotTG(2.425 + camber,      1.060, u * 0.890),
          rotTG(2.418 + camber*0.92, 1.168, u * 0.874)
        ]);

        tgGlassGrid.push([
          rotTG(2.416 + camber*0.90, 1.170, u * 0.855),
          rotTG(2.398 + camber*0.86, 1.225, u * 0.842),
          rotTG(2.338 + camber*0.68, 1.510, u * 0.798),
          rotTG(2.275 + camber*0.52, 1.775, u * (zRoof * 0.94)),
          rotTG(2.256 + camber*0.46, 1.838, u * (zRoof * 0.92))
        ]);
      }
      pushSmoothGrid(opaque,     tgLowBodyGrid, cPaintLower,   1, true, tgLowAO);
      pushSmoothGrid(opaque,     tgUpBodyGrid,  cPaintUpper,   1, true);
      pushSmoothGrid(transGlass, tgGlassGrid,   cGlassPrivacy, 2, true);
      // Black Ceramic Frit Top & Bottom Bands on Tailgate Glass
      for (let iz = 0; iz < 16; iz++) {
        pushQuad(upperArr, tgGlassGrid[iz][0], tgGlassGrid[iz][1], tgGlassGrid[iz+1][1], tgGlassGrid[iz+1][0], cWindowFrit, 1);
        pushQuad(upperArr, tgGlassGrid[iz][3], tgGlassGrid[iz][4], tgGlassGrid[iz+1][4], tgGlassGrid[iz+1][3], cWindowFrit, 1);
      }

      // 3D Sculpted Rear Roof Wing Spoiler + Gloss-Black D-Pillar Vertical Side Aero Blades + Wide LED 3rd Brake Light
      const spGridTop = [], spGridBot = [];
      for (let iz = 0; iz <= 12; iz++) {
        const u = (iz / 12) * 2 - 1;
        const z = u * (zRoof * 0.98);
        const cr = 0.022 * (1 - u * u);
        spGridTop.push([
          rotTG(2.225, 1.852 + cr, z),
          rotTG(2.310, 1.868 + cr, z * 0.98),
          rotTG(2.382, 1.860 + cr*0.8, z * 0.95)
        ]);
        spGridBot.push([
          rotTG(2.255, 1.836 + cr*0.5, z * 0.92),
          rotTG(2.330, 1.842 + cr*0.6, z * 0.94),
          rotTG(2.382, 1.856 + cr*0.8, z * 0.95)
        ]);
      }
      pushSmoothGrid(upperArr, spGridTop, cRoofXray, 1, false);
      pushSmoothGrid(upperArr, spGridBot, cBlackPillar, 1, true);
      pushQuad(opaque, rotTG(2.378, 1.844, -0.28), rotTG(2.378, 1.844, 0.28), rotTG(2.385, 1.858, 0.28), rotTG(2.385, 1.858, -0.28), cTaillight, 4);
      // Gloss-Black D-Pillar Side Aero Spoiler Fins framing Tailgate Glass
      for (const side of [-1, 1]) {
        pushQuad(upperArr,
          rotTG(2.416, 1.170, side*0.855), rotTG(2.438, 1.170, side*0.872),
          rotTG(2.355, 1.855, side*0.765), rotTG(2.256, 1.838, side*0.725), cBlackPillar, 1);
      }

      // Molded Interior Tailgate Upper & Side Plastic Window Frame (Step 6: "SÖKMEYİN!" tight-clip frame + waterproof boot)
      const tgTopTrim = [];
      for (let iz = 0; iz <= 10; iz++) {
        const u = (iz / 10) * 2 - 1;
        const c = 0.032 * (1 - u * u);
        tgTopTrim.push([
          rotTG(2.240 + c, 1.835, u * 0.73),
          rotTG(2.268 + c, 1.785, u * 0.74),
          rotTG(2.286 + c, 1.748, u * 0.74)
        ]);
      }
      pushThickShellGrid(opaque, tgTopTrim, 0.008, cDashUpper, cTrimInner, 0, 0, false);
      for (const side of [-1, 1]) {
        const tgSideTrim = [
          [rotTG(2.275, 1.76, side*0.74), rotTG(2.285, 1.76, side*0.80)],
          [rotTG(2.340, 1.48, side*0.79), rotTG(2.352, 1.48, side*0.85)],
          [rotTG(2.405, 1.17, side*0.84), rotTG(2.418, 1.17, side*0.90)]
        ];
        pushThickShellGrid(opaque, tgSideTrim, 0.008, cDashUpper, cTrimInner, 0, 0, side < 0);
      }
      const bootPts = [ [2.21, 1.842, 0.52], rotTG(2.232, 1.832, 0.52), rotTG(2.250, 1.805, 0.52) ];
      pushTube(opaque, bootPts, 0.014, cEPDM, 8, 0, 0.75);
      if (showClips && currentStep === 6) {
        for (const cz of [-0.46, -0.16, 0.16, 0.46]) {
          pushClipCalloutRing(opaque, rotTG(2.262, 1.795, cz), [-1, 0, 0], 0.018, cClipLocked, false);
        }
      }

      // Inner Tailgate 3D IQ.LIGHT LED Taillights + Bulli Chrome Continuity + Flush 3D Rear VW Emblem
      for (const side of [-1, 1]) {
        const zOutT = side * 0.902, zInT = side * 0.420;
        const xOutT = 2.432, xInT = 2.478;
        pushQuad(opaque, rotTG(xOutT, 0.952, zOutT), rotTG(xInT, 0.952, zInT), rotTG(xInT - 0.005, 1.042, zInT + side*0.02), rotTG(xOutT - 0.004, 1.046, zOutT - side*0.008), cTailHousing, 1);
        for (let b = 0; b < 3; b++) {
          const t0 = 0.06 + b * 0.30, t1 = t0 + 0.23;
          const za = zOutT + (zInT - zOutT) * t0, zb = zOutT + (zInT - zOutT) * t1;
          const xa = xOutT + (xInT - xOutT) * t0 + 0.003, xb = xOutT + (xInT - xOutT) * t1 + 0.003;
          pushQuad(opaque, rotTG(xa, 0.964, za), rotTG(xb, 0.964, zb), rotTG(xb - 0.002, 1.012, zb), rotTG(xa - 0.002, 1.012, za), cTaillight, 4);
        }
        pushQuad(opaque, rotTG(xOutT + 0.003, 1.018, side*0.86), rotTG(xInT + 0.003, 1.018, side*0.46), rotTG(xInT + 0.002, 1.034, side*0.46), rotTG(xOutT + 0.002, 1.034, side*0.86), cHeadlight, 4);
        pushQuad(opaque, rotTG(xOutT + 0.002, 0.942, zOutT), rotTG(xInT + 0.004, 0.942, 0), rotTG(xInT + 0.004, 0.953, 0), rotTG(xOutT + 0.002, 0.953, zOutT), cChrome, 3);
      }
      // Flush 3D Rear VW Emblem (Sleek circular disk + Chrome ring + V & W chevrons)
      for (let i = 0; i < 20; i++) {
        const a0 = (i / 20) * Math.PI * 2, a1 = ((i + 1) / 20) * Math.PI * 2;
        pushTri(opaque, rotTG(2.490, 1.045, 0.0), rotTG(2.490, 1.045 + Math.sin(a0)*0.048, Math.cos(a0)*0.048), rotTG(2.490, 1.045 + Math.sin(a1)*0.048, Math.cos(a1)*0.048), cGlossBlack, 1);
      }
      const vwRearRing = [];
      for (let i = 0; i <= 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        vwRearRing.push(rotTG(2.492, 1.045 + Math.sin(a)*0.048, Math.cos(a)*0.048));
      }
      pushTube(opaque, vwRearRing, 0.0048, cChrome, 6, 3);
      pushTube(opaque, [rotTG(2.494, 1.076, -0.020), rotTG(2.495, 1.038, 0.0), rotTG(2.494, 1.076, 0.020)], 0.0038, cChrome, 6, 3);
      pushTube(opaque, [rotTG(2.494, 1.055, -0.034), rotTG(2.495, 1.010, -0.014), rotTG(2.495, 1.036, 0.0), rotTG(2.495, 1.010, 0.014), rotTG(2.494, 1.055, 0.034)], 0.0038, cChrome, 6, 3);

      // Recessed Rear EU/TR License Plate + Sculpted Rear Wiper Arm & Blade + 5 Defroster Lines
      pushQuad(opaque, rotTG(2.473, 0.635, -0.245), rotTG(2.473, 0.635, 0.208), rotTG(2.475, 0.735, 0.208), rotTG(2.475, 0.735, -0.245), [0.97, 0.98, 1.00, 1.0], 0);
      pushQuad(opaque, rotTG(2.474, 0.635,  0.208), rotTG(2.474, 0.635, 0.245), rotTG(2.476, 0.735, 0.245), rotTG(2.476, 0.735,  0.208), [0.06, 0.28, 0.74, 1.0], 0);
      pushRoundedBox(opaque, ...rotTG(2.472, 1.192, 0.02), 0.015, 0.016, 0.022, 0.008, cGlossBlack, 1, 0);
      pushTube(opaque, [rotTG(2.470, 1.192, 0.02), rotTG(2.456, 1.210, 0.24), rotTG(2.438, 1.222, 0.46)], 0.0075, cGlossBlack, 6, 0);

      for (let dl = 0; dl < 5; dl++) {
        const v = 0.20 + dl * 0.165;
        const dy = (1 - v) * 1.17 + v * 1.83;
        const dx = (1 - v) * 2.41 + v * 2.256 + 0.034;
        const dz = (1 - v) * 0.79 + v * 0.69;
        pushTube(opaque, [rotTG(dx, dy, -dz), rotTG(dx + 0.012, dy, 0), rotTG(dx, dy, dz)], 0.0022, [0.85, 0.48, 0.16, 1.0], 4, 4);
      }
      // Fitcamx Cylindrical Rear Camera + Grey 3M VHB Adhesive Pad Centered Cleanly Between Defroster Lines 3 & 4!
      pushQuad(opaque, rotTG(2.322, 1.655, -0.038), rotTG(2.322, 1.655, 0.038), rotTG(2.314, 1.682, 0.038), rotTG(2.314, 1.682, -0.038), [0.56, 0.59, 0.63, 1.0], 0);
      pushTube(opaque, [rotTG(2.308, 1.668, -0.028), rotTG(2.298, 1.648, -0.028)], 0.006, cD1130, 6, 0);
      pushTube(opaque, [rotTG(2.308, 1.668,  0.028), rotTG(2.298, 1.648,  0.028)], 0.006, cD1130, 6, 0);
      pushTube(opaque, [rotTG(2.298, 1.648, -0.055), rotTG(2.298, 1.648, 0.055)], 0.022, cD1130, 14, 1);
      pushTube(opaque, [rotTG(2.314, 1.645, -0.012), rotTG(2.326, 1.643, -0.012)], 0.012, cChrome, 12, 3);

      // 5. PASSENGER SIDE (RHS, Z < 0) CURTAIN AIRBAG + 5 STEEL CANTRAIL BRACKETS + OEM HARNESS
      if (showAirbag) {
        const airbagSpine = smoothCurve([
          [-1.10, 1.38, -0.858], // Tucked cleanly inside Rear Split A2 Pillar!
          [-1.02, 1.735,-0.774],
          [-0.45, 1.758,-0.774],
          [ 0.35, 1.768,-0.774],
          [ 1.25, 1.778,-0.774],
          [ 2.04, 1.778,-0.774]
        ], 4);
        pushTube(opaque, airbagSpine, 0.023, cAirbagCloth, 12, 0);
        for (const bx of [-0.88, -0.28, 0.42, 1.12, 1.78]) {
          pushBox(opaque, bx - 0.022, 1.760, -0.790, bx + 0.022, 1.804, -0.766, cChrome, 3);
        }
        pushTube(opaque, [[1.42, 1.792, -0.772], [1.72, 1.794, -0.772]], 0.018, cAirbagRed, 10, 1);
        pushRoundedBox(opaque, 2.03, 1.765, -0.774, 0.050, 0.030, 0.024, 0.010, cAirbagRed, 1, 0);
        pushTube(transPry, airbagSpine, 0.036, [0.95, 0.18, 0.20, 0.26], 10, 4);
      }
      const oemHarness = smoothCurve([[-1.03, 1.810, -0.752], [0.35, 1.834, -0.752], [2.08, 1.840, -0.752]], 4);
      pushTube(opaque, oemHarness, 0.009, cGlossBlack, 8, 0);

      // =======================================================================
      // 6. THICK-WALLED PRY-TRIM ASSEMBLIES + EXACT 3D CLIPS + BLUE POM PRY TOOL
      // =======================================================================
      const pOff = pryOpen;

      // --- ASSEMBLY A (Step 2): 2-Piece Fitcamx / OEM HD2-D1130 Mirror & Sensor Shroud ---
      const isFcx = (activeScenarioId === 'fitcamx');
      const fcxStep = isFcx ? currentStep : 0;
      const fcxPry  = isFcx ? pOff : 0;
      const s2Slide = (fcxStep === 2 ? fcxPry : 0);
      const dX2 = s2Slide * (-0.052 * uWsUp[0] + 0.024 * uWsIn[0]);
      const dY2 = s2Slide * (-0.052 * uWsUp[1] + 0.024 * uWsIn[1]);
      const s2Col = fcxStep === 2 ? cPryActive : (fcxPry > 0.1 && fcxStep === 1 ? cPryIdle : cD1130);
      const s2Arr = s2Col[3] < 1 ? transPry : opaque;
      const s2Mat = s2Col[3] < 1 ? 2 : 0;

      // Piece A1: Small Detachable U-Shaped Mirror Stalk Collar (pops out first!)
      const colDX = s2Slide * 0.044, colDY = -s2Slide * 0.018;
      const uCollarGrid = [
        [[-1.258 + colDX, 1.652 + colDY, -0.046], [-1.216 + colDX, 1.646 + colDY, -0.036], [-1.202 + colDX, 1.644 + colDY, 0.0], [-1.216 + colDX, 1.646 + colDY, 0.036], [-1.258 + colDX, 1.652 + colDY, 0.046]],
        [[-1.208 + colDX, 1.720 + colDY, -0.052], [-1.176 + colDX, 1.714 + colDY, -0.038], [-1.164 + colDX, 1.712 + colDY, 0.0], [-1.176 + colDX, 1.714 + colDY, 0.038], [-1.208 + colDX, 1.720 + colDY, 0.052]],
        [[-1.156 + colDX, 1.790 + colDY, -0.058], [-1.132 + colDX, 1.786 + colDY, -0.040], [-1.122 + colDX, 1.784 + colDY, 0.0], [-1.132 + colDX, 1.786 + colDY, 0.040], [-1.156 + colDX, 1.790 + colDY, 0.058]]
      ];
      pushThickShellGrid(s2Arr, uCollarGrid, 0.0038, s2Col, cTrimInner, s2Mat, 0, false);
      for (const side of [-1, 1]) {
        pushOrientedBox(opaque, [-1.224 + colDX, 1.692 + colDY, side * 0.048], uWsUp, [0, 0, 1], uWsIn, 0.009, 0.0045, 0.006, cChrome, 3);
      }

      // Piece A2: Thick-Walled Molded Wide HD2-D1130 Main Housing + Side Louvers + 4K Lens Pod
      const d1130Y = [1.548, 1.628, 1.716, 1.804];
      const d1130Z = [0.148, 0.164, 0.174, 0.184];
      const d1130D = [0.028, 0.052, 0.054, 0.038];
      const d1130Grid = [];
      for (let iv = 0; iv < 4; iv++) {
        const yB = d1130Y[iv], zH = d1130Z[iv], dH = d1130D[iv];
        const row = [];
        for (let iu = 0; iu <= 6; iu++) {
          const u = (iu / 6) * 2 - 1;
          const z = u * zH;
          const inw = 0.010 + dH * Math.pow(1 - u * u, 0.75);
          row.push([wsSurfX(yB, z) + inw * uWsIn[0] + dX2, yB + inw * uWsIn[1] + dY2, z]);
        }
        d1130Grid.push(row);
      }
      pushThickShellGrid(s2Arr, d1130Grid, 0.0042, s2Col, cTrimInner, s2Mat, 0, false);
      for (const side of [-1, 1]) {
        for (let lv = 0; lv < 4; lv++) {
          const yLv = 1.612 + lv * 0.028, zLv = side * 0.136;
          const inwLv = 0.024;
          const lvPos = [wsSurfX(yLv, zLv) + inwLv * uWsIn[0] + dX2, yLv + inwLv * uWsIn[1] + dY2, zLv];
          pushOrientedBox(opaque, lvPos, uWsUp, [0, 0, 1], uWsIn, 0.003, 0.009, 0.003, cGlossBlack, 0, 0.22);
        }
      }
      const camPodCtr = [wsSurfX(1.580, -0.056) + 0.044 * uWsIn[0] + dX2, 1.580 + 0.044 * uWsIn[1] + dY2, -0.056];
      pushRoundedBox(s2Arr, camPodCtr[0], camPodCtr[1], camPodCtr[2], 0.028, 0.020, 0.032, 0.010, s2Col, s2Mat, 0.25);
      pushTube(opaque, [[camPodCtr[0] - 0.016, camPodCtr[1] - 0.002, -0.056], [camPodCtr[0] - 0.031, camPodCtr[1] - 0.002, -0.056]], 0.0135, cGlossBlack, 14, 3);
      pushTube(opaque, [[camPodCtr[0] - 0.029, camPodCtr[1] - 0.002, -0.056], [camPodCtr[0] - 0.032, camPodCtr[1] - 0.002, -0.056]], 0.0090, [0.16, 0.36, 0.68, 1.0], 14, 3);

      // 4 Molded ABS Side Snap-Tabs + 2 Forward 56-Deg Parallel Slide-Hooks on HD2-D1130!
      for (const side of [-1, 1]) {
        const zRail = side * 0.156;
        const railCtr = [wsSurfX(1.682, zRail) + 0.020 * uWsIn[0], 1.682 + 0.020 * uWsIn[1], zRail];
        for (const sOff of [-0.055, 0.055]) {
          const tabPos = add3(add3(railCtr, scale3(uWsUp, sOff)), [dX2, dY2, 0]);
          pushOrientedBox(opaque, tabPos, uWsUp, [0, 0, 1], uWsIn, 0.011, 0.005, 0.007, [0.92, 0.95, 0.99, 1.0], 3);
          if (isFcx && showClips && (fcxStep === 2 || (fcxStep === 1 && xray))) {
            pushClipCalloutRing(opaque, tabPos, [0, 0, side], 0.018, cClipActive, fcxStep === 2);
          }
        }
        const zHook = side * 0.086;
        const hookPos = [wsSurfX(1.572, zHook) + 0.022 * uWsIn[0] + dX2, 1.572 + 0.022 * uWsIn[1] + dY2, zHook];
        pushOrientedBox(opaque, hookPos, uWsUp, [0, 0, 1], uWsIn, 0.018, 0.008, 0.006, [0.95, 0.82, 0.30, 1.0], 3);
        if (showClips && fcxStep === 2) {
          pushClipCalloutRing(opaque, hookPos, uWsIn, 0.019, cClipActive, true);
        }
      }
      if (showClips && fcxStep === 2) {
        const pryTip = [wsSurfX(1.724, -0.158) + 0.016 + dX2*0.35, 1.724 + dY2*0.35, -0.162];
        pushBluePryTool3D(opaque, pryTip, [0.52, -0.44, -0.73], uWsUp, 'wedge');
      }

      // --- ASSEMBLY B (Step 3): Molded C-Section Passenger Rear Split A-Pillar Trim & 2-Stage Tether Clip ---
      const s3Shift = (fcxStep === 3 ? fcxPry * 0.056 : 0);
      const s3Col = fcxStep === 3 ? cPryActive : (fcxPry > 0.1 && fcxStep === 1 ? cPryIdle : cHeadliner);
      const s3Arr = s3Col[3] < 1 ? transPry : opaque;
      const s3Mat = s3Col[3] < 1 ? 2 : 0;

      const aPillarGrid = [
        [[-1.170, 1.180, -0.912], [-1.125, 1.180, -0.892], [-1.075, 1.180, -0.908]],
        [[-1.120, 1.475, -0.852 + s3Shift*0.36], [-1.072, 1.475, -0.830 + s3Shift*0.36], [-1.028, 1.475, -0.848 + s3Shift*0.36]],
        [[-1.064, 1.768 - s3Shift*0.20, -0.778 + s3Shift], [-1.018, 1.772 - s3Shift*0.20, -0.754 + s3Shift], [-0.978, 1.776 - s3Shift*0.20, -0.772 + s3Shift]]
      ];
      pushThickShellGrid(s3Arr, aPillarGrid, 0.005, s3Col, cTrimInner, s3Mat, 0, false);
      pushOrientedBox(opaque, [-1.092, 1.33, -0.862 + s3Shift*0.20], [0.98, 0.18, 0], [-0.18, 0.98, 0], [0,0,1], 0.022, 0.032, 0.003, cSatinBlack, 0, 0.55);

      // 1. TOP CLIP (Y = 1.735): Active VW 2-Stage Metal Curtain-Airbag Tether Clip!
      const aTopSlot = [-1.022, 1.742, -0.806];
      const aTopBoss = [-1.022, 1.736 - s3Shift*0.18, -0.756 + s3Shift];
      pushVWTetherClip2Stage(opaque, aTopSlot, aTopBoss, [0, 0.08, -1], [-0.18, 0.98, 0]);
      // 2. MIDDLE CLIP (Y = 1.475): Standard VW Spring-Steel V-Clip (Stays Seated — Do Not Unclip!)
      pushVWMetalVClip(opaque, [-1.074, 1.475, -0.868], [-1.074, 1.475, -0.836 + s3Shift*0.36], [0, 0, -1], [1, 0, 0]);
      // 3. BOTTOM DASHBOARD LOCKING TONGUES
      pushOrientedBox(opaque, [-1.142, 1.168, -0.898], [1,0,0], [0,1,0], [0,0,1], 0.008, 0.022, 0.005, cSatinBlack, 0);
      pushOrientedBox(opaque, [-1.098, 1.168, -0.898], [1,0,0], [0,1,0], [0,0,1], 0.008, 0.022, 0.005, cSatinBlack, 0);

      if (showClips && (fcxStep === 3 || fcxStep === 1)) {
        pushClipCalloutRing(opaque, lerp3(aTopSlot, aTopBoss, 0.5), [0.3, 0, 0.95], 0.023, cClipActive, true);
        if (fcxStep === 3) {
          pushClipCalloutRing(opaque, [-1.074, 1.475, -0.848 + s3Shift*0.3], [0.3, 0, 0.95], 0.018, cClipLocked, false);
          pushBluePryTool3D(opaque, [-0.990, 1.748, -0.785 + s3Shift*0.45], [0.68, -0.36, 0.64], [0.18, 0.96, 0.20], 'fork');
        }
      }

      // --- ASSEMBLY C (Step 4): Extruded Pinch-Weld EPDM Door Weatherstrip + 3D Interior Upper B-Pillar Trim ---
      const s4Drop = (fcxStep === 4 ? fcxPry * 0.042 : (fcxStep === 3 ? fcxPry * 0.030 : 0));
      const s4Col  = (fcxStep === 4 || fcxStep === 3) ? cPryActive : (fcxPry > 0.1 && fcxStep === 1 ? cPryIdle : cEPDM);
      const s4Arr  = s4Col[3] < 1 ? transPry : opaque;
      const s4Mat  = s4Col[3] < 1 ? 2 : 0;

      const sealWaypoints = smoothCurve([
        [-1.01, 1.744 - (fcxStep === 3 ? s4Drop*1.1 : s4Drop*0.85), -0.802],
        [-0.55, 1.758 - (fcxStep === 4 ? s4Drop*1.15 : 0), -0.802],
        [-0.11, 1.768 - (fcxStep === 4 ? s4Drop*0.35 : 0), -0.802],
        [ 0.45, 1.772 - (fcxStep === 4 ? s4Drop*1.15 : 0), -0.802],
        [ 1.15, 1.778 - (fcxStep === 4 ? s4Drop*0.95 : 0), -0.802],
        [ 2.00, 1.778, -0.802]
      ], 4);
      pushTube(s4Arr, sealWaypoints, 0.0120, s4Col, 8, s4Mat);
      const sealLipPts = sealWaypoints.map(p => [p[0], p[1] + 0.008, p[2] + 0.012]);
      pushTube(opaque, sealLipPts, 0.0048, cEPDM, 6, 0);

      // 3D Interior Upper B-Pillar Trim (Driver & Passenger) + Passenger Upper Flexible Overlap Lip!
      for (const side of [-1, 1]) {
        const isRHS = (side < 0);
        const bFlex = (isRHS && fcxStep === 4) ? fcxPry * 0.022 : 0.0;
        const bCol  = (isRHS && fcxStep === 4) ? cPryActive : cHeadliner;
        const bArr  = (bCol[3] < 1) ? transPry : opaque;
        const bMat  = (bCol[3] < 1) ? 2 : 0;
        const bGrid = [
          [[-0.168, 1.135, side*0.862], [-0.105, 1.135, side*0.844], [-0.042, 1.135, side*0.862]],
          [[-0.164, 1.520, side*0.832], [-0.105, 1.520, side*0.814], [-0.046, 1.520, side*0.832]],
          [[-0.160, 1.730, side*0.798 - side*bFlex*0.35], [-0.105, 1.730, side*0.784 - side*bFlex*0.35], [-0.050, 1.730, side*0.798 - side*bFlex*0.35]],
          [[-0.158, 1.774, side*0.786 - side*bFlex],      [-0.105, 1.776, side*0.772 - side*bFlex],      [-0.052, 1.774, side*0.786 - side*bFlex]]
        ];
        pushThickShellGrid(bArr, bGrid, 0.0055, bCol, cTrimInner, bMat, 0, side > 0);
        pushRoundedBox(opaque, -0.105, 1.46, side*0.808, 0.026, 0.055, 0.008, 0.005, cSatinBlack, 0);
        pushTube(opaque, [[-0.125, 1.44, side*0.802], [-0.085, 1.44, side*0.802]], 0.0045, cChrome, 6, 3);
        pushQuad(opaque, [-0.122, 0.65, side*0.828], [-0.088, 0.65, side*0.828], [-0.088, 1.44, side*0.804], [-0.122, 1.44, side*0.804], [0.13, 0.14, 0.17, 1.0], 0);
      }
      pushVWMetalVClip(opaque, [-0.105, 1.615, -0.826], [-0.105, 1.615, -0.798], [0, 0, -1], [1, 0, 0]);
      if (showClips && (fcxStep === 4 || fcxStep === 1)) {
        pushClipCalloutRing(opaque, [-0.105, 1.770, -0.775 + (fcxStep === 4 ? fcxPry*0.016 : 0)], [0, 0, 1], 0.022, cClipActive, true);
        if (fcxStep === 4) {
          pushClipCalloutRing(opaque, [-0.105, 1.615, -0.808], [0, 0, 1], 0.019, cClipLocked, false);
          pushBluePryTool3D(opaque, [-0.105, 1.770, -0.776 + fcxPry*0.016], [0.18, -0.32, 0.93], [1, 0, 0], 'wedge');
        }
      }

      // --- ASSEMBLY D (Step 5): Molded Rear Transverse Headliner Strip + 4x Spring-Steel VW V-Clips ---
      const s5Drop = (fcxStep === 5 ? fcxPry * 0.064 : 0);
      const s5Col  = fcxStep === 5 ? cPryActive : (fcxPry > 0.1 && fcxStep === 1 ? cPryIdle : cHeadliner);
      const s5Arr  = s5Col[3] < 1 ? transPry : opaque;
      const s5Mat  = s5Col[3] < 1 ? 2 : 0;

      const rearTrimGrid = [];
      for (let iz = 0; iz <= 12; iz++) {
        const u = (iz / 12) * 2 - 1;
        const arch = 0.018 * (1 - u * u);
        rearTrimGrid.push([
          [2.035, 1.808 + arch - s5Drop * 0.72, u * 0.755],
          [2.125, 1.820 + arch - s5Drop * 1.00, u * 0.755],
          [2.212, 1.830 + arch - s5Drop * 0.88, u * 0.755]
        ]);
      }
      pushThickShellGrid(s5Arr, rearTrimGrid, 0.0055, s5Col, cTrimInner, s5Mat, 0, true);

      const rearSealPts = [];
      for (let iz = 0; iz <= 12; iz++) {
        const u = (iz / 12) * 2 - 1;
        const z = u * 0.73;
        const arch = 0.018 * (1 - u * u);
        const centerPeel = (fcxStep === 5 ? fcxPry * 0.036 * Math.max(0, 1 - u * u * 1.4) : 0);
        rearSealPts.push([2.218, 1.828 + arch - centerPeel, z]);
      }
      pushTube(opaque, rearSealPts, 0.0105, cEPDM, 8, 0);

      // 4 Authentic VW Spring-Steel V-Clips on Molded Clip Towers + Stamped Roof Slots (Z = -0.56, -0.19, +0.19, +0.56)
      for (const cz of [-0.56, -0.19, 0.19, 0.56]) {
        const u = cz / 0.755;
        const arch = 0.018 * (1 - u * u);
        const slotP = [2.128, 1.856 + arch, cz];
        const bossP = [2.128, 1.818 + arch - s5Drop, cz];
        pushVWMetalVClip(opaque, slotP, bossP, [0, 1, 0], [0, 0, 1]);
        if (showClips && (fcxStep === 5 || fcxStep === 1)) {
          pushClipCalloutRing(opaque, lerp3(slotP, bossP, 0.52), [-1, 0, 0], 0.022, cClipActive, fcxStep === 5);
        }
      }
      if (showClips && fcxStep === 5) {
        const uTool = -0.520 / 0.755;
        const yTool = 1.820 + 0.018 * (1 - uTool * uTool) - s5Drop * 0.65;
        pushBluePryTool3D(opaque, [2.132, yTool + 0.014, -0.520], [-0.76, -0.58, 0.28], [0, 0, 1], 'fork');
      }

      if (isFcx) {
      // 7. SMOOTH SPLINE 5.5 m NEON-GREEN ROOF-TOP CABLE (100% PASSENGER SIDE CANTRAIL Z < 0!)
      const rearCamPlug = rotTG(2.298, 1.648, -0.055);
      const slackA = [2.195 + tailgateOpen * 0.05, 1.755 - tailgateOpen * 0.02, -0.02];
      const slackB = [2.240 + tailgateOpen * 0.11, 1.675 + tailgateOpen * 0.04, -0.045];

      const cableWaypoints = smoothCurve([
        [-1.16, 1.762, -0.055],
        [-1.12, 1.786, -0.16],
        [-1.10, 1.786, -0.46],
        [-1.06, 1.784, -0.715],
        [-1.00, 1.798, -0.748],
        [-0.45, 1.824, -0.748],
        [ 0.35, 1.834, -0.748],
        [ 1.25, 1.842, -0.748],
        [ 2.04, 1.828, -0.738],
        [ 2.12, 1.820, -0.52],
        [ 2.15, 1.818, -0.16],
        [ 2.165, 1.814, 0.00],
        slackA,
        slackB,
        rearCamPlug
      ], 4);
      pushTube(opaque, cableWaypoints, 0.0120, cCable, 10, 4);

      // Neat 45 cm Figure-8 Cloth-Taped Spare Cable Coil Seated on Rear Acoustic Fleece Pocket (Z = -0.24)
      const coilPts = [];
      for (let i = 0; i <= 28; i++) {
        const a = (i / 28) * Math.PI * 2;
        coilPts.push([2.125 + Math.sin(a)*0.052, 1.832 + Math.cos(a*2)*0.003, -0.24 + Math.sin(a*2)*0.026]);
      }
      pushTube(opaque, coilPts, 0.0095, cCable, 8, 4);
      // Tesa anti-rattle fleece tape wraps around figure-8 waist & ends
      pushBox(opaque, 2.114, 1.820, -0.256, 2.136, 1.845, -0.224, cGlossBlack, 0);
      pushBox(opaque, 2.072, 1.822, -0.254, 2.088, 1.844, -0.226, cGlossBlack, 0);
      pushBox(opaque, 2.164, 1.822, -0.254, 2.180, 1.844, -0.226, cGlossBlack, 0);

      // Subtle 3D Target Beacon Sphere at Active Step Focus Point (hidden in close macro clip mode so view is unobstructed)
      } // end if (isFcx)


      // =====================================================================
      // SCENARIO LAYER 2: RGBIC AMBIENT LIGHT RETROFIT (6 ZONES + HALO GLOW)
      // =====================================================================
      if (activeScenarioId === 'ambient-light') {
        const cGlow = ambColor;
        const cHalo = [ambColor[0], ambColor[1], ambColor[2], 0.28];
        const cFoot = [ambColor[0], ambColor[1], ambColor[2], 0.34];

        // Zone 1: Driver Left Dash SC Fuse-Box Tap (Micro2 15A ACC) & Master Controller
        pushBox(opaque, -1.168, 0.68, 0.825, -1.095, 0.80, 0.875, [0.16, 0.18, 0.22, 1.0], 0, 0.85);
        pushBox(opaque, -1.148, 0.725, 0.812, -1.118, 0.765, 0.832, [0.98, 0.46, 0.08, 1.0], 0); // Orange Fuse-Tap
        pushRoundedBox(opaque, -1.132, 0.815, 0.795, 0.032, 0.022, 0.018, 0.006, cGlossBlack, 1, 0, 0.92); // BT Master Box
        pushTube(opaque, [[-1.132, 0.75, 0.818], [-1.132, 0.82, 0.805], [-1.142, 0.938, 0.825]], 0.0055, [0.95, 0.38, 0.10, 1.0], 6, 0);
        if (showClips && currentStep === 1) {
          pushClipCalloutRing(opaque, [-1.132, 0.745, 0.822], [0, 0, -1], 0.028, cClipActive, true);
          pushBluePryTool3D(opaque, [-1.145, 0.785, 0.885], [0.22, -0.25, 0.94], [1, 0, 0], 'wedge');
        }

        // Zone 2: 110 cm Curved Dashboard Digital Cockpit Acrylic Optical Blade
        const dashStripPts = [];
        for (let i = 0; i <= 16; i++) {
          const u = (i / 16) * 2 - 1;
          const z = u * 0.845;
          const xCurve = -1.174 + 0.028 * (u * u);
          dashStripPts.push([xCurve, 0.948, z]);
        }
        pushTube(opaque, dashStripPts, 0.0052, cGlow, 8, 4);
        pushTube(transPry, dashStripPts, 0.0155, cHalo, 8, 4);
        if (showClips && currentStep === 2) {
          pushBluePryTool3D(opaque, [-1.164, 0.948, -0.24], [0.76, 0.22, -0.61], [0, 0, 1], 'wedge');
        }

        // Zone 3: Left & Right Front Hinged Door Strips + Wireless RF Sub-Controllers (moves with xformFD!)
        for (const side of [-1, 1]) {
          const fdPts = [
            xformFD([-1.032, 0.944, side * 0.876], side),
            xformFD([-0.600, 0.944, side * 0.876], side),
            xformFD([-0.168, 0.944, side * 0.876], side)
          ];
          pushTube(opaque, fdPts, 0.0048, cGlow, 8, 4);
          pushTube(transPry, fdPts, 0.0140, cHalo, 8, 4);
          // Lower bottle-pocket ambient accent
          const pktPts = [
            xformFD([-0.94, 0.495, side * 0.858], side),
            xformFD([-0.50, 0.495, side * 0.858], side)
          ];
          pushTube(opaque, pktPts, 0.0038, cGlow, 6, 4);
          // Mini wireless RF sub-controller inside door card
          const rfCtr = xformFD([-0.82, 0.62, side * 0.872], side);
          pushOrientedBox(opaque, rfCtr, rotFDDir([1,0,0], side), [0,1,0], rotFDDir([0,0,1], side), 0.024, 0.018, 0.008, [0.95, 0.45, 0.10, 1.0], 0);
          if (showClips && currentStep === 3 && side < 0) {
            pushClipCalloutRing(opaque, rfCtr, rotFDDir([0, 0, -side], side), 0.028, cClipActive, true);
          }
        }

        // Zone 4: Left & Right Sliding Door Strips (moves with xformSD!) + Entry Step-Well COB + Brass Pogo-Pin
        for (const side of [-1, 1]) {
          const sdPts = [
            xformSD([-0.06, 0.934, side * 0.876], side),
            xformSD([ 0.54, 0.934, side * 0.876], side),
            xformSD([ 1.14, 0.934, side * 0.876], side)
          ];
          pushTube(opaque, sdPts, 0.0048, cGlow, 8, 4);
          pushTube(transPry, sdPts, 0.0140, cHalo, 8, 4);
          // Illuminated Entry Step-Well COB Strip
          const sillPts = [[0.08, 0.323, side * 0.884], [0.96, 0.323, side * 0.884]];
          pushTube(opaque, sillPts, 0.0052, cGlow, 8, 4);
          pushTube(transPry, sillPts, 0.0160, cHalo, 8, 4);
          // B-Pillar 2-Pin Spring Brass Pogo-Contact Pad
          const pogoPos = [-0.058, 0.72, side * 0.914];
          pushBox(opaque, pogoPos[0]-0.012, pogoPos[1]-0.022, pogoPos[2]-0.006, pogoPos[0]+0.012, pogoPos[1]+0.022, pogoPos[2]+0.006, [0.94, 0.78, 0.24, 1.0], 3);
          if (showClips && currentStep === 4 && side < 0) {
            pushClipCalloutRing(opaque, [0.48, 0.325, -0.884], [0, 1, 0], 0.032, cClipActive, true);
            pushClipCalloutRing(opaque, pogoPos, [0, 0, 1], 0.026, cClipActive, false);
          }
        }

        // Zone 5: Dual Panoramic Glass Roof (ZV8) Perimeter Fiber-Optic Halo Loops
        for (const [bx0, bx1] of [[-0.78, 0.34], [0.50, 1.78]]) {
          const bz = 0.528;
          const haloLoop = smoothCurve([
            [bx0, roofCrownY(bx0, -bz) - 0.036, -bz],
            [(bx0+bx1)*0.5, roofCrownY((bx0+bx1)*0.5, -bz) - 0.036, -bz],
            [bx1, roofCrownY(bx1, -bz) - 0.036, -bz],
            [bx1, roofCrownY(bx1,  0.0) - 0.036,  0.0],
            [bx1, roofCrownY(bx1,  bz) - 0.036,  bz],
            [(bx0+bx1)*0.5, roofCrownY((bx0+bx1)*0.5,  bz) - 0.036,  bz],
            [bx0, roofCrownY(bx0,  bz) - 0.036,  bz],
            [bx0, roofCrownY(bx0,  0.0) - 0.036,  0.0],
            [bx0, roofCrownY(bx0, -bz) - 0.036, -bz]
          ], 3);
          pushTube(opaque, haloLoop, 0.0052, cGlow, 8, 4);
          pushTube(transPry, haloLoop, 0.0165, cHalo, 8, 4);
        }

        // Zone 6: 4x Front & 2nd-Row Under-Seat Footwell Glow Modules
        for (const fx of [-1.02, -0.46]) {
          for (const side of [-1, 1]) {
            const fz = side * 0.49;
            pushTube(opaque, [[fx, 0.365, fz - 0.09], [fx, 0.365, fz + 0.09]], 0.0050, cGlow, 6, 4);
            pushQuad(transPry,
              [fx - 0.16, 0.333, fz - 0.16], [fx + 0.16, 0.333, fz - 0.16],
              [fx + 0.16, 0.333, fz + 0.16], [fx - 0.16, 0.333, fz + 0.16],
              cFoot, 4);
          }
        }
      }

      // =====================================================================
      // SCENARIO LAYER 3: IN-CAR CAMPER BED (OEM 4-FOLD ALUMINUM SLATTED LADDER
      // "GUTE-NACHT-PAKET LATTENROST" OR MULTIFLEX BOARD), KITCHEN & SHADES
      // =====================================================================
      if (activeScenarioId === 'camper-bed') {
        const uB = bedUnfold;
        const cAluAnodized = [0.80, 0.83, 0.88, 1.0];
        const cAluSlat     = [0.84, 0.87, 0.91, 1.0];
        const cPolyHinge   = [0.16, 0.18, 0.22, 1.0];

        if (bedFrameMode === 'alu_slat') {
          // 1A. OEM VW T7 "Gute-Nacht-Paket" / New California 4-Section Folding Aluminum Slatted Bed Frame
          // Side-wall factory body mounting bolts (Karosseriebolzen) & machined aluminum receiver collars
          for (const side of [-1, 1]) {
            for (const bx of [1.74, 2.09]) {
              pushTube(opaque, [[bx, 0.678, side * 0.685], [bx, 0.678, side * 0.620]], 0.011, cChrome, 8, 3);
              pushRoundedBox(opaque, bx, 0.678, side * 0.642, 0.018, 0.020, 0.014, 0.006, cAluAnodized, 3);
              if (showClips && currentStep === 2 && side < 0) {
                pushClipCalloutRing(opaque, [bx, 0.678, side * 0.642], [0, 0, 1], 0.032, cClipActive, bx < 1.9);
              }
            }
            // Rear floor rail anchor legs supporting under-bed kitchen drawer slides
            const zLeg = side * 0.640;
            pushBox(opaque, 1.70, 0.336, zLeg - 0.018, 2.13, 0.352, zLeg + 0.018, cSatinBlack, 0, 0.85);
            pushBox(opaque, 1.71, 0.350, zLeg - 0.014, 1.74, 0.672, zLeg + 0.014, cAluAnodized, 3, 0.92);
            pushBox(opaque, 2.08, 0.350, zLeg - 0.014, 2.11, 0.672, zLeg + 0.014, cAluAnodized, 3, 0.92);
          }

          // Continuous 4-Bar Accordion Aluminum Ladder Chain:
          // uB = 0 -> Upright folded silver aluminum ladder behind 3rd-row seats (y = 0.68..1.16 m)
          // uB = 1 -> Flat horizontal 191 x 126 cm breathable aluminum slatted bed frame (x = 2.15 -> 0.24 m)
          const foldT = 1.0 - uB;
          const L0 = 0.47, Lseg = 0.48;
          const a1 =  foldT * (Math.PI * 0.482); // +86.8° upright when folded -> 0° flat when open
          const a2 = -foldT * (Math.PI * 0.474); // -85.3° accordion down when folded -> 0° flat
          const a3 =  foldT * (Math.PI * 0.482); // +86.8° accordion up when folded -> 0° flat

          const H0 = [2.15, 0.684];
          const H1 = [H0[0] - L0, 0.684];
          const H2 = [H1[0] - Lseg * Math.cos(a1), H1[1] + Lseg * Math.sin(a1)];
          const H3 = [H2[0] - Lseg * Math.cos(a2), H2[1] + Lseg * Math.sin(a2)];
          const H4 = [H3[0] - Lseg * Math.cos(a3), H3[1] + Lseg * Math.sin(a3)];
          const hinges = [H0, H1, H2, H3, H4];

          for (let pIdx = 0; pIdx < 4; pIdx++) {
            const pA = hinges[pIdx], pB = hinges[pIdx + 1];
            const dx = pB[0] - pA[0], dy = pB[1] - pA[1];
            const segLen = Math.hypot(dx, dy) || 0.48;
            const axX = [dx / segLen, dy / segLen, 0];
            const axY = [axX[1], -axX[0], 0];
            const axZ = [0, 0, 1];
            const midX = (pA[0] + pB[0]) * 0.5, midY = (pA[1] + pB[1]) * 0.5;

            // Left & Right Extruded Anodized Aluminum Box-Beam Side Rails (Ladder Stringers)
            for (const side of [-1, 1]) {
              pushOrientedBox(opaque, [midX, midY, side * 0.624], axX, axY, axZ, segLen * 0.495, 0.015, 0.016, cAluAnodized, 3, 0.96);
            }
            // 5 Transverse Anodized Aluminum Slats (Ladder Rungs — "Aluminium-Lattenrost") per Panel (20 total!)
            for (let rIdx = 0; rIdx < 5; rIdx++) {
              const tR = 0.11 + (rIdx / 4) * 0.78;
              const rx = pA[0] + dx * tR, ry = pA[1] + dy * tR;
              pushOrientedBox(opaque, [rx, ry, 0.0], axX, axY, axZ, 0.023, 0.0075, 0.608, cAluSlat, 3, 0.98);
              for (const side of [-1, 1]) {
                pushOrientedBox(opaque, [rx, ry, side * 0.608], axX, axY, axZ, 0.025, 0.0095, 0.010, cPolyHinge, 0, 0.85);
              }
            }
          }

          // Polyamide Accordion Hinge Knuckles at H1, H2, H3
          for (const hPt of [H1, H2, H3]) {
            for (const side of [-1, 1]) {
              pushRoundedBox(opaque, hPt[0], hPt[1], side * 0.624, 0.020, 0.020, 0.020, 0.007, cPolyHinge, 0);
              pushTube(opaque, [[hPt[0], hPt[1], side * 0.600], [hPt[0], hPt[1], side * 0.648]], 0.0055, cChrome, 6, 3);
            }
          }

          // Folding Telescopic Front & Middle Aluminum Support Legs (Swing down onto Floor Rails as bed unfolds!)
          const legDeploy = Math.max(0, Math.min(1, (uB - 0.15) / 0.85));
          const legLen = 0.344;
          for (const [anchorPt, baseAng] of [[H4, a3], [H2, a1]]) {
            // When folded (legDeploy=0), leg tucks parallel to panel; when open (legDeploy=1), leg stands vertical (-90°)
            const wAng = baseAng * (1 - legDeploy) - (Math.PI * 0.5) * legDeploy;
            const tipX = anchorPt[0] + Math.cos(wAng) * legLen;
            const tipY = Math.max(0.336, anchorPt[1] + Math.sin(wAng) * legLen);
            for (const side of [-1, 1]) {
              const zL = side * 0.605;
              pushTube(opaque, [[anchorPt[0] + 0.02, anchorPt[1] - 0.008, zL], [tipX + 0.02, tipY, zL]], 0.0115, cAluAnodized, 8, 3);
              pushRoundedBox(opaque, tipX + 0.02, tipY + 0.008, zL, 0.018, 0.008, 0.018, 0.004, cPolyHinge, 0);
            }
          }
        } else {
          // 1B. Classic Rail-Locked Rear Multiflex Birch-Ply Support Frame (x = 1.66..2.17 m, level at y = 0.688 m)
          for (const side of [-1, 1]) {
            const zLeg = side * 0.640;
            pushBox(opaque, 1.68, 0.336, zLeg - 0.022, 2.15, 0.354, zLeg + 0.022, cSatinBlack, 0, 0.85);
            for (const txBolt of [1.72, 2.11]) {
              pushRoundedBox(opaque, txBolt, 0.362, zLeg, 0.016, 0.010, 0.016, 0.006, [0.90, 0.22, 0.18, 1.0], 0);
              pushTube(opaque, [[txBolt, 0.335, zLeg], [txBolt, 0.368, zLeg]], 0.005, cChrome, 6, 3);
              if (showClips && currentStep === 2 && side < 0) {
                pushClipCalloutRing(opaque, [txBolt, 0.360, zLeg], [0, 1, 0], 0.028, cClipActive, txBolt < 1.9);
              }
            }
            pushBox(opaque, 1.70, 0.352, zLeg - 0.016, 1.74, 0.674, zLeg + 0.016, cSatinBlack, 0, 0.88);
            pushBox(opaque, 2.09, 0.352, zLeg - 0.016, 2.13, 0.674, zLeg + 0.016, cSatinBlack, 0, 0.88);
            pushBox(opaque, 1.68, 0.656, zLeg - 0.018, 2.15, 0.676, zLeg + 0.018, cSatinBlack, 0, 0.90);
          }
          pushRoundedBox(opaque, 1.915, 0.684, 0.0, 0.258, 0.011, 0.658, 0.008, [0.19, 0.22, 0.26, 1.0], 0, 0, 0.95);
          pushBox(opaque, 2.168, 0.675, -0.648, 2.178, 0.696, 0.648, cChrome, 3);
        }

        // 2. Animated 3-Section Accordion Visco-Foam Camper Mattress (Toggleable via mattressOn to inspect bare aluminum slats!)
        if (mattressOn) {
          const cMattress = [0.30, 0.35, 0.42, 1.0];
          const cPiping   = [0.18, 0.22, 0.27, 1.0];
          const stackX = (bedFrameMode === 'alu_slat') ? 1.915 : 1.875;
          const stackHalfX = (bedFrameMode === 'alu_slat') ? (0.215 * (1 - uB) + 0.312 * uB) : 0.312;
          const m1Pos = [stackX*(1 - uB) + 1.875*uB, 0.736, 0.0];
          const m2Pos = [stackX*(1 - uB) + 1.245*uB, 0.812*(1 - uB) + 0.736*uB + Math.sin(uB * Math.PI)*0.085, 0.0];
          const m3Pos = [stackX*(1 - uB) + 0.615*uB, 0.888*(1 - uB) + 0.736*uB + Math.sin(uB * Math.PI)*0.145, 0.0];

          for (const mp of [m1Pos, m2Pos, m3Pos]) {
            pushRoundedBox(opaque, mp[0], mp[1], mp[2], stackHalfX, 0.038, 0.642, 0.018, cMattress, 0, 0, 0.97);
            for (const qx of [-0.12, 0.0, 0.12]) {
              pushBox(opaque, mp[0] + qx - 0.004, mp[1] + 0.037, -0.61, mp[0] + qx + 0.004, mp[1] + 0.040, 0.61, cPiping, 0, 0.72);
            }
          }
          if (uB > 0.55) {
            const pScale = (uB - 0.55) / 0.45;
            for (const pz of [-0.31, 0.31]) {
              pushRoundedBox(opaque, 1.965, 0.796, pz, 0.135 * pScale, 0.042 * pScale, 0.235 * pScale, 0.028 * pScale, [0.90, 0.88, 0.83, 1.0], 0, 0.05, 0.98);
            }
            pushRoundedBox(opaque, 0.475, 0.782, 0.0, 0.145 * pScale, 0.022 * pScale, 0.605 * pScale, 0.014 * pScale, [0.13, 0.36, 0.52, 1.0], 0, 0, 0.94);
          }
        }

        // 3. Slide-Out Under-Bed Rear Camper Kitchen, Stove, Water Canister & Eurobox Drawer
        const dP = drawerPull * 0.66;
        for (const side of [-1, 1]) {
          pushBox(opaque, 1.69, 0.366, side * 0.608, 2.15, 0.396, side * 0.594, cSatinBlack, 0, 0.80);
          pushBox(opaque, 1.72 + dP * 0.5, 0.372, side * 0.596, 2.16 + dP, 0.390, side * 0.584, cChrome, 3);
        }
        pushRoundedBox(opaque, 1.92 + dP, 0.380, 0.0, 0.252, 0.024, 0.578, 0.008, [0.22, 0.25, 0.30, 1.0], 0, 0, 0.90);
        pushTube(opaque, [[2.185 + dP, 0.386, -0.22], [2.185 + dP, 0.386, 0.22]], 0.0075, cChrome, 8, 3);
        pushBox(opaque, 2.172 + dP, 0.376, -0.28, 2.192 + dP, 0.398, -0.24, [0.96, 0.48, 0.10, 1.0], 0);

        pushRoundedBox(opaque, 1.97 + dP, 0.422, 0.28, 0.165, 0.024, 0.215, 0.008, [0.76, 0.80, 0.85, 1.0], 3, 0, 0.96);
        for (const bz of [0.18, 0.38]) {
          const grateRing = [], flameRing = [];
          for (let i = 0; i <= 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            grateRing.push([1.97 + dP + Math.cos(a)*0.062, 0.448, bz + Math.sin(a)*0.062]);
            flameRing.push([1.97 + dP + Math.cos(a)*0.038, 0.450, bz + Math.sin(a)*0.038]);
          }
          pushTube(opaque, grateRing, 0.0035, cSatinBlack, 6, 0);
          if (drawerPull > 0.35) {
            pushTube(opaque, flameRing, 0.0040, [0.12, 0.68, 1.00, 1.0], 6, 4);
          }
        }
        pushRoundedBox(opaque, 1.83 + dP, 0.472, -0.08, 0.145, 0.072, 0.135, 0.008, [0.46, 0.50, 0.56, 1.0], 0, 0, 0.92);
        pushBox(opaque, 1.83 + dP - 0.15, 0.530, -0.14, 1.83 + dP + 0.15, 0.548, -0.02, [0.28, 0.31, 0.36, 1.0], 0);
        pushRoundedBox(opaque, 2.02 + dP, 0.492, -0.39, 0.135, 0.092, 0.115, 0.018, [0.16, 0.50, 0.80, 1.0], 1, 0, 0.95);
        pushBox(opaque, 1.98 + dP, 0.584, -0.41, 2.06 + dP, 0.602, -0.37, [0.12, 0.38, 0.64, 1.0], 0);
        pushTube(opaque, [[2.155 + dP, 0.435, -0.39], [2.198 + dP, 0.435, -0.39], [2.198 + dP, 0.412, -0.39]], 0.008, [0.08, 0.28, 0.56, 1.0], 8, 0);

        // 4. 8-Piece Tailored 7-Layer Thermal Blackout Window Mats + Front Door Ventilation Grilles
        if (shadesOn) {
          const cShadeSilver = [0.76, 0.80, 0.85, 1.0];
          const cShadeQuilt  = [0.16, 0.18, 0.22, 1.0];
          const wsShade = [];
          for (let iu = 0; iu <= 6; iu++) {
            const v = 0.04 + (iu / 6) * 0.92;
            const row = [];
            for (let iz = 0; iz <= 10; iz++) {
              const u = ((iz / 10) * 2 - 1) * 0.95;
              const zMax = (1 - v) * (0.932 * 0.95) + v * (0.785 * 0.95);
              const z = u * zMax;
              const y = (1 - v) * 1.170 + v * 1.828;
              row.push([wsSurfX(y, z) + 0.012, y, z]);
            }
            wsShade.push(row);
          }
          pushSmoothGrid(opaque, wsShade, cShadeSilver, 3, true);
          pushSmoothGrid(opaque, wsShade, cShadeQuilt, 0, false);

          for (const side of [-1, 1]) {
            const zS = side * 0.888;
            const fdMatA = xformFD([-1.04, 1.18, zS], side), fdMatB = xformFD([-0.15, 1.18, zS], side);
            const fdMatC = xformFD([-0.15, 1.62, side*0.795], side), fdMatD = xformFD([-0.98, 1.62, side*0.795], side);
            pushQuad(opaque, fdMatA, fdMatB, fdMatC, fdMatD, cShadeQuilt, 0, 0.90);
            pushQuad(opaque, fdMatB, fdMatA, fdMatD, fdMatC, cShadeSilver, 3, 0.92);
            const vgA = xformFD([-0.96, 1.62, side*0.795], side), vgB = xformFD([-0.16, 1.62, side*0.795], side);
            const vgC = xformFD([-0.16, 1.75, side*0.772], side), vgD = xformFD([-0.94, 1.75, side*0.772], side);
            pushQuad(opaque, vgA, vgB, vgC, vgD, cSatinBlack, 0, 0.75);
            pushQuad(opaque, vgB, vgA, vgD, vgC, cSatinBlack, 0, 0.75);

            const sdMatA = xformSD([-0.04, 1.18, zS], side), sdMatB = xformSD([1.14, 1.18, zS], side);
            const sdMatC = xformSD([1.14, 1.74, side*0.772], side), sdMatD = xformSD([-0.04, 1.74, side*0.772], side);
            pushQuad(opaque, sdMatA, sdMatB, sdMatC, sdMatD, cShadeQuilt, 0, 0.90);
            pushQuad(opaque, sdMatB, sdMatA, sdMatD, sdMatC, cShadeSilver, 3, 0.92);

            pushQuad(opaque, [1.24, 1.18, zS], [2.16, 1.20, zS], [2.08, 1.73, side*0.775], [1.24, 1.74, side*0.775], cShadeQuilt, 0, 0.90);
            pushQuad(opaque, [2.16, 1.20, zS], [1.24, 1.18, zS], [1.24, 1.74, side*0.775], [2.08, 1.73, side*0.775], cShadeSilver, 3, 0.92);
          }
          pushQuad(opaque, rotTG(2.33, 1.18, -0.68), rotTG(2.33, 1.18, 0.68), rotTG(2.21, 1.75, 0.64), rotTG(2.21, 1.75, -0.64), cShadeQuilt, 0, 0.90);
          pushQuad(opaque, rotTG(2.33, 1.18, 0.68), rotTG(2.33, 1.18, -0.68), rotTG(2.21, 1.75, -0.64), rotTG(2.21, 1.75, 0.64), cShadeSilver, 3, 0.92);
        }
      }

      // =====================================================================
      // SCENARIO LAYER 4 (AND SHARED EXTERIOR ACCESSORY):
      // TAILGATE FOLDING ALUMINUM CARRIER (VW LOGO / FIAMMA HECKTRÄGER)
      //   - Moves rigidly with Tailgate (`rotTG`) when "Bagajı Aç" is toggled
      //   - Animates smoothly between 90° Folded Aluminum Ladder (rackFold=0)
      //     and 90° Unfolded Horizontal 60 kg Platform (rackFold=1)
      //   - Supports 4 Interactive Usage Modes: Empty, 2x E-Bikes, Alubox, Shower Tent
      // =====================================================================
      if (activeScenarioId === 'rear-carrier' || rackMounted) {
        const cRackAlu   = [0.81, 0.84, 0.89, 1.0];
        const cRackClamp = [0.12, 0.14, 0.17, 1.0];
        const cRedLatch  = [0.88, 0.18, 0.16, 1.0];
        const uR = rackFold;

        // Reinforced 1200N Tailgate Gas Struts (visible whenever tailgate opens)
        if (tailgateOpen > 0.05) {
          for (const side of [-1, 1]) {
            const pBody = [2.215, 1.50, side * 0.755];
            const pGate = rotTG(2.355, 1.44, side * 0.745);
            const pMid  = lerp3(pBody, pGate, 0.54);
            pushTube(opaque, [pBody, pMid], 0.0115, cRackClamp, 8, 0);
            pushTube(opaque, [pMid, pGate], 0.0065, cChrome, 8, 3);
            if (showClips && activeScenarioId === 'rear-carrier' && currentStep === 2 && side < 0) {
              pushClipCalloutRing(opaque, pMid, [0, 0, 1], 0.036, cClipActive, true);
            }
          }
        }

        // 1. Fixed Tailgate Main Tubular Aluminum Frame (Ø35 mm Anodized Silver Tubes + Upper/Lower EPDM Clamps)
        const tgAxZ = [0, 0, 1];
        const tgUpDir = norm3(sub3(rotTG(2.30, 1.80, 0), rotTG(2.47, 1.00, 0)));
        const tgOutDir = norm3(cross3(tgUpDir, tgAxZ));

        for (const side of [-1, 1]) {
          const zF = side * 0.545;
          // Upper EPDM-padded stainless hook over top tailgate seam + 3M PPF clear pad
          pushTube(opaque, [
            rotTG(2.240, 1.848, zF),
            rotTG(2.275, 1.855, zF),
            rotTG(2.308, 1.825, zF)
          ], 0.013, cRackClamp, 7, 0);

          // Main contoured vertical silver aluminum upright stand-off tube (clears rear wiper!)
          const uprightPts = smoothCurve([
            rotTG(2.302, 1.825, zF),
            rotTG(2.382, 1.675, zF),
            rotTG(2.482, 1.365, zF),
            rotTG(2.512, 1.115, zF),
            rotTG(2.474, 0.968, side * 0.560)
          ], 3);
          pushTube(opaque, uprightPts, 0.0155, cRackAlu, 10, 3);

          // Lower molded EPDM support foot above taillights + lower edge tension strap (clear of license plate)
          pushOrientedBox(opaque, rotTG(2.465, 0.968, side * 0.560), tgOutDir, tgUpDir, tgAxZ, 0.022, 0.028, 0.042, cRackClamp, 0, 0.90);
          pushTube(opaque, [
            rotTG(2.468, 0.955, side * 0.565),
            rotTG(2.456, 0.720, side * 0.575),
            rotTG(2.434, 0.516, side * 0.575)
          ], 0.0075, cRackClamp, 6, 0);

          if (showClips && activeScenarioId === 'rear-carrier' && currentStep === 1 && side < 0) {
            pushClipCalloutRing(opaque, rotTG(2.275, 1.850, zF), tgOutDir, 0.040, cClipActive, true);
            pushClipCalloutRing(opaque, rotTG(2.468, 0.968, side * 0.560), tgOutDir, 0.040, cClipActive, false);
          }

          // Red quick-lock safety clip on upper upright (locks folded ladder at 90° during driving)
          pushOrientedBox(opaque, rotTG(2.400, 1.615, zF), tgOutDir, tgUpDir, tgAxZ, 0.020, 0.018, 0.020, cRedLatch, 0);
        }

        // Fixed Upper & Middle Pivot Crossbars
        pushTube(opaque, [rotTG(2.382, 1.675, -0.545), rotTG(2.382, 1.675, 0.545)], 0.0145, cRackAlu, 10, 3);
        pushTube(opaque, [rotTG(2.512, 1.115, -0.560), rotTG(2.512, 1.115, 0.560)], 0.0145, cRackAlu, 10, 3);

        // 2. Hinged Folding 4-Rail Aluminum Ladder / Platform Assembly
        // uR = 0 -> ang0 = 1.805 rad (~103.4°, folded flat UP parallel to rear glass like a 4-rung aluminum ladder!)
        // uR = 1 -> ang1 = 0.025 rad (~1.4° slight upward safety tilt, horizontal load platform!)
        const ang = 1.805 * (1.0 - uR) + 0.025 * uR;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const ptPlat = (d, h, z) => rotTG(2.512 + d * ca - h * sa, 1.115 + d * sa + h * ca, z);
        const platDirD = norm3(sub3(ptPlat(1, 0, 0), ptPlat(0, 0, 0)));
        const platDirH = norm3(sub3(ptPlat(0, 1, 0), ptPlat(0, 0, 0)));

        // Hinged Outer U-Hoop Frame (Ø35 mm Anodized Aluminum)
        const hoopPts = [
          ptPlat(0.00, 0.0, -0.535),
          ptPlat(0.58, 0.0, -0.535),
          ptPlat(0.62, 0.0, -0.475),
          ptPlat(0.62, 0.0,  0.475),
          ptPlat(0.58, 0.0,  0.535),
          ptPlat(0.00, 0.0,  0.535)
        ];
        pushTube(opaque, hoopPts, 0.0145, cRackAlu, 10, 3);

        // Articulated Folding Stainless Stay-Arms + Pivot Knuckles
        for (const side of [-1, 1]) {
          const zS = side * 0.540;
          pushOrientedBox(opaque, ptPlat(0.0, 0.0, zS), platDirD, platDirH, tgAxZ, 0.026, 0.024, 0.024, cRackClamp, 0);
          if (uR > 0.06) {
            pushTube(opaque, [rotTG(2.432, 1.495, zS), ptPlat(0.44, 0.005, zS)], 0.0075, cChrome, 8, 3);
          }
        }

        // 4 Transverse Anodized-Silver V-Channel Aluminum Wheel Rails (128 cm wide — the 4 "Ladder Rungs"!)
        const railDPositions = [0.14, 0.275, 0.415, 0.555];
        for (let rIdx = 0; rIdx < 4; rIdx++) {
          const dR = railDPositions[rIdx];
          // Main silver aluminum V-channel rail bar + raised front/rear wheel-channel lips
          pushOrientedBox(opaque, ptPlat(dR, 0.016, 0.0), platDirD, platDirH, tgAxZ, 0.026, 0.006, 0.640, cRackAlu, 3, 0.98);
          pushOrientedBox(opaque, ptPlat(dR - 0.022, 0.025, 0.0), platDirD, platDirH, tgAxZ, 0.004, 0.010, 0.638, cRackAlu, 3, 0.94);
          pushOrientedBox(opaque, ptPlat(dR + 0.022, 0.025, 0.0), platDirD, platDirH, tgAxZ, 0.004, 0.010, 0.638, cRackAlu, 3, 0.94);
          // Black molded end-caps & Quick-Safe sliding wheel chocks with red release tabs
          for (const side of [-1, 1]) {
            pushOrientedBox(opaque, ptPlat(dR, 0.020, side * 0.642), platDirD, platDirH, tgAxZ, 0.028, 0.012, 0.012, cRackClamp, 0);
            pushOrientedBox(opaque, ptPlat(dR, 0.028, side * 0.435), platDirD, platDirH, tgAxZ, 0.028, 0.016, 0.026, cRackClamp, 0);
            pushOrientedBox(opaque, ptPlat(dR, 0.038, side * 0.435), platDirD, platDirH, tgAxZ, 0.010, 0.008, 0.012, cRedLatch, 0);
          }
        }

        // 3A. PAYLOAD MODE 1: 2x Detailed 3D Bicycles (E-MTB + Trekking/Gravel Bike) & Bike-Block Clamp Arms
        if (rackLoad === 'bikes' && uR > 0.38) {
          const bikeSpecs = [
            { d: 0.14,  dir:  1, col: [0.08, 0.46, 0.64, 1.0], clampZ: -0.12 }, // Bike 1: Metallic Teal E-MTB
            { d: 0.415, dir: -1, col: [0.82, 0.34, 0.10, 1.0], clampZ:  0.16 }  // Bike 2: Bulli Orange Gravel Bike
          ];
          for (const bk of bikeSpecs) {
            const zRear  = -bk.dir * 0.435;
            const zFront =  bk.dir * 0.435;
            const wR = 0.285, hHub = 0.022 + wR;

            // Front & Rear 3D Tires + Alloy Rims + Disc Rotors + Spokes
            for (const zW of [zRear, zFront]) {
              const tirePts = [], rimPts = [];
              for (let i = 0; i <= 24; i++) {
                const th = (i / 24) * Math.PI * 2;
                tirePts.push(ptPlat(bk.d, hHub + Math.sin(th) * wR, zW + Math.cos(th) * wR));
                rimPts.push(ptPlat(bk.d, hHub + Math.sin(th) * (wR - 0.032), zW + Math.cos(th) * (wR - 0.032)));
              }
              pushTube(opaque, tirePts, 0.026, [0.11, 0.12, 0.14, 1.0], 8, 0);
              pushTube(opaque, rimPts,  0.010, cRackAlu, 6, 3);
              for (let sp = 0; sp < 4; sp++) {
                const sa0 = (sp / 4) * Math.PI;
                pushTube(opaque, [
                  ptPlat(bk.d, hHub - Math.sin(sa0)*(wR - 0.035), zW - Math.cos(sa0)*(wR - 0.035)),
                  ptPlat(bk.d, hHub + Math.sin(sa0)*(wR - 0.035), zW + Math.cos(sa0)*(wR - 0.035))
                ], 0.0028, cChrome, 4, 3);
              }
            }

            // Diamond Frame Coordinates (BB, Seat Cluster, Head Tube, Saddle, Handlebars)
            const zBB   = -bk.dir * 0.06;
            const pRear = ptPlat(bk.d, hHub, zRear);
            const pFrnt = ptPlat(bk.d, hHub, zFront);
            const pBB   = ptPlat(bk.d, hHub - 0.03, zBB);
            const pSeat = ptPlat(bk.d, hHub + 0.36, -bk.dir * 0.16);
            const pHead = ptPlat(bk.d, hHub + 0.39,  bk.dir * 0.30);
            const pTopClamp = lerp3(pSeat, pHead, 0.45);

            // Chainstays, Seatstays, Seat Tube, Beefy E-Bike Downtube, Top Tube & Fork
            pushTube(opaque, [pRear, pBB],   0.010, bk.col, 6, 1);
            pushTube(opaque, [pRear, pSeat], 0.009, bk.col, 6, 1);
            pushTube(opaque, [pBB,   pSeat], 0.014, bk.col, 8, 1);
            pushTube(opaque, [pBB,   pHead], 0.022, bk.col, 8, 1); // E-Bike integrated battery downtube
            pushTube(opaque, [pSeat, pHead], 0.014, bk.col, 8, 1);
            pushTube(opaque, [pHead, pFrnt], 0.013, cRackClamp, 8, 3); // Front suspension fork

            // Seatpost + Ergonomic Saddle + Stem + Wide MTB Handlebars
            const pSaddle = ptPlat(bk.d, hHub + 0.49, -bk.dir * 0.19);
            pushTube(opaque, [pSeat, pSaddle], 0.009, cRackClamp, 6, 3);
            pushOrientedBox(opaque, pSaddle, platDirD, platDirH, tgAxZ, 0.032, 0.014, 0.095, cRackClamp, 0);

            const pStem = ptPlat(bk.d, hHub + 0.50, bk.dir * 0.31);
            pushTube(opaque, [pHead, pStem], 0.010, cRackClamp, 6, 3);
            pushTube(opaque, [
              ptPlat(bk.d - 0.23, hHub + 0.52, bk.dir * 0.29),
              pStem,
              ptPlat(bk.d + 0.23, hHub + 0.52, bk.dir * 0.29)
            ], 0.0095, cRackClamp, 6, 0);

            // Crankset / Pedals
            pushOrientedBox(opaque, pBB, platDirD, platDirH, tgAxZ, 0.055, 0.032, 0.038, cRackClamp, 0);

            // Fiamma / VW "Bike-Block Pro" Rigid Clamp Arm anchoring frame to upper carrier crossbar!
            const pRackAnchor = rotTG(2.382, 1.675, bk.clampZ);
            pushTube(opaque, [pRackAnchor, pTopClamp], 0.0125, cRackClamp, 8, 0);
            pushOrientedBox(opaque, pTopClamp, platDirD, platDirH, tgAxZ, 0.024, 0.024, 0.024, cRedLatch, 0);
          }
        }

        // 3B. PAYLOAD MODE 2: Ribbed Aluminum Expedition Box (Alubox 140L) + 2 Folded Aluminum Camping Chairs
        if (rackLoad === 'cargo' && uR > 0.38) {
          const boxC = ptPlat(0.34, 0.215, -0.13);
          // Main Brushed Anodized Aluminum Expedition Box Body + Overhanging Weatherproof Lid
          pushOrientedBox(opaque, boxC, platDirD, platDirH, tgAxZ, 0.205, 0.185, 0.435, cRackAlu, 3, 0.96);
          pushOrientedBox(opaque, ptPlat(0.34, 0.392, -0.13), platDirD, platDirH, tgAxZ, 0.212, 0.024, 0.444, [0.85, 0.88, 0.92, 1.0], 3, 0.98);
          // Structural Stamped Ribs + Black Corner Impact Bumpers + Stainless Toggle Latches
          for (const rz of [-0.36, -0.21, -0.05, 0.11]) {
            pushOrientedBox(opaque, ptPlat(0.548, 0.210, rz), platDirD, platDirH, tgAxZ, 0.006, 0.135, 0.016, [0.72, 0.76, 0.82, 1.0], 3);
          }
          for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
              pushOrientedBox(opaque, ptPlat(0.34 + sx * 0.202, 0.394, -0.13 + sz * 0.432), platDirD, platDirH, tgAxZ, 0.024, 0.028, 0.024, cRackClamp, 0);
            }
          }
          for (const lz of [-0.30, 0.04]) {
            pushOrientedBox(opaque, ptPlat(0.550, 0.345, lz), platDirD, platDirH, tgAxZ, 0.010, 0.028, 0.020, cRackClamp, 0);
            // High-visibility orange ratchet lashing straps anchoring Alubox to rails
            pushTube(opaque, [
              ptPlat(0.13, 0.025, lz),
              ptPlat(0.13, 0.418, lz),
              ptPlat(0.55, 0.418, lz),
              ptPlat(0.55, 0.025, lz)
            ], 0.0065, [0.94, 0.42, 0.08, 1.0], 6, 0);
          }

          // 2 Folded Anodized-Aluminum California Camping Chairs Strapped Beside the Alubox (z = +0.44..+0.52)
          for (const cz of [0.42, 0.49]) {
            pushOrientedBox(opaque, ptPlat(0.34, 0.27, cz), platDirD, platDirH, tgAxZ, 0.22, 0.23, 0.018, [0.22, 0.26, 0.32, 1.0], 0, 0.92);
            pushTube(opaque, [
              ptPlat(0.12, 0.04, cz),
              ptPlat(0.12, 0.52, cz),
              ptPlat(0.56, 0.52, cz),
              ptPlat(0.56, 0.04, cz)
            ], 0.009, cRackAlu, 6, 3);
          }
        }

        // 3C. PAYLOAD MODE 3: Open-Tailgate Rear Privacy Shower & Changing Cabin Tent (`Heckduschzelt`)
        if (showerTentOn && tailgateOpen > 0.35) {
          const cTentFabric = [0.22, 0.29, 0.26, 0.88];
          const cTentTrim   = [0.13, 0.16, 0.15, 1.0];
          const tTopFL = [2.26, 1.78,  0.68], tTopFR = [2.26, 1.78, -0.68];
          const tTopBL = rotTG(2.42, 0.55,  0.68), tTopBR = rotTG(2.42, 0.55, -0.68);
          const gFL = [2.26, 0.02,  0.70], gFR = [2.26, 0.02, -0.70];
          const gBL = [tTopBL[0], 0.02,  0.70], gBR = [tTopBR[0], 0.02, -0.70];

          // Left & Right Ripstop Side Walls + Zippered Split Rear Privacy Entrance
          pushQuad(transPry, gFL, gBL, tTopBL, tTopFL, cTentFabric, 0);
          pushQuad(transPry, gBR, gFR, tTopFR, tTopBR, cTentFabric, 0);
          const gBMidL = [tTopBL[0], 0.02,  0.22], tMidL = [tTopBL[0], tTopBL[1],  0.20];
          const gBMidR = [tTopBR[0], 0.02, -0.22], tMidR = [tTopBR[0], tTopBR[1], -0.20];
          pushQuad(transPry, gBL, gBMidL, tMidL, tTopBL, cTentFabric, 0);
          pushQuad(transPry, gBMidR, gBR, tTopBR, tMidR, cTentFabric, 0);
          pushTube(opaque, [gBL, tTopBL, tTopBR, gBR], 0.008, cTentTrim, 6, 0);

          // Teak/Bamboo Slatted Shower Duckboard Mat on Ground + 12V Portable Shower Hose & Head
          for (let sl = -4; sl <= 4; sl++) {
            pushBox(opaque, 2.38, 0.015, sl * 0.09 - 0.032, 2.98, 0.032, sl * 0.09 + 0.032, [0.68, 0.48, 0.26, 1.0], 0, 0.92);
          }
          const pShowerTop = rotTG(2.40, 0.88, -0.12);
          pushTube(opaque, [[2.18, 0.48, -0.38], [2.42, 0.85, -0.25], pShowerTop], 0.0065, [0.14, 0.56, 0.88, 1.0], 8, 0);
          pushRoundedBox(opaque, pShowerTop[0], pShowerTop[1] - 0.04, pShowerTop[2], 0.022, 0.035, 0.022, 0.010, cChrome, 3);
        }
      }

      // Active Step 3D Focus Beacon (Works Across ALL Scenarios, including Hinged Tailgate!)
      if (!clipZoomActive && activeStepConfig && activeStepConfig.beacon) {
        let bPt = activeStepConfig.beacon;
        if (activeScenarioId === 'fitcamx' && currentStep === 6) {
          bPt = rotTG(2.298, 1.648, -0.055);
        } else if (activeScenarioId === 'rear-carrier') {
          bPt = rotTG(bPt[0], bPt[1], bPt[2]);
        }
        pushRoundedBox(opaque, bPt[0], bPt[1], bPt[2], 0.020, 0.020, 0.020, 0.018, [0.11, 0.45, 0.96, 1.0], 4, 0);
      }

      return {
        opaqueData:     new Float32Array(opaque),
        transGlassData: new Float32Array(transGlass),
        transPryData:   new Float32Array(transPry)
      };
    }

    function uploadMeshesIfNeeded() {
      if (!meshDirty || !gl) return;
      const { opaqueData, transGlassData, transPryData } = buildSceneMeshes();
      gl.bindBuffer(gl.ARRAY_BUFFER, vboOpaque);
      gl.bufferData(gl.ARRAY_BUFFER, opaqueData, gl.STATIC_DRAW);
      cachedOpaqueVerts = opaqueData.length / 12;

      gl.bindBuffer(gl.ARRAY_BUFFER, vboTransGlass);
      gl.bufferData(gl.ARRAY_BUFFER, transGlassData, gl.STATIC_DRAW);
      cachedTransGlassVerts = transGlassData.length / 12;

      gl.bindBuffer(gl.ARRAY_BUFFER, vboTransPry);
      gl.bufferData(gl.ARRAY_BUFFER, transPryData, gl.STATIC_DRAW);
      cachedTransPryVerts = transPryData.length / 12;

      meshDirty = false;
    }

    function render3D() {
      if (!gl) return;
      const rect = glCanvas.getBoundingClientRect();
      if (rect.width < 2 || rect.height < 2) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = Math.max(1, Math.round(rect.width * dpr));
      const H = Math.max(1, Math.round(rect.height * dpr));
      if (glCanvas.width !== W || glCanvas.height !== H) {
        glCanvas.width = W;
        glCanvas.height = H;
      }
      gl.viewport(0, 0, W, H);

      if (nightMode) {
        gl.clearColor(0.058, 0.074, 0.114, 1.0);
      } else {
        gl.clearColor(0.933, 0.953, 0.980, 1.0);
      }
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.DEPTH_TEST);

      uploadMeshesIfNeeded();

      const eye = [
        cam.tx + cam.dist * Math.cos(cam.el) * Math.cos(cam.az),
        cam.ty + cam.dist * Math.sin(cam.el),
        cam.tz + cam.dist * Math.cos(cam.el) * Math.sin(cam.az)
      ];
      const proj = mat4Perspective(0.64, W / H, 0.035, 26.0);
      const view = mat4LookAt(eye, [cam.tx, cam.ty, cam.tz], [0, 1, 0]);
      const mvp  = mat4Mul(proj, view);

      gl.uniformMatrix4fv(uMVPLoc, false, mvp);
      gl.uniform3fv(uEyeLoc, new Float32Array(eye));

      const stride = 12 * 4;
      const bindAndDraw = (buf, vertCount) => {
        if (vertCount <= 0) return;
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.enableVertexAttribArray(aPosLoc);
        gl.vertexAttribPointer(aPosLoc, 3, gl.FLOAT, false, stride, 0);
        gl.enableVertexAttribArray(aNormLoc);
        gl.vertexAttribPointer(aNormLoc, 3, gl.FLOAT, false, stride, 12);
        gl.enableVertexAttribArray(aColLoc);
        gl.vertexAttribPointer(aColLoc, 4, gl.FLOAT, false, stride, 24);
        gl.enableVertexAttribArray(aMatLoc);
        gl.vertexAttribPointer(aMatLoc, 1, gl.FLOAT, false, stride, 40);
        gl.enableVertexAttribArray(aAOLoc);
        gl.vertexAttribPointer(aAOLoc, 1, gl.FLOAT, false, stride, 44);
        gl.drawArrays(gl.TRIANGLES, 0, vertCount);
      };

      gl.disable(gl.BLEND);
      gl.depthMask(true);
      bindAndDraw(vboOpaque, cachedOpaqueVerts);

      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.depthMask(false);
      const eyeOutside = (Math.abs(eye[2]) > 0.86 || eye[1] > 1.86 || eye[0] < -1.68 || eye[0] > 2.34);
      if (eyeOutside) {
        bindAndDraw(vboTransPry,   cachedTransPryVerts);
        bindAndDraw(vboTransGlass, cachedTransGlassVerts);
      } else {
        bindAndDraw(vboTransGlass, cachedTransGlassVerts);
        bindAndDraw(vboTransPry,   cachedTransPryVerts);
      }
      gl.depthMask(true);
    }

    let animId = null;
    function tick() {
      let dirty = false;
      let daz = targetCam.az - cam.az;
      while (daz >  Math.PI) daz -= Math.PI * 2;
      while (daz < -Math.PI) daz += Math.PI * 2;
      if (Math.abs(daz) > 0.0015) { cam.az += daz * 0.16; dirty = true; }
      else { cam.az = targetCam.az; }

      for (const k of ['el', 'dist', 'tx', 'ty', 'tz']) {
        const diff = targetCam[k] - cam[k];
        if (Math.abs(diff) > 0.0015) { cam[k] += diff * 0.16; dirty = true; }
        else { cam[k] = targetCam[k]; }
      }
      if (Math.abs(targetFrontDoorsOpen - frontDoorsOpen) > 0.003) {
        frontDoorsOpen += (targetFrontDoorsOpen - frontDoorsOpen) * 0.15;
        meshDirty = true; dirty = true;
      } else if (frontDoorsOpen !== targetFrontDoorsOpen) {
        frontDoorsOpen = targetFrontDoorsOpen; meshDirty = true;
      }
      if (Math.abs(targetSlidingDoorsOpen - slidingDoorsOpen) > 0.003) {
        slidingDoorsOpen += (targetSlidingDoorsOpen - slidingDoorsOpen) * 0.14;
        meshDirty = true; dirty = true;
      } else if (slidingDoorsOpen !== targetSlidingDoorsOpen) {
        slidingDoorsOpen = targetSlidingDoorsOpen; meshDirty = true;
      }
      if (Math.abs(targetTailgateOpen - tailgateOpen) > 0.003) {
        tailgateOpen += (targetTailgateOpen - tailgateOpen) * 0.16;
        meshDirty = true; dirty = true;
      } else if (tailgateOpen !== targetTailgateOpen) {
        tailgateOpen = targetTailgateOpen; meshDirty = true;
      }
      if (Math.abs(targetTableX - tableX) > 0.002) {
        tableX += (targetTableX - tableX) * 0.18;
        meshDirty = true; dirty = true;
      } else if (tableX !== targetTableX) {
        tableX = targetTableX; meshDirty = true;
      }
      if (Math.abs(targetTableOpen - tableOpen) > 0.003) {
        tableOpen += (targetTableOpen - tableOpen) * 0.16;
        meshDirty = true; dirty = true;
      } else if (tableOpen !== targetTableOpen) {
        tableOpen = targetTableOpen; meshDirty = true;
      }
      if (Math.abs(targetBedUnfold - bedUnfold) > 0.003) {
        bedUnfold += (targetBedUnfold - bedUnfold) * 0.14;
        meshDirty = true; dirty = true;
      } else if (bedUnfold !== targetBedUnfold) {
        bedUnfold = targetBedUnfold; meshDirty = true;
      }
      if (Math.abs(targetDrawerPull - drawerPull) > 0.003) {
        drawerPull += (targetDrawerPull - drawerPull) * 0.14;
        meshDirty = true; dirty = true;
      } else if (drawerPull !== targetDrawerPull) {
        drawerPull = targetDrawerPull; meshDirty = true;
      }
      if (Math.abs(targetRackFold - rackFold) > 0.003) {
        rackFold += (targetRackFold - rackFold) * 0.14;
        meshDirty = true; dirty = true;
      } else if (rackFold !== targetRackFold) {
        rackFold = targetRackFold; meshDirty = true;
      }
      for (const s of seatSlots) {
        if (Math.abs(s.tx - s.x) > 0.002) {
          s.x += (s.tx - s.x) * 0.16;
          meshDirty = true; dirty = true;
        } else if (s.x !== s.tx) {
          s.x = s.tx; meshDirty = true;
        }
        if (Math.abs(s.tyaw - s.yaw) > 0.004) {
          s.yaw += (s.tyaw - s.yaw) * 0.15;
          meshDirty = true; dirty = true;
        } else if (s.yaw !== s.tyaw) {
          s.yaw = s.tyaw; meshDirty = true;
        }
        if (Math.abs(s.tfold - s.fold) > 0.003) {
          s.fold += (s.tfold - s.fold) * 0.15;
          meshDirty = true; dirty = true;
        } else if (s.fold !== s.tfold) {
          s.fold = s.tfold; meshDirty = true;
        }
      }
      if (Math.abs(targetPryOpen - pryOpen) > 0.003) {
        pryOpen += (targetPryOpen - pryOpen) * 0.16;
        meshDirty = true; dirty = true;
      } else if (pryOpen !== targetPryOpen) {
        pryOpen = targetPryOpen; meshDirty = true;
      }

      render3D();
      animId = dirty ? requestAnimationFrame(tick) : null;
    }
    function requestRender() { if (!animId) animId = requestAnimationFrame(tick); }

    const activePointers = new Map();
    let prevPinchDist = 0;

    if (glCanvas) {
      glCanvas.addEventListener('pointerdown', e => {
        activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        try { glCanvas.setPointerCapture(e.pointerId); } catch (_) {}
        if (activePointers.size === 2) {
          const pts = Array.from(activePointers.values());
          prevPinchDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        }
      });
      glCanvas.addEventListener('pointermove', e => {
        if (!activePointers.has(e.pointerId)) return;
        const prev = activePointers.get(e.pointerId);
        const dx = e.clientX - prev.x, dy = e.clientY - prev.y;
        activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (activePointers.size === 1) {
          targetCam.az = cam.az += dx * 0.0075;
          targetCam.el = cam.el = Math.max(-0.68, Math.min(1.28, cam.el + dy * 0.0065));
          render3D();
        } else if (activePointers.size === 2) {
          const pts = Array.from(activePointers.values());
          const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
          if (prevPinchDist > 8 && dist > 8) {
            const scale = prevPinchDist / dist;
            cam.dist = targetCam.dist = Math.max(0.24, Math.min(10.5, cam.dist * scale));
            render3D();
          }
          prevPinchDist = dist;
        }
      });
      const endPointer = e => {
        activePointers.delete(e.pointerId);
        if (activePointers.size < 2) prevPinchDist = 0;
      };
      glCanvas.addEventListener('pointerup', endPointer);
      glCanvas.addEventListener('pointercancel', endPointer);
      glCanvas.addEventListener('wheel', e => {
        e.preventDefault();
        zoomBy(e.deltaY > 0 ? 1.10 : 0.90);
      }, { passive: false });
      window.addEventListener('resize', () => render3D());
    }

    function syncTableUI() {
      const btn = document.getElementById('btn-table-mode');
      if (btn) {
        btn.textContent = tableMode === 'console' ? '🧭 Konsol (Alçak)'
                        : tableMode === 'table'   ? '🍽️ Masa (Açık)'
                                                  : '🚫 Masa Yok';
      }
      const lbl = document.getElementById('lbl-table-pos');
      if (lbl) {
        if (tableMode === 'removed') {
          lbl.textContent = 'Çıkarıldı';
        } else {
          const r3c = seatSlots[5];
          const ex = r3c.active ? Math.min(targetTableX, r3c.tx - 0.56 - (r3c.tfold || 0) * 0.26) : targetTableX;
          lbl.textContent = ex < -0.35 ? 'Ön Konsol'
                          : ex <  0.52 ? '2. Sıra'
                          : ex <  1.10 ? 'Konferans'
                                       : '3. Sıra';
        }
      }
      const selSeats = document.getElementById('sel-seats');
      if (selSeats && selSeats.value !== seatPresetId) selSeats.value = seatPresetId;
      const selFold = document.getElementById('sel-seat-fold');
      if (selFold && selFold.value !== seatFoldMode) selFold.value = seatFoldMode;
    }

    function ensureCabinVisible() {
      const xr = document.getElementById('chk-xray');
      const sd = document.getElementById('chk-sliding-doors');
      const fd = document.getElementById('chk-front-doors');
      if (xr && sd && fd && !xr.checked && !sd.checked && !fd.checked) {
        sd.checked = true;
        xr.checked = true;
        targetSlidingDoorsOpen = 1;
      }
    }

    function applySeatFoldTargets(mode, ensureActive = false) {
      seatFoldMode = mode;
      const fMap = {
        upright:       [0, 0, 0, 0, 0],
        r3c_table:     [0, 0, 0, 1, 0],
        r2r_table:     [1, 0, 0, 0, 0],
        r2l_table:     [0, 1, 0, 0, 0],
        r2_tables:     [1, 1, 0, 0, 0],
        lounge_tables: [1, 1, 0, 1, 0],
        all_flat:      [1, 1, 1, 1, 1]
      }[mode] || [0, 0, 0, 0, 0];
      for (let i = 0; i < 5; i++) {
        seatSlots[2 + i].tfold = fMap[i];
        if (ensureActive && fMap[i] > 0 && !seatSlots[2 + i].active) {
          seatSlots[2 + i].active = true;
        }
      }
    }

    function onSelectSeatFold(mode) {
      applySeatFoldTargets(mode, true);
      if (mode !== 'upright' && mode !== 'r3c_table' && seatSlots[2].tyaw > 0.5) {
        seatSlots[2].tyaw = seatSlots[3].tyaw = 0;
      }
      ensureCabinVisible();
      const foldLabels = {
        upright:       'Tüm Koltuk Sırtlıkları Dik (Normal Oturma)',
        r3c_table:     '3. Sıra Orta Koltuk → Bardaklıklı Sırtlık Masası',
        r2r_table:     '2. Sıra Sağ Koltuk → Sırtlık Masası & Kolay Geçiş',
        r2l_table:     '2. Sıra Sol Koltuk → Sırtlık Masası & Kolay Geçiş',
        r2_tables:     '2. Sıra İki Koltuk → Çift Sırtlık Masası Modu',
        lounge_tables: '2. Sıra + 3. Sıra Orta → 3× Sırtlık Masası Açık',
        all_flat:      'Tüm Arka Koltuklar 90° Katlı (Düz Yük & Kamp Düzlemi)'
      };
      const pryBadge = document.getElementById('hud-pry-badge');
      if (pryBadge && foldLabels[mode]) pryBadge.textContent = foldLabels[mode];
      syncTableUI();
      meshDirty = true;
      requestRender();
    }

    function onSelectSeatPreset(presetId, silent = false) {
      const cfg = SEAT_CONFIGS[presetId];
      if (!cfg) return;
      seatPresetId = presetId;
      seatSlots[2].active = seatSlots[3].active = cfg.r2.active;
      seatSlots[2].tx = seatSlots[3].tx = cfg.r2.x;
      seatSlots[2].tyaw = seatSlots[3].tyaw = cfg.r2.yaw;
      seatSlots[4].active = seatSlots[6].active = cfg.r3Side.active;
      seatSlots[4].tx = seatSlots[6].tx = cfg.r3Side.x;
      seatSlots[5].active = cfg.r3Center.active;
      seatSlots[5].tx = cfg.r3Center.x;
      if (presetId === '7_visavis' && seatFoldMode !== 'upright' && seatFoldMode !== 'r3c_table') {
        applySeatFoldTargets('upright', false);
      } else {
        applySeatFoldTargets(seatFoldMode, false);
      }
      if (cfg.suggestTable) {
        const rng = document.getElementById('rng-table');
        if (rng) rng.value = String(cfg.suggestTable.slider);
        tableSliderT = cfg.suggestTable.slider / 100;
        targetTableX = -0.74 + tableSliderT * (1.68 - (-0.74));
        tableMode = cfg.suggestTable.mode;
        targetTableOpen = (tableMode === 'table') ? 1.0 : 0.0;
      }
      if (!silent) ensureCabinVisible();
      syncTableUI();
      meshDirty = true;
      requestRender();
    }

    function cycleTableMode() {
      tableMode = tableMode === 'console' ? 'table' : (tableMode === 'table' ? 'removed' : 'console');
      targetTableOpen = (tableMode === 'table') ? 1.0 : 0.0;
      if (tableMode === 'table' && targetTableX < -0.35) {
        tableSliderT = 0.46;
        targetTableX = -0.74 + tableSliderT * (1.68 - (-0.74));
        const rng = document.getElementById('rng-table');
        if (rng) rng.value = '46';
      }
      ensureCabinVisible();
      syncTableUI();
      meshDirty = true;
      requestRender();
    }

    function onTableSlider(val) {
      tableSliderT = Math.max(0, Math.min(1, Number(val) / 100));
      targetTableX = -0.74 + tableSliderT * (1.68 - (-0.74));
      if (tableMode === 'removed') {
        tableMode = targetTableX < -0.35 ? 'console' : 'table';
        targetTableOpen = (tableMode === 'table') ? 1.0 : 0.0;
      }
      ensureCabinVisible();
      syncTableUI();
      meshDirty = true;
      requestRender();
    }

    function focusCabinConfig() {
      clipZoomActive = false;
      const xr = document.getElementById('chk-xray');
      const sd = document.getElementById('chk-sliding-doors');
      const fd = document.getElementById('chk-front-doors');
      if (xr) xr.checked = true;
      if (sd) sd.checked = true;
      if (fd) fd.checked = true;
      targetSlidingDoorsOpen = 1;
      targetFrontDoorsOpen = 1;
      targetCam = { az: -1.68, el: 0.56, dist: 3.35, tx: 0.22, ty: 0.56, tz: 0.0 };
      const vb = document.getElementById('hud-view-badge');
      const pb = document.getElementById('hud-pry-badge');
      if (vb) vb.textContent = '🪑 Kabin & 6 Ray Konfigüratörü: Koltuklar & Kayar Masa';
      if (pb) pb.textContent = 'Orta İkili Uzun Ray: Ön Konsol (-0.74m) ↔ Bagaj (+1.68m)';
      meshDirty = true;
      requestRender();
    }

    function syncClipCamBtn() {
      const btn = document.getElementById('btn-clip-cam');
      if (btn) {
        btn.classList.toggle('active', clipZoomActive);
        btn.textContent = clipZoomActive ? '↩ Genel Açı' : '🔩 Detaya Yaklaş';
      }
      const badge = document.getElementById('hud-view-badge');
      if (badge && activeStepConfig) {
        badge.textContent = clipZoomActive
          ? `🔩 Makro Detay Görünümü (Adım ${currentStep})`
          : activeStepConfig.viewBadge;
      }
    }

    function toggleClipCam() {
      if (!activeStepConfig) return;
      clipZoomActive = !clipZoomActive;
      if (clipZoomActive) {
        const chkClips = document.getElementById('chk-clips');
        if (chkClips && !chkClips.checked) chkClips.checked = true;
        const chkXray = document.getElementById('chk-xray');
        if (chkXray && !chkXray.checked && activeScenarioId !== 'camper-bed' && activeScenarioId !== 'rear-carrier') chkXray.checked = true;
      }
      meshDirty = true;
      targetCam = { ...(clipZoomActive && activeStepConfig.clipCam ? activeStepConfig.clipCam : activeStepConfig.cam) };
      syncClipCamBtn();
      requestRender();
    }

    function zoomBy(mult) {
      targetCam.dist = Math.max(0.24, Math.min(10.5, targetCam.dist * mult));
      requestRender();
    }
    function resetStepCam() {
      clipZoomActive = false;
      meshDirty = true;
      if (activeStepConfig && activeStepConfig.cam) {
        targetCam = { ...activeStepConfig.cam };
      }
      syncClipCamBtn();
      requestRender();
    }
    function onToggleLayer() { meshDirty = true; requestRender(); }
    function toggleFrontDoors() {
      targetFrontDoorsOpen = document.getElementById('chk-front-doors')?.checked ? 1 : 0;
      meshDirty = true; requestRender();
    }
    function toggleSlidingDoors() {
      targetSlidingDoorsOpen = document.getElementById('chk-sliding-doors')?.checked ? 1 : 0;
      meshDirty = true; requestRender();
    }
    function toggleTailgate() {
      targetTailgateOpen = document.getElementById('chk-tailgate')?.checked ? 1 : 0;
      meshDirty = true; requestRender();
    }
    function togglePryAnim() {
      targetPryOpen = document.getElementById('chk-pry')?.checked ? 1 : 0;
      meshDirty = true; requestRender();
    }
    function toggleSharedRack() {
      rackMounted = !!document.getElementById('chk-rear-rack')?.checked;
      meshDirty = true; requestRender();
    }

    // Scenario & Step API for Portal Controller
    function applyScenarioState(scenarioObj) {
      if (!scenarioObj) return;
      activeScenarioId = scenarioObj.id;
      const st = scenarioObj.defaultVehicleState || {};
      const setChk = (id, v) => { const el = document.getElementById(id); if (el && typeof v === 'boolean') el.checked = v; };
      setChk('chk-xray', st.xray);
      setChk('chk-pry', st.pry !== false);
      setChk('chk-clips', st.clips !== false);
      setChk('chk-airbag', !!st.airbag);
      targetPryOpen = (st.pry !== false) ? 1 : 0;
      nightMode = !!st.nightMode;

      // Reset doors cleanly unless hooked by step 1
      setChk('chk-front-doors', false); targetFrontDoorsOpen = 0;
      setChk('chk-sliding-doors', false); targetSlidingDoorsOpen = 0;
      setChk('chk-tailgate', false); targetTailgateOpen = 0;

      if (st.seatPreset) onSelectSeatPreset(st.seatPreset, true);
      if (st.seatFold) {
        applySeatFoldTargets(st.seatFold, true);
        if (st.seatFold === 'all_flat') {
          tableMode = 'console'; tableOpen = targetTableOpen = 0; tableSliderT = 0; tableX = targetTableX = -0.74;
          const rng = document.getElementById('rng-table');
          if (rng) rng.value = '0';
        }
      }
      for (const s of seatSlots) { s.x = s.tx; s.yaw = s.tyaw; s.fold = s.tfold; }
      frontDoorsOpen = targetFrontDoorsOpen;
      slidingDoorsOpen = targetSlidingDoorsOpen;
      tailgateOpen = targetTailgateOpen;
      pryOpen = targetPryOpen;
      bedUnfold = targetBedUnfold = typeof st.bedUnfold === 'number' ? st.bedUnfold : 0;
      bedFrameMode = st.bedFrameMode || 'alu_slat';
      mattressOn = (st.mattressOn !== false);
      drawerPull = targetDrawerPull = typeof st.drawerPull === 'number' ? st.drawerPull : 0;
      shadesOn = !!st.shadesOn;

      rackMounted = (activeScenarioId === 'rear-carrier') || !!st.rackMounted;
      setChk('chk-rear-rack', rackMounted);
      rackFold = targetRackFold = typeof st.rackFold === 'number' ? st.rackFold : 0;
      rackLoad = st.rackLoad || 'none';
      showerTentOn = !!st.showerTentOn;

      syncTableUI();
      meshDirty = true;
      render3D();
    }

    function applyStepState(stepNum, stepObj, instantCam = false) {
      currentStep = stepNum;
      activeStepConfig = stepObj;
      clipZoomActive = false;

      if (activeScenarioId === 'fitcamx') {
        const chkXray = document.getElementById('chk-xray');
        if (chkXray) chkXray.checked = (stepNum >= 2);
      }
      if (stepObj && stepObj.sceneHooks) {
        const h = stepObj.sceneHooks;
        if (typeof h.xray === 'boolean') {
          const el = document.getElementById('chk-xray'); if (el) el.checked = h.xray;
        }
        if (typeof h.seatPreset === 'string') {
          onSelectSeatPreset(h.seatPreset, true);
          if (instantCam) { for (const s of seatSlots) { s.x = s.tx; s.yaw = s.tyaw; } }
        }
        if (typeof h.seatFold === 'string') {
          applySeatFoldTargets(h.seatFold, true);
          if (instantCam) { for (const s of seatSlots) { s.fold = s.tfold; } }
        }
        if (typeof h.frontDoors === 'boolean') {
          const el = document.getElementById('chk-front-doors'); if (el) el.checked = h.frontDoors;
          targetFrontDoorsOpen = h.frontDoors ? 1 : 0;
          if (instantCam) frontDoorsOpen = targetFrontDoorsOpen;
        }
        if (typeof h.slidingDoors === 'boolean') {
          const el = document.getElementById('chk-sliding-doors'); if (el) el.checked = h.slidingDoors;
          targetSlidingDoorsOpen = h.slidingDoors ? 1 : 0;
          if (instantCam) slidingDoorsOpen = targetSlidingDoorsOpen;
        }
        if (typeof h.tailgate === 'boolean') {
          const el = document.getElementById('chk-tailgate'); if (el) el.checked = h.tailgate;
          targetTailgateOpen = h.tailgate ? 1 : 0;
          if (instantCam) tailgateOpen = targetTailgateOpen;
        }
        if (typeof h.bedUnfold === 'number') {
          targetBedUnfold = h.bedUnfold;
          if (instantCam) bedUnfold = targetBedUnfold;
        }
        if (typeof h.bedFrameMode === 'string') bedFrameMode = h.bedFrameMode;
        if (typeof h.mattressOn === 'boolean') mattressOn = h.mattressOn;
        if (typeof h.drawerPull === 'number') {
          targetDrawerPull = h.drawerPull;
          if (instantCam) drawerPull = targetDrawerPull;
        }
        if (typeof h.shadesOn === 'boolean') shadesOn = h.shadesOn;
        if (typeof h.rackMounted === 'boolean') {
          rackMounted = h.rackMounted;
          const el = document.getElementById('chk-rear-rack'); if (el) el.checked = rackMounted;
        }
        if (typeof h.rackFold === 'number') {
          targetRackFold = h.rackFold;
          if (instantCam) rackFold = targetRackFold;
        }
        if (typeof h.rackLoad === 'string') rackLoad = h.rackLoad;
        if (typeof h.showerTentOn === 'boolean') showerTentOn = h.showerTentOn;
      }

      if (stepObj && stepObj.cam) {
        targetCam = { ...stepObj.cam };
        if (instantCam) cam = { ...stepObj.cam };
      }
      syncClipCamBtn();
      meshDirty = true;
      if (instantCam) render3D();
      requestRender();
    }

    // Export both global handlers (for inline HTML attributes) and structured T7Engine API
    Object.assign(window, {
      cyclePaintPreset,
      onSelectSeatPreset,
      onSelectSeatFold,
      cycleTableMode,
      onTableSlider,
      focusCabinConfig,
      toggleClipCam,
      zoomBy,
      resetStepCam,
      onToggleLayer,
      toggleFrontDoors,
      toggleSlidingDoors,
      toggleTailgate,
      togglePryAnim,
      toggleSharedRack,
      T7Engine: {
        applyScenarioState,
        applyStepState,
        render3D,
        requestRender,
        setAmbientColor(rgb) { ambColor = rgb; meshDirty = true; requestRender(); },
        setNightMode(v) { nightMode = !!v; meshDirty = true; requestRender(); },
        getNightMode() { return nightMode; },
        setBedUnfold(v) {
          if (v && seatPresetId !== '2_cargo') applySeatFoldTargets('all_flat', true);
          targetBedUnfold = typeof v === 'number' ? v : (v ? 1 : 0);
          syncTableUI();
          meshDirty = true; requestRender();
        },
        getBedUnfold() { return targetBedUnfold > 0.5; },
        setBedFrameMode(m) {
          bedFrameMode = (m === 'multiflex') ? 'multiflex' : 'alu_slat';
          meshDirty = true; requestRender();
        },
        getBedFrameMode() { return bedFrameMode; },
        setMattressOn(v) { mattressOn = !!v; meshDirty = true; requestRender(); },
        getMattressOn() { return mattressOn; },
        setDrawerPull(v) {
          if (v) {
            const tg = document.getElementById('chk-tailgate');
            if (tg) tg.checked = true;
            targetTailgateOpen = 1;
          }
          targetDrawerPull = v ? 1 : 0;
          meshDirty = true; requestRender();
        },
        getDrawerPull() { return targetDrawerPull > 0.5; },
        setShadesOn(v) { shadesOn = !!v; meshDirty = true; requestRender(); },
        getShadesOn() { return shadesOn; },
        setRackMounted(v) {
          rackMounted = !!v;
          const el = document.getElementById('chk-rear-rack');
          if (el) el.checked = rackMounted;
          meshDirty = true; requestRender();
        },
        getRackMounted() { return rackMounted || activeScenarioId === 'rear-carrier'; },
        setRackFold(v) {
          targetRackFold = typeof v === 'number' ? v : (v ? 1 : 0);
          if (targetRackFold < 0.3) rackLoad = 'none';
          meshDirty = true; requestRender();
        },
        getRackFold() { return targetRackFold > 0.5; },
        setRackLoad(mode) {
          rackLoad = mode || 'none';
          if (rackLoad === 'bikes' || rackLoad === 'cargo') {
            targetRackFold = 1;
          }
          meshDirty = true; requestRender();
        },
        getRackLoad() { return rackLoad; },
        setShowerTentOn(v) {
          showerTentOn = !!v;
          if (showerTentOn) {
            const tg = document.getElementById('chk-tailgate');
            if (tg) tg.checked = true;
            targetTailgateOpen = 1;
          }
          meshDirty = true; requestRender();
        },
        getShowerTentOn() { return showerTentOn; },
        getDiag() {
          return {
            linked: gl ? gl.getProgramParameter(prog, gl.LINK_STATUS) : false,
            glErr: gl ? gl.getError() : -1,
            opaqueVerts: cachedOpaqueVerts,
            glassVerts: cachedTransGlassVerts,
            pryVerts: cachedTransPryVerts,
            scenario: activeScenarioId,
            step: currentStep,
            bedFrameMode,
            mattressOn,
            rackFold,
            rackLoad,
            showerTentOn
          };
        }
      }
    });
})();
