document.addEventListener('DOMContentLoaded', () => {
  // 1. Efek Scroll Navbar & Menu Mobile
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });

    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => navMenu.classList.remove('active'));
    });
  }

  // 2. Data & Interaksi Roadmap 2018 - 2026
  const roadmapData = {
    '2018': {
      year: 'Tahun 2018',
      phase: 'Fase Inisiasi & Pemetaan Awal',
      title: 'Identifikasi Kelompok Masyarakat Pesisir Sukarame',
      desc: 'Pemetaan awal potensi sumber daya pesisir dan identifikasi kelompok masyarakat penggerak konservasi serta pelaku wisata bahari di Desa Sukarame, Kecamatan Carita sebagai fondasi pengelolaan partisipatif.',
      focus: 'Inventarisasi potensi ekosistem karang, lamun, dan kelembagaan lokal.',
      actor: 'LPRL/LPSPL Serang, Kelompok Masyarakat Sukarame, SMPN 3 Carita, SMA Almizan.',
      output: 'Terpetakannya aktor pengelola lokal & penanaman awal 160 bibit karang.'
    },
    '2019': {
      year: 'Tahun 2019',
      phase: 'Fase Penguatan Kelembagaan',
      title: 'Pembentukan Kelompok & Monitoring Ekosistem Awal',
      desc: 'Penguatan kapasitas kelompok masyarakat pengelola ekosistem pesisir serta mulai masuknya dukungan program rehabilitasi dari pemerintah daerah.',
      focus: 'Pendampingan kelembagaan dan pemantauan tingkat kelulushidupan bibit karang.',
      actor: 'LPRL Serang, DKP Provinsi Banten, Kelompok Masyarakat Sukarame.',
      output: 'Penambahan 100 bibit transplantasi karang dan penguatan tata kelola kelompok.'
    },
    '2020': {
      year: 'Tahun 2020',
      phase: 'Fase Kemitraan CSR Perdana',
      title: 'Kolaborasi CSR BUMN & Lembaga Sosial',
      desc: 'Perluasan skema pembiayaan konservasi melalui kemitraan tanggung jawab sosial perusahaan (CSR) dan lembaga filantropi untuk mempercepat pemulihan terumbu karang.',
      focus: 'Transplantasi terumbu karang skala kolaboratif bersama mitra BUMN dan lembaga sosial.',
      actor: 'PT Pertamina Tanjung Gerem, LAZ Al-Azhar, LPRL Serang, Masyarakat Lokal.',
      output: 'Penanaman bibit karang bersama Pertamina Tanjung Gerem dan 100 bibit dari LAZ Al-Azhar.'
    },
    '2021': {
      year: 'Tahun 2021',
      phase: 'Fase Penyelarasan Regulasi Ruang Laut',
      title: 'Adaptasi Kebijakan KKPRL (PermenKP No. 28/2021)',
      desc: 'Penyesuaian tata kelola pemanfaatan ruang laut seiring terbitnya PermenKP No. 28 Tahun 2021 serta masuknya mitra sektor industri dalam rehabilitasi ekosistem.',
      focus: 'Sinkronisasi izin pemanfaatan ruang laut (KKPRL) dan perluasan mitra CSR swasta.',
      actor: 'PT Krakatau Posco, LPRL Serang, Kelompok Pengelola Sukarame.',
      output: 'Kolaborasi rehabilitasi terumbu karang bersama PT Krakatau Posco.'
    },
    '2022': {
      year: 'Tahun 2022',
      phase: 'Fase Pengembangan Coral Stock Center (CSC)',
      title: 'Monitoring CSC Sukarame & Perluasan Edukasi',
      desc: 'Pemantauan berkala Coral Stock Center (CSC) untuk memastikan ketersediaan stok bibit karang mandiri sekaligus melibatkan sektor pendidikan dan BUMN survei.',
      focus: 'Monev Coral Stock Center (CSC) dan pelibatan pelajar serta mitra BUMN.',
      actor: 'PT ID Survey, LPRL Serang, SMPN 3 Carita, SMA Almizan.',
      output: 'Dokumentasi Monev CSC Juli 2022 & penambahan bibit karang bersama PT ID Survey.'
    },
    '2023-2024': {
      year: 'Tahun 2023–2024',
      phase: 'Fase Konsolidasi & Pemulihan Ekosistem',
      title: 'Tutupan Terumbu Karang Mencapai 54% (Kategori Baik)',
      desc: 'Hasil pemantauan konsisten menunjukkan pemulihan tutupan karang hidup mencapai 54% (kategori baik) yang menopang nilai manfaat jasa ekosistem Rp 3,51 Miliar/tahun.',
      focus: 'Konsolidasi 3.195 bibit karang tertanam dan valuasi ekonomi jasa ekosistem.',
      actor: 'LPRL Serang, DKP Banten, PT Pertamina, PT ID Survey, PT Krakatau Posco.',
      output: 'Valuasi jasa ekosistem Rp 3,51 M/tahun & konsolidasi 3.195 bibit karang.'
    },
    '2025': {
      year: 'Tahun 2025',
      phase: 'Fase Evaluasi POLA BATIK KANG SUTA',
      title: 'Evaluasi Efektivitas KKPRL 17,31 Ha',
      desc: 'Evaluasi menyeluruh terhadap izin KKPRL eksisting seluas 17,31 Ha guna menyusun skema pemanfaatan ruang laut yang lebih presisi dan berdampak langsung pada ekonomi warga.',
      focus: 'Kajian rasionalisasi luasan KKPRL dan pemetaan kebutuhan ruang usaha wisata bahari.',
      actor: 'LPRL Serang, Pemerintah Desa Sukarame, Pelaku Wisata & Nelayan Lokal.',
      output: 'Rekomendasi rasionalisasi KKPRL dari 17,31 Ha menjadi 3,19 Ha.'
    },
    '2026': {
      year: 'Tahun 2026',
      phase: 'Fase Transformasi • PETA CARITA',
      title: 'Penyusunan Master Plan Kawasan & Rasionalisasi KKPRL 3,19 Ha',
      desc: 'Transformasi menuju pengelolaan berbasis Wilayah Perencanaan (Master Plan) selaras Pasal 56 PermenKP 28/2021, membagi 5 zona pemanfaatan serta membuka ruang investasi wisata bahari.',
      focus: 'Finalisasi Master Plan, KKPRL 3,19 Ha, perlindungan lamun 1,08 Ha, & FGD CSR/Investasi.',
      actor: 'LPRL Serang, Pemprov Banten, IPB University, Dunia Usaha/BUMN, Masyarakat Sukarame.',
      output: 'Master Plan Terpadu Sukarame, kepastian berusaha lokal, dan portal PETA CARITA.'
    }
  };

  const timelineTabs = document.querySelectorAll('#timelineTabs .year-btn');
  timelineTabs.forEach(btn => {
    btn.addEventListener('click', () => {
      timelineTabs.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const data = roadmapData[btn.dataset.year];
      if (data) {
        document.getElementById('rmYear').textContent = data.year;
        document.getElementById('rmPhase').textContent = data.phase;
        document.getElementById('rmTitle').textContent = data.title;
        document.getElementById('rmDesc').textContent = data.desc;
        document.getElementById('rmFocus').textContent = data.focus;
        document.getElementById('rmActor').textContent = data.actor;
        document.getElementById('rmOutput').textContent = data.output;
      }
    });
  });

  // 3. Peta Interaktif Satu Kanvas (Membaca POINT_X & POINT_Y + Menggabungkan Titik per ORIG_FID)
  const mapEl = document.getElementById('interactiveMap');
  const layerGroups = {};
  let map = null;

  if (mapEl && typeof L !== 'undefined') {
    map = L.map('interactiveMap', {
      center: [-6.2948, 105.8322],
      zoom: 16,
      scrollWheelZoom: true
    });

    const esriSatelit = L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      {
        attribution: 'Tiles &copy; Esri &mdash; LPRL Serang | PETA CARITA',
        maxZoom: 19
      }
    ).addTo(map);

    const osmMap = L.tileLayer(
      'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 19
      }
    );

    async function fetchFirstAvailable(paths) {
      for (const path of paths) {
        try {
          const res = await fetch(path);
          if (res.ok) return await res.json();
        } catch (e) {}
      }
      throw new Error('File tidak ditemukan: ' + paths.join(', '));
    }

    // Fungsi Konversi: Membaca POINT_X & POINT_Y (WGS84), lalu mengelompokkan titik
    // berdasarkan ORIG_FID untuk membentuk Garis & Bidang Poligon Tertutup!
    function bangunPoligonDariPointXY(rawData, defaultLabel) {
      if (!rawData || !Array.isArray(rawData.features)) return rawData;

      const isPointCollection = rawData.features.some(
        f => f.geometry && f.geometry.type === 'Point'
      );

      // Jika sudah berbentuk Polygon WGS84 biasa (seperti siteplan_kkprl.json), langsung kembalikan
      if (!isPointCollection) return rawData;

      // Kelompokkan titik berdasarkan ORIG_FID (agar multi-poligon tidak saling menyilang)
      const groupsByOrigId = {};
      rawData.features.forEach((f, idx) => {
        const p = f.properties || {};
        const groupKey = p.ORIG_FID !== undefined ? String(p.ORIG_FID) : '0';

        // Ambil koordinat derajat WGS84 dari POINT_X / POINT_Y, atau fallback ke geometry.coordinates jika sudah derajat
        let lon = Number(p.POINT_X);
        let lat = Number(p.POINT_Y);
        if (isNaN(lon) || isNaN(lat)) {
          const c = f.geometry.coordinates;
          if (Math.abs(c[0]) <= 180 && Math.abs(c[1]) <= 90) {
            lon = c[0];
            lat = c[1];
          }
        }

        if (!isNaN(lon) && !isNaN(lat)) {
          if (!groupsByOrigId[groupKey]) {
            groupsByOrigId[groupKey] = {
              props: p,
              ring: []
            };
          }
          groupsByOrigId[groupKey].ring.push([lon, lat]);
        }
      });

      const newFeatures = [];
      Object.keys(groupsByOrigId).forEach(gKey => {
        const item = groupsByOrigId[gKey];
        const ring = item.ring;
        if (ring.length >= 3) {
          const first = ring[0];
          const last = ring[ring.length - 1];
          if (first[0] !== last[0] || first[1] !== last[1]) {
            ring.push([first[0], first[1]]);
          }
          newFeatures.push({
            type: 'Feature',
            properties: {
              ...item.props,
              Zona: item.props.Zona_1 || item.props.Zona || defaultLabel
            },
            geometry: {
              type: 'Polygon',
              coordinates: [ring]
            }
          });
        }
      });

      return {
        type: 'FeatureCollection',
        features: newFeatures
      };
    }

    function loadZonaJson(key, candidatePaths, fillColor, borderColor, defaultLabel, categoryTitle = 'Zonasi Kawasan Sukarame', isDashed = false) {
      const group = L.layerGroup().addTo(map);
      layerGroups[key] = group;

      fetchFirstAvailable(candidatePaths)
        .then(rawData => {
          const geoData = bangunPoligonDariPointXY(rawData, defaultLabel);

          const geoLayer = L.geoJSON(geoData, {
            filter: feature => {
              if (feature.properties && feature.properties.luas !== undefined && Number(feature.properties.luas) === 0) {
                return false;
              }
              return true;
            },
            style: {
              fillColor: fillColor,
              weight: isDashed ? 2.5 : 2.2,
              opacity: 1,
              color: borderColor,
              dashArray: isDashed ? '6, 5' : null,
              fillOpacity: isDashed ? 0.42 : 0.48
            },
            onEachFeature: (feature, layer) => {
              const p = feature.properties || {};
              const zona = p.Zona_1 || p.Zona || defaultLabel;
              const subzona = (p.Subzona && p.Subzona.trim() !== '') ? p.Subzona : zona;
              const luas = p.luas_ha_1 || p.Luas_ha || p.Luas || p.luas || 0;

              const infoLuasHtml = Number(luas) > 0
                ? `<p style="margin: 3px 0; font-size: 13px;"><strong>Luas Poligon:</strong> ${Number(luas).toFixed(3)} Ha</p>`
                : '';

              layer.bindPopup(`
                <div style="font-family: 'Plus Jakarta Sans', sans-serif; min-width: 220px; line-height: 1.55;">
                  <h4 style="margin: 0 0 6px 0; color: #003b73; border-bottom: 1px solid #e2e8f0; padding-bottom: 4px; font-size: 14px;">
                    ${categoryTitle}
                  </h4>
                  <p style="margin: 3px 0; font-size: 13px;"><strong>Zona / Kegiatan:</strong> ${zona}</p>
                  <p style="margin: 3px 0; font-size: 13px;"><strong>Keterangan:</strong> ${subzona}</p>
                  ${infoLuasHtml}
                </div>
              `);

              layer.on({
                mouseover: e => e.target.setStyle({ weight: 4, color: '#ffffff', fillOpacity: 0.75 }),
                mouseout: e => geoLayer.resetStyle(e.target)
              });
            }
          });
          group.addLayer(geoLayer);
        })
        .catch(err => console.warn(err.message));

      return group;
    }

    // A. Muat 5 Layer Zonasi Kawasan (17,31 Ha)
    const lyrInti = loadZonaJson(
      'inti',
      ['data/zona_inti.json', 'zona_inti.json'],
      '#ef4444', '#fca5a5', 'Zona Inti (2,68 Ha)'
    );
    const lyrDiving = loadZonaJson(
      'diving',
      ['data/zona_wisata_scuba_diving.json', 'zona_wisata_scuba_diving.json'],
      '#0284c7', '#7dd3fc', 'Zona Wisata Scuba Diving (4,70 Ha)'
    );
    const lyrSnorkeling = loadZonaJson(
      'snorkeling',
      ['data/zona_wisata_snorkeling.json', 'zona_wisata_snorkeling.json'],
      '#eab308', '#fef08a', 'Zona Wisata Snorkeling (4,62 Ha)'
    );
    const lyrLamun = loadZonaJson(
      'lamun',
      ['data/zona_rehabilitasi_lamun.json', 'zona_rehabilitasi_lamun.json'],
      '#15803d', '#86efac', 'Zona Rehabilitasi Lamun (1,07 Ha)'
    );
    const lyrUmum = loadZonaJson(
      'umum',
      ['data/zona_pemanfaatan_umum.json', 'zona_pemanfaatan_umum.json'],
      '#ea580c', '#fdba74', 'Zona Pemanfaatan Umum (4,24 Ha)'
    );

    // B. Muat 4 Layer Detail Usulan KKPRL Baru + Batas Siteplan KKPRL (3,19 Ha)
    const lyrPonton = loadZonaJson(
      'ponton',
      ['data/ponton_wisata.json', 'ponton_wisata.json'],
      '#ec4899', '#fbcfe8', 'Ponton Wisata (Usulan KKPRL)', 'Usulan KKPRL LPRL Serang', true
    );
    const lyrRehabLamunKkprl = loadZonaJson(
      'rehab_lamun_kkprl',
      ['data/rehabilitasi_lamun.json', 'rehabilitasi_lamun.json'],
      '#22c55e', '#bbf7d0', 'Rehabilitasi Lamun (Usulan KKPRL)', 'Usulan KKPRL LPRL Serang', true
    );
    const lyrRumpon = loadZonaJson(
      'rumpon',
      ['data/rumpon_apartemen_ikan.json', 'rumpon_apartemen_ikan.json'],
      '#8b5cf6', '#ddd6fe', 'Rumpon Apartemen Ikan (Usulan KKPRL)', 'Usulan KKPRL LPRL Serang', true
    );
    const lyrTransplantasi = loadZonaJson(
      'transplantasi',
      ['data/transplantasi_karang.json', 'transplantasi_karang.json'],
      '#00e5ff', '#ffffff', 'Transplantasi Karang (Usulan KKPRL)', 'Usulan KKPRL LPRL Serang', true
    );
    const lyrSiteplanKkprl = loadZonaJson(
      'siteplan_kkprl',
      ['data/siteplan_kkprl.json', 'siteplan_kkprl.json'],
      '#06b6d4', '#cffafe', 'Batas Siteplan KKPRL (3,19 Ha)', 'Usulan KKPRL LPRL Serang', true
    );

    // Kontrol Layer di Pojok Kanan Atas Peta
    L.control.layers(
      {
        'Citra Satelit (Esri)': esriSatelit,
        'Peta Jalan (OSM)': osmMap
      },
      {
        'Zona Inti (2,68 Ha)': lyrInti,
        'Wisata Scuba Diving (4,70 Ha)': lyrDiving,
        'Wisata Snorkeling (4,62 Ha)': lyrSnorkeling,
        'Rehabilitasi Lamun (1,07 Ha)': lyrLamun,
        'Pemanfaatan Umum (4,24 Ha)': lyrUmum,
        'KKPRL: Ponton Wisata': lyrPonton,
        'KKPRL: Rehabilitasi Lamun': lyrRehabLamunKkprl,
        'KKPRL: Rumpon Apartemen Ikan': lyrRumpon,
        'KKPRL: Transplantasi Karang': lyrTransplantasi,
        'Batas Total KKPRL (3,19 Ha)': lyrSiteplanKkprl
      },
      { collapsed: true }
    ).addTo(map);

    // Legenda Peta di Pojok Kiri Bawah
    const legend = L.control({ position: 'bottomleft' });
    legend.onAdd = () => {
      const div = L.DomUtil.create('div', 'info legend');
      div.style.background = 'rgba(255, 255, 255, 0.96)';
      div.style.padding = '10px 14px';
      div.style.borderRadius = '10px';
      div.style.boxShadow = '0 4px 14px rgba(0,0,0,0.18)';
      div.style.fontSize = '11.5px';
      div.style.lineHeight = '1.6';
      div.style.color = '#0f172a';

      const items = [
        { label: 'Zona Inti (2,68 Ha)', color: '#ef4444' },
        { label: 'Wisata Scuba Diving (4,70 Ha)', color: '#0284c7' },
        { label: 'Wisata Snorkeling (4,62 Ha)', color: '#eab308' },
        { label: 'Rehabilitasi Lamun (1,07 Ha)', color: '#15803d' },
        { label: 'Pemanfaatan Umum (4,24 Ha)', color: '#ea580c' },
        { label: 'KKPRL: Ponton Wisata', color: '#ec4899' },
        { label: 'KKPRL: Rumpon Apartemen Ikan', color: '#8b5cf6' },
        { label: 'KKPRL: Transplantasi Karang', color: '#00e5ff' },
        { label: 'KKPRL: Rehabilitasi Lamun', color: '#22c55e' }
      ];

      let html = '<strong style="display:block; margin-bottom:4px; color:#003b73;">Keterangan Zona & KKPRL</strong>';
      items.forEach(item => {
        html += `
          <div style="display:flex; align-items:center; gap:8px;">
            <span style="width:12px; height:12px; background:${item.color}; border:1px solid #475569; display:inline-block; border-radius:3px;"></span>
            <span>${item.label}</span>
          </div>
        `;
      });
      div.innerHTML = html;
      return div;
    };
    legend.addTo(map);

    setTimeout(() => map.invalidateSize(), 350);
  }

  // Interaksi Panel Samping Kanan (Menyoroti Zona di Peta)
  const zoneDetails = {
    all: {
      title: 'Seluruh Zonasi Kawasan & Usulan KKPRL',
      desc: 'Menampilkan seluruh 5 pembagian zona pengelolaan kawasan Sukarame (17,31 Ha) beserta 4 komponen detail Usulan KKPRL LPRL Serang (3,19 Ha).',
      activity: 'Klik poligon mana saja pada peta untuk detail luas (Ha)',
      layers: ['inti', 'diving', 'snorkeling', 'lamun', 'umum', 'ponton', 'rehab_lamun_kkprl', 'rumpon', 'transplantasi', 'siteplan_kkprl']
    },
    kkprl: {
      title: 'Usulan KKPRL LPRL Serang (3,19 Ha)',
      desc: 'Menampilkan 4 blok rencana kegiatan KKPRL: Ponton Wisata, Rehabilitasi Lamun, Rumpon Apartemen Ikan, dan Transplantasi Karang.',
      activity: 'Aktivitas: Ponton Wisata, Rumpon, Karang & Lamun',
      layers: ['ponton', 'rehab_lamun_kkprl', 'rumpon', 'transplantasi', 'siteplan_kkprl']
    },
    diving: {
      title: 'Zona Wisata Scuba Diving (4,70 Ha)',
      desc: 'Koridor wisata selam pada ekosistem terumbu karang dengan tutupan 54% (kategori baik) meliputi subzona CSC Rak dan Tabulate Garden.',
      activity: 'Aktivitas: Wisata Selam & Pemantauan Karang',
      layers: ['diving', 'transplantasi']
    },
    snorkeling: {
      title: 'Zona Wisata Snorkeling (4,62 Ha)',
      desc: 'Zona wisata perairan dangkal meliputi area CSC Beton, Kebun Nemo, dan Ponton wisata yang aman bagi wisatawan umum.',
      activity: 'Aktivitas: Snorkeling & Ponton Wisata Bahari',
      layers: ['snorkeling', 'ponton']
    },
    umum: {
      title: 'Zona Pemanfaatan Umum (4,24 Ha)',
      desc: 'Ruang berusaha dan aktivitas ekonomi warga meliputi area Rumpon Apartemen Ikan, tambat perahu wisata, bagan apung, serta alur tangkap nelayan Sukarame.',
      activity: 'Aktivitas: Rumpon, Tambat Boat & Perikanan',
      layers: ['umum', 'rumpon']
    },
    lamun: {
      title: 'Rehabilitasi Lamun & Zona Inti (3,75 Ha)',
      desc: 'Terdiri atas Zona Rehabilitasi Padang Lamun (1,07 Ha + 0,81 Ha KKPRL) sebagai penyimpan karbon biru serta Zona Inti Perlindungan (2,68 Ha).',
      activity: 'Aktivitas: Perlindungan Lamun & Karbon Biru',
      layers: ['lamun', 'inti', 'rehab_lamun_kkprl']
    }
  };

  const zoneButtons = document.querySelectorAll('#zoneButtons .zone-item');
  zoneButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      zoneButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const z = zoneDetails[btn.dataset.zone];
      if (z) {
        document.getElementById('zdTitle').textContent = z.title;
        document.getElementById('zdDesc').textContent = z.desc;
        document.getElementById('zdActivity').textContent = z.activity;

        if (map) {
          Object.keys(layerGroups).forEach(k => {
            if (z.layers.includes(k)) {
              if (!map.hasLayer(layerGroups[k])) map.addLayer(layerGroups[k]);
            } else {
              if (map.hasLayer(layerGroups[k])) map.removeLayer(layerGroups[k]);
            }
          });
        }
      }
    });
  });

  // 4. Interaksi Valuasi Ekonomi Jasa Ekosistem
  const sectorInfo = {
    tangkap: {
      title: 'Sektor Perikanan Tangkap (Rp 2.771.093.837/thn):',
      text: 'Ekosistem terumbu karang dan padang lamun menjadi daerah asuhan (nursery ground) ikan karang dan pelagis kecil yang menopang bagan apung, rumpon, serta nelayan Sukarame.'
    },
    pantai: {
      title: 'Sektor Pelindung Pantai & Penahan Abrasi (Rp 639.000.000/thn):',
      text: 'Struktur terumbu karang dan padang lamun meredam energi gelombang laut sehingga melindungi permukiman pesisir dan infrastruktur wisata Desa Sukarame dari abrasi.'
    },
    wisata: {
      title: 'Sektor Wisata Bahari & Ekowisata (Rp 103.600.000/thn):',
      text: 'Keindahan terumbu karang dengan tutupan 54% (kategori baik) menarik wisatawan snorkeling dan diving yang menggerakkan ekonomi jasa pemandu dan perahu warga.'
    }
  };

  const sectorRows = document.querySelectorAll('.sector-row.interactive-bar');
  const sectorCallout = document.getElementById('sectorCallout');
  sectorRows.forEach(row => {
    row.addEventListener('click', () => {
      sectorRows.forEach(r => r.classList.remove('active'));
      row.classList.add('active');
      const info = sectorInfo[row.dataset.sector];
      if (info && sectorCallout) {
        sectorCallout.innerHTML = `<strong>${info.title}</strong><p>${info.text}</p>`;
      }
    });
  });

  // 5. Filter Tabel Mitra Transplantasi Karang
  const partnerFilter = document.getElementById('partnerFilter');
  const coralRows = document.querySelectorAll('#coralTable tbody tr');
  if (partnerFilter) {
    partnerFilter.addEventListener('change', () => {
      const val = partnerFilter.value;
      coralRows.forEach(tr => {
        tr.style.display = (val === 'all' || tr.dataset.cat === val) ? '' : 'none';
      });
    });
  }

  // 6. Formulir Kolaborasi -> Email Resmi (lprlserang@kkp.go.id) & WhatsApp Layanan (0813-1089-8655)
  const collabForm = document.getElementById('collabForm');
  const sendWaBtn = document.getElementById('sendWaBtn');
  const formFeedback = document.getElementById('formFeedback');

  function getFormValues() {
    return {
      nama: document.getElementById('nama').value.trim(),
      instansi: document.getElementById('instansi').value.trim(),
      telepon: document.getElementById('telepon').value.trim(),
      emailMitra: document.getElementById('emailMitra').value.trim(),
      bidang: document.getElementById('bidang').value,
      pesan: document.getElementById('pesan').value.trim()
    };
  }

  if (collabForm && formFeedback) {
    collabForm.addEventListener('submit', e => {
      e.preventDefault();
      const v = getFormValues();

      const subject = encodeURIComponent(`[Sinergi PETA CARITA] ${v.bidang} - ${v.instansi}`);
      const body = encodeURIComponent(
        `Yth. Kepala Loka Penataan Ruang Laut Serang,\n\n` +
        `Bersama ini kami menyampaikan minat kolaborasi/sinergi terkait pengembangan kawasan PETA CARITA (Desa Sukarame, Carita):\n\n` +
        `Nama Lengkap : ${v.nama}\n` +
        `Instansi/Mitra : ${v.instansi}\n` +
        `No. Telp/WA : ${v.telepon}\n` +
        `Email Kontak : ${v.emailMitra}\n` +
        `Skema Sinergi : ${v.bidang}\n\n` +
        `Catatan / Bentuk Dukungan:\n${v.pesan}\n\n` +
        `Hormat kami,\n${v.nama}`
      );

      window.location.href = `mailto:lprlserang@kkp.go.id?subject=${subject}&body=${body}`;
      formFeedback.textContent = `Draf email pengajuan untuk lprlserang@kkp.go.id telah dibuka. Silakan tekan Kirim pada aplikasi email Anda.`;
    });
  }

  if (sendWaBtn && formFeedback) {
    sendWaBtn.addEventListener('click', () => {
      if (!collabForm.checkValidity()) {
        collabForm.reportValidity();
        return;
      }
      const v = getFormValues();
      const waText = encodeURIComponent(
        `Halo Tim LPRL Serang, saya ingin mengajukan sinergi program *PETA CARITA*:\n\n` +
        `*Nama:* ${v.nama}\n` +
        `*Instansi:* ${v.instansi}\n` +
        `*No. Telp/WA:* ${v.telepon}\n` +
        `*Email:* ${v.emailMitra}\n` +
        `*Skema Sinergi:* ${v.bidang}\n` +
        `*Catatan:* ${v.pesan}`
      );

      window.open(`https://wa.me/6281310898655?text=${waText}`, '_blank', 'noopener,noreferrer');
      formFeedback.textContent = `Membuka WhatsApp layanan resmi LPRL Serang (0813-1089-8655) dengan format pengajuan Anda.`;
    });
  }
});