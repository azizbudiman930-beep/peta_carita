document.addEventListener('DOMContentLoaded', () => {
  // 1. Efek Scroll Navbar & Menu Mobile
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  window.addEventListener('scroll', () => {
    if (navbar) {
      if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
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
      desc: 'Transformasi menuju pengelolaan berbasis Wilayah Perencanaan (Master Plan) selaras Pasal 56 PermenKP 28/2021, membagi zona pemanfaatan serta membuka ruang investasi wisata bahari.',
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

  // 3. Definisi Proj4 & Konverter Koordinat Universal (WGS84, UTM 48S, ESRI:54034)
  if (typeof proj4 !== 'undefined') {
    proj4.defs([
      ['EPSG:32748', '+proj=utm +zone=48 +south +datum=WGS84 +units=m +no_defs'],
      ['ESRI:54034', '+proj=cea +lon_0=0 +lat_ts=0 +x_0=0 +y_0=0 +datum=WGS84 +units=m +no_defs']
    ]);
  }

  function smartCoordsToLatLng(coords) {
    const x = Number(coords[0]);
    const y = Number(coords[1]);

    if (Math.abs(x) <= 180 && Math.abs(y) <= 90) {
      return L.latLng(y, x);
    }

    if (typeof proj4 !== 'undefined') {
      if (x > 100000 && x < 1000000 && y > 8000000 && y < 10000000) {
        const [lon, lat] = proj4('EPSG:32748', 'EPSG:4326', [x, y]);
        return L.latLng(lat, lon);
      }

      const [lon, lat] = proj4('ESRI:54034', 'EPSG:4326', [x, y]);
      return L.latLng(lat, lon);
    }

    const R = 6378137.0;
    const lon = (x / R) * (180 / Math.PI);
    const lat = Math.asin(Math.max(-1, Math.min(1, y / R))) * (180 / Math.PI);
    return L.latLng(lat, lon);
  }

  function isValidSukarameBounds(b) {
    if (!b || !b.isValid()) return false;
    const c = b.getCenter();
    return c.lat > -6.35 && c.lat < -6.24 && c.lng > 105.78 && c.lng < 105.88;
  }

  // 4. Peta Interaktif Terpadu PETA CARITA
  const mapEl = document.getElementById('interactiveMap');
  const layerGroups = {
    zonasi_baru: null,
    inti: null,
    diving: null,
    snorkeling: null,
    umum: null,
    lamun_kawasan: null,
    siteplan_kkprl: null,
    ponton: null,
    lamun: null,
    rumpon: null,
    transplantasi: null
  };

  let map = null;
  const sukarameBounds = L.latLngBounds();

  if (mapEl && typeof L !== 'undefined') {
    map = L.map('interactiveMap', {
      center: [-6.2960, 105.8330],
      zoom: 16,
      scrollWheelZoom: true
    });

    const esriSatelit = L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      {
        attribution: 'Tiles &copy; Esri &mdash; LPRL Serang | PETA CARITA',
        maxZoom: 20
      }
    ).addTo(map);

    const osmMap = L.tileLayer(
      'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 19
      }
    );

    Object.keys(layerGroups).forEach(k => {
      layerGroups[k] = L.layerGroup().addTo(map);
    });

    async function fetchFirstAvailable(paths) {
      for (const path of paths) {
        try {
          const res = await fetch(path);
          if (res.ok) return await res.json();
        } catch (e) {}
      }
      return null;
    }

    function buatPopupHtml(kategori, namaZona, subzona, luasHa) {
      const subzonaRow = subzona && subzona.trim() !== ''
        ? `<p style="margin: 3px 0; font-size: 13px;"><strong>Subzona:</strong> ${subzona}</p>`
        : '';
      const luasRow = luasHa > 0
        ? `<p style="margin: 3px 0; font-size: 13px;"><strong>Luas Poligon:</strong> ${luasHa.toFixed(2)} Ha</p>`
        : '';

      return `
        <div style="font-family: 'Plus Jakarta Sans', sans-serif; min-width: 220px; line-height: 1.55;">
          <h4 style="margin: 0 0 6px 0; color: #003b73; border-bottom: 1px solid #e2e8f0; padding-bottom: 4px; font-size: 14px;">
            ${kategori}
          </h4>
          <p style="margin: 3px 0; font-size: 13px;"><strong>Zona / Kegiatan:</strong> ${namaZona}</p>
          ${subzonaRow}
          ${luasRow}
        </div>
      `;
    }

    async function muatLayerGeoJSON(paths, groupKey, judulKategori, judulDefault, styleOpt, defaultLuas = 0) {
      const geoData = await fetchFirstAvailable(paths);
      if (!geoData || !Array.isArray(geoData.features)) return;

      const geoLayer = L.geoJSON(geoData, {
        coordsToLatLng: smartCoordsToLatLng,
        style: styleOpt,
        onEachFeature: (feature, layer) => {
          const p = feature.properties || {};
          const nama = p.Zona || p.Zona_1 || p.Nama || judulDefault;
          const subzona = p.Subzona || '';
          const luasVal = Number(p.luas || p.Luas || p.luas_ha_1 || defaultLuas || 0);

          layer.bindPopup(buatPopupHtml(judulKategori, nama, subzona, luasVal));

          layer.on({
            mouseover: e => e.target.setStyle({
              weight: 3.5,
              color: '#ffffff',
              fillOpacity: Math.min((styleOpt.fillOpacity || 0.45) + 0.25, 0.85)
            }),
            mouseout: e => geoLayer.resetStyle(e.target)
          });
        }
      });

      layerGroups[groupKey].addLayer(geoLayer);

      const b = geoLayer.getBounds();
      if (isValidSukarameBounds(b)) {
        sukarameBounds.extend(b);
      }
    }

    async function muatZonaFullDetail(paths) {
      const geoData = await fetchFirstAvailable(paths);
      if (!geoData || !Array.isArray(geoData.features)) return;

      const zoneStyles = {
        inti: { fillColor: '#ef4444', color: '#fca5a5', weight: 2, fillOpacity: 0.45 },
        diving: { fillColor: '#0284c7', color: '#7dd3fc', weight: 2, fillOpacity: 0.42 },
        snorkeling: { fillColor: '#eab308', color: '#fef08a', weight: 2, fillOpacity: 0.45 },
        umum: { fillColor: '#ea580c', color: '#fdba74', weight: 2, fillOpacity: 0.42 },
        lamun_kawasan: { fillColor: '#15803d', color: '#86efac', weight: 2, fillOpacity: 0.45 }
      };

      geoData.features.forEach(feature => {
        const p = feature.properties || {};
        const namaZona = (p.Zona_1 || '').toLowerCase();
        let targetKey = 'umum';

        if (namaZona.includes('inti')) targetKey = 'inti';
        else if (namaZona.includes('scuba') || namaZona.includes('diving')) targetKey = 'diving';
        else if (namaZona.includes('snorkeling')) targetKey = 'snorkeling';
        else if (namaZona.includes('lamun')) targetKey = 'lamun_kawasan';
        else if (namaZona.includes('pemanfaatan')) targetKey = 'umum';

        const styleOpt = zoneStyles[targetKey];
        const singleLayer = L.geoJSON(feature, {
          coordsToLatLng: smartCoordsToLatLng,
          style: styleOpt,
          onEachFeature: (feat, layer) => {
            const props = feat.properties || {};
            const luasVal = Number(props.luas_ha_1 || 0);
            layer.bindPopup(buatPopupHtml(
              'Zonasi Kawasan Sukarame',
              props.Zona_1 || 'Zona Pengelolaan',
              props.Subzona || '',
              luasVal
            ));

            layer.on({
              mouseover: e => e.target.setStyle({ weight: 3.5, color: '#ffffff', fillOpacity: 0.72 }),
              mouseout: e => singleLayer.resetStyle(e.target)
            });
          }
        });

        layerGroups[targetKey].addLayer(singleLayer);

        const b = singleLayer.getBounds();
        if (isValidSukarameBounds(b)) {
          sukarameBounds.extend(b);
        }
      });
    }

    (async () => {
      await Promise.all([
        muatLayerGeoJSON(
          ['data/zonasi_baru.json', 'zonasi_baru.json'],
          'zonasi_baru',
          'Master Plan Kawasan Sukarame',
          'Wilayah Perencanaan Zonasi Kawasan',
          { fillColor: '#003b73', color: '#93c5fd', weight: 2.2, dashArray: '8, 5', fillOpacity: 0.12 }
        ),
        muatZonaFullDetail(['data/zona_full_detail.json', 'zona_full_detail.json']),
        muatLayerGeoJSON(
          ['data/siteplan_kkprl.json', 'siteplan_kkprl.json'],
          'siteplan_kkprl',
          'Usulan KKPRL LPRL Serang',
          'Blok Usulan KKPRL (Total 3,19 Ha)',
          { fillColor: '#06b6d4', color: '#cffafe', weight: 2.2, dashArray: '6, 4', fillOpacity: 0.16 }
        ),
        muatLayerGeoJSON(
          ['data/ponton.json', 'ponton.json'],
          'ponton',
          'Usulan KKPRL LPRL Serang',
          'Ponton Wisata (KKPRL)',
          { fillColor: '#ec4899', color: '#fbcfe8', weight: 2.2, fillOpacity: 0.65 }
        ),
        muatLayerGeoJSON(
          ['data/rhb_lamun.json', 'rhb_lamun.json'],
          'lamun',
          'Usulan KKPRL LPRL Serang',
          'Rehabilitasi Lamun (KKPRL)',
          { fillColor: '#15803d', color: '#bbf7d0', weight: 2.2, fillOpacity: 0.65 }
        ),
        muatLayerGeoJSON(
          ['data/rumpon.json', 'rumpon.json'],
          'rumpon',
          'Usulan KKPRL LPRL Serang',
          'Rumpon Apartemen Ikan (KKPRL)',
          { fillColor: '#8b5cf6', color: '#ddd6fe', weight: 2.2, fillOpacity: 0.65 }
        ),
        muatLayerGeoJSON(
          ['data/transplantasi_karang.json', 'transplantasi_karang.json'],
          'transplantasi',
          'Usulan KKPRL LPRL Serang',
          'Transplantasi Karang (KKPRL)',
          { fillColor: '#eab308', color: '#fef08a', weight: 2.2, fillOpacity: 0.65 }
        )
      ]);

      if (isValidSukarameBounds(sukarameBounds)) {
        map.fitBounds(sukarameBounds, { padding: [25, 25], maxZoom: 17 });
      } else {
        map.setView([-6.2960, 105.8330], 16);
      }
    })();

    const layerControl = L.control.layers(
      {
        'Citra Satelit (Esri)': esriSatelit,
        'Peta Jalan (OSM)': osmMap
      },
      {
        'Wilayah Perencanaan Zonasi': layerGroups.zonasi_baru,
        'Zona Inti (2,68 Ha)': layerGroups.inti,
        'Zona Wisata Scuba Diving (4,70 Ha)': layerGroups.diving,
        'Zona Wisata Snorkeling (4,62 Ha)': layerGroups.snorkeling,
        'Zona Pemanfaatan Umum (4,24 Ha)': layerGroups.umum,
        'Zona Rehabilitasi Lamun Kawasan': layerGroups.lamun_kawasan,
        'Batas Blok KKPRL (3,19 Ha)': layerGroups.siteplan_kkprl,
        'KKPRL: Ponton Wisata': layerGroups.ponton,
        'KKPRL: Rehabilitasi Lamun': layerGroups.lamun,
        'KKPRL: Rumpon Apartemen Ikan': layerGroups.rumpon,
        'KKPRL: Transplantasi Karang': layerGroups.transplantasi
      },
      { collapsed: true }
    ).addTo(map);

    const overlaysList = layerControl.getContainer().querySelector('.leaflet-control-layers-overlays');
    if (overlaysList) {
      const bulkDiv = document.createElement('div');
      bulkDiv.className = 'layer-bulk-actions';
      bulkDiv.innerHTML = `
        <button type="button" id="btnCheckAll">Centang Semua</button>
        <button type="button" id="btnUncheckAll">Hapus Semua</button>
      `;
      overlaysList.parentNode.insertBefore(bulkDiv, overlaysList);

      L.DomEvent.disableClickPropagation(bulkDiv);

      document.getElementById('btnCheckAll').addEventListener('click', () => {
        Object.values(layerGroups).forEach(g => {
          if (!map.hasLayer(g)) map.addLayer(g);
        });
      });

      document.getElementById('btnUncheckAll').addEventListener('click', () => {
        Object.values(layerGroups).forEach(g => {
          if (map.hasLayer(g)) map.removeLayer(g);
        });
      });
    }

    const legend = L.control({ position: 'bottomleft' });
    legend.onAdd = () => {
      const div = L.DomUtil.create('div', 'info legend custom-legend');
      if (window.innerWidth <= 768) {
        div.classList.add('collapsed');
      }

      const items = [
        { label: 'Wilayah Perencanaan Zonasi', color: '#003b73' },
        { label: 'Zona Inti (2,68 Ha)', color: '#ef4444' },
        { label: 'Zona Wisata Scuba Diving', color: '#0284c7' },
        { label: 'Zona Wisata Snorkeling', color: '#eab308' },
        { label: 'Zona Pemanfaatan Umum', color: '#ea580c' },
        { label: 'Rehabilitasi Lamun', color: '#15803d' },
        { label: 'KKPRL: Ponton Wisata', color: '#ec4899' },
        { label: 'KKPRL: Rumpon Apartemen Ikan', color: '#8b5cf6' }
      ];

      let itemsHtml = '';
      items.forEach(item => {
        itemsHtml += `
          <div class="legend-item">
            <span class="legend-swatch" style="background:${item.color};"></span>
            <span>${item.label}</span>
          </div>
        `;
      });

      div.innerHTML = `
        <div class="legend-header" id="legendToggle">
          <span>Keterangan Zona &amp; KKPRL</span>
          <span class="legend-icon">▼</span>
        </div>
        <div class="legend-body">
          ${itemsHtml}
        </div>
      `;

      L.DomEvent.disableClickPropagation(div);
      div.querySelector('#legendToggle').addEventListener('click', () => {
        div.classList.toggle('collapsed');
      });

      return div;
    };
    legend.addTo(map);

    setTimeout(() => map.invalidateSize(), 350);
  }

  // 5. Interaksi Panel Samping Kanan (Sinkron dengan data-zone di HTML)
  const zoneDetails = {
    all: {
      title: 'Seluruh Zonasi Kawasan & Usulan KKPRL',
      desc: 'Menampilkan seluruh pembagian zona pengelolaan kawasan Sukarame beserta batas total dan 4 komponen detail Usulan KKPRL LPRL Serang (3,19 Ha).',
      activity: 'Klik poligon mana saja pada peta untuk detail luas (Ha)',
      layers: ['zonasi_baru', 'inti', 'diving', 'snorkeling', 'umum', 'lamun_kawasan', 'siteplan_kkprl', 'ponton', 'lamun', 'rumpon', 'transplantasi']
    },
    kkprl: {
      title: 'Usulan KKPRL LPRL Serang (3,19 Ha)',
      desc: 'Menampilkan batas blok KKPRL (3,19 Ha) serta 4 kegiatan utama: Ponton Wisata, Rehabilitasi Lamun, Rumpon Apartemen Ikan, dan Transplantasi Karang.',
      activity: 'Aktivitas: Ponton Wisata, Rumpon, Karang & Lamun',
      layers: ['siteplan_kkprl', 'ponton', 'lamun', 'rumpon', 'transplantasi']
    },
    diving: {
      title: 'Zona Wisata Scuba Diving (4,70 Ha)',
      desc: 'Koridor wisata selam terumbu karang (termasuk subzona Tabulate Garden & CSC Rak) dengan pengawasan ekosistem berkelanjutan.',
      activity: 'Aktivitas: Wisata Selam (Scuba Diving) & Monitoring CSC',
      layers: ['diving']
    },
    snorkeling: {
      title: 'Zona Wisata Snorkeling (4,62 Ha)',
      desc: 'Area wisata perairan dangkal dan edukasi bahari (mencakup subzona CSC Beton, Kebun Nemo, Ponton, dan Wisata Rehabilitasi).',
      activity: 'Aktivitas: Snorkeling, Wisata Edukasi & Konservasi',
      layers: ['snorkeling']
    },
    umum: {
      title: 'Zona Pemanfaatan Umum (4,24 Ha)',
      desc: 'Ruang pemanfaatan bagi aktivitas nelayan lokal, alur tambat perahu/boat, bagan apung, serta dukungan Fish Apartment.',
      activity: 'Aktivitas: Perikanan Rakyat, Tambat Boat & Bagan Apung',
      layers: ['umum']
    },
    lamun: {
      title: 'Rehabilitasi Lamun & Zona Inti (2,68 Ha)',
      desc: 'Area perlindungan mutlak terumbu karang (Zona Inti 2,68 Ha) serta rehabilitasi padang lamun (1,08 Ha) sebagai penyimpan karbon biru pesisir.',
      activity: 'Aktivitas: Konservasi Mutlak, Karbon Biru & Riset',
      layers: ['inti', 'lamun_kawasan', 'lamun']
    },
    rumpon: {
      title: 'KKPRL Rumpon Apartemen Ikan',
      desc: 'Fasilitas apartemen ikan dan rumpon dasar untuk mendukung pemulihan stok ikan karang serta produktivitas nelayan tradisional Sukarame.',
      activity: 'Aktivitas: Pemasangan & Pemantauan Apartemen Ikan',
      layers: ['rumpon']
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
          const targetBounds = L.latLngBounds();
          Object.keys(layerGroups).forEach(k => {
            if (z.layers.includes(k)) {
              if (!map.hasLayer(layerGroups[k])) map.addLayer(layerGroups[k]);
              layerGroups[k].eachLayer(l => {
                if (l.getBounds && isValidSukarameBounds(l.getBounds())) {
                  targetBounds.extend(l.getBounds());
                }
              });
            } else {
              if (map.hasLayer(layerGroups[k])) map.removeLayer(layerGroups[k]);
            }
          });
          if (isValidSukarameBounds(targetBounds)) {
            map.fitBounds(targetBounds, { padding: [35, 35], maxZoom: 17 });
          }
        }
      }
    });
  });

  // 6. Interaksi Valuasi Ekonomi Jasa Ekosistem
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

  // 7. Filter Tabel Mitra Transplantasi Karang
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

  // 8. Slide Mandiri untuk Sub-Kartu Dokumentasi (Jumlah Foto Otomatis Mengikuti Tiap Folder)
  const makeDriveThumb = id => `https://drive.google.com/thumbnail?id=${id}&sz=w900`;

  const subSlidesByFolder = {
    'Ekosistem & Rehabilitasi Karang': [
      '1ZFApru9XJtifh9uMFMJi-SweO8hXmvrE',
      '1EoFmFukN105yj8cMnQO7w9bGnqpTJtsO',
      '1dPTlz2bzaCXyeLwilvvBFzkdH_AfOmZw',
      '1Z8UQizEPKmuV4dqDeHokjgun7BsSBQvt',
      '1cKIX1yqty0-Iag4uvSOTnFg1HJsQl0al',
      '1RGqG1uBAqIQ52cxIRc_x56uqXqtbP39o',
      '1_X-i4HUBqEAPlaH1rEcvwjSnOp3xkI4U',
      '1sXqZ2Tx6BUAS4YSBMlVH3BlmKVjC2CUV',
      '1ZKPfxjw7il1LsC31Y8yeBRFMsCM63-aJ',
      '1Gd6eqrO_wUYN6i6sooAzm-AjZKF7GttZ',
      '1YOptvWt3NJm6yLsGsCS9G_Ojs3JQHD3a',
      '1AvBVyL7drATsXRvF2A34gAoVYJdo6vG-',
      '1U4QN3duvP8K2rX9Lpn_1Wjg68SBGUyeX',
      '1dt2wDKDzoAr7dHSC_ug6gHgIBfuZ4e6f',
      '1GOWqtU3hS8OEqqWDQl2BYYZ2BGHiHWM5'
    ],
    'Aksi Lapangan & Masyarakat': [
      '1UXGLgkwNT_xmpw8XcCED1nXq_mMlu_ii',
      '1DzDU3eOdp77FFjwf2CfqKM1-nYdpTKHD',
      '1tv0XqNUptQLvgbiDFC7tdwBKLeOxcr1-',
      '111Jag_bJ4gTewgk9CMg_kHV7CTDUVqNK',
      '145FtCcUGXNcm5sMH9AMnH8GXC_tiY6kE',
      '1QRGOG-wakeCZEJzTyFDbn3bpX8j94kjw',
      '1Oavp0t0GNCLbCO_dBygLIJHv9xdW9wAJ',
      '1vg7z1_jjtR2hjYajV5ypMeK_Xu6wvddy',
      '1aYhAoAnJJIZdOjFJgMeXsRJdJIegD6Zz',
      '1PsoDR6R7OS_nFcFmdSqyg_xC3ALPjqRf',
      '16AfiTkOp1iq5oV3A5eJRqvWozbSIm13-',
      '15D-alcYIEXYO2_LIpMlKQYY6Rjgkzw2H',
      '1FV1F9K4OGBgyaQ70nNUq9lslNtxswuMj',
      '1dGxbHCGFdtBLz8SNwWlQ5phpZilFpDZ9'
    ],
    'Rapat, FGD & Sosialisasi': [
      '1LD9EkteJrkRJozbS8JWSuYCij34Gy2-J',
      '1Llpktv9xh1vZxz5lJ4qSoffUFaLa8kJL',
      '14h0pQMwNFRCKpiMCzD6Qh0Cws9_nmBAO',
      '14vXtO0Gr-FzKYdwlpocv31P-roU4wPIN',
      '1oMFHF3cF98M3EdBZUNuEUAKp5LIdMRYU',
      '16GdknaU-bTvfA6OCwoAAeONzOR4ov7bI',
      '1y_WEQPrIzuEM-tyrOzGP3KJiP3_XxRm9',
      '1wCXbYhHTyLaw35RLoR1HUjxxnLbLaHhU',
      '1kmN5bSraPsAHZsYq28UuyiE9xbWdq9Yi',
      '12J1eq-zVHo4q3Md6UM4BJVIKVqW1aavh',
      '1N_V5keOryUl4WIlHwedNagv071tXAl0_',
      '1pMRYxfOd3CgtCKjNzwhyrns11nfvgGvq',
      '1uSsJW3eK0NRzox6HWmF2a732Ueuv91aY',
      '1tR8h6U7B-YlC7tt9l7ymbvGFkwKBfs2L',
      '10tOz7rJiOU5Oh04Oil9fyxiaXCJx9lhr',
      '1ga0g6Rv6FYZK3UICedMoHuls7OKvrSsj'
    ]
  };

  const folderOrder = [
    'Ekosistem & Rehabilitasi Karang',
    'Aksi Lapangan & Masyarakat',
    'Rapat, FGD & Sosialisasi'
  ];

  const subSlidesData = folderOrder.map(folderName =>
    (subSlidesByFolder[folderName] || []).map((id, i, arr) => ({
      src: makeDriveThumb(id),
      alt: `${folderName} (${i + 1} dari ${arr.length})`
    }))
  );

  document.querySelectorAll('.sub-gallery-card').forEach((card, subIdx) => {
    const photos = subSlidesData[subIdx] || [];
    if (!photos.length) return;

    let idx = 0;
    const imgEl = card.querySelector('.sub-photo-frame img');
    const badgeEl = card.querySelector('.sub-badge');
    const prevBtn = card.querySelector('.sub-nav.prev');
    const nextBtn = card.querySelector('.sub-nav.next');
    const dotsContainer = card.querySelector('.sub-dots');

    let dots = [];
    if (dotsContainer) {
      dotsContainer.innerHTML = photos
        .map((_, i) => `<button type="button" class="sub-dot${i === 0 ? ' active' : ''}" data-slide="${i}" aria-label="Slide ${i + 1}"></button>`)
        .join('');
      dots = dotsContainer.querySelectorAll('.sub-dot');
    }

    function renderSubSlide(newIdx) {
      idx = (newIdx + photos.length) % photos.length;
      if (imgEl) {
        imgEl.src = photos[idx].src;
        imgEl.alt = photos[idx].alt;
      }
      if (badgeEl) {
        badgeEl.textContent = `${idx + 1} / ${photos.length}`;
      }
      dots.forEach((d, i) => d.classList.toggle('active', i === idx));
    }

    renderSubSlide(0);

    if (prevBtn) prevBtn.addEventListener('click', () => renderSubSlide(idx - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => renderSubSlide(idx + 1));
    dots.forEach(d => {
      d.addEventListener('click', () => renderSubSlide(Number(d.dataset.slide)));
    });
  });

  // 9. Formulir Kolaborasi -> Email Resmi & WhatsApp Layanan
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