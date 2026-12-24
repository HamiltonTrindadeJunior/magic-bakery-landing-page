  /* ---------- Interactive 3D Cake Configurator + Live Pricing ---------- */
  var cfg = {
    coating: 'chocolate',
    tiers: 2,
    size: 'm',
    batter: 'chocolate',
    filling: 'brigadeiro',
    topper: 'cerejas-ouro'
  };
  var cake3D = null;

  function calcCakePriceBRL() {
    var cc = D.cakeConfig;
    var s = cc.sizes.find(function (x) { return x.id === cfg.size; }) || cc.sizes[0];
    var t = cc.tiers.find(function (x) { return x.count === cfg.tiers; }) || cc.tiers[0];
    var co = cc.coatings.find(function (x) { return x.id === cfg.coating; }) || cc.coatings[0];
    var ba = cc.batters.find(function (x) { return x.id === cfg.batter; }) || cc.batters[0];
    var fi = cc.fillings.find(function (x) { return x.id === cfg.filling; }) || cc.fillings[0];
    var tp = cc.toppers.find(function (x) { return x.id === cfg.topper; }) || cc.toppers[0];
    return cc.basePriceBRL + s.addBRL + t.addBRL + co.addBRL + ba.addBRL + fi.addBRL + tp.addBRL;
  }

  function getCakeSummaryText() {
    var cc = D.cakeConfig;
    var s = cc.sizes.find(function (x) { return x.id === cfg.size; });
    var t = cc.tiers.find(function (x) { return x.count === cfg.tiers; });
    var co = cc.coatings.find(function (x) { return x.id === cfg.coating; });
    var ba = cc.batters.find(function (x) { return x.id === cfg.batter; });
    var fi = cc.fillings.find(function (x) { return x.id === cfg.filling; });
    var tp = cc.toppers.find(function (x) { return x.id === cfg.topper; });
    return [loc(t.label), loc(s.label), loc(co.label), loc(ba.label), loc(fi.label), loc(tp.label)].join(' · ');
  }

  function renderConfiguratorUI() {
    var cc = D.cakeConfig;
    function fillChips(id, items, currentVal, onPick, getKey, showSwatch) {
      var box = document.getElementById(id);
      if (!box) return;
      box.textContent = '';
      items.forEach(function (it) {
        var val = getKey(it);
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'opt-chip';
        btn.setAttribute('aria-pressed', String(val === currentVal));
        if (showSwatch) {
          var sw = document.createElement('span');
          sw.className = 'opt-dot';
          sw.style.background = it.swatch || it.color;
          btn.appendChild(sw);
        }
        var lbl = document.createElement('span');
        lbl.textContent = loc(it.label);
        btn.appendChild(lbl);
        btn.addEventListener('click', function () { onPick(val); renderConfiguratorUI(); if (cake3D) cake3D.update(cfg); });
        box.appendChild(btn);
      });
    }
    fillChips('cfgCoatingChips', cc.coatings, cfg.coating, function (v) { cfg.coating = v; }, function (x) { return x.id; }, true);
    fillChips('cfgTierChips', cc.tiers, cfg.tiers, function (v) { cfg.tiers = v; }, function (x) { return x.count; }, false);
    fillChips('cfgSizeChips', cc.sizes, cfg.size, function (v) { cfg.size = v; }, function (x) { return x.id; }, false);
    fillChips('cfgBatterChips', cc.batters, cfg.batter, function (v) { cfg.batter = v; }, function (x) { return x.id; }, false);
    fillChips('cfgFillingChips', cc.fillings, cfg.filling, function (v) { cfg.filling = v; }, function (x) { return x.id; }, false);
    fillChips('cfgTopperChips', cc.toppers, cfg.topper, function (v) { cfg.topper = v; }, function (x) { return x.id; }, false);

    var priceEl = document.getElementById('cfgLivePrice');
    if (priceEl) priceEl.textContent = fmtMoney(calcCakePriceBRL());
  }

  var btnOrderCake = document.getElementById('cfgOrderBtn');
  var btnAddCake = document.getElementById('cfgAddCartBtn');
  function pushConfiguredCake(scrollToOrder) {
    var price = calcCakePriceBRL();
    var summary = getCakeSummaryText();
    var key = 'custom:' + [cfg.size, cfg.tiers, cfg.coating, cfg.batter, cfg.filling, cfg.topper].join('-');
    addToCart({
      key: key,
      name: { pt: 'Bolo Personalizado 3D', en: 'Custom 3D Cake', es: 'Pastel Personalizado 3D' },
      meta: summary,
      priceBRL: price,
      qty: 1
    });
    showToast(ui().cfgAddedToast);
    if (scrollToOrder) {
      var ord = document.getElementById('pedido');
      if (ord) ord.scrollIntoView({ behavior: 'smooth' });
    }
  }
  if (btnAddCake) btnAddCake.addEventListener('click', function () { pushConfiguredCake(false); });
  if (btnOrderCake) btnOrderCake.addEventListener('click', function () { pushConfiguredCake(true); });

  /* Lazy-load Three.js when configurator nears viewport (keeps Hero LCP lightning fast) */
  function showCfgFallback() {
    var mount = document.getElementById('cfgCanvasMount');
    if (!mount) return;
    mount.innerHTML =
      '<div style="text-align:center;padding:12px">' +
      '<img src="assets/webp/bolo-chocolate-pro-800.webp" alt="Bolo artesanal da Magic Bakery" style="max-height:260px;margin:0 auto;border-radius:20px;box-shadow:var(--shadow)"/>' +
      '<p style="font-size:.82rem;color:var(--muted);margin:10px 0 0;font-weight:800">' + escapeHtml(ui().fallbackMsg) + '</p>' +
      '</div>';
  }

  function initThreeCake() {
    var cv = document.getElementById('cfgCanvas');
    if (!cv || !window.THREE) { showCfgFallback(); return; }
    var THREE = window.THREE;
    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch (e) { showCfgFallback(); return; }

    var mobile = window.innerWidth < 760;
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2));
    renderer.shadowMap.enabled = !mobile;

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(0, 2.1, 7.2);

    // Studio 3-point lighting
    scene.add(new THREE.AmbientLight(0xfff1d6, 0.95));
    var key = new THREE.DirectionalLight(0xffffff, 1.35);
    key.position.set(4.5, 6.5, 5.5);
    scene.add(key);
    var fill = new THREE.DirectionalLight(0xffb6c1, 0.6);
    fill.position.set(-5, 2.5, 3);
    scene.add(fill);
    var rim = new THREE.DirectionalLight(0xffd27d, 0.75);
    rim.position.set(-2, 4, -5);
    scene.add(rim);

    var rootCake = new THREE.Group();
    scene.add(rootCake);

    // Gold pedestal stand (always present)
    var standMat = new THREE.MeshStandardMaterial({ color: 0xe8b85a, metalness: 0.55, roughness: 0.22 });
    var pedestalMat = new THREE.MeshStandardMaterial({ color: 0xc4913c, metalness: 0.6, roughness: 0.28 });
    var plate = new THREE.Mesh(new THREE.CylinderGeometry(2.15, 1.9, 0.14, 52), standMat);
    plate.position.y = -0.07;
    rootCake.add(plate);
    var stem = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.78, 0.56, 36), pedestalMat);
    stem.position.y = -0.42;
    rootCake.add(stem);

    var dynamicGroup = new THREE.Group();
    rootCake.add(dynamicGroup);

    // Orbiting magic sparkles
    var spGeo = new THREE.BufferGeometry();
    var spN = mobile ? 30 : 56;
    var spPos = new Float32Array(spN * 3);
    for (var si = 0; si < spN; si++) {
      var a = (si / spN) * Math.PI * 2;
      var rad = 2.1 + (si % 5) * 0.26;
      spPos[si * 3] = Math.cos(a) * rad;
      spPos[si * 3 + 1] = 0.2 + (si % 7) * 0.42;
      spPos[si * 3 + 2] = Math.sin(a) * rad;
    }
    spGeo.setAttribute('position', new THREE.BufferAttribute(spPos, 3));
    var sparkles = new THREE.Points(spGeo, new THREE.PointsMaterial({ color: 0xf2ce84, size: 0.085, transparent: true, opacity: 0.85 }));
    scene.add(sparkles);

    function clearGroup(grp) {
      while (grp.children.length) {
        var child = grp.children[0];
        if (child.geometry) child.geometry.dispose();
        if (child.material && child.material.dispose) child.material.dispose();
        grp.remove(child);
      }
    }

    function buildCake(state) {
      clearGroup(dynamicGroup);
      var co = D.cakeConfig.coatings.find(function (x) { return x.id === state.coating; }) || D.cakeConfig.coatings[0];
      var ba = D.cakeConfig.batters.find(function (x) { return x.id === state.batter; }) || D.cakeConfig.batters[0];
      var coatMat = new THREE.MeshStandardMaterial({ color: co.color, roughness: 0.48, metalness: 0.04 });
      var glazeMat = new THREE.MeshStandardMaterial({ color: co.glaze, roughness: 0.18, metalness: 0.12 });
      var creamMat = new THREE.MeshStandardMaterial({ color: 0xfff5e4, roughness: 0.42 });
      var innerBandMat = new THREE.MeshStandardMaterial({ color: ba.color, roughness: 0.72 });
      var goldMat = new THREE.MeshStandardMaterial({ color: 0xf2c96c, metalness: 0.75, roughness: 0.18 });
      var berryMat = new THREE.MeshStandardMaterial({ color: 0xc1121f, roughness: 0.22 });
      var leafMat = new THREE.MeshStandardMaterial({ color: 0x2d6a4f, roughness: 0.55 });
      var brigMat = new THREE.MeshStandardMaterial({ color: 0x3b1d0e, roughness: 0.35 });

      var tierDefs = [
        { r: 1.56, h: 0.86 },
        { r: 1.15, h: 0.76 },
        { r: 0.78, h: 0.66 }
      ];
      var y = 0;
      for (var t = 0; t < state.tiers; t++) {
        var def = tierDefs[t];
        var mesh = new THREE.Mesh(new THREE.CylinderGeometry(def.r * 0.985, def.r, def.h, 52), t === 0 ? coatMat : (t % 2 === 1 ? creamMat : coatMat));
        mesh.position.y = y + def.h / 2;
        dynamicGroup.add(mesh);

        // Subtle batter ribbon peek
        var ribbon = new THREE.Mesh(new THREE.CylinderGeometry(def.r + 0.008, def.r + 0.008, 0.08, 52), innerBandMat);
        ribbon.position.y = y + def.h * 0.48;
        dynamicGroup.add(ribbon);

        // Piped cream collar at base of each tier
        var pipingCount = Math.max(14, Math.round(def.r * 16));
        for (var pi = 0; pi < pipingCount; pi++) {
          var pa = (pi / pipingCount) * Math.PI * 2;
          var puff = new THREE.Mesh(new THREE.SphereGeometry(0.085, 10, 8), creamMat);
          puff.position.set(Math.cos(pa) * (def.r * 0.99), y + 0.05, Math.sin(pa) * (def.r * 0.99));
          dynamicGroup.add(puff);
        }

        // Glaze cap + realistic drips
        var cap = new THREE.Mesh(new THREE.CylinderGeometry(def.r + 0.025, def.r + 0.02, 0.12, 52), glazeMat);
        cap.position.y = y + def.h - 0.02;
        dynamicGroup.add(cap);

        if (co.drip) {
          var dCount = Math.max(10, Math.round(def.r * 10));
          for (var di = 0; di < dCount; di++) {
            var da = (di / dCount) * Math.PI * 2 + 0.12;
            var len = 0.16 + ((di * 7 + t * 3) % 4) * 0.09;
            var drip = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.042, len, 10), glazeMat);
            drip.position.set(Math.cos(da) * (def.r + 0.015), y + def.h - 0.07 - len / 2, Math.sin(da) * (def.r + 0.015));
            dynamicGroup.add(drip);
            var dropTip = new THREE.Mesh(new THREE.SphereGeometry(0.046, 10, 8), glazeMat);
            dropTip.position.set(Math.cos(da) * (def.r + 0.015), y + def.h - 0.07 - len, Math.sin(da) * (def.r + 0.015));
            dynamicGroup.add(dropTip);
          }
        }
        y += def.h;
      }

      // Top decoration based on chosen topper
      var topR = tierDefs[state.tiers - 1].r * 0.62;
      var topY = y + 0.08;
      if (state.topper === 'morangos') {
        for (var mi = 0; mi < 6; mi++) {
          var ma = (mi / 6) * Math.PI * 2;
          var sb = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.28, 12), berryMat);
          sb.rotation.x = Math.PI;
          sb.position.set(Math.cos(ma) * topR, topY + 0.08, Math.sin(ma) * topR);
          dynamicGroup.add(sb);
          var lf = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.02, 0.05, 6), leafMat);
          lf.position.set(Math.cos(ma) * topR, topY + 0.22, Math.sin(ma) * topR);
          dynamicGroup.add(lf);
        }
      } else if (state.topper === 'brigadeiros') {
        for (var bi = 0; bi < 7; bi++) {
          var ba2 = (bi / 7) * Math.PI * 2;
          var ball = new THREE.Mesh(new THREE.SphereGeometry(0.13, 14, 12), brigMat);
          ball.position.set(bi === 6 ? 0 : Math.cos(ba2) * topR, topY + 0.07, bi === 6 ? 0 : Math.sin(ba2) * topR);
          dynamicGroup.add(ball);
        }
      } else {
        // Default: fresh cherries ring + center cherry
        for (var ci = 0; ci < 7; ci++) {
          var cang = (ci / 7) * Math.PI * 2;
          var chMesh = new THREE.Mesh(new THREE.SphereGeometry(0.125, 14, 12), berryMat);
          chMesh.position.set(Math.cos(cang) * topR, topY + 0.06, Math.sin(cang) * topR);
          dynamicGroup.add(chMesh);
        }
        var centerCherry = new THREE.Mesh(new THREE.SphereGeometry(0.145, 16, 12), berryMat);
        centerCherry.position.set(0, topY + 0.1, 0);
        dynamicGroup.add(centerCherry);
      }

      // Smooth center height target
      targetY = (y * 0.45);
    }

    var rotY = 0.4, velY = 0, rotX = 0.18, zoomZ = 7.2, targetZoomZ = 7.2, targetY = 0.7;
    var dragging = false, lastX = 0, lastY = 0, lastInteract = 0, visible = true;

    function resize() {
      var w = cv.clientWidth || 420;
      var h = cv.clientHeight || 330;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });

    cv.addEventListener('pointerdown', function (e) {
      dragging = true; lastX = e.clientX; lastY = e.clientY; lastInteract = performance.now();
      cv.setPointerCapture && cv.setPointerCapture(e.pointerId);
    });
    window.addEventListener('pointerup', function () { dragging = false; });
    cv.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var dx = e.clientX - lastX;
      var dy = e.clientY - lastY;
      lastX = e.clientX; lastY = e.clientY;
      rotY += dx * 0.011;
      velY = dx * 0.011;
      rotX = Math.max(-0.22, Math.min(0.65, rotX + dy * 0.006));
      lastInteract = performance.now();
    });
    cv.addEventListener('wheel', function (e) {
      e.preventDefault();
      targetZoomZ = Math.max(4.6, Math.min(10.5, targetZoomZ + e.deltaY * 0.004));
      lastInteract = performance.now();
    }, { passive: false });

    var btnZi = document.getElementById('cfgZoomIn');
    var btnZo = document.getElementById('cfgZoomOut');
    var btnZr = document.getElementById('cfgResetView');
    if (btnZi) btnZi.addEventListener('click', function () { targetZoomZ = Math.max(4.6, targetZoomZ - 0.8); lastInteract = performance.now(); });
    if (btnZo) btnZo.addEventListener('click', function () { targetZoomZ = Math.min(10.5, targetZoomZ + 0.8); lastInteract = performance.now(); });
    if (btnZr) btnZr.addEventListener('click', function () { rotY = 0.4; rotX = 0.18; targetZoomZ = 7.2; lastInteract = 0; });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }, { threshold: 0.05 }).observe(cv);
    }

    buildCake(cfg);

    function animate(t) {
      requestAnimationFrame(animate);
      if (!visible || document.hidden) return;
      var s = t * 0.001;
      if (!dragging) {
        if (Math.abs(velY) > 0.0005) { rotY += velY; velY *= 0.92; }
        else if (performance.now() - lastInteract > 2200) rotY += 0.0055;
      }
      zoomZ += (targetZoomZ - zoomZ) * 0.1;
      rootCake.rotation.y = rotY;
      rootCake.rotation.x = rotX;
      rootCake.position.y = Math.sin(s * 1.6) * 0.05;
      camera.position.set(0, targetY + 1.15, zoomZ);
      camera.lookAt(0, targetY * 0.85, 0);
      sparkles.rotation.y = -s * 0.22;
      renderer.render(scene, camera);
    }
    requestAnimationFrame(animate);

    cake3D = { update: buildCake };
  }

  // Defer loading Three.js until configurator section is close (huge mobile perf win!)
  var cfgSection = document.getElementById('configurador');
  var threeLoading = false;
  function loadThreeNow() {
    if (threeLoading) return;
    threeLoading = true;
    if (window.THREE) { initThreeCake(); return; }
    var sc = document.createElement('script');
    sc.src = 'assets/three.min.js';
    sc.defer = true;
    sc.onload = initThreeCake;
    sc.onerror = showCfgFallback;
    document.head.appendChild(sc);
  }
  if (cfgSection && 'IntersectionObserver' in window) {
    var obs3d = new IntersectionObserver(function (es) {
      if (es[0].isIntersecting) { obs3d.disconnect(); loadThreeNow(); }
    }, { rootMargin: '80px 0px' });
    obs3d.observe(cfgSection);
    var heroCfgLink = document.querySelector('a[href="#configurador"]');
    if (heroCfgLink) heroCfgLink.addEventListener('click', loadThreeNow, { once: true });
  } else {
    setTimeout(loadThreeNow, 2500);
  }
