/**
 * Centralized Portfolio Project Data
 * ----------------------------------
 * To add a new project to the Section 06 carousel, simply append a new object
 * to the PORTFOLIO_PROJECTS array below. The carousel slides, navigation bounds,
 * side previews, and slide indicators will update automatically.
 *
 * Fields:
 * - id: Unique stable string identifier
 * - title: Project title shown under the cover image
 * - description: Short summary (1-2 sentences)
 * - image: Cover image path (e.g. "/assets/images/project-cover.png"). Leave "" to use the built-in visual fallback.
 * - githubUrl: GitHub repository URL (leave "" if private / not yet public)
 * - category: Optional short label shown on the cover (e.g. "Fullstack Web", "Python App")
 * - coverTheme: Optional built-in fallback visual ("ilibrary" | "converter" | "brokz" | "joyboy" | "default")
 */

export const PORTFOLIO_GITHUB_URL = "https://github.com/fckviann";

export const PORTFOLIO_PROJECTS = [
  {
    id: "ilibrary",
    title: "Probite Corner",
    category: "Fullstack Web",
    description:
      "Platform web pemesanan menu dari Probite Corner lengkap dengan informasi restoran, fitur keranjang, pembayaran, tinjau antrian, hingga admin panel untuk mengelola restoran (Semi Developed).",
    image: "",
    githubUrl: "https://github.com/fckviann",
    coverTheme: "ilibrary",
  },
  {
    id: "file-converter",
    title: "File Converter",
    category: "Python App",
    description:
      "Aplikasi Python all-in-one untuk konversi format dokumen, foto, video, pembuatan file markdown untuk AI, kompresi ukuran media, serta ekstraksi audio dan teks dari video secara cepat.",
    image: "/assets/images/file-converter.png",
    githubUrl: "https://github.com/fckviann",
    coverTheme: "converter",
  },
  {
    id: "brokz",
    title: "BROKZ",
    category: "Python App",
    description:
      "Aplikasi Auto-analysis broker summary saham IHSG langsung dari screenshot untuk membantu membaca aliran dana dan pola akumulasi/distribusi dari broker foreign dan domestic.",
    image: "/assets/images/brokz.png",
    githubUrl: "https://github.com/fckviann",
    coverTheme: "brokz",
  },
  {
    id: "ifinance",
    title: "Finary",
    category: "Python CLI App",
    description:
      "Aplikasi berbasis Command Line untuk pencatatan keuangan pribadi dengan berbagai kategori, dilengkapi rekap berdasarkan waktu dengan visualisasi, hingga manajemen perencanaan anggaran.",
    image: "/assets/images/ifinance-mockup.svg",
    githubUrl: "",
    githubUrl: "https://github.com/fckviann",
    coverTheme: "default",
  },
  {
    id: "joyboy",
    title: "Joyboy",
    category: "Real Client · Fullstack Web",
    description:
      "Platform web pemesanan menu dari Joyboy FnB lengkap dengan fitur keranjang, pesanan, pembayaran, antrian, helpdesk, hingga admin panel untuk mengelola kebutuhan restoran secara real-time dan terintegrasi.",
    image: "",
    githubUrl: "",
    repoStatus: "In Development · Private Repo",
    coverTheme: "joyboy",
  },
];
