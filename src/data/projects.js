const set = (prefix, n, label) =>
  Array.from({ length: n }, (_, i) => ({ src: `images/${prefix}-${i + 1}.webp`, alt: `${label}, gambar ${i + 1}` }))

export const filters = ['Semua', 'System Analysis', 'UI/UX', 'Web', 'Social Media', 'Graphic']

// links: [{ label: 'Lihat demo', url: 'https://...' }]
export const projects = [
  {
    id: 'bocahcare', title: 'Bocah Care: Sistem Manajemen Posyandu', year: '2023 – 2024',
    category: 'System Analysis & Design', filters: ['System Analysis', 'UI/UX'], featured: true,
    summary: 'Website pendataan dan pelayanan Posyandu untuk mendukung pengelolaan data kesehatan ibu dan anak.',
    description: [
      'BocahCare merupakan website pendataan dan pelayanan Posyandu untuk mendukung pengelolaan data kesehatan ibu dan anak di Posyandu Sejahtera 1B, Kota Surabaya.',
      'Saya bertanggung jawab atas analisis kebutuhan, perancangan sistem dan tampilan website, serta penyusunan dokumen dan manual book. Perancangan memastikan setiap proses dan kebutuhan pengguna tergambar jelas sebelum sistem dikembangkan.',
    ],
    scope: ['Requirement Analyst', 'System Modeling', 'UI Design', 'System Documentation'],
    tools: ['Figma', 'draw.io', 'Visual Paradigm', 'Microsoft Word'],
    cover: 'images/bocah-3.webp',
    galleries: [
      { title: 'Tampilan website', images: set('bocah', 9, 'Antarmuka Bocah Care') },
      { title: 'Use case diagram', images: set('bocah-usecase', 1, 'Use case diagram Bocah Care') },
      { title: 'Class diagram', images: set('bocah-class', 1, 'Class diagram Bocah Care') },
      { title: 'Sequence diagram', images: set('bocah-seq', 5, 'Sequence diagram Bocah Care') },
    ],
    links: [],
  },
  {
    id: 'omahcake', title: 'Omah Cake: Pendataan dan Penjualan Kue', year: '2023',
    category: 'Web Development', filters: ['Web'],
    summary: 'Sistem informasi untuk membantu UMKM mengelola data produk dan memasarkan kue secara online.',
    description: [
      'Omah Cake merupakan website Sistem Informasi Pendataan dan Penjualan Kue untuk UMKM di Kelurahan Banyu Urip, Kota Surabaya, agar UMKM dapat mengelola data produk dan memasarkan kue secara online.',
      'Saya membuat website, mengembangkan fitur, menguji sistem, dan menyusun dokumen Test Plan.',
    ],
    scope: ['Web Development', 'System Testing'], tools: ['Visual Studio Code', 'XAMPP', 'MySQL'],
    cover: 'images/omah-1.webp',
    galleries: [{ title: 'Tampilan website', images: set('omah', 11, 'Website Omah Cake') }],
    links: [],
  },
  {
    id: 'enenik', title: 'Enenik.Id', year: '2025',
    category: 'Social Media Design', filters: ['Social Media'],
    summary: 'Feed dan caption Instagram untuk brand fashion bernuansa budaya Indonesia Timur.',
    description: [
      'Enenik.Id merupakan brand fashion yang mengangkat inspirasi budaya dan nuansa khas Indonesia Timur.',
      'Sebagai Social Media Designer, saya mendesain feed Instagram, menyusun caption, dan menyelaraskan konten visual dengan identitas brand untuk mendukung branding dan promosi. Caption bukan sekadar pelengkap visual, tetapi bagian penting dalam menyampaikan pesan dan membangun komunikasi dengan audiens.',
    ],
    scope: ['Feed Design', 'Caption Writing', 'Content Planning'], tools: ['Canva'],
    cover: 'images/enenik-7.webp',
    galleries: [
      { title: 'Desain feed', images: set('enenik', 8, 'Desain feed Enenik.Id') },
      { title: 'Tampilan di Instagram', images: set('enenik-ig', 4, 'Instagram Enenik.Id') },
    ],
    links: [],
  },
  {
    id: 'ppdb', title: 'Sistem PPDB', year: '2023',
    category: 'UI/UX Design', filters: ['UI/UX'],
    summary: 'Antarmuka sistem informasi penerimaan peserta didik baru.',
    description: ['Proyek perancangan sistem informasi penerimaan peserta didik baru. Saya berfokus merancang tampilan antarmuka sistem berdasarkan kebutuhan pengguna.'],
    scope: ['User Interface Design'], tools: ['Figma'],
    cover: 'images/ppdb-1.webp',
    galleries: [{ title: 'Desain antarmuka', images: set('ppdb', 7, 'Antarmuka Sistem PPDB') }],
    links: [],
  },
  {
    id: 'pameran', title: 'Aplikasi Pameran Karya Seni', year: '2023',
    category: 'UI/UX Design', filters: ['UI/UX'],
    summary: 'Desain UI/UX aplikasi pameran karya seni dengan metode Design Thinking.',
    description: ['Proyek tugas mata kuliah UI/UX: merancang antarmuka aplikasi pameran karya seni dengan fokus pada tampilan, fitur, dan navigasi. Hasil akhirnya berupa desain UI/UX aplikasi.'],
    scope: ['Desain tampilan', 'Fitur dan navigasi', 'Design Thinking'], tools: ['Figma'],
    cover: '', galleries: [], links: [],
  },
  {
    id: 'kedai', title: 'Branding Kedai / Warung', year: '2026', dummy: true,
    category: 'Social Media Design', filters: ['Social Media', 'Graphic'],
    summary: 'Proyek latihan: feed Instagram dan daftar menu untuk warung atau kedai.',
    description: ['Proyek dummy (latihan) untuk kebutuhan branding warung atau kedai. Desain disesuaikan dengan identitas dan konsep usaha, dengan fokus pada visual branding dan promosi produk.'],
    scope: ['Desain feed Instagram', 'Desain daftar menu', 'Visual branding'], tools: ['Affinity'],
    cover: '', galleries: [], links: [],
  },
  {
    id: 'sijokie', title: 'Si Jokie Works', year: '2026', dummy: true,
    category: 'Social Media Design', filters: ['Social Media'],
    summary: 'Proyek latihan: konten media sosial untuk jasa tugas dan desain.',
    description: ['Proyek dummy (latihan) untuk jasa tugas dan desain, berfokus pada visual branding, promosi jasa, dan daya tarik media sosial. Hasil akhirnya berupa desain feed dan konsep konten.'],
    scope: ['Desain feed Instagram', 'Caption promosi', 'Perencanaan konten'], tools: ['Canva'],
    cover: '', galleries: [], links: [],
  },
  {
    id: 'grafis', title: 'Selected Graphic Design', year: '2026',
    category: 'Graphic Design', filters: ['Graphic'],
    summary: 'Kumpulan karya desain grafis pilihan: ID card, pamflet, poster, dan lainnya.',
    description: ['Kumpulan karya desain grafis pilihan untuk berbagai kebutuhan.'],
    scope: ['ID Card', 'Pamflet', 'Poster'], tools: [],
    cover: '', galleries: [], links: [],
  },
]
