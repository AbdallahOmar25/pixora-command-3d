{
  const $ = id => document.getElementById(id);
  const R = document.documentElement;
  let lang = 'ar', region = 'global', tf = '24h', stFilter = 'all', searchQ = '', theme = 'pixora';

  const I18N = {
    ar: {
      sub:'مركز القيادة ثلاثي الأبعاد', navOver:'نظرة عامة', navNodes:'خريطة السيرفرات 3D', navAi:'مساعد الذكاء الاصطناعي', navOps:'العمليات الحية',
      accent:'اللون', title:'مركز عمليات الذكاء الاصطناعي', subtitle:'مراقبة حيّة للأداء العالمي ونقاط الاستجابة السحابية',
      globeT:'خريطة الكوكب والسيرفرات 3D', globeS:'اسحب للتدوير، استخدم عجلة الماوس أو إصبعين للـ Zoom In/Out، أو اضغط على أي مدينة',
      hudNode:'النقطة النشطة:', hudZoom:'الزوم:', hudLat:'الاستجابة:', aiT:'مساعد PixOra الذكي', aiS:'تحليل فوري لبيانات المنطقة المختارة',
      send:'إرسال', chartT:'مؤشر الأداء والطلبات', chartS:'مرّر على النقاط لعرض التفاصيل اللحظية',
      opsT:'سجل العمليات والوكلاء', opsS:'تحديث لحظي بالـ Request ID وزمن التنفيذ',
      stAll:'الكل', stOk:'مكتمل', stRun:'قيد التشغيل', stWarn:'تنبيه',
      thAgent:'الوكيل / الخدمة', thReg:'المنطقة', thLat:'الاستجابة', thVal:'الحجم / الوقت', thSt:'الحالة',
      searchPh:'ابحث في العمليات أو الوكلاء...', aiPh:'اسأل المساعد عن الأداء أو السيرفرات...',
      langBtn:'English',
      kpis:['الإيرادات الذكية','طلبات الـ AI / دقيقة','متوسط الاستجابة','الوكلاء النشطون'],
      health:['معالجات GPU الذكية','نسبة كاش السحابة (Edge)','استهلاك الذاكرة','سرعة التوكنز (tok/s)'],
      prompts:['لخّص أداء النهارده','أقوى منطقة نمواً','حالة السيرفرات والسرعة','توقع الأسبوع القادم']
    },
    en: {
      sub:'3D Operations Hub', navOver:'Overview', navNodes:'3D Global Nodes', navAi:'AI Copilot', navOps:'Live Operations',
      accent:'Accent', title:'AI Operations Command Center', subtitle:'Real-time global telemetry & autonomous edge orchestration',
      globeT:'3D Satellite Data Globe', globeS:'Drag to orbit, scroll or pinch to Zoom In/Out, or click any live datacenter pin',
      hudNode:'Active Hub:', hudZoom:'Zoom:', hudLat:'Latency:', aiT:'PixOra AI Copilot', aiS:'Instant insights grounded in live regional telemetry',
      send:'Send', chartT:'Throughput & AI Load', chartS:'Hover data points for live telemetry breakdown',
      opsT:'Live Agents & Deployments', opsS:'Real-time trace log with latency and status',
      stAll:'All', stOk:'200 OK', stRun:'Running', stWarn:'Alert',
      thAgent:'Agent / Service', thReg:'Region', thLat:'Latency', thVal:'Volume / Time', thSt:'Status',
      searchPh:'Search agents or regions...', aiPh:'Ask Copilot about revenue, latency, or load...',
      langBtn:'العربية',
      kpis:['AI-Driven Revenue','AI Requests / min','Avg Edge Latency','Active Agents'],
      health:['GPU Inference Cluster','Edge Cache Hit Ratio','Worker Memory Pool','Token Throughput'],
      prompts:['Summarize today','Top growth region','Edge latency health','Next week forecast']
    }
  };

  const REGIONS = {
    global: { ar:'عالمي', en:'Global', lat:22, lon:35, zoom:5.0, rev:'$148,920', revD:'+24.8%', req:42800, reqD:'+18.2%', ping:18, latD:'Optimal', ag:128, agD:'96% Load',
      health:[78, 98.4, 62, 86], healthTxt:['78%','98.4%','62%','14.2K/s'],
      series:{ '24h':[32,38,35,44,51,48,59,64,61,72,78,84], '7d':[48,54,52,63,70,76,84], '30d':[30,36,42,45,53,58,64,71,77,84] } },
    egypt:  { ar:'مصر · القاهرة', en:'Egypt · Cairo', lat:30.0, lon:31.2, zoom:3.35, rev:'$38,450', revD:'+31.4%', req:12400, reqD:'+27.1%', ping:14, latD:'Fastest', ag:36, agD:'94% Load',
      health:[71, 99.1, 54, 82], healthTxt:['71%','99.1%','54%','4.6K/s'],
      series:{ '24h':[24,29,34,40,46,52,58,65,69,75,82,89], '7d':[40,46,51,60,68,79,89], '30d':[22,28,35,44,52,60,68,76,83,89] } },
    gulf:   { ar:'الخليج · الرياض', en:'Gulf · Riyadh', lat:24.7, lon:46.7, zoom:3.35, rev:'$54,180', revD:'+28.6%', req:14900, reqD:'+21.5%', ping:16, latD:'Optimal', ag:42, agD:'97% Load',
      health:[83, 98.8, 66, 91], healthTxt:['83%','98.8%','66%','5.4K/s'],
      series:{ '24h':[38,42,45,50,55,53,62,68,72,76,81,86], '7d':[52,58,61,67,73,80,86], '30d':[34,40,46,51,58,64,70,76,81,86] } },
    europe: { ar:'أوروبا · فرانكفورت', en:'Europe · Frankfurt', lat:50.1, lon:8.7, zoom:3.35, rev:'$34,210', revD:'+16.2%', req:9300, reqD:'+12.4%', ping:19, latD:'Stable', ag:28, agD:'91% Load',
      health:[68, 97.9, 59, 74], healthTxt:['68%','97.9%','59%','2.7K/s'],
      series:{ '24h':[30,33,36,41,44,43,49,54,57,61,65,70], '7d':[44,48,50,55,60,66,70], '30d':[28,32,37,42,47,51,56,61,66,70] } },
    asia:   { ar:'آسيا · شنغهاي', en:'Asia · Shanghai', lat:31.2, lon:121.5, zoom:3.35, rev:'$22,080', revD:'+22.9%', req:6200, reqD:'+19.0%', ping:21, latD:'Healthy', ag:22, agD:'89% Load',
      health:[64, 98.2, 51, 69], healthTxt:['64%','98.2%','51%','1.5K/s'],
      series:{ '24h':[20,25,28,33,39,42,48,52,56,63,68,74], '7d':[35,41,46,52,59,67,74], '30d':[19,24,30,36,43,50,57,63,69,74] } }
  };

  const OPS = [
    { id:'req_9a4f', name:'PixOra Vision Agent v4', reg:'egypt', lat:12, vol:'4.8K req', st:'ok' },
    { id:'req_7c1d', name:'Souq Gharib Edge Sync', reg:'egypt', lat:15, vol:'3.1K req', st:'run' },
    { id:'req_5e8b', name:'Riyadh Commerce Copilot', reg:'gulf', lat:16, vol:'6.4K req', st:'ok' },
    { id:'req_2f9a', name:'Yousra Store Smart Pricing', reg:'gulf', lat:17, vol:'2.9K req', st:'run' },
    { id:'req_8b3c', name:'AURA 3D Shader CDN', reg:'europe', lat:19, vol:'5.2K req', st:'ok' },
    { id:'req_4d2e', name:'Frankfurt Fraud Guard', reg:'europe', lat:24, vol:'1.8K req', st:'warn' },
    { id:'req_6a7f', name:'Shanghai Multilingual LLM', reg:'asia', lat:21, vol:'4.1K req', st:'ok' },
    { id:'req_1c5b', name:'Cloudflare KV Edge Cache', reg:'asia', lat:18, vol:'2.6K req', st:'run' }
  ];

  const SPARKS = [[12,18,16,24,22,30,28,36],[10,14,20,18,26,30,32,38],[30,28,25,24,22,20,19,18],[14,16,19,22,25,27,31,34]];

  function sparkSvg(vals) {
    const max = Math.max(...vals), min = Math.min(...vals);
    const pts = vals.map((v, i) => `${((i / (vals.length - 1)) * 180).toFixed(1)},${(30 - ((v - min) / (max - min || 1)) * 24).toFixed(1)}`).join(' ');
    return `<svg class="spark" viewBox="0 0 180 34" preserveAspectRatio="none"><polyline fill="none" stroke="var(--hi)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" points="${pts}"/></svg>`;
  }

  function nowTime() {
    const d = new Date();
    return d.toTimeString().slice(0, 8);
  }

  function renderUI() {
    const d = I18N[lang], reg = REGIONS[region];
    R.lang = lang; R.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i]').forEach(el => { if (d[el.dataset.i]) el.textContent = d[el.dataset.i]; });
    $('langToggle').textContent = d.langBtn;
    $('searchBox').placeholder = d.searchPh;
    $('aiInput').placeholder = d.aiPh;
    $('hudRegion').textContent = lang === 'ar' ? reg.ar : reg.en;
    $('hudPing').textContent = reg.ping + ' ms';

    $('regionBtns').innerHTML = Object.keys(REGIONS).map(k =>
      `<button type="button" class="rbtn${k === region ? ' on' : ''}" data-reg="${k}">${lang === 'ar' ? REGIONS[k].ar.split('·')[0].trim() : REGIONS[k].en.split('·')[0].trim()}</button>`
    ).join('');

    const reqStr = (reg.req / 1000).toFixed(1) + 'K';
    const vals = [[reg.rev, reg.revD, 'up'], [reqStr, reg.reqD, 'up'], [reg.ping + ' ms', reg.latD, 'hi'], [String(reg.ag), reg.agD, 'hi']];
    $('kpiGrid').innerHTML = vals.map(([v, dl, cls], i) => `
      <article class="card3d">
        <div class="kpi-top"><span>${d.kpis[i]}</span><span class="delta ${cls}">${dl}</span></div>
        <div class="kpi-val" id="kpiV${i}">${v}</div>
        ${sparkSvg(SPARKS[i])}
      </article>`).join('');

    $('healthStrip').innerHTML = d.health.map((lbl, i) => `
      <div class="hmeter">
        <div class="hmeter-top"><span>${lbl}</span><b id="hmT${i}">${reg.healthTxt[i]}</b></div>
        <div class="hbar"><i id="hmB${i}" style="width:${reg.health[i]}%"></i></div>
      </div>`).join('');

    $('promptChips').innerHTML = d.prompts.map((p, i) => `<button type="button" class="pchip" data-pi="${i}">${p}</button>`).join('');
    renderChart();
    renderOps();
    bind3DCards();
  }

  function renderChart() {
    const svg = $('perfChart'), tip = $('chartTip');
    const data = REGIONS[region].series[tf];
    const W = 560, H = 210, padX = 20, padY = 20;
    const max = Math.max(...data) * 1.12;
    const pts = data.map((v, i) => ({ x: padX + (i / (data.length - 1)) * (W - padX * 2), y: H - padY - (v / max) * (H - padY * 2), v }));
    const line = pts.map((p, i) => (i ? 'L' : 'M') + p.x.toFixed(1) + ',' + p.y.toFixed(1)).join(' ');
    const area = line + ` L${pts[pts.length - 1].x},${H - padY} L${pts[0].x},${H - padY} Z`;
    svg.innerHTML = `
      <defs><linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="var(--hi)" stop-opacity=".42"/><stop offset="100%" stop-color="var(--ac)" stop-opacity="0"/></linearGradient></defs>
      ${[0.25, 0.5, 0.75].map(g => `<line x1="${padX}" y1="${padY + g * (H - padY * 2)}" x2="${W - padX}" y2="${padY + g * (H - padY * 2)}" stroke="rgba(148,163,218,.12)" stroke-dasharray="4 4"/>`).join('')}
      <path d="${area}" fill="url(#cg)"/>
      <path d="${line}" fill="none" stroke="var(--hi)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      ${pts.map(p => `<circle class="cpt" cx="${p.x}" cy="${p.y}" r="5.5" fill="var(--bg)" stroke="var(--hi)" stroke-width="2.5" data-v="${p.v}" style="cursor:pointer"/>`).join('')}`;
    svg.querySelectorAll('.cpt').forEach(c => {
      c.onmouseenter = () => {
        const box = svg.getBoundingClientRect(), r = c.getBoundingClientRect();
        tip.style.display = 'block';
        tip.textContent = `${c.dataset.v}K req · ${tf.toUpperCase()}`;
        tip.style.left = Math.max(8, Math.min(box.width - 110, r.left - box.left - 35)) + 'px';
        tip.style.top = Math.max(4, r.top - box.top - 36) + 'px';
      };
      c.onmouseleave = () => { tip.style.display = 'none'; };
    });
  }

  function renderOps() {
    const d = I18N[lang], stMap = { ok: d.stOk, run: d.stRun, warn: d.stWarn };
    const ts = nowTime();
    const rows = OPS.filter(o =>
      (region === 'global' || o.reg === region) &&
      (stFilter === 'all' || o.st === stFilter) &&
      (!searchQ || o.name.toLowerCase().includes(searchQ) || o.id.includes(searchQ) || REGIONS[o.reg].en.toLowerCase().includes(searchQ) || REGIONS[o.reg].ar.includes(searchQ))
    );
    $('opsBody').innerHTML = rows.length ? rows.map(o => `
      <tr>
        <td><b>${o.name}</b><br><small class="mono" style="color:var(--mute);font-size:11px">${o.id}</small></td>
        <td>${lang === 'ar' ? REGIONS[o.reg].ar : REGIONS[o.reg].en}</td>
        <td class="mono">${o.lat} ms</td>
        <td class="mono">${o.vol} · <span style="color:var(--mute)">${ts}</span></td>
        <td><span class="badge ${o.st}">${stMap[o.st]}</span></td>
      </tr>`).join('') : `<tr><td colspan="5" style="text-align:center;color:var(--mute)">${lang === 'ar' ? 'لا توجد عمليات مطابقة' : 'No matching operations'}</td></tr>`;
  }

  /* ---------- Live Telemetry Heartbeat (Realistic subtle jitter) ---------- */
  setInterval(() => {
    const reg = REGIONS[region];
    const jitter = Math.round((Math.random() - 0.5) * 2);
    const livePing = Math.max(9, reg.ping + jitter);
    const liveReq = ((reg.req + Math.round((Math.random() - 0.45) * 420)) / 1000).toFixed(1) + 'K';
    if ($('kpiV1')) $('kpiV1').textContent = liveReq;
    if ($('kpiV2')) $('kpiV2').textContent = livePing + ' ms';
    if ($('hudPing')) $('hudPing').textContent = livePing + ' ms';
  }, 2600);

  /* ---------- Interactive AI Copilot ---------- */
  function addMsg(role, text) {
    const el = document.createElement('div');
    el.className = 'msg ' + role; el.textContent = text;
    $('chatLog').appendChild(el); $('chatLog').scrollTop = $('chatLog').scrollHeight;
    return el;
  }
  function replyAI(q) {
    const reg = REGIONS[region], rName = lang === 'ar' ? reg.ar : reg.en;
    let ans = '';
    if (lang === 'ar') {
      if (/نمو|أقوى/.test(q)) ans = `أعلى منطقة نمواً حالياً هي مصر · القاهرة بنسبة +31.4% وزمن استجابة 14 ms، تليها الخليج · الرياض بإيرادات $54,180.`;
      else if (/سيرفر|سرع/.test(q)) ans = `السيرفرات في (${rName}) تعمل بكفاءة 99.98% بمتوسط ${reg.ping} ms ونسبة كاش ${reg.healthTxt[1]} عبر ${reg.ag} وكيل نشط.`;
      else if (/توقع|أسبوع/.test(q)) ans = `بناءً على منحنى ${tf.toUpperCase()} في (${rName})، يُتوقع ارتفاع الطلبات +19% الأسبوع القادم مع سعة GPU متاحة بالكامل.`;
      else ans = `ملخص (${rName}): الإيرادات ${reg.rev} (${reg.revD})، استجابة ${reg.ping} ms، وكاش السحابة ${reg.healthTxt[1]}. كل الأنظمة مستقرة.`;
    } else {
      if (/growth|top/i.test(q)) ans = `Top growth hub is Egypt · Cairo at +31.4% (14 ms edge latency), followed by Gulf · Riyadh at $54,180.`;
      else if (/latency|health|server/i.test(q)) ans = `Edge nodes in ${rName} are at 99.98% uptime, ${reg.ping} ms latency, and ${reg.healthTxt[1]} cache hit ratio across ${reg.ag} agents.`;
      else if (/forecast|week/i.test(q)) ans = `Based on the ${tf.toUpperCase()} trend in ${rName}, traffic is projected to rise +19% next week well within GPU headroom.`;
      else ans = `${rName} Snapshot: Revenue ${reg.rev} (${reg.revD}), ${reg.ping} ms latency, ${reg.healthTxt[1]} cache hit. All systems nominal.`;
    }
    const el = addMsg('ai', ''); let i = 0;
    const iv = setInterval(() => { el.textContent = ans.slice(0, ++i); $('chatLog').scrollTop = $('chatLog').scrollHeight; if (i >= ans.length) clearInterval(iv); }, 13);
  }
  $('aiForm').onsubmit = e => { e.preventDefault(); const v = $('aiInput').value.trim(); if (!v) return; $('aiInput').value = ''; addMsg('usr', v); setTimeout(() => replyAI(v), 200); };
  $('promptChips').addEventListener('click', e => { const b = e.target.closest('.pchip'); if (!b) return; addMsg('usr', b.textContent); setTimeout(() => replyAI(b.textContent), 180); });

  /* ---------- 3D Interactive Card Tilt ---------- */
  function bind3DCards() {
    document.querySelectorAll('.card3d').forEach(c => {
      if (c.id === 'secGlobe' || c.id === 'secCopilot') return;
      const move = (x, y) => {
        const r = c.getBoundingClientRect();
        const px = Math.max(0, Math.min(r.width, x - r.left)), py = Math.max(0, Math.min(r.height, y - r.top));
        c.style.setProperty('--mx', px + 'px'); c.style.setProperty('--my', py + 'px');
        c.classList.add('is-3d');
        const nx = px / r.width - .5, ny = py / r.height - .5;
        c.style.transform = `perspective(900px) translateY(-6px) scale(1.02) rotateY(${(nx * 8).toFixed(2)}deg) rotateX(${(-ny * 8).toFixed(2)}deg)`;
      };
      const reset = () => { c.classList.remove('is-3d'); c.style.transform = ''; };
      c.onpointermove = e => { if (e.pointerType !== 'touch') move(e.clientX, e.clientY); };
      c.onpointerleave = reset;
      c.ontouchstart = e => e.touches[0] && move(e.touches[0].clientX, e.touches[0].clientY);
      c.ontouchend = () => setTimeout(reset, 220);
    });
  }

  /* ---------- Realistic Satellite 3D Planet Earth with Zoom In / Out & Projected City Pins ---------- */
  const globe3D = (() => {
    const T = window.THREE, cv = $('globeCanvas'), stage = $('globeStage'), labelsBox = $('globeLabels');
    if (!T || !cv) return { focus: () => {}, setTheme: () => {} };
    const r = new T.WebGLRenderer({ canvas: cv, alpha: true, antialias: true, powerPreference: 'high-performance' });
    r.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75));
    r.outputEncoding = T.sRGBEncoding;

    const sc = new T.Scene(), cam = new T.PerspectiveCamera(36, 1, 0.1, 100);
    let camZ = 5.0, targetZ = 5.0;
    const MIN_Z = 2.75, MAX_Z = 7.4;
    cam.position.set(0, 0, camZ);

    // Starfield backdrop
    const starGeo = new T.BufferGeometry(), starPos = [];
    for (let i = 0; i < 650; i++) {
      starPos.push((Math.random() - 0.5) * 40, (Math.random() - 0.5) * 26, -6 - Math.random() * 18);
    }
    starGeo.setAttribute('position', new T.Float32BufferAttribute(starPos, 3));
    sc.add(new T.Points(starGeo, new T.PointsMaterial({ color: 0xcbd5e1, size: 0.055, transparent: true, opacity: 0.55 })));

    const root = new T.Group(); sc.add(root);

    // 100% Photo-Realistic NASA Satellite Earth (4K Day + 2K Normal + 2K Specular + 2K City Lights + NASA Clouds)
    const tl = new T.TextureLoader();
    const dayTex = tl.load('textures/earth_day_4096.jpg'); dayTex.encoding = T.sRGBEncoding; dayTex.anisotropy = 8;
    const normTex = tl.load('textures/earth_normal_2048.jpg');
    const specTex = tl.load('textures/earth_specular_2048.jpg');
    const lightsTex = tl.load('textures/earth_lights_2048.png'); lightsTex.encoding = T.sRGBEncoding;
    const cloudsTex = tl.load('textures/earth_clouds_1024.png'); cloudsTex.encoding = T.sRGBEncoding;

    const globe = new T.Mesh(
      new T.SphereGeometry(1.6, 64, 48),
      new T.MeshPhongMaterial({
        map: dayTex,
        normalMap: normTex,
        normalScale: new T.Vector2(0.85, 0.85),
        specularMap: specTex,
        specular: new T.Color(0x557799),
        shininess: 22,
        emissiveMap: lightsTex,
        emissive: new T.Color(0xffcc66),
        emissiveIntensity: 0.35
      })
    );

    const clouds = new T.Mesh(
      new T.SphereGeometry(1.622, 48, 36),
      new T.MeshLambertMaterial({ map: cloudsTex, transparent: true, opacity: 0.62, depthWrite: false })
    );
    // Volumetric Atmospheric Halo
    const atmoMat = new T.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.14, side: T.BackSide });
    const atmo = new T.Mesh(new T.SphereGeometry(1.74, 36, 28), atmoMat);

    // Orbital telemetry ring
    const ringMat = new T.MeshBasicMaterial({ color: 0x5ee7ff, transparent: true, opacity: 0.24, side: T.DoubleSide });
    const orbit = new T.Mesh(new T.RingGeometry(2.04, 2.065, 72), ringMat);
    orbit.rotation.x = Math.PI * 0.43; orbit.rotation.y = 0.22;

    root.add(globe, clouds, atmo, orbit);

    const latLon = (lat, lon, rad = 1.62) => {
      const phi = (90 - lat) * Math.PI / 180, theta = (lon + 180) * Math.PI / 180;
      return new T.Vector3(-rad * Math.sin(phi) * Math.cos(theta), rad * Math.cos(phi), rad * Math.sin(phi) * Math.sin(theta));
    };

    const hubDefs = [
      { key:'egypt',  lat:30.0, lon:31.2,  name:'Cairo' },
      { key:'gulf',   lat:24.7, lon:46.7,  name:'Riyadh' },
      { key:'europe', lat:50.1, lon:8.7,   name:'Frankfurt' },
      { key:'asia',   lat:31.2, lon:121.5, name:'Shanghai' }
    ];
    const beaconMat = new T.MeshBasicMaterial({ color: 0x5ee7ff });
    const radarMat = new T.MeshBasicMaterial({ color: 0x5ee7ff, transparent: true, opacity: 0.55, side: T.DoubleSide });
    const hubNodes = hubDefs.map(h => {
      const pos = latLon(h.lat, h.lon, 1.62);
      const dot = new T.Mesh(new T.SphereGeometry(0.048, 14, 14), beaconMat);
      dot.position.copy(pos);
      const radar = new T.Mesh(new T.RingGeometry(0.06, 0.095, 24), radarMat.clone());
      radar.position.copy(pos.clone().multiplyScalar(1.01));
      radar.lookAt(pos.clone().multiplyScalar(2));
      root.add(dot, radar);

      const pin = document.createElement('button');
      pin.type = 'button'; pin.className = 'gpin';
      pin.innerHTML = `<i></i><span>${h.name}</span><b>${REGIONS[h.key].ping}ms</b>`;
      pin.onclick = e => {
        e.stopPropagation();
        region = h.key;
        focusLatLon(h.lat, h.lon, REGIONS[h.key].zoom);
        renderUI();
      };
      labelsBox.appendChild(pin);
      return { ...h, pos, radar, pin };
    });

    // Parabolic Data Arcs + Traveling Pulses
    const arcMat = new T.MeshBasicMaterial({ color: 0xe879c9, transparent: true, opacity: 0.65 });
    const pulses = [];
    [[0,1],[0,2],[1,3],[2,3],[0,3]].forEach(([a, b]) => {
      const pA = hubNodes[a].pos, pB = hubNodes[b].pos;
      const mid = pA.clone().add(pB).multiplyScalar(0.5).normalize().multiplyScalar(2.22);
      const curve = new T.QuadraticBezierCurve3(pA, mid, pB);
      root.add(new T.Mesh(new T.TubeGeometry(curve, 32, 0.009, 6, false), arcMat));
      const dot = new T.Mesh(new T.SphereGeometry(0.032, 10, 10), new T.MeshBasicMaterial({ color: 0xffffff }));
      root.add(dot);
      pulses.push({ curve, dot, t: Math.random(), sp: 0.004 + Math.random() * 0.004 });
    });

    sc.add(new T.AmbientLight(0xffffff, 0.72));
    const sun = new T.DirectionalLight(0xfffaf0, 1.55); sun.position.set(5, 2.5, 5); sc.add(sun);

    let drag = false, px = 0, py = 0, vx = 0, vy = 0, targetY = null, targetX = 0.35;
    function focusLatLon(lat, lon, z = 3.4) {
      targetY = -((lon + 90) * Math.PI / 180);
      targetX = Math.max(-0.85, Math.min(0.85, lat * Math.PI / 180 * 0.85));
      targetZ = Math.max(MIN_Z, Math.min(MAX_Z, z));
    }
    focusLatLon(26, 36, 4.9);

    function setZoom(nextZ) {
      targetZ = Math.max(MIN_Z, Math.min(MAX_Z, nextZ));
    }
    function updateZoomHud() {
      const pct = Math.round(((MAX_Z - camZ) / (MAX_Z - MIN_Z)) * 140 + 60);
      if ($('hudZoom')) $('hudZoom').textContent = pct + '%';
    }

    // Drag to rotate + Wheel Zoom In/Out + Pinch-to-Zoom on Mobile
    stage.addEventListener('wheel', e => {
      e.preventDefault();
      setZoom(targetZ + e.deltaY * 0.0032);
    }, { passive: false });

    let pinchDist = 0;
    stage.addEventListener('touchstart', e => {
      if (e.touches.length === 2) {
        pinchDist = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
      }
    }, { passive: true });
    stage.addEventListener('touchmove', e => {
      if (e.touches.length === 2) {
        const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
        if (pinchDist > 0) setZoom(targetZ - (d - pinchDist) * 0.014);
        pinchDist = d;
      }
    }, { passive: true });

    stage.onpointerdown = e => { if (e.target.closest('.zoom-ctrls,.gpin')) return; drag = true; px = e.clientX; py = e.clientY; targetY = null; };
    addEventListener('pointerup', () => { drag = false; });
    addEventListener('pointermove', e => {
      if (!drag) return;
      vx = (e.clientX - px) * 0.0055; vy = (e.clientY - py) * 0.0055;
      root.rotation.y += vx; root.rotation.x = Math.max(-0.95, Math.min(0.95, root.rotation.x + vy));
      px = e.clientX; py = e.clientY;
    });

    $('zoomIn').onclick = () => setZoom(targetZ - 0.75);
    $('zoomOut').onclick = () => setZoom(targetZ + 0.75);
    $('zoomReset').onclick = () => { region = 'global'; focusLatLon(26, 36, 4.9); renderUI(); };

    function resize() {
      const w = stage.clientWidth || 400, h = stage.clientHeight || 340;
      r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
    }
    addEventListener('resize', resize); resize();

    const tmpV = new T.Vector3();
    function loop(ms) {
      const s = ms / 1000;
      camZ += (targetZ - camZ) * 0.08;
      cam.position.z = camZ;
      updateZoomHud();

      if (!drag) {
        if (targetY !== null) {
          root.rotation.y += (targetY - root.rotation.y) * 0.07;
          root.rotation.x += (targetX - root.rotation.x) * 0.07;
          if (Math.abs(targetY - root.rotation.y) < 0.008 && Math.abs(targetX - root.rotation.x) < 0.008) targetY = null;
        } else {
          root.rotation.y += 0.0022 + vx; vx *= 0.92;
        }
      }
      clouds.rotation.y += 0.0009;
      orbit.rotation.z += 0.003;
      pulses.forEach(p => { p.t = (p.t + p.sp) % 1; p.dot.position.copy(p.curve.getPoint(p.t)); });

      // Update 3D projected city pins + pulsing radar rings
      root.updateMatrixWorld();
      const w = stage.clientWidth, h = stage.clientHeight;
      hubNodes.forEach((n, idx) => {
        const pulse = 1 + ((s * 0.9 + idx * 0.35) % 1) * 1.4;
        n.radar.scale.setScalar(pulse);
        n.radar.material.opacity = Math.max(0, 0.7 - (pulse - 1) * 0.5);

        tmpV.copy(n.pos).applyMatrix4(root.matrixWorld);
        const front = tmpV.z > 0.25;
        tmpV.project(cam);
        const sx = (tmpV.x * 0.5 + 0.5) * w, sy = (-tmpV.y * 0.5 + 0.5) * h;
        n.pin.style.left = sx.toFixed(1) + 'px';
        n.pin.style.top = sy.toFixed(1) + 'px';
        n.pin.style.opacity = front ? '1' : '0';
        n.pin.style.pointerEvents = front ? 'auto' : 'none';
        n.pin.classList.toggle('active', region === n.key);
      });

      r.render(sc, cam);
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);

    return {
      focus: k => { const rg = REGIONS[k]; focusLatLon(rg.lat, rg.lon, rg.zoom); },
      setTheme: th => {
        const pal = { pixora:[0x38bdf8,0x5ee7ff,0xe879c9], cyan:[0x06b6d4,0x67e8f9,0x38bdf8], gold:[0xc9a45e,0xf3dba8,0xd97706] }[th] || [0x38bdf8,0x5ee7ff,0xe879c9];
        atmoMat.color.setHex(pal[0]); ringMat.color.setHex(pal[1]); beaconMat.color.setHex(pal[1]); arcMat.color.setHex(pal[2]);
      }
    };
  })();

  /* ---------- Events ---------- */
  $('regionBtns').addEventListener('click', e => {
    const b = e.target.closest('[data-reg]'); if (!b) return;
    region = b.dataset.reg; globe3D.focus(region); renderUI();
  });
  $('tfBtns').addEventListener('click', e => {
    const b = e.target.closest('[data-tf]'); if (!b) return;
    tf = b.dataset.tf;
    document.querySelectorAll('#tfBtns button').forEach(x => x.classList.toggle('on', x === b));
    renderChart();
  });
  $('statusBtns').addEventListener('click', e => {
    const b = e.target.closest('[data-st]'); if (!b) return;
    stFilter = b.dataset.st;
    document.querySelectorAll('#statusBtns button').forEach(x => x.classList.toggle('on', x === b));
    renderOps();
  });
  $('searchBox').oninput = e => { searchQ = e.target.value.trim().toLowerCase(); renderOps(); };
  $('langToggle').onclick = () => { lang = lang === 'ar' ? 'en' : 'ar'; renderUI(); };
  $('themeDots').addEventListener('click', e => {
    const b = e.target.closest('[data-th]'); if (!b) return;
    theme = b.dataset.th; R.dataset.theme = theme;
    document.querySelectorAll('#themeDots button').forEach(x => x.classList.toggle('on', x === b));
    globe3D.setTheme(theme);
  });
  $('menuToggle').onclick = () => $('sidebar').classList.toggle('open');
  $('sideNav').addEventListener('click', e => {
    const b = e.target.closest('[data-view]'); if (!b) return;
    document.querySelectorAll('#sideNav button').forEach(x => x.classList.toggle('on', x === b));
    $('sidebar').classList.remove('open');
    const map = { globe:'secGlobe', copilot:'secCopilot', ops:'secOps' };
    if (map[b.dataset.view]) $(map[b.dataset.view]).scrollIntoView({ behavior:'smooth', block:'center' });
    else scrollTo({ top:0, behavior:'smooth' });
  });

  renderUI();
  addMsg('ai', 'أهلاً يا باشمهندس! جرّب تعمل Zoom In / Out على الكوكب أو اضغط على أي مدينة (Cairo / Riyadh / Frankfurt / Shanghai) لتحليل السيرفرات والأداء لحظياً.');
}