import type { Service } from "@/types";

/** DRAF: tinjau dan sesuaikan teks ini dengan layanan ACM yang sebenarnya. */
export const services: Service[] = [
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    shortDescription: "Strategi dan eksekusi pemasaran digital untuk menjangkau audiens yang tepat.",
    description:
      "Perencanaan dan pelaksanaan pemasaran digital lintas kanal, dari strategi konten hingga analisis performa, agar bisnis lebih mudah ditemukan dan diingat audiensnya.",
    problems: [
      "Bisnis belum konsisten hadir di kanal digital.",
      "Konten sudah dibuat tetapi belum terarah pada tujuan bisnis.",
      "Sulit mengukur hasil kegiatan pemasaran.",
    ],
    scope: [
      "Riset audiens dan kompetitor",
      "Perencanaan strategi dan kalender konten",
      "Pengelolaan kanal media sosial",
      "Pelaporan dan evaluasi performa",
    ],
    process: [
      { title: "Discover", description: "Memahami bisnis, target audiens, dan tujuan kampanye." },
      { title: "Plan", description: "Menyusun strategi kanal, pesan, dan jadwal konten." },
      { title: "Execute", description: "Menjalankan konten dan aktivitas sesuai rencana." },
      { title: "Measure", description: "Menganalisis hasil dan menyempurnakan strategi." },
    ],
    deliverables: ["Dokumen strategi", "Kalender konten", "Materi konten", "Laporan performa"],
  },
  {
    slug: "website-development",
    title: "Website Development",
    shortDescription: "Website yang cepat, responsif, dan dirancang sesuai kebutuhan bisnis.",
    description:
      "Perancangan dan pengembangan website dari nol, mulai dari struktur halaman dan desain antarmuka sampai implementasi kode yang rapi dan mudah dikembangkan.",
    problems: [
      "Website lama terlihat usang atau lambat.",
      "Tampilan kurang nyaman di perangkat mobile.",
      "Website belum mencerminkan identitas bisnis.",
    ],
    scope: [
      "Perencanaan struktur dan alur halaman",
      "Desain antarmuka (UI/UX)",
      "Pengembangan front-end dan integrasi",
      "Optimasi performa dan SEO dasar",
    ],
    process: [
      { title: "Brief", description: "Menyepakati tujuan, kebutuhan, dan lingkup website." },
      { title: "Design", description: "Merancang struktur dan tampilan untuk disetujui." },
      { title: "Build", description: "Mengembangkan website dan mengujinya di berbagai perangkat." },
      { title: "Launch", description: "Publikasi dan serah terima." },
    ],
    deliverables: ["Desain halaman", "Website yang berfungsi", "Source code", "Panduan penggunaan"],
  },
  {
    slug: "ai-content-production",
    title: "AI Content Production",
    shortDescription: "Produksi konten visual dan naskah dengan bantuan teknologi AI.",
    description:
      "Pemanfaatan teknologi AI untuk mempercepat produksi konten kreatif, tetap dengan arahan kreatif dan kurasi manusia agar hasilnya sesuai karakter brand.",
    problems: [
      "Kebutuhan konten tinggi, waktu dan sumber daya terbatas.",
      "Produksi konten konvensional memakan waktu lama.",
      "Konten perlu variasi format dengan cepat.",
    ],
    scope: [
      "Penentuan arahan kreatif dan gaya visual",
      "Produksi gambar, video, atau naskah berbantuan AI",
      "Kurasi dan penyempurnaan hasil",
      "Penyesuaian format untuk tiap kanal",
    ],
    process: [
      { title: "Brief", description: "Menentukan kebutuhan konten dan karakter brand." },
      { title: "Generate", description: "Memproduksi draf konten berbantuan AI." },
      { title: "Curate", description: "Menyeleksi dan menyempurnakan hasil." },
      { title: "Deliver", description: "Menyerahkan konten dalam format yang siap pakai." },
    ],
    deliverables: ["Aset visual", "Naskah konten", "Variasi format kanal"],
  },
  {
    slug: "videography",
    title: "Videography",
    shortDescription: "Produksi video yang bercerita, dari konsep sampai penyuntingan akhir.",
    description:
      "Produksi video untuk kebutuhan promosi, profil, dan konten media sosial, mencakup perencanaan, pengambilan gambar, dan pascaproduksi.",
    problems: [
      "Bisnis butuh video yang menjelaskan produk atau layanan dengan menarik.",
      "Materi visual yang ada belum konsisten kualitasnya.",
      "Belum ada konsep cerita yang kuat.",
    ],
    scope: [
      "Pengembangan konsep dan naskah",
      "Pengambilan gambar",
      "Penyuntingan dan pewarnaan",
      "Penyesuaian format untuk berbagai platform",
    ],
    process: [
      { title: "Concept", description: "Merumuskan ide dan alur cerita." },
      { title: "Shoot", description: "Pengambilan gambar sesuai rencana produksi." },
      { title: "Edit", description: "Penyuntingan, suara, dan finishing." },
      { title: "Deliver", description: "Penyerahan video final." },
    ],
    deliverables: ["Video final", "Versi untuk media sosial", "Thumbnail atau poster"],
  },
  {
    slug: "branding",
    title: "Branding",
    shortDescription: "Identitas visual dan verbal yang konsisten dan mudah diingat.",
    description:
      "Perancangan identitas brand, mulai dari arah visual, logo, hingga panduan penggunaannya agar brand tampil konsisten di setiap titik sentuh.",
    problems: [
      "Identitas brand belum jelas atau belum konsisten.",
      "Tampilan brand kurang membedakan dari kompetitor.",
      "Belum ada panduan penggunaan elemen visual.",
    ],
    scope: [
      "Riset dan penentuan positioning",
      "Perancangan logo dan elemen visual",
      "Pemilihan warna dan tipografi",
      "Penyusunan panduan brand",
    ],
    process: [
      { title: "Research", description: "Memahami bisnis, audiens, dan kompetitor." },
      { title: "Define", description: "Merumuskan positioning dan karakter brand." },
      { title: "Design", description: "Merancang identitas visual." },
      { title: "Guide", description: "Menyusun panduan penerapan." },
    ],
    deliverables: ["Logo dan variasinya", "Palet warna dan tipografi", "Brand guidelines"],
  },
  {
    slug: "meta-ads-management",
    title: "Meta Ads Management",
    shortDescription: "Pengelolaan iklan Facebook dan Instagram yang terukur.",
    description:
      "Perencanaan, pengaturan, dan optimasi iklan di platform Meta (Facebook dan Instagram) dengan fokus pada tujuan kampanye yang terukur.",
    problems: [
      "Anggaran iklan terpakai tetapi hasilnya belum jelas.",
      "Belum paham target audiens iklan yang tepat.",
      "Materi iklan belum teruji performanya.",
    ],
    scope: [
      "Penentuan tujuan dan struktur kampanye",
      "Penargetan audiens",
      "Pengaturan dan pemantauan iklan",
      "Optimasi dan pelaporan berkala",
    ],
    process: [
      { title: "Goal", description: "Menetapkan tujuan dan metrik keberhasilan." },
      { title: "Setup", description: "Menyiapkan kampanye, audiens, dan materi iklan." },
      { title: "Optimize", description: "Memantau dan menyempurnakan performa." },
      { title: "Report", description: "Menyampaikan hasil dan rekomendasi." },
    ],
    deliverables: ["Struktur kampanye", "Materi iklan", "Laporan performa berkala"],
  },
];

export const getServiceBySlug = (slug: string) =>
  services.find((service) => service.slug === slug);