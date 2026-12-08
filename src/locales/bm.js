export const bm = {
  meta: {
    lang: 'ms',
    title: 'CropPulse Stake — Telemetri Lapangan Tepat | AgriSense Tech Sdn. Bhd.',
  },
  skipLink: 'Langkau ke kandungan utama',
  videoControls: {
    play: 'Mainkan video babak',
    pause: 'Jeda video babak',
  },
  nav: {
    brand: 'CropPulse Stake',
    company: 'AGRISENSE TECH',
    menuOpen: 'Buka menu',
    menuClose: 'Tutup menu',
    cta: 'Tempah / Sebut Harga',
    langLabel: 'Bahasa',
    links: {
      highlights: 'Sorotan',
      lineup: 'Barisan & Sudut',
      durability: 'Ketahanan',
      demonstration: 'Demonstrasi',
      packages: 'Pakej',
      faq: 'Soalan Lazim',
    },
  },
  hero: {
    welcome: 'AgriSense Tech Sdn. Bhd. memperkenalkan',
    heading: 'CropPulse Stake',
    tagline:
      'Telemetri tanah kalis air IP68 berkuasa solar untuk petak sawah dan estet komersial Malaysia.',
    exploreCta: 'Terokai Barisan',
    packagesCta: 'Lihat Pakej',
    videoLabel: 'Paparan studio CropPulse Stake',
    quickSpecs: [
      { label: 'Probe Bawah Tanah', value: 'Kelembapan, Kedalaman Air, pH' },
      { label: 'Penarafan Perumah', value: 'Kalis Air IP68' },
      { label: 'Sistem Kuasa', value: 'Solar Monokristal + Bateri Tahan Lama' },
      { label: 'Liputan Komersial', value: 'LoRa + Repeater Hingga 10 km' },
    ],
  },
  highlights: {
    heading: 'Sorotan utama',
    subtitle:
      'Pilih setiap ciri kejuruteraan teras untuk melihat pratonton babak perkakasan atau terus ke bahagian spesifikasi penuh.',
    jumpCta: 'Ke bahagian penuh',
    items: [
      {
        id: 'solar',
        title: 'Solar Monokristal + Bateri Tahan Lama',
        summary: 'Panel silikon condong di bahagian atas dipadankan dengan bateri dalaman tahan lama untuk operasi lapangan berterusan.',
        video: '/videos/scene-solar.mp4',
        target: '#durability',
      },
      {
        id: 'ip68',
        title: 'Kedap Kalis Air IP68',
        summary: 'Perumah matte kedap mampatan yang dibina untuk air sawah bertakung, lumpur, dan hujan monsun.',
        video: '/videos/scene-ip68.mp4',
        target: '#durability',
      },
      {
        id: 'probes',
        title: 'Penderiaan 3 Probe Bawah Tanah',
        summary: 'Pengukuran serentak kelembapan tanah zon akar, kedalaman air bertakung, dan tahap pH.',
        video: '/videos/scene-soil.mp4',
        target: '#demonstration',
      },
      {
        id: 'lora',
        title: 'Liputan LoRa 10 km',
        summary: 'Grid pancang LoRa komersial memancarkan data melalui Repeater Solar autonomi ke CropPulse Field Hub pusat.',
        video: '/videos/scene-network.mp4',
        target: '#demonstration',
      },
    ],
  },
  lineup: {
    heading: 'Barisan, sudut & liputan',
    subtitle:
      'Teliti CropPulse Stake melalui empat pratetap sudut dan bandingkan bagaimana setiap peringkat pakej menampung keluasan ladang anda.',
    angleLabel: 'Pratetap Sudut / Paparan',
    tierLabel: 'Peringkat Barisan',
    angles: [
      {
        id: 'front',
        label: 'Paparan Depan',
        caption: 'Badan matte menegak dengan ukiran CropPulse Stake dan antena LoRa omnidirectional di atas.',
        video: '/videos/scene-hero.mp4',
        crop: { objectPosition: '50% 48%', scale: 1.05 },
      },
      {
        id: 'threeQuarter',
        label: 'Sudut 3/4',
        caption: 'Kepala solar monokristal bertudung yang dicondongkan untuk menerima cahaya matahari khatulistiwa Malaysia.',
        video: '/videos/scene-solar.mp4',
        crop: { objectPosition: '46% 32%', scale: 1.85 },
      },
      {
        id: 'teardown',
        label: 'Paparan Terlerai',
        caption: 'PCB LoRa dalaman, bateri litium tahan lama kedap, dan kolar mampatan cincin-O IP68 berkembar.',
        video: '/videos/scene-teardown.mp4',
        crop: { objectPosition: '46% 58%', scale: 1.55 },
      },
      {
        id: 'field',
        label: 'Paparan Lapangan',
        caption: 'Tiga probe sensor khusus di dalam sarung lutsinar di atas kon keluli tahan lasak.',
        video: '/videos/scene-soil.mp4',
        crop: { objectPosition: '49% 87%', scale: 2.2 },
      },
    ],
    tiers: [
      {
        id: 'lite',
        label: 'Lite Tunggal',
        units: '1x Pancang Solar',
        coverage: '1 Zon Terus',
        sync: 'Segerak terus telefon pintar',
        price: 'RM169',
        desc: 'Direka khusus untuk satu petak sawah atau kebun tanpa memerlukan Wi-Fi ladang.',
      },
      {
        id: 'pro',
        label: 'Pro Berkembar',
        units: '2x Pancang Solar',
        coverage: 'Liputan 2 Zon',
        sync: 'Segerak terus telefon + analitik penuh',
        price: 'RM199',
        desc: 'Pek berkembar nilai terbaik untuk membandingkan kelembapan dan pH di dua zon berbeza.',
      },
      {
        id: 'industry',
        label: 'Nod Industri',
        units: 'Grid LoRa Tersuai',
        coverage: 'LoRa + Repeater Solar & Field Hub Hingga 10 km',
        sync: 'Telemetri estet autonomi',
        price: 'Sebut Harga Khas',
        desc: 'Grid pancang LoRa komersial yang disambungkan melalui Repeater Solar ke CropPulse Field Hub.',
      },
    ],
    comparisonTitle: 'Perbandingan liputan & jarak',
    comparisonCols: [
      {
        tier: 'CropPulse Lite',
        metric: '1 Zon Terus',
        detail: '1x Pancang Solar • Segerak terus telefon pintar',
        price: 'RM169',
        barWidth: '28%',
      },
      {
        tier: 'CropPulse Pro Pack',
        metric: 'Liputan 2 Zon',
        detail: '2x Pancang Solar • Analitik mudah alih penuh',
        price: 'RM199',
        barWidth: '52%',
        highlight: true,
      },
      {
        tier: 'CropPulse Industry',
        metric: 'LoRa Hingga 10 km',
        detail: 'Grid Pancang LoRa + Repeater Solar + Field Hub',
        price: 'Sebut Harga Khas',
        barWidth: '100%',
      },
    ],
  },
  durability: {
    eyebrow: 'Ketahanan & Kejuruteraan Sifar Pembaziran',
    heading: 'Reka bentuk kemas, dibina lasak.',
    subtitle:
      'Setiap bahagian CropPulse Stake direka untuk lumpur tropika, air bertakung, dan ketahanan bateri merentasi musim.',
    blocks: [
      {
        id: 'ip68',
        title: 'Ketahanan Air & Lumpur IP68',
        body: 'Kedap mampatan cincin-O silikon berkembar melindungi elektronik dalaman daripada air sawah bertakung, lumpur tebal, dan semburan baja.',
        video: '/videos/scene-ip68.mp4',
        tag: 'PENARAFAN IP68',
      },
      {
        id: 'solar',
        title: 'Solar Monokristal + Bateri Tahan Lama',
        body: 'Sel solar monokristal bertudung mengecas semula bateri dalaman tahan lama secara berterusan mengikut cuaca tropika.',
        video: '/videos/scene-solar.mp4',
        tag: 'AUTONOMI SOLAR',
      },
    ],
    zeroWaste: {
      title: 'Seni Bina Minimalis Sifar Pembaziran',
      subtitle:
        'Ketahanan bateri di ladang terpencil bergantung pada apa yang sengaja kami tiadakan.',
      items: [
        {
          title: 'Tiada lampu RGB',
          body: 'LED RGB hiasan membazirkan tenaga bateri secara berterusan, menarik serangga malam, dan tidak memberi nilai agronomi. Setiap tenaga disimpan khusus untuk penderiaan dan telemetri.',
        },
        {
          title: 'Tiada sensor angin',
          body: 'Cawan angin mekanikal menambah komponen bergerak yang mudah tersangkut lumpur serta sisa semburan sambil meningkatkan penggunaan kuasa. CropPulse menumpukan sepenuhnya pada data tanah dan air.',
        },
      ],
    },
  },
  about: {
    eyebrow: 'Tentang AgriSense Tech Sdn. Bhd.',
    heading: 'Pertanian tepat yang tahan lasak untuk Malaysia.',
    paragraphs: [
      'AgriSense Tech Sdn. Bhd. membangunkan perkakasan telemetri lapangan yang praktikal untuk petak sawah dan estet komersial di Malaysia. Instrumen lapangan perlu bertahan dalam tanah berair, kelembapan tinggi, dan lokasi terpencil tanpa penyelenggaraan kerap.',
      'Dengan menumpukan bacaan kelembapan zon akar, kedalaman air, dan pH—serta menawarkan perkhidmatan berasingan Sewaan Dron & Krew Syarikat berlesen—kami membantu pengusaha menukar data lapangan kepada tindakan pantas.',
    ],
    pillars: [
      { label: 'Syarikat', value: 'AgriSense Tech Sdn. Bhd.' },
      { label: 'Tumpuan', value: 'Petak sawah & estet komersial Malaysia' },
      { label: 'Kejuruteraan', value: 'Penderiaan solar IP68 kedap, sifar ciri membazir kuasa' },
    ],
  },
  demo: {
    eyebrow: 'Demonstrasi Interaktif',
    heading: 'Telemetri langsung & seni bina rangkaian.',
    subtitle:
      'Uji simulasi keadaan zon akar di ladang dan bandingkan segerak terus Standard dengan infrastruktur LoRa 10 km Industri.',
    simulatedBadge: 'Data Lapangan Simulasi',
    telemetry: {
      heading: 'Konsol Telemetri Langsung',
      scenarios: {
        normal: 'Normal',
        dry: 'Tanah Kering',
        acidic: 'Keasidan Tinggi',
      },
      statusOk: 'Dalam Julat',
      statusAlert: 'Amaran Dicetuskan',
      metrics: {
        moisture: 'Kelembapan Tanah',
        depth: 'Kedalaman Air',
        ph: 'Tahap pH',
      },
      chartTitle: 'Trend simulasi kelembapan tanah 7 hari (%)',
      chartDays: ['H-6', 'H-5', 'H-4', 'H-3', 'H-2', 'H-1', 'Kini'],
      actionLabel: 'Tindakan ladang disyorkan',
      droneCta: 'Mohon Sewaan Dron & Krew',
      data: {
        normal: {
          status: 'ok',
          action:
            'Kelembapan, kedalaman air, dan tahap pH berada dalam julat agronomi yang dijangka. Teruskan pemantauan berkala.',
          droneNote: '',
        },
        dry: {
          status: 'alert',
          action:
            'Kelembapan tanah rendah dan air bertakung cetek dikesan. Periksa aliran pengairan atau jadualkan tinjauan udara bagi kawasan kering.',
          droneNote:
            'Susulan amaran Tanah Kering: memohon Sewaan Dron & Krew Syarikat untuk tinjauan udara.',
        },
        acidic: {
          status: 'alert',
          action:
            'Bacaan pH rendah menunjukkan keasidan tanah meningkat di zon akar. Jadualkan rawatan kapur atau semburan bersasar di zon terlibat.',
          droneNote:
            'Susulan amaran Keasidan Tinggi: memohon Sewaan Dron & Krew Syarikat untuk semburan bersasar.',
        },
      },
    },
    network: {
      heading: 'Seni Bina Rangkaian',
      standardTab: 'Mod Standard',
      industryTab: 'Mod Industri (10 km)',
      standardDesc:
        'Dibina untuk petak kecil dan sederhana. CropPulse Stake menyegerak terus ke telefon pintar di tapak—tiada Wi-Fi ladang atau kad SIM diperlukan.',
      industryDesc:
        'Dibina untuk estet komersial. Pancang LoRa memancarkan data melalui Repeater Solar autonomi (hingga 10 km) ke CropPulse Field Hub solar pusat.',
      svgLabels: {
        phone: 'Telefon Pintar',
        directSync: 'Segerak Terus',
        stake: 'CropPulse Stake',
        loraGrid: 'Grid Pancang LoRa',
        repeater: 'Repeater Solar',
        hub: 'CropPulse Field Hub',
        range: 'Hingga 10 km',
      },
    },
  },
  packages: {
    eyebrow: 'Pakej & Kalkulator Ladang',
    heading: 'Pilih konfigurasi CropPulse anda.',
    subtitle:
      'Pakej perkakasan telus untuk petak individu dan grid LoRa komersial tersuai untuk estet.',
    bestValue: 'Nilai Terbaik',
    tiers: [
      {
        id: 'lite',
        name: 'CropPulse Lite',
        price: 'RM169',
        unit: 'sekali bayar',
        desc: '1x Pancang Solar untuk pemantauan satu zon melalui segerak terus telefon pintar.',
        features: [
          '1x Pancang Solar CropPulse (kalis air IP68)',
          'Susunan 3 probe kelembapan, kedalaman air & pH',
          'Bateri dalaman tahan lama (tiada RGB / sensor angin)',
          'Segerak terus telefon pintar untuk 1 zon',
        ],
        cta: 'Tempah Lite — RM169',
        note: 'Pertanyaan tempahan bagi CropPulse Lite (RM169, 1x Pancang Solar).',
      },
      {
        id: 'pro',
        name: 'CropPulse Pro Pack',
        price: 'RM199',
        unit: 'sekali bayar',
        bestValue: true,
        desc: '2x Pancang Solar untuk liputan 2 zon dan analitik mudah alih penuh.',
        features: [
          '2x Pancang Solar CropPulse (liputan 2 zon)',
          'Analitik mudah alih penuh & rekod trend sejarah',
          'Amaran ambang tanah kering & keasidan tinggi',
          'Kalis air IP68 dengan pengecasan solar monokristal',
        ],
        cta: 'Tempah Pro Pack — RM199',
        note: 'Pertanyaan tempahan bagi CropPulse Pro Pack (RM199, 2x Pancang Solar).',
      },
      {
        id: 'industry',
        name: 'CropPulse Industry',
        price: 'Sebut Harga Khas',
        unit: 'pemasangan estet',
        desc: 'Grid Pancang LoRa tersuai bersama CropPulse Field Hub solar dan Repeater Solar 10 km.',
        features: [
          'Grid Pancang LoRa komersial tersuai',
          'CropPulse Field Hub berkuasa solar',
          'Repeater Solar jarak jauh (hingga 10 km)',
          'Pemasangan tapak estet & sokongan teknikal',
        ],
        cta: 'Mohon Sebut Harga Khas',
        note: 'Permohonan sebut harga khas bagi pemasangan LoRa komersial CropPulse Industry.',
      },
    ],
    calculator: {
      heading: 'Kalkulator Ladang Industri Interaktif',
      subtitle:
        'Anggarkan bilangan Pancang LoRa, Field Hub, dan Repeater Solar disyorkan untuk estet komersial anda.',
      areaLabel: 'Keluasan Ladang',
      distanceLabel: 'Jarak Maksimum ke Field Hub',
      unitHa: 'Hektar',
      unitAcre: 'Ekar',
      outputs: {
        stakes: 'Pancang LoRa',
        hubs: 'Field Hub',
        repeaters: 'Repeater Solar',
      },
      assumptions:
        'Asas pengiraan: 1 Pancang LoRa bagi setiap 2 ha; 1 Field Hub bagi setiap 250 ha; 1 Repeater Solar bagi setiap Field Hub apabila jarak melebihi 2 km (liputan hingga 10 km).',
      cta: 'Sebut Harga Konfigurasi Ini',
      noteTemplate: (area, unit, km, stakes, hubs, repeaters) =>
        `Anggaran Kalkulator Ladang Industri: ${area} ${unit}, jarak maksimum ${km} km -> ${stakes} Pancang LoRa, ${hubs} Field Hub, ${repeaters} Repeater Solar.`,
    },
  },
  drone: {
    badge: 'Perkhidmatan Berasingan • Dron Tidak Dijual',
    heading: 'Perkhidmatan Sewaan Dron & Krew Syarikat',
    statement: 'Dron TIDAK dijual.',
    body: 'AgriSense Tech Sdn. Bhd. tidak menjual dron. Apabila bacaan CropPulse Stake mengesan kekeringan setempat, isu paras air, atau keasidan tanah tinggi, tempah Perkhidmatan Sewaan Dron & Krew Syarikat kami. Operator terlatih kami mengendalikan tinjauan udara atau semburan bersasar mengikut keperluan.',
    points: [
      { label: 'Model Perkhidmatan', value: 'Sewaan krew & tugasan sahaja (tiada jualan dron)' },
      { label: 'Operator', value: 'Krew penerbangan terlatih AgriSense Tech' },
      { label: 'Tugasan', value: 'Tinjauan udara & semburan ketepatan bersasar' },
    ],
    cta: 'Tempah Perkhidmatan Dron & Krew',
    note: 'Pertanyaan bagi Perkhidmatan Sewaan Dron & Krew Syarikat (tinjauan udara / semburan bersasar).',
  },
  gallery: {
    heading: 'Galeri',
    filters: {
      all: 'Semua',
      hardware: 'Perkakasan',
      field: 'Lapangan & Prototaip',
      progress: 'Kemajuan',
    },
    emptyFilter: 'Tiada gambar diterbitkan dalam kategori ini buat masa ini.',
    closeLightbox: 'Tutup paparan',
    items: {
      stakeFullTitle: 'Profil Studio CropPulse Stake',
      stakeFullCaption: 'Unit menegak penuh dengan antena atas, kepala solar monokristal bertudung, dan hujung 3 probe.',
      stakeFullAlt: 'Foto studio penuh CropPulse Stake.',
      solarTitle: 'Kepala Solar Monokristal',
      solarCaption: 'Paparan dekat panel solar monokristal condong dan pangkal antena.',
      solarAlt: 'Paparan dekat panel solar monokristal CropPulse Stake.',
      probesTitle: 'Kedap IP68 & Hujung 3 Probe',
      probesCaption: 'Kolar cincin-O IP68 berkembar, sarung lutsinar, tiga probe sensor, dan mata kon keluli.',
      probesAlt: 'Paparan dekat kedap IP68 dan tiga probe CropPulse Stake.',
      bodyTitle: 'Badan Matte Berukir',
      bodyCaption: 'Perumah gelap matte dengan ukiran menegak CropPulse Stake dan tanda AgriSense Tech.',
      bodyAlt: 'Paparan dekat badan berukir CropPulse Stake.',
    },
  },
  faq: {
    heading: 'Soalan lazim',
    items: [
      {
        q: 'Bagaimanakah prestasi bateri semasa hari mendung atau hujan?',
        a: 'CropPulse Stake menggunakan bateri dalaman tahan lama semasa cahaya matahari rendah dan mengecas semula melalui panel solar monokristal apabila cuaca cerah. Tempoh operasi sebenar bergantung pada keadaan cuaca dan selang penghantaran data.',
      },
      {
        q: 'Adakah saya memerlukan Wi-Fi di tengah sawah terbuka?',
        a: 'Tidak. Unit Standard (Lite dan Pro Pack) menyegerak terus ke telefon pintar di tapak. CropPulse Industry menggunakan Pancang LoRa dengan Repeater Solar dan CropPulse Field Hub hingga 10 km tanpa Wi-Fi ladang.',
      },
      {
        q: 'Mengapakah tiada lampu RGB atau sensor angin pada pancang ini?',
        a: 'Kedua-duanya ditiadakan dengan sengaja bagi menghapuskan pembaziran kuasa dan kerosakan mekanikal, sekali gus memaksimumkan hayat bateri di ladang berlumpur dan lembap.',
      },
      {
        q: 'Bolehkah saya membeli dron pertanian bersama CropPulse?',
        a: 'Tidak. Dron tidak dijual. Kami menawarkan Perkhidmatan Sewaan Dron & Krew Syarikat secara berasingan bersama operator terlatih untuk tinjauan udara atau semburan bersasar apabila data sensor memberi amaran.',
      },
      {
        q: 'Pakej CropPulse manakah yang sesuai untuk ladang saya?',
        a: 'Pilih Lite (RM169) untuk pemantauan terus telefon pintar 1 zon, Pro Pack (RM199 — Nilai Terbaik) untuk liputan 2 zon serta analitik penuh, atau Industry untuk grid LoRa komersial hingga 10 km.',
      },
    ],
  },
  contact: {
    heading: 'Hubungi & Pertanyaan',
    subtitle:
      'Ada soalan mengenai perkakasan CropPulse, pemasangan LoRa estet, atau Sewaan Dron & Krew? Hubungi terus atau buka borang pertanyaan.',
    emailLabel: 'E-mel Rasmi',
    socialLabel: 'Saluran Sosial',
    openModalCta: 'Buka Borang Tempahan / Sebut Harga',
  },
  modal: {
    title: 'Tempahan / Sebut Harga Khas / Servis Dron',
    close: 'Tutup',
    requestType: 'Jenis Permohonan',
    options: {
      lite: 'CropPulse Lite (RM169)',
      pro: 'CropPulse Pro Pack (RM199)',
      industry: 'CropPulse Industry (Sebut Harga Khas)',
      drone: 'Sewaan Dron & Krew Syarikat',
    },
    name: 'Nama Penuh',
    email: 'Alamat E-mel',
    phone: 'Telefon / WhatsApp (Pilihan)',
    location: 'Lokasi Ladang atau Estet (Pilihan)',
    quantity: 'Kuantiti',
    message: 'Catatan Projek / Mesej',
    submit: 'Semak & Sediakan E-mel',
    errors: {
      nameRequired: 'Sila masukkan nama penuh anda.',
      emailRequired: 'Sila masukkan alamat e-mel anda.',
      emailInvalid: 'Sila masukkan alamat e-mel yang sah.',
      quantityInvalid: 'Kuantiti mestilah sekurang-kurangnya 1.',
      messageRequired: 'Sila sertakan catatan ringkas mengenai permohonan anda.',
    },
    summaryTitle: 'Pertanyaan Sedia Dihantar',
    summaryDesc:
      'Butiran permohonan anda telah disediakan di bawah. Buka aplikasi e-mel untuk menghantar pertanyaan ini kepada AgriSense Tech Sdn. Bhd.',
    openMail: 'Buka Aplikasi E-mel',
    backEdit: 'Sunting Butiran',
    mailSubjectPrefix: 'Pertanyaan CropPulse',
  },
  footer: {
    rights: '© 2026 AgriSense Tech Sdn. Bhd.',
    notice: 'Dron tidak dijual. Perkhidmatan Sewaan Dron & Krew Syarikat sahaja.',
  },
}
