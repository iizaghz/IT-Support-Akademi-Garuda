/* ==========================================================================
   IT Support Akademi Garuda — Customer Service (CS01–CS09)
   Interactive Functional Hi-Fi Prototype (localStorage + Reset Demo Data)
   ========================================================================== */

const STORAGE_KEY = "it_support_cs_ucp3_state_v3";

const CATEGORIES = [
  { group: "IT SUPPORT", name: "Network & Infrastructure", prefix: "NI", desc: "Wi-Fi, LAN, internet connection & server" },
  { group: "IT SUPPORT", name: "Information Systems & Applications", prefix: "ISA", desc: "SIAKAD, academic portal & feature errors" },
  { group: "IT SUPPORT", name: "Hardware", prefix: "HW", desc: "Lab computers, printers, projectors & switches" },
  { group: "IT SUPPORT", name: "Account & Access", prefix: "AA", desc: "SSO login, forgot password & access rights" },
  { group: "IT SUPPORT", name: "Technical Services & Support", prefix: "TSS", desc: "Software installation & IT assistance" },
  { group: "NON IT SUPPORT", name: "Guidance", prefix: "GD", desc: "Service or facility usage guidance" }
];

// Exact 20x20 hollow-handle magnifying glass SVG from Figma reference
const SVG_SEARCH_20 = `<svg class="search-icon" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="8.7" cy="8.7" r="5.6" stroke="#5F6468" stroke-width="1.65"/><path d="M12.95 12.95L16.55 16.55C17.05 17.05 17.05 17.85 16.55 18.35C16.05 18.85 15.25 18.85 14.75 18.35L11.75 15.35L12.95 12.95Z" stroke="#5F6468" stroke-width="1.5" stroke-linejoin="round"/></svg>`;
const SVG_CARET = `<svg class="caret" width="8" height="6" viewBox="0 0 8 6" fill="none"><path d="M4 6L0 0H8L4 6Z" fill="currentColor"/></svg>`;
const SVG_PLUS = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 5V19M5 12H19" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`;
const SVG_CHECK = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M20 6L9 17L4 12" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const SVG_SEND = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M22 2L11 13M22 2L15 22L11 13L2 9L22 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const SVG_ATTACH = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const SVG_BELL = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const SVG_CHAT = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const SVG_EDIT = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const SVG_COPY = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><rect x="9" y="9" width="13" height="13" rx="2" stroke="currentColor" stroke-width="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" stroke="currentColor" stroke-width="2"/></svg>`;
const SVG_HIST = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M3 3v5h5M12 7v5l3 2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const SVG_CLOSE = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`;
const SVG_CHEV_UP = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M18 15L12 9L6 15" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const SVG_CHEV_DOWN = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M6 9L12 15L18 9" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

function avatarGreySvg(size = 36) {
  const id = "av" + Math.random().toString(36).slice(2, 7);
  return `<svg width="${size}" height="${size}" viewBox="0 0 36 36" fill="none" style="flex-shrink:0">
    <circle cx="18" cy="18" r="18" fill="#D9D9D9"/>
    <mask id="${id}" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="36" height="36">
      <circle cx="18" cy="18" r="18" fill="#D9D9D9"/>
    </mask>
    <g mask="url(#${id})">
      <circle cx="18" cy="12.25" r="5.75" fill="#989898"/>
      <ellipse cx="18" cy="30" rx="12" ry="9.5" fill="#989898"/>
    </g>
  </svg>`;
}

/* ==========================================================================
   INITIAL SEED DATA (Exact match with Figma Prototype CS01–CS09)
   ========================================================================== */
function getInitialData() {
  return {
    staff: [
      { id: "st-dimas", name: "Dimas Wahyu", fullName: "Dimas Wahyu, S.T.", skills: ["Network & Infrastructure", "Hardware"], activeTickets: 2, resolvedCount: 38 },
      { id: "st-fajar", name: "Fajar Nugroho", fullName: "Fajar Nugroho, S.Kom.", skills: ["Network & Infrastructure", "Information Systems & Applications"], activeTickets: 4, resolvedCount: 29 },
      { id: "st-hendra", name: "Hendra Kusuma", fullName: "Hendra Kusuma, S.T.", skills: ["Network & Infrastructure", "Technical Services & Support"], activeTickets: 6, resolvedCount: 41 },
      { id: "st-citra", name: "Citra Lestari", fullName: "Citra Lestari, S.Kom.", skills: ["Account & Access", "Information Systems & Applications"], activeTickets: 1, resolvedCount: 33 },
      { id: "st-raka", name: "Raka Pratama", fullName: "Raka Pratama, S.Kom.", skills: ["Hardware", "Technical Services & Support"], activeTickets: 3, resolvedCount: 24 }
    ],
    messages: [
      {
        id: "msg-1",
        reporter: "Rizky Pratama",
        contact: "0812-3456-7890",
        date: "12 Mar 2026, 09:14",
        shortDate: "12 Mar, 09:14",
        status: "Unread",
        done: false,
        category: "",
        complaint: "Wi-Fi di perpustakaan tidak dapat digunakan sejak pagi. Perangkat saya tersambung tetapi tidak ada internet.",
        ticketId: null,
        solution: "",
        chat: [
          {
            type: "incoming",
            date: "12 Mar 2026",
            time: "09:14",
            text: "Wi-Fi di perpustakaan tidak dapat digunakan sejak pagi. Perangkat saya tersambung tetapi tidak ada internet.",
            attachment: { name: "foto_wifi_perpustakaan.jpg", size: "1.2 MB", url: "assets/foto_wifi_perpustakaan.jpg" }
          }
        ]
      },
      {
        id: "msg-2",
        reporter: "Siti Aulia",
        contact: "0813-2211-9087",
        date: "12 Mar 2026, 08:37",
        shortDate: "12 Mar, 08:37",
        status: "Read",
        done: true,
        category: "Account & Access",
        complaint: "Saya tidak bisa login ke portal SIAKAD setelah reset password kemarin sore.",
        ticketId: null,
        solution: "Reset ulang kredensial SSO pada direktori aktif dan pandu pelapor login ulang menggunakan browser mode incognito.",
        chat: [
          { type: "incoming", date: "12 Mar 2026", time: "08:37", text: "Saya tidak bisa login ke portal SIAKAD setelah reset password kemarin sore." },
          { type: "outgoing", date: "12 Mar 2026", time: "08:42", text: "Halo Kak Siti, akun SSO sudah kami reset ulang. Silakan coba login kembali menggunakan password sementara yang kami kirim ke email kampus." },
          { type: "incoming", date: "12 Mar 2026", time: "08:48", text: "Sudah bisa login kembali kak, terima kasih banyak!" }
        ]
      },
      {
        id: "msg-3",
        reporter: "Budi Santoso",
        contact: "0815-8899-1122",
        date: "11 Mar 2026, 16:20",
        shortDate: "11 Mar, 16:20",
        status: "Unread",
        done: false,
        category: "Hardware",
        complaint: "Komputer laboratorium tidak menyala pada meja nomor 14 saat praktikum berlangsung.",
        ticketId: null,
        solution: "",
        chat: [
          { type: "incoming", date: "11 Mar 2026", time: "16:20", text: "Komputer laboratorium tidak menyala pada meja nomor 14 saat praktikum berlangsung. Lampu indikator PSU mati total." }
        ]
      },
      {
        id: "msg-4",
        reporter: "Dewi Anggraini",
        contact: "0813-7788-9900",
        date: "11 Mar 2026, 14:05",
        shortDate: "11 Mar, 14:05",
        status: "Read",
        done: false,
        category: "Information Systems & Applications",
        complaint: "Akun Microsoft 365 kampus error saat mengunggah tugas di OneDrive dan muncul pesan lisensi kedaluwarsa.",
        ticketId: "ISA-07",
        solution: "",
        chat: [
          { type: "incoming", date: "11 Mar 2026", time: "14:05", text: "Akun Microsoft 365 kampus error saat mengunggah tugas di OneDrive dan muncul pesan lisensi kedaluwarsa." },
          { type: "outgoing", date: "11 Mar 2026", time: "14:12", text: "Baik Kak Dewi, kami sudah meneruskan kendala ini ke Staff IT dengan tiket ISA-07." },
          { type: "outgoing", date: "12 Mar 2026", time: "11:05", text: "Halo Kak Dewi, Staff IT telah memperbarui lisensi Microsoft 365 Anda. Mohon konfirmasi apakah OneDrive sudah dapat digunakan kembali?" }
        ]
      },
      {
        id: "msg-5",
        reporter: "Ahmad Fauzan",
        contact: "0819-4433-2211",
        date: "11 Mar 2026, 11:30",
        shortDate: "11 Mar, 11:30",
        status: "Read",
        done: false,
        category: "Technical Services & Support",
        complaint: "Permintaan instalasi software MATLAB dan SPSS untuk ruang komputer lantai 3 sebelum ujian minggu depan.",
        ticketId: null,
        solution: "",
        chat: [
          { type: "incoming", date: "11 Mar 2026", time: "11:30", text: "Permintaan instalasi software MATLAB dan SPSS untuk ruang komputer lantai 3 sebelum ujian minggu depan." },
          { type: "outgoing", date: "11 Mar 2026", time: "11:36", text: "Terima kasih Pak Ahmad, mohon info jumlah unit PC yang perlu diinstalasi agar kami jadwalkan." }
        ]
      },
      {
        id: "msg-6",
        reporter: "Dr. Hendra Wijaya",
        contact: "0812-8877-6655",
        date: "04 Mar 2026, 09:00",
        shortDate: "04 Mar, 09:00",
        status: "Read",
        done: false,
        category: "Network & Infrastructure",
        complaint: "Koneksi jaringan kabel fiber optik dari Gedung A menuju Perpustakaan terputus saat jam perkuliahan.",
        ticketId: "NI-05",
        solution: "",
        chat: [
          { type: "incoming", date: "04 Mar 2026", time: "09:00", text: "Koneksi jaringan kabel fiber optik dari Gedung A menuju Perpustakaan terputus saat jam perkuliahan." },
          { type: "outgoing", date: "04 Mar 2026", time: "09:10", text: "Terima kasih laporannya Pak Hendra, kami buatkan tiket NI-05 dan tugaskan kepada Staff IT Dimas Wahyu." }
        ]
      },
      {
        id: "msg-7",
        reporter: "Nadia Putri",
        contact: "0812-3344-5566",
        date: "11 Mar 2026, 10:15",
        shortDate: "11 Mar, 10:15",
        status: "Unread",
        done: false,
        category: "Account & Access",
        complaint: "Akses VPN dosen tidak dapat tersambung dari luar jaringan kampus sejak pembaruan sertifikat.",
        ticketId: "AA-10",
        solution: "",
        chat: [
          { type: "incoming", date: "11 Mar 2026", time: "10:15", text: "Akses VPN dosen tidak dapat tersambung dari luar jaringan kampus sejak pembaruan sertifikat." }
        ]
      },
      {
        id: "msg-8",
        reporter: "Rina Marlina",
        contact: "0817-6655-4433",
        date: "11 Mar 2026, 09:40",
        shortDate: "11 Mar, 09:40",
        status: "Unread",
        done: false,
        category: "Hardware",
        complaint: "Proyektor ruang kuliah B-204 berkedip merah dan mati otomatis setelah 10 menit dipakai.",
        ticketId: "HW-09",
        solution: "",
        chat: [
          { type: "incoming", date: "11 Mar 2026", time: "09:40", text: "Proyektor ruang kuliah B-204 berkedip merah dan mati otomatis setelah 10 menit dipakai." }
        ]
      },
      {
        id: "msg-9",
        reporter: "Dr. Agus Salim",
        contact: "0812-9988-7766",
        date: "10 Mar 2026, 15:10",
        shortDate: "10 Mar, 15:10",
        status: "Read",
        done: false,
        category: "Information Systems & Applications",
        complaint: "Nilai mahasiswa tidak muncul saat ekspor PDF di portal SIAKAD semester genap.",
        ticketId: "ISA-04",
        solution: "",
        chat: [
          { type: "incoming", date: "10 Mar 2026", time: "15:10", text: "Nilai mahasiswa tidak muncul saat ekspor PDF di portal SIAKAD semester genap." },
          { type: "outgoing", date: "10 Mar 2026", time: "15:18", text: "Baik Pak Agus, keluhan sudah kami teruskan melalui tiket ISA-04 ke Staff IT Fajar Nugroho." }
        ]
      },
      {
        id: "msg-10",
        reporter: "Fadhil Ramadhan",
        contact: "0821-7766-5544",
        date: "10 Mar 2026, 13:05",
        shortDate: "10 Mar, 13:05",
        status: "Read",
        done: true,
        category: "Guidance",
        complaint: "Bagaimana cara menyambungkan laptop pribadi ke Wi-Fi eduroam kampus Akademi Garuda?",
        ticketId: null,
        solution: "Mengirimkan panduan konfigurasi SSID eduroam dengan akun email @akademigaruda.ac.id.",
        chat: [
          { type: "incoming", date: "10 Mar 2026", time: "13:05", text: "Bagaimana cara menyambungkan laptop pribadi ke Wi-Fi eduroam kampus Akademi Garuda?" },
          { type: "outgoing", date: "10 Mar 2026", time: "13:09", text: "Halo Fadhil, pilih SSID eduroam lalu login menggunakan email @akademigaruda.ac.id dan password SSO kamu ya." },
          { type: "incoming", date: "10 Mar 2026", time: "13:12", text: "Oke sudah tersambung kak, makasih!" }
        ]
      }
    ],
    tickets: [
      {
        id: "HW-04",
        reporter: "Budi Santoso",
        contact: "0815-8899-1122",
        category: "Hardware",
        complaint: "Komputer laboratorium meja 14 tidak menyala saat praktikum berlangsung.",
        date: "11 Mar 2026, 16:30",
        age: "New",
        ageDays: "1 working day",
        status: "Unassigned",
        assignedTo: "-",
        latestProgress: "Menunggu penugasan Staff IT",
        notes: "",
        reporterConfirmed: false,
        reminders: [],
        progress: [
          { date: "11 Mar 2026, 16:30", tag: "Working Day 1 · Created", text: "Tiket dibuat oleh CS Iza dan menunggu penugasan Staff IT." }
        ]
      },
      {
        id: "NI-05",
        reporter: "Dr. Hendra Wijaya",
        contact: "0812-8877-6655",
        category: "Network & Infrastructure",
        complaint: "Koneksi jaringan kabel fiber optik dari Gedung A menuju Perpustakaan terputus saat jam perkuliahan.",
        date: "04 Mar 2026, 09:00",
        age: "Aged",
        ageDays: "6 working days",
        status: "In Progress",
        assignedTo: "Dimas Wahyu",
        latestProgress: "Penyambungan ulang core FO selesai (-16 dBm), sedang uji stabilitas ping selama 2 jam.",
        notes: "Prioritas tinggi karena memengaruhi akses jaringan perpustakaan.",
        reporterConfirmed: false,
        reminders: [
          { time: "12 Mar 2026, 10:15 · CS Iza", message: "Halo Dimas, mengingatkan terkait tiket NI-05 yang sudah berstatus Aged. Mohon perbarui status tiket apabila uji stabilitas jaringan telah selesai. Terima kasih." }
        ],
        progress: [
          { date: "12 Mar 2026, 09:10", tag: "Working Day 6 · Latest Progress", text: "Penyambungan ulang core FO selesai (-16 dBm), sedang dilakukan uji stabilitas ping selama 2 jam." },
          { date: "10 Mar 2026, 14:00", tag: "Working Day 5 · IT Staff Update", text: "Menyiapkan unit fusion splicer dan menarik kabel patchcord cadangan di koridor." },
          { date: "05 Mar 2026, 10:30", tag: "Working Day 2 · In Progress", text: "Memeriksa jalur kabel fiber Gedung A; terdeteksi redaman tinggi pada jarak 120 m." },
          { date: "04 Mar 2026, 09:15", tag: "Working Day 1 · Assigned", text: "Tiket ditugaskan oleh CS Iza kepada Staff IT Dimas Wahyu." }
        ]
      },
      {
        id: "ISA-07",
        reporter: "Dewi Anggraini",
        contact: "0813-7788-9900",
        category: "Information Systems & Applications",
        complaint: "Akun Microsoft 365 kampus error saat mengunggah tugas di OneDrive dan muncul pesan lisensi kedaluwarsa.",
        date: "11 Mar 2026, 14:15",
        age: "New",
        ageDays: "1 working day",
        status: "Resolved",
        assignedTo: "Citra Lestari",
        latestProgress: "Lisensi Microsoft 365 A3 telah diperbarui dan disinkronkan ulang.",
        notes: "",
        reporterConfirmed: false,
        reminders: [],
        progress: [
          { date: "12 Mar 2026, 10:50", tag: "Working Day 1 · Resolved", text: "Lisensi Microsoft 365 A3 telah diperbarui dan disinkronkan ulang. Menunggu konfirmasi pelapor." },
          { date: "11 Mar 2026, 14:30", tag: "Working Day 1 · In Progress", text: "Memeriksa status lisensi akun pada portal admin Microsoft 365." },
          { date: "11 Mar 2026, 14:20", tag: "Working Day 1 · Assigned", text: "Tiket ditugaskan oleh CS Iza kepada Staff IT Citra Lestari." }
        ]
      },
      {
        id: "AA-10",
        reporter: "Nadia Putri",
        contact: "0812-3344-5566",
        category: "Account & Access",
        complaint: "Akses VPN dosen tidak dapat tersambung dari luar jaringan kampus.",
        date: "09 Mar 2026, 10:15",
        age: "Normal",
        ageDays: "3 working days",
        status: "Assigned",
        assignedTo: "Citra Lestari",
        latestProgress: "Tiket diterima Staff IT, dijadwalkan pengecekan sertifikat VPN.",
        notes: "",
        reporterConfirmed: false,
        reminders: [],
        progress: [
          { date: "09 Mar 2026, 10:25", tag: "Working Day 1 · Assigned", text: "Tiket ditugaskan oleh CS Iza kepada Staff IT Citra Lestari." }
        ]
      },
      {
        id: "TSS-03",
        reporter: "Ahmad Fauzan",
        contact: "0819-4433-2211",
        category: "Technical Services & Support",
        complaint: "Instalasi paket SPSS & lisensi kampus di Lab Komputer 3.",
        date: "08 Mar 2026, 13:20",
        age: "Normal",
        ageDays: "4 working days",
        status: "In Progress",
        assignedTo: "Hendra Kusuma",
        latestProgress: "Instalasi selesai pada 18 dari 30 PC Lab 3.",
        notes: "",
        reporterConfirmed: false,
        reminders: [],
        progress: [
          { date: "11 Mar 2026, 15:00", tag: "Working Day 3 · Latest Progress", text: "Instalasi selesai pada 18 dari 30 PC Lab 3." },
          { date: "08 Mar 2026, 13:40", tag: "Working Day 1 · Assigned", text: "Tiket ditugaskan oleh CS Iza kepada Staff IT Hendra Kusuma." }
        ]
      },
      {
        id: "NI-02",
        reporter: "Prof. Bambang S.",
        contact: "0811-2233-4455",
        category: "Network & Infrastructure",
        complaint: "Wi-Fi ruang dosen lantai 2 tersambung tetapi tidak ada akses internet.",
        date: "02 Mar 2026, 08:30",
        age: "New",
        ageDays: "1 working day",
        status: "Done",
        assignedTo: "Dimas Wahyu",
        latestProgress: "Restart DHCP Lease & Access Point selesai; pelapor mengonfirmasi koneksi normal.",
        notes: "",
        reporterConfirmed: true,
        reminders: [],
        progress: [
          { date: "02 Mar 2026, 11:20", tag: "Working Day 1 · Done", text: "Pelapor mengonfirmasi koneksi Wi-Fi kembali stabil. Tiket ditutup oleh CS Iza." },
          { date: "02 Mar 2026, 10:15", tag: "Working Day 1 · Resolved", text: "Restart DHCP Lease & Access Point Perpustakaan/Dosen Lt. 2 selesai." }
        ]
      },
      {
        id: "HW-09",
        reporter: "Rina Marlina",
        contact: "0817-6655-4433",
        category: "Hardware",
        complaint: "Proyektor ruang kuliah B-204 berkedip merah dan mati otomatis setelah 10 menit.",
        date: "11 Mar 2026, 09:45",
        age: "New",
        ageDays: "1 working day",
        status: "Unassigned",
        assignedTo: "-",
        latestProgress: "Menunggu penugasan Staff IT",
        notes: "",
        reporterConfirmed: false,
        reminders: [],
        progress: [
          { date: "11 Mar 2026, 09:45", tag: "Working Day 1 · Created", text: "Tiket dibuat oleh CS Iza dan menunggu penugasan Staff IT." }
        ]
      },
      {
        id: "ISA-04",
        reporter: "Dr. Agus Salim",
        contact: "0812-9988-7766",
        category: "Information Systems & Applications",
        complaint: "Nilai mahasiswa tidak muncul saat ekspor PDF di portal SIAKAD.",
        date: "05 Mar 2026, 11:00",
        age: "Aged",
        ageDays: "5 working days",
        status: "In Progress",
        assignedTo: "Fajar Nugroho",
        latestProgress: "Perbaikan query ekspor PDF sedang diuji di server staging.",
        notes: "",
        reporterConfirmed: false,
        reminders: [],
        progress: [
          { date: "11 Mar 2026, 16:10", tag: "Working Day 5 · Latest Progress", text: "Perbaikan query ekspor PDF sedang diuji di server staging." },
          { date: "05 Mar 2026, 11:20", tag: "Working Day 1 · Assigned", text: "Tiket ditugaskan oleh CS Iza kepada Staff IT Fajar Nugroho." }
        ]
      }
    ],
    solutions: [
      {
        id: "SOL-2026-041",
        fromTicket: "NI-02",
        resolvedDate: "02 Mar 2026",
        title: "Wi-Fi perpustakaan tersambung tetapi tidak ada internet",
        summary: "Restart DHCP Lease & AP Perpustakaan",
        category: "Network & Infrastructure",
        staffId: "st-dimas",
        steps: [
          "Pandu pelapor untuk melakukan Forget Network pada SSID Garuda-Faculty lalu hubungkan kembali.",
          "Jika masih 'No Internet', bersihkan IP DHCP Lease pada Access Point AP-PERPUS-02 melalui UniFi Controller.",
          "Uji koneksi IP gateway dengan ping 10.10.1.1 dan pastikan DNS kampus merespons normal."
        ]
      },
      {
        id: "SOL-2026-038",
        fromTicket: "AA-06",
        resolvedDate: "28 Feb 2026",
        title: "Gagal login portal SIAKAD setelah reset password SSO",
        summary: "Sinkronisasi ulang token SSO & clear cache browser",
        category: "Account & Access",
        staffId: "st-citra",
        steps: [
          "Verifikasi status akun aktif pada panel Active Directory / SSO Akademi Garuda.",
          "Lakukan force sync password ke database SIAKAD dan reset sesi aktif pengguna.",
          "Minta pelapor menghapus cache/cookies browser atau mencoba login lewat jendela Incognito."
        ]
      },
      {
        id: "SOL-2026-035",
        fromTicket: "HW-02",
        resolvedDate: "25 Feb 2026",
        title: "Komputer laboratorium tidak menyala (lampu PSU mati)",
        summary: "Penggantian kabel power & pengecekan MCB meja lab",
        category: "Hardware",
        staffId: "st-raka",
        steps: [
          "Periksa stopkontak meja lab dan pastikan sakelar MCB pada panel lokal dalam posisi ON.",
          "Uji unit PC menggunakan kabel power cadangan yang diketahui normal.",
          "Jika PSU tetap tidak merespons, ganti unit PSU 500W dari stok gudang IT dan catat nomor aset."
        ]
      },
      {
        id: "SOL-2026-031",
        fromTicket: "ISA-03",
        resolvedDate: "20 Feb 2026",
        title: "Lisensi Microsoft 365 / OneDrive muncul kedaluwarsa",
        summary: "Re-assign lisensi Microsoft 365 A3 pada admin portal",
        category: "Information Systems & Applications",
        staffId: "st-fajar",
        steps: [
          "Buka Microsoft 365 Admin Center dan cari akun email kampus pelapor.",
          "Cabut sementara lalu aktifkan kembali lisensi Microsoft 365 A3 for Faculty/Students.",
          "Minta pelapor sign-out dari aplikasi Office/OneDrive lalu sign-in kembali setelah 5 menit."
        ]
      },
      {
        id: "SOL-2026-028",
        fromTicket: "TSS-01",
        resolvedDate: "16 Feb 2026",
        title: "Instalasi software SPSS & aktivasi lisensi kampus di Lab Komputer",
        summary: "Deploy installer SPSS via server lokal & aktivasi license server",
        category: "Technical Services & Support",
        staffId: "st-hendra",
        steps: [
          "Ambil paket installer resmi SPSS v29 dari repository internal IT Support (\\\\repo-it\\software).",
          "Jalankan instalasi dengan hak Administrator dan arahkan metode lisensi ke Concurrent License Server (10.10.2.15).",
          "Uji pembukaan aplikasi serta impor dataset contoh untuk memastikan aktivasi berhasil."
        ]
      }
    ]
  };
}

/* ==========================================================================
   STATE MANAGEMENT & PERSISTENCE
   ========================================================================== */
function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return getInitialData();
}

let db = loadData();
function saveData() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  } catch (e) {}
}

const ui = {
  route: "messages", // messages | tickets | monitor | ticket-detail | solutions
  sidebarCollapsed: false,
  // Messages (CS01-CS05)
  msgSearch: "",
  msgFilter: "All", // All | Unread | Read
  selectedMsgId: null,
  categoryMenuOpen: false,
  attachmentOpen: false,
  replyDraft: "",
  // Tickets & Monitor (CS06-CS07)
  tblSearch: "",
  tblStatusFilter: "All",
  tblAgeFilter: "All",
  tblCatFilter: "All",
  openDropdown: null, // 'incompleted' | 'completed' | 'age' | 'category' | 'solCat'
  perPage: 10,
  page: 1,
  // Ticket Detail (CS07-CS08)
  selectedTicketId: "NI-05",
  reminderExpanded: true,
  // Previous Solutions (CS09)
  solSearch: "",
  solCatFilter: "All Categories",
  selectedSolId: "SOL-2026-041",
  copiedSolId: null,
  pickingSolutionForMsgId: null,
  // Modal state
  modal: null
};

/* ==========================================================================
   NAVIGATION, HEADER & TOAST HELPERS
   ========================================================================== */
function navigateTo(route) {
  ui.route = route;
  ui.openDropdown = null;
  ui.categoryMenuOpen = false;
  ui.attachmentOpen = false;
  ui.page = 1;
  document.querySelectorAll(".nav-btn").forEach(btn => {
    const r = btn.dataset.route;
    const isActive = r === route || (route === "ticket-detail" && r === "monitor");
    btn.classList.toggle("active", isActive);
  });
  render();
}

function toggleSidebar() {
  ui.sidebarCollapsed = !ui.sidebarCollapsed;
  document.getElementById("sidebar").classList.toggle("collapsed", ui.sidebarCollapsed);
}

function toggleProfileMenu(e) {
  e.stopPropagation();
  document.getElementById("profileDropdown").classList.toggle("hidden");
}

function resetDemoData() {
  localStorage.removeItem(STORAGE_KEY);
  db = getInitialData();
  ui.selectedMsgId = null;
  ui.msgSearch = "";
  ui.msgFilter = "All";
  ui.tblSearch = "";
  ui.tblStatusFilter = "All";
  ui.tblAgeFilter = "All";
  ui.tblCatFilter = "All";
  ui.attachmentOpen = false;
  ui.copiedSolId = null;
  document.getElementById("profileDropdown").classList.add("hidden");
  navigateTo("messages");
  showToast("Data Demo Direset", "Seluruh pesan, tiket, dan riwayat kembali ke kondisi awal.");
}

function showToast(title, message) {
  const container = document.getElementById("toastContainer");
  const el = document.createElement("div");
  el.className = "toast";
  el.innerHTML = `
    <div class="toast-icon">${SVG_CHECK}</div>
    <div class="toast-body">
      <div class="toast-title">${escapeHtml(title)}</div>
      <div class="toast-msg">${escapeHtml(message)}</div>
    </div>
    <button class="toast-close" onclick="this.parentElement.remove()">${SVG_CLOSE}</button>
  `;
  container.appendChild(el);
  setTimeout(() => { if (el.parentElement) el.remove(); }, 4200);
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function nowTimeStr() {
  const d = new Date();
  return d.toTimeString().slice(0, 5);
}

function statusBadgeClass(status) {
  const map = {
    "Unassigned": "badge-unassigned",
    "Assigned": "badge-assigned",
    "In Progress": "badge-inprogress",
    "Resolved": "badge-resolved",
    "Done": "badge-done"
  };
  return map[status] || "badge-read";
}

function ageBadgeClass(age) {
  if (age === "Aged") return "badge-aged";
  if (age === "Normal") return "badge-normal";
  return "badge-new";
}

function workloadBadgeClass(count) {
  if (count >= 5) return "badge-workload-high";
  if (count >= 3) return "badge-workload-med";
  return "badge-workload-low";
}

// Close open dropdowns on outside click
document.addEventListener("click", () => {
  const pd = document.getElementById("profileDropdown");
  if (pd && !pd.classList.contains("hidden")) pd.classList.add("hidden");
  if (ui.openDropdown || ui.categoryMenuOpen) {
    ui.openDropdown = null;
    ui.categoryMenuOpen = false;
    render();
  }
});

/* ==========================================================================
   MAIN RENDER DISPATCHER
   ========================================================================== */
function render() {
  const activeEl = document.activeElement;
  const activeId = activeEl && ["msgSearchInput", "tblSearchInput", "solSearchInput", "replyInput"].includes(activeEl.id) ? activeEl.id : null;
  const selStart = activeId && typeof activeEl.selectionStart === "number" ? activeEl.selectionStart : null;
  const selEnd = activeId && typeof activeEl.selectionEnd === "number" ? activeEl.selectionEnd : null;

  const root = document.getElementById("workspaceRoot");
  if (ui.route === "messages") root.innerHTML = renderMessagesView();
  else if (ui.route === "tickets") root.innerHTML = renderTicketsView(false);
  else if (ui.route === "monitor") root.innerHTML = renderTicketsView(true);
  else if (ui.route === "ticket-detail") root.innerHTML = renderTicketDetailView();
  else if (ui.route === "solutions") root.innerHTML = renderSolutionsView();

  // Restore focus & cursor position so live search typing is 100% smooth
  if (activeId) {
    const nextEl = document.getElementById(activeId);
    if (nextEl) {
      nextEl.focus();
      if (selStart !== null && selEnd !== null && typeof nextEl.setSelectionRange === "function") {
        nextEl.setSelectionRange(selStart, selEnd);
      }
    }
  }

  // Auto-scroll chat to bottom when viewing conversation
  const chatEl = document.getElementById("chatScroll");
  if (chatEl) chatEl.scrollTop = chatEl.scrollHeight;
}

/* ==========================================================================
   VIEW 1: COMPLAINT MESSAGES (CS01–CS05)
   ========================================================================== */
function renderMessagesView() {
  const totalCount = db.messages.length;
  const unreadCount = db.messages.filter(m => m.status === "Unread").length;
  const readCount = db.messages.filter(m => m.status === "Read").length;

  const filtered = db.messages.filter(m => {
    if (ui.msgFilter !== "All" && m.status !== ui.msgFilter) return false;
    if (ui.msgSearch.trim()) {
      const q = ui.msgSearch.toLowerCase();
      return m.reporter.toLowerCase().includes(q) || m.complaint.toLowerCase().includes(q) || (m.category || "").toLowerCase().includes(q);
    }
    return true;
  });

  const selected = db.messages.find(m => m.id === ui.selectedMsgId) || null;
  const hasReplied = selected ? selected.chat.some(c => c.type === "outgoing") : false;
  const linkedTicket = selected && selected.ticketId ? db.tickets.find(t => t.id === selected.ticketId) : null;
  const canCreateTicket = Boolean(selected && !selected.done && !selected.ticketId && selected.category !== "Guidance");
  const canMarkDoneDirect = Boolean(selected && !selected.done && !selected.ticketId && hasReplied && selected.category);

  let markDoneReason = "Buka form solusi untuk menandai selesai";
  if (selected) {
    if (selected.done) markDoneReason = "Keluhan sudah ditandai selesai";
    else if (selected.ticketId) markDoneReason = `Keluhan sudah dieskalasi ke tiket ${selected.ticketId} (selesaikan lewat Ticket Details)`;
    else if (!selected.category) markDoneReason = "Nonaktif: pilih Category keluhan terlebih dahulu";
    else if (!hasReplied) markDoneReason = "Nonaktif: balas pesan pelapor terlebih dahulu";
  }

  let createTicketReason = "Buat tiket eskalasi untuk Staff IT";
  if (selected) {
    if (selected.ticketId) createTicketReason = `Tiket ${selected.ticketId} sudah dibuat`;
    else if (selected.done) createTicketReason = "Keluhan sudah selesai";
    else if (selected.category === "Guidance") createTicketReason = "Kategori Non IT Support (Guidance) tidak dieskalasi ke Staff IT";
  }

  return `
    <div class="page-header-block">
      <h1 class="page-title">Complaint Messages</h1>
      <p class="page-subtitle">Manage incoming reporter complaints, reply directly, or escalate into IT Support tickets</p>
    </div>

    <div class="split-view">
      <!-- LEFT: Complaint Message List (334px) -->
      <section class="list-panel">
        <div class="panel-heading">Complaint Message List</div>
        <div class="search-box">
          ${SVG_SEARCH_20}
          <input id="msgSearchInput" class="search-input" type="text" placeholder="Search reporter or complaint..." value="${escapeHtml(ui.msgSearch)}" oninput="onMsgSearch(this.value)" />
        </div>

        <div class="filter-row">
          <button class="filter-pill ${ui.msgFilter === 'All' ? 'active' : ''}" onclick="setMsgFilter('All')">All <span class="pill-count">${totalCount}</span></button>
          <button class="filter-pill ${ui.msgFilter === 'Unread' ? 'active' : ''}" onclick="setMsgFilter('Unread')">Unread <span class="pill-count">${unreadCount}</span></button>
          <button class="filter-pill ${ui.msgFilter === 'Read' ? 'active' : ''}" onclick="setMsgFilter('Read')">Read <span class="pill-count">${readCount}</span></button>
        </div>

        <div class="message-cards-scroll">
          ${filtered.length === 0 ? `<div class="empty-state"><p>Tidak ada pesan keluhan yang sesuai.</p></div>` : filtered.map(m => `
            <div class="msg-card ${ui.selectedMsgId === m.id ? 'selected' : ''}" onclick="selectMessage('${m.id}')">
              <div class="msg-card-top">
                <span class="msg-card-name">${escapeHtml(m.reporter)}</span>
                <span class="badge ${m.status === 'Unread' ? 'badge-unread' : 'badge-read'}">${m.status}</span>
              </div>
              <div class="msg-card-snippet">${escapeHtml(m.complaint)}</div>
              <div class="msg-card-date">${escapeHtml(m.shortDate)}</div>
              <div class="msg-card-footer">
                <span>Category: ${escapeHtml(m.category || '-')}</span>
                ${m.done ? `<span class="badge badge-done">Done</span>` : ''}
              </div>
            </div>
          `).join("")}
        </div>
      </section>

      <!-- RIGHT: Conversation Details -->
      <section class="detail-panel">
        ${!selected ? `
          <div class="empty-state">
            <div class="empty-state-icon">${SVG_CHAT}</div>
            <h3>Select a Complaint Message</h3>
            <p>Pilih salah satu pesan keluhan di sebelah kiri untuk melihat detail percakapan, membalas pelapor, mengkategorikan keluhan, atau membuat tiket eskalasi.</p>
          </div>
        ` : `
          <div class="conv-header">
            <div>
              <div class="panel-heading">Conversation Details</div>
              <div class="conv-meta-row">
                <span class="conv-reporter">${escapeHtml(selected.reporter)}</span>
                <span class="badge ${selected.status === 'Unread' ? 'badge-unread' : 'badge-read'}">${selected.status}</span>
                ${selected.done ? `<span class="badge badge-done">Done</span>` : ''}
              </div>
              <div class="conv-sub">Contact: ${escapeHtml(selected.contact)}</div>
              <div class="conv-sub">Complaint Date: ${escapeHtml(selected.date)}</div>

              <div class="category-row" onclick="event.stopPropagation()">
                <span class="category-label">Category</span>
                <button class="category-select-btn ${!selected.category ? 'placeholder' : ''}" onclick="toggleCategoryMenu(event)">
                  <span>${escapeHtml(selected.category || 'Select category')}</span>
                  ${SVG_CHEV_DOWN}
                </button>
                ${ui.categoryMenuOpen ? `
                  <div class="dropdown-menu wide" style="top:34px; left:64px;">
                    <div class="dropdown-group-label">IT SUPPORT</div>
                    ${CATEGORIES.filter(c => c.group === "IT SUPPORT").map(c => `
                      <button class="dropdown-item ${selected.category === c.name ? 'selected' : ''}" onclick="setMessageCategory('${selected.id}', '${c.name}')">
                        <span>${c.name}</span>
                        <span class="dropdown-item-sub">${c.desc}</span>
                      </button>
                    `).join("")}
                    <div class="dropdown-divider"></div>
                    <div class="dropdown-group-label">NON IT SUPPORT</div>
                    ${CATEGORIES.filter(c => c.group === "NON IT SUPPORT").map(c => `
                      <button class="dropdown-item ${selected.category === c.name ? 'selected' : ''}" onclick="setMessageCategory('${selected.id}', '${c.name}')">
                        <span>${c.name}</span>
                        <span class="dropdown-item-sub">${c.desc}</span>
                      </button>
                    `).join("")}
                  </div>
                ` : ''}
              </div>
            </div>

            <div class="conv-actions">
              <button class="btn ${canCreateTicket ? 'btn-primary' : 'btn-disabled'}"
                ${canCreateTicket ? '' : 'disabled'}
                title="${escapeHtml(createTicketReason)}"
                onclick="${canCreateTicket ? `openCreateTicketModal('${selected.id}')` : ''}">
                ${SVG_PLUS} ${selected.ticketId ? `Ticket ${escapeHtml(selected.ticketId)}` : 'Create Ticket'}
              </button>
              <button class="btn ${canMarkDoneDirect ? 'btn-success' : 'btn-disabled'}"
                ${canMarkDoneDirect ? '' : 'disabled'}
                title="${escapeHtml(markDoneReason)}"
                onclick="${canMarkDoneDirect ? `openMarkDoneModal('${selected.id}')` : ''}">
                ${SVG_CHECK} ${selected.done ? 'Done' : 'Mark as Done'}
              </button>
            </div>
          </div>

          <div class="conv-complaint-summary">
            <div class="conv-complaint-label">Complaint</div>
            <div class="conv-complaint-text">${escapeHtml(selected.complaint)}</div>
          </div>

          <div class="chat-body-split">
            <div class="chat-scroll" id="chatScroll">
              ${renderChatBubbles(selected)}
            </div>
            ${ui.attachmentOpen ? renderAttachmentDrawer(selected) : ''}
          </div>

          ${selected.done && selected.solution ? `
            <div class="saved-solution-box">
              <div class="saved-solution-hdr">${SVG_CHECK} <span>Saved Resolution (CS04 History)</span></div>
              <div class="saved-solution-text">${escapeHtml(selected.solution)}</div>
            </div>
          ` : ''}

          ${linkedTicket && linkedTicket.status === "Resolved" && !linkedTicket.reporterConfirmed ? `
            <div class="sim-reporter-bar">
              <span><strong>Simulasi CS08:</strong> Tiket <strong>${linkedTicket.id}</strong> berstatus <em>Resolved</em> dan menunggu konfirmasi pelapor.</span>
              <button class="btn btn-primary" style="height:28px; font-size:11px;" onclick="simulateReporterConfirm('${selected.id}', '${linkedTicket.id}')">Simulasikan Balasan Konfirmasi Pelapor</button>
            </div>
          ` : ''}

          <div class="reply-box">
            <textarea class="reply-textarea" id="replyInput" placeholder="Type a reply to the reporter..." oninput="onReplyInput(this.value)" onkeydown="if(event.key==='Enter' && !event.shiftKey){ event.preventDefault(); sendReply('${selected.id}'); }">${escapeHtml(ui.replyDraft)}</textarea>
            <button class="reply-send-btn" id="replySendBtn" ${ui.replyDraft.trim() ? '' : 'disabled'} style="${ui.replyDraft.trim() ? '' : 'opacity:0.45; cursor:not-allowed;'}" title="Send reply" onclick="sendReply('${selected.id}')">${SVG_SEND}</button>
          </div>
        `}
      </section>
    </div>
  `;
}

function renderChatBubbles(msg) {
  let lastDate = "";
  return msg.chat.map(item => {
    let html = "";
    if (item.date && item.date !== lastDate) {
      lastDate = item.date;
      html += `<div class="date-pill-wrap"><span class="date-pill">${escapeHtml(item.date)}</span></div>`;
    }
    if (item.type === "ticket") {
      const tk = db.tickets.find(t => t.id === item.ticketId);
      const st = tk ? tk.status : "Unassigned";
      const notes = tk && tk.notes ? tk.notes : "";
      html += `
        <div class="bubble-row outgoing">
          <div class="ticket-bubble">
            <div class="ticket-bubble-intro">Laporan Anda telah kami buatkan tiket penanganan Staff IT:</div>
            <div class="ticket-inner-box">
              <div class="ticket-inner-top">
                <span class="ticket-inner-id">Ticket ID: ${escapeHtml(item.ticketId)}</span>
                <span class="badge ${statusBadgeClass(st)}">${escapeHtml(st)}</span>
              </div>
              <div class="ticket-inner-meta">Category: ${escapeHtml(item.category)} · Reporter: ${escapeHtml(msg.reporter)}</div>
              ${notes ? `<div class="ticket-inner-notes"><strong>Additional Notes:</strong> ${escapeHtml(notes)}</div>` : ''}
            </div>
            <div class="ticket-bubble-actions">
              <button class="btn btn-primary" onclick="openUpdateTicketModal('${item.ticketId}')">
                ${SVG_EDIT} Update Ticket Details
              </button>
            </div>
          </div>
        </div>
      `;
    } else {
      html += `
        <div class="bubble-row ${item.type}">
          <div class="bubble ${item.type}">
            <span class="bubble-text">${escapeHtml(item.text)}</span>
            <span class="bubble-time">${escapeHtml(item.time)}</span>
          </div>
          ${item.attachment ? `
            <button class="attachment-chip" onclick="openAttachmentDrawer()">
              ${SVG_ATTACH} ${escapeHtml(item.attachment.name)} (${escapeHtml(item.attachment.size)})
            </button>
          ` : ''}
        </div>
      `;
    }
    return html;
  }).join("");
}

function renderAttachmentDrawer(msg) {
  const attItem = msg.chat.find(c => c.attachment);
  const att = attItem ? attItem.attachment : { name: "foto_wifi_perpustakaan.jpg", size: "1.2 MB", url: "assets/foto_wifi_perpustakaan.jpg" };
  return `
    <div class="attachment-inline-card">
      <div class="attachment-drawer-hdr">
        <div class="attachment-drawer-title">Attachment Preview</div>
        <button class="btn btn-outline" style="height:26px; padding:0 9px; font-size:11px;" onclick="closeAttachmentDrawer()">${SVG_CLOSE} Close</button>
      </div>
      <div class="attachment-filename">${escapeHtml(att.name)}</div>
      <div class="attachment-img-wrap">
        <img src="${att.url}" alt="${escapeHtml(att.name)}" />
      </div>
      <div class="attachment-drawer-footer">
        <button class="btn btn-primary" onclick="downloadAttachment('${escapeHtml(att.name)}', '${att.url}')">Download</button>
      </div>
    </div>
  `;
}

/* ==========================================================================
   VIEW 2 & 3: COMPLAINT TICKETS (CS06) & MONITOR PROGRESS (CS07)
   ========================================================================== */
function renderTicketsView(isMonitor) {
  const filtered = db.tickets.filter(t => {
    // SRS CS07 AC 1: Monitor Progress shows assigned tickets (exclude Unassigned)
    if (isMonitor && t.status === "Unassigned") return false;
    if (ui.tblStatusFilter !== "All") {
      if (ui.tblStatusFilter === "Incompleted" && !["Unassigned", "Assigned", "In Progress"].includes(t.status)) return false;
      else if (ui.tblStatusFilter === "Completed" && !["Resolved", "Done"].includes(t.status)) return false;
      else if (!["Incompleted", "Completed"].includes(ui.tblStatusFilter) && t.status !== ui.tblStatusFilter) return false;
    }
    if (ui.tblAgeFilter !== "All" && t.age !== ui.tblAgeFilter) return false;
    if (ui.tblCatFilter !== "All" && t.category !== ui.tblCatFilter) return false;
    if (ui.tblSearch.trim()) {
      const q = ui.tblSearch.toLowerCase();
      return t.id.toLowerCase().includes(q) || t.reporter.toLowerCase().includes(q) || t.complaint.toLowerCase().includes(q) || t.assignedTo.toLowerCase().includes(q);
    }
    return true;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / ui.perPage));
  if (ui.page > totalPages) ui.page = totalPages;
  const start = (ui.page - 1) * ui.perPage;
  const paged = filtered.slice(start, start + ui.perPage);

  const isAllActive = ui.tblStatusFilter === "All" && ui.tblAgeFilter === "All" && ui.tblCatFilter === "All";
  const isIncompActive = ["Incompleted", "Unassigned", "Assigned", "In Progress"].includes(ui.tblStatusFilter);
  const isCompActive = ["Completed", "Resolved", "Done"].includes(ui.tblStatusFilter);

  return `
    <div class="page-header-block">
      <h1 class="page-title">${isMonitor ? 'Monitor Progress' : 'Complaint Tickets'}</h1>
      <p class="page-subtitle">${isMonitor ? 'Monitor ticket SLA age (5 working days), latest IT Staff updates, and send reminders for aged tickets' : 'View escalated complaint tickets and assign unassigned tickets to recommended IT Staff'}</p>
    </div>

    <div class="table-toolbar">
      <div class="table-toolbar-top">
        <div class="table-search-wrap">
          <div class="search-box">
            ${SVG_SEARCH_20}
            <input id="tblSearchInput" class="search-input" type="text" placeholder="Search Ticket ID, reporter, or complaint..." value="${escapeHtml(ui.tblSearch)}" oninput="onTblSearch(this.value)" />
          </div>
        </div>
        ${!isMonitor ? `
          <button class="btn btn-primary" onclick="openStandaloneCreateTicketModal()">
            ${SVG_PLUS} Create Ticket
          </button>
        ` : ''}
      </div>

      <div class="filter-row" onclick="event.stopPropagation()">
        <button class="filter-pill ${isAllActive ? 'active' : ''}" onclick="resetTblFilters()">All</button>

        <div class="filter-wrap">
          <button class="filter-pill ${isIncompActive ? 'active' : ''}" onclick="toggleDropdown('incompleted')">
            ${isIncompActive && ui.tblStatusFilter !== 'Incompleted' ? ui.tblStatusFilter : 'Incompleted'} ${SVG_CARET}
          </button>
          ${ui.openDropdown === 'incompleted' ? `
            <div class="dropdown-menu">
              ${(isMonitor ? ["Assigned", "In Progress"] : ["Unassigned", "Assigned", "In Progress"]).map(st => `
                <button class="dropdown-item ${ui.tblStatusFilter === st ? 'selected' : ''}" onclick="setTblStatus('${st}')">${st}</button>
              `).join("")}
            </div>
          ` : ''}
        </div>

        <div class="filter-wrap">
          <button class="filter-pill ${isCompActive ? 'active' : ''}" onclick="toggleDropdown('completed')">
            ${isCompActive && ui.tblStatusFilter !== 'Completed' ? ui.tblStatusFilter : 'Completed'} ${SVG_CARET}
          </button>
          ${ui.openDropdown === 'completed' ? `
            <div class="dropdown-menu">
              ${["Resolved", "Done"].map(st => `
                <button class="dropdown-item ${ui.tblStatusFilter === st ? 'selected' : ''}" onclick="setTblStatus('${st}')">${st}</button>
              `).join("")}
            </div>
          ` : ''}
        </div>

        <div class="filter-wrap">
          <button class="filter-pill ${ui.tblAgeFilter !== 'All' ? 'active' : ''}" onclick="toggleDropdown('age')">
            ${ui.tblAgeFilter !== 'All' ? ui.tblAgeFilter : 'Age'} ${SVG_CARET}
          </button>
          ${ui.openDropdown === 'age' ? `
            <div class="dropdown-menu">
              ${[["All", "All Ages"], ["New", "New (0–2 days)"], ["Normal", "Normal (3–5 days)"], ["Aged", "Aged (> 5 days)"]].map(([val, lbl]) => `
                <button class="dropdown-item ${ui.tblAgeFilter === val ? 'selected' : ''}" onclick="setTblAge('${val}')">${lbl}</button>
              `).join("")}
            </div>
          ` : ''}
        </div>

        <div class="filter-wrap">
          <button class="filter-pill ${ui.tblCatFilter !== 'All' ? 'active' : ''}" onclick="toggleDropdown('category')">
            ${ui.tblCatFilter !== 'All' ? ui.tblCatFilter : 'Category'} ${SVG_CARET}
          </button>
          ${ui.openDropdown === 'category' ? `
            <div class="dropdown-menu wide">
              <button class="dropdown-item ${ui.tblCatFilter === 'All' ? 'selected' : ''}" onclick="setTblCat('All')">All Categories</button>
              <div class="dropdown-divider"></div>
              ${CATEGORIES.filter(c => c.group === "IT SUPPORT").map(c => `
                <button class="dropdown-item ${ui.tblCatFilter === c.name ? 'selected' : ''}" onclick="setTblCat('${c.name}')">${c.name}</button>
              `).join("")}
            </div>
          ` : ''}
        </div>
      </div>
    </div>

    <div class="table-container">
      <table class="data-table">
        <thead>
          <tr>
            <th>Ticket ID</th>
            <th>Reporter</th>
            <th>Category</th>
            <th>${isMonitor ? 'Assigned IT Staff' : 'Complaint'}</th>
            <th>${isMonitor ? 'Latest Progress' : 'Ticket Date'}</th>
            <th>Age</th>
            <th>Status</th>
            ${!isMonitor ? '<th>Assigned IT Staff</th>' : ''}
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          ${paged.length === 0 ? `<tr><td colspan="9" style="text-align:center; padding:32px; color:var(--grey-700);">Tidak ada tiket yang cocok dengan filter.</td></tr>` : paged.map(t => `
            <tr>
              <td class="cell-ticket-id">${escapeHtml(t.id)}</td>
              <td>${escapeHtml(t.reporter)}</td>
              <td>${escapeHtml(t.category)}</td>
              <td class="${isMonitor ? '' : 'cell-ellipsis'}" title="${escapeHtml(isMonitor ? t.assignedTo : t.complaint)}">${escapeHtml(isMonitor ? t.assignedTo : t.complaint)}</td>
              <td class="${isMonitor ? 'cell-ellipsis' : ''}" title="${escapeHtml(isMonitor ? t.latestProgress : t.date)}">${escapeHtml(isMonitor ? t.latestProgress : t.date)}</td>
              <td>
                <span class="badge ${ageBadgeClass(t.age)}">${escapeHtml(t.age)}</span>
                <div style="font-size:10px; color:var(--grey-700); margin-top:2px;">${escapeHtml(t.ageDays)}</div>
              </td>
              <td><span class="badge ${statusBadgeClass(t.status)}">${escapeHtml(t.status)}</span></td>
              ${!isMonitor ? `<td>${escapeHtml(t.assignedTo)}</td>` : ''}
              <td>
                ${!isMonitor && t.status === "Unassigned"
                  ? `<button class="btn btn-primary" style="height:28px; font-size:11px;" onclick="openAssignModal('${t.id}')">Assign IT Staff</button>`
                  : `<button class="btn btn-outline" style="height:28px; font-size:11px;" onclick="openTicketDetail('${t.id}')">View Details</button>`
                }
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>

    <div class="pagination-bar">
      <div>Showing ${filtered.length === 0 ? 0 : start + 1}–${Math.min(start + ui.perPage, filtered.length)} of ${filtered.length} tickets</div>
      <div class="pagination-controls">
        <label style="display:flex; align-items:center; gap:6px;">
          Show per page:
          <select style="border:1px solid var(--grey-300); border-radius:6px; padding:3px 6px; font-size:12px;" onchange="setPerPage(Number(this.value))">
            ${[5, 10, 15, 20].map(n => `<option value="${n}" ${ui.perPage === n ? 'selected' : ''}>${n}</option>`).join("")}
          </select>
        </label>
        <div class="page-btns">
          <button class="page-btn" ${ui.page <= 1 ? 'disabled' : ''} onclick="setPage(${ui.page - 1})">Prev</button>
          <button class="page-btn active">${ui.page}</button>
          <button class="page-btn" ${ui.page >= totalPages ? 'disabled' : ''} onclick="setPage(${ui.page + 1})">Next</button>
        </div>
      </div>
    </div>
  `;
}

/* ==========================================================================
   VIEW 4: TICKET DETAILS (CS07 & CS08 — Reminder History + Progress Timeline)
   ========================================================================== */
function renderTicketDetailView() {
  const t = db.tickets.find(x => x.id === ui.selectedTicketId) || db.tickets[0];
  if (!t) return `<div class="empty-state"><p>Tiket tidak ditemukan.</p></div>`;

  const canMarkDone = t.status === "Resolved" && t.reporterConfirmed;
  const remCount = t.reminders.length;

  return `
    <div class="ticket-detail-scroll">
      <div class="breadcrumbs">
        <span class="crumb-link" onclick="navigateTo('monitor')">Monitor Progress</span>
        <span>/</span>
        <span class="crumb-link" onclick="navigateTo('tickets')">Tickets</span>
        <span>/</span>
        <span class="crumb-current">${escapeHtml(t.id)}</span>
      </div>

      <h1 class="page-title">Ticket Details</h1>

      <button class="back-btn" onclick="navigateTo('monitor')">← Back to ticket list</button>

      <div class="td-card">
        <div class="td-top-row">
          <div class="td-id-group">
            <span class="td-ticket-id">${escapeHtml(t.id)}</span>
            <span class="badge ${ageBadgeClass(t.age)}">${escapeHtml(t.age)}</span>
            <span class="badge ${statusBadgeClass(t.status)}">${escapeHtml(t.status)}</span>
          </div>

          <div class="td-actions">
            ${["Assigned", "In Progress"].includes(t.status) ? `
              <button class="btn btn-amber" onclick="openRemindModal('${t.id}')">${SVG_BELL} Remind IT Staff</button>
            ` : `
              <button class="btn btn-disabled" disabled title="Remind IT Staff hanya aktif saat tiket berstatus Assigned atau In Progress">${SVG_BELL} Remind IT Staff</button>
            `}
            <button class="btn btn-primary" onclick="contactReporterFromTicket('${t.id}')">${SVG_CHAT} Contact Reporter</button>
            <button class="btn ${canMarkDone ? 'btn-success' : 'btn-disabled'}"
              ${!canMarkDone ? 'disabled' : ''}
              title="${t.status === 'Done' ? 'Tiket sudah selesai' : (!canMarkDone ? 'Nonaktif: aktif setelah tiket Resolved dan dikonfirmasi pelapor' : 'Tandai tiket selesai (Done)')}"
              onclick="markTicketDone('${t.id}')">
              ${SVG_CHECK} ${t.status === 'Done' ? 'Done' : 'Mark as Done'}
            </button>
          </div>
        </div>

        <div class="td-reporter-line">
          <span>Reporter</span> <strong>${escapeHtml(t.reporter)}</strong>
        </div>

        <div class="td-meta-grid">
          <div><div class="td-meta-label">Contact</div><div class="td-meta-val">${escapeHtml(t.contact)}</div></div>
          <div><div class="td-meta-label">Category</div><div class="td-meta-val">${escapeHtml(t.category)}</div></div>
          <div><div class="td-meta-label">Assigned IT Staff</div><div class="td-meta-val">${escapeHtml(t.assignedTo)}</div></div>
          <div><div class="td-meta-label">Ticket Date</div><div class="td-meta-val">${escapeHtml(t.date)}</div></div>
          <div><div class="td-meta-label">Ticket Age</div><div class="td-meta-val">${escapeHtml(t.ageDays)}</div></div>
        </div>

        <div class="td-complaint-box">
          <div class="td-meta-label">Complaint</div>
          <div style="font-size:13px; color:var(--black);">${escapeHtml(t.complaint)}</div>
          ${t.notes ? `<div style="font-size:12px; color:var(--grey-700); margin-top:6px;"><strong>Additional Notes:</strong> ${escapeHtml(t.notes)}</div>` : ''}
          ${t.status === "Resolved" && !t.reporterConfirmed ? `
            <div class="resolved-wait-note">
              Tiket telah ditandai <strong>Resolved</strong> oleh Staff IT. Klik <strong>Contact Reporter</strong> untuk memberitahu pelapor agar melakukan pengecekan &amp; konfirmasi penyelesaian sebelum menekan <strong>Mark as Done</strong>.
            </div>
          ` : ''}
        </div>
      </div>

      ${remCount > 0 ? `
        <div class="reminder-banner">
          <div class="reminder-banner-hdr" onclick="toggleReminderExpand()">
            <div class="reminder-hdr-left">
              <span class="reminder-title">Reminder History</span>
              <span class="reminder-meta">${escapeHtml(t.id)} · ${escapeHtml(t.assignedTo)}</span>
              <span class="badge badge-reminders">${remCount} ${remCount > 1 ? 'Reminders' : 'Reminder'}</span>
            </div>
            <button class="reminder-chevron-btn" title="${ui.reminderExpanded ? 'Ciutkan' : 'Perluas'}">
              ${ui.reminderExpanded ? SVG_CHEV_UP : SVG_CHEV_DOWN}
            </button>
          </div>

          ${ui.reminderExpanded ? `
            <div class="reminder-list">
              ${t.reminders.map((r, idx) => `
                ${idx > 0 ? '<div class="reminder-divider"></div>' : ''}
                <div>
                  <div class="reminder-item-time">${escapeHtml(r.time)}</div>
                  <div class="reminder-item-msg">${escapeHtml(r.message)}</div>
                </div>
              `).join("")}
            </div>
          ` : ''}
        </div>
      ` : ''}

      <div class="progress-section-hdr">
        <div class="progress-section-title">Progress History</div>
        <div class="progress-section-sub">${t.progress.length} updates · Newest first</div>
      </div>

      <div class="timeline-list">
        ${t.progress.map((p, idx) => `
          <div class="timeline-row ${idx === 0 ? 'latest' : ''}">
            <div class="timeline-dot"></div>
            <div class="progress-pill-card">
              <div class="progress-pill-meta">${escapeHtml(p.date)} · ${escapeHtml(p.tag)}</div>
              <div class="progress-pill-text">${escapeHtml(p.text)}</div>
            </div>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}

/* ==========================================================================
   VIEW 5: PREVIOUS SOLUTIONS (CS09)
   ========================================================================== */
function renderSolutionsView() {
  const filtered = db.solutions.filter(s => {
    if (ui.solCatFilter !== "All Categories" && s.category !== ui.solCatFilter) return false;
    if (ui.solSearch.trim()) {
      const q = ui.solSearch.toLowerCase();
      return s.title.toLowerCase().includes(q) || s.summary.toLowerCase().includes(q) || s.category.toLowerCase().includes(q) || s.steps.some(st => st.toLowerCase().includes(q));
    }
    return true;
  });

  const selected = filtered.find(s => s.id === ui.selectedSolId) || filtered[0] || null;
  const refStaff = selected ? db.staff.find(st => st.id === selected.staffId) : null;
  const isCopied = selected && ui.copiedSolId === selected.id;
  const pickingMsg = ui.pickingSolutionForMsgId ? db.messages.find(m => m.id === ui.pickingSolutionForMsgId) : null;

  return `
    <div class="page-header-block">
      <h1 class="page-title">Previous Solutions</h1>
      <p class="page-subtitle">Search previously resolved complaint solutions and view reference IT Staff expertise</p>
    </div>

    ${pickingMsg ? `
      <div class="pick-sol-banner">
        <span>Memilih solusi terdahulu untuk menyelesaikan keluhan <strong>${escapeHtml(pickingMsg.reporter)}</strong> — klik <strong>Use &amp; Copy Solution</strong> pada solusi yang sesuai.</span>
        <button class="btn btn-outline" style="height:26px; font-size:11px;" onclick="cancelPickSolution()">← Kembali ke Mark as Done</button>
      </div>
    ` : ''}

    <div class="split-view">
      <section class="list-panel">
        <div class="search-box">
          ${SVG_SEARCH_20}
          <input id="solSearchInput" class="search-input" type="text" placeholder="Search keyword (e.g. Wi-Fi, login)..." value="${escapeHtml(ui.solSearch)}" oninput="onSolSearch(this.value)" />
        </div>

        <div class="filter-wrap" onclick="event.stopPropagation()">
          <button class="category-select-btn" style="width:100%;" onclick="toggleDropdown('solCat')">
            <span>Category: ${escapeHtml(ui.solCatFilter)}</span>
            ${SVG_CHEV_DOWN}
          </button>
          ${ui.openDropdown === 'solCat' ? `
            <div class="dropdown-menu wide" style="width:100%;">
              <button class="dropdown-item ${ui.solCatFilter === 'All Categories' ? 'selected' : ''}" onclick="setSolCat('All Categories')">All Categories</button>
              <div class="dropdown-divider"></div>
              ${CATEGORIES.filter(c => c.group === "IT SUPPORT").map(c => `
                <button class="dropdown-item ${ui.solCatFilter === c.name ? 'selected' : ''}" onclick="setSolCat('${c.name}')">${c.name}</button>
              `).join("")}
            </div>
          ` : ''}
        </div>

        <div style="font-size:11px; color:var(--grey-700);">
          ${filtered.length} matching solutions${ui.solSearch.trim() ? ` for "${escapeHtml(ui.solSearch)}"` : ''}
        </div>

        <div class="message-cards-scroll">
          ${filtered.map(s => {
            const st = db.staff.find(x => x.id === s.staffId);
            return `
              <div class="sol-card ${selected && selected.id === s.id ? 'selected' : ''}" onclick="selectSolution('${s.id}')">
                <div class="sol-card-title">${escapeHtml(s.title)}</div>
                <div class="sol-card-sub">${escapeHtml(s.summary)}</div>
                <div class="sol-card-meta">Assigned IT Staff: ${escapeHtml(st ? st.name : '-')} · ${escapeHtml(s.category)}</div>
              </div>
            `;
          }).join("")}
        </div>
      </section>

      <section class="detail-panel" style="overflow-y:auto;">
        ${!selected ? `
          <div class="empty-state"><p>Tidak ada solusi terdahulu yang ditemukan.</p></div>
        ` : `
          <div class="sol-detail-hdr">
            <div>
              <div class="panel-heading" style="font-size:16px;">Previous Solutions — Detail</div>
              <div style="font-size:15px; font-weight:600; margin-top:8px;">Complaint: ${escapeHtml(selected.title)}</div>
              <div style="font-size:12px; color:var(--grey-700); margin-top:4px;">Reference ID: ${escapeHtml(selected.id)} (From Ticket ${escapeHtml(selected.fromTicket)}) · Resolved: ${escapeHtml(selected.resolvedDate)}</div>
              <div style="font-size:12px; color:var(--grey-700); margin-top:2px;">Category: ${escapeHtml(selected.category)}</div>
            </div>
            ${pickingMsg ? `
              <button class="btn btn-primary" style="height:34px;" onclick="applyPickedSolution('${pickingMsg.id}', '${selected.id}')">
                ${SVG_COPY} Use &amp; Copy Solution
              </button>
            ` : `
              <button class="btn btn-copy-fixed ${isCopied ? 'btn-success' : 'btn-primary'}" onclick="copySolutionText('${selected.id}')">
                ${isCopied ? `${SVG_CHECK} Solution Copied` : `${SVG_COPY} Copy Solution`}
              </button>
            `}
          </div>

          <div class="sol-steps-box">
            <div style="font-size:14px; font-weight:600;">Solution</div>
            <ol class="sol-steps-list">
              ${selected.steps.map(step => `<li>${escapeHtml(step)}</li>`).join("")}
            </ol>
          </div>

          ${refStaff ? `
            <div style="margin-top:22px;">
              <div style="font-size:14px; font-weight:600; margin-bottom:8px;">Resolved by IT Staff (Reference)</div>
              <div class="staff-ref-card">
                ${avatarGreySvg(44)}
                <div>
                  <div style="display:flex; align-items:center; gap:8px;">
                    <span style="font-size:14px; font-weight:600;">${escapeHtml(refStaff.fullName)}</span>
                    <span class="badge badge-recommended">Active IT Staff</span>
                  </div>
                  <div style="font-size:12px; color:var(--grey-700); margin-top:3px;">Expertise: ${escapeHtml(refStaff.skills.join(", "))}</div>
                  <div style="font-size:12px; color:var(--grey-700); margin-top:2px;">Track Record: Resolved ${refStaff.resolvedCount} ${escapeHtml(selected.category)} complaints</div>
                </div>
              </div>
            </div>
          ` : ''}
        `}
      </section>
    </div>
  `;
}

/* ==========================================================================
   INTERACTION HANDLERS (CS01–CS09)
   ========================================================================== */
function onMsgSearch(val) { ui.msgSearch = val; render(); }
function setMsgFilter(f) { ui.msgFilter = f; render(); }
function selectMessage(id) {
  // CS01 rule: clicking a message does NOT change Unread -> Read until CS replies!
  ui.selectedMsgId = id;
  ui.attachmentOpen = false;
  ui.categoryMenuOpen = false;
  render();
}
function toggleCategoryMenu(e) {
  e.stopPropagation();
  ui.categoryMenuOpen = !ui.categoryMenuOpen;
  render();
}
function setMessageCategory(msgId, cat) {
  const m = db.messages.find(x => x.id === msgId);
  if (m) {
    m.category = cat;
    saveData();
    showToast("Category Updated", `Kategori keluhan ${m.reporter} diatur ke ${cat}.`);
  }
  ui.categoryMenuOpen = false;
  render();
}
function openAttachmentDrawer() { ui.attachmentOpen = true; render(); }
function closeAttachmentDrawer() { ui.attachmentOpen = false; render(); }
function downloadAttachment(name, url) {
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  showToast("Downloaded Successfully", `${name} has been downloaded.`);
}

function onReplyInput(val) {
  ui.replyDraft = val;
  const btn = document.getElementById("replySendBtn");
  if (!btn) return;
  const ok = val.trim().length > 0;
  btn.disabled = !ok;
  btn.style.opacity = ok ? "1" : "0.45";
  btn.style.cursor = ok ? "pointer" : "not-allowed";
}

function sendReply(msgId) {
  const input = document.getElementById("replyInput");
  const text = (input ? input.value : "").trim();
  if (!text) return;
  const m = db.messages.find(x => x.id === msgId);
  if (!m) return;
  m.chat.push({ type: "outgoing", date: "12 Mar 2026", time: nowTimeStr(), text });
  // CS02 rule: replying changes Unread -> Read!
  if (m.status === "Unread") m.status = "Read";
  ui.replyDraft = "";
  saveData();
  render();
}

function simulateReporterConfirm(msgId, ticketId) {
  const m = db.messages.find(x => x.id === msgId);
  const t = db.tickets.find(x => x.id === ticketId);
  if (!m || !t) return;
  m.chat.push({
    type: "incoming",
    date: "12 Mar 2026",
    time: nowTimeStr(),
    text: "Sudah saya cek kak, OneDrive sudah normal kembali dan bisa upload tugas. Terima kasih banyak!"
  });
  t.reporterConfirmed = true;
  saveData();
  showToast("Konfirmasi Pelapor Diterima", `Tombol Mark as Done pada tiket ${ticketId} sekarang aktif.`);
  render();
  setTimeout(() => {
    openTicketDetail(ticketId);
  }, 1100);
}

/* Table & Filter Handlers */
function onTblSearch(val) { ui.tblSearch = val; ui.page = 1; render(); }
function toggleDropdown(name) { ui.openDropdown = ui.openDropdown === name ? null : name; render(); }
function resetTblFilters() { ui.tblStatusFilter = "All"; ui.tblAgeFilter = "All"; ui.tblCatFilter = "All"; ui.page = 1; ui.openDropdown = null; render(); }
function setTblStatus(st) { ui.tblStatusFilter = st; ui.page = 1; ui.openDropdown = null; render(); }
function setTblAge(a) { ui.tblAgeFilter = a; ui.page = 1; ui.openDropdown = null; render(); }
function setTblCat(c) { ui.tblCatFilter = c; ui.page = 1; ui.openDropdown = null; render(); }
function setPerPage(n) { ui.perPage = n; ui.page = 1; render(); }
function setPage(p) { ui.page = p; render(); }

function openTicketDetail(ticketId) {
  ui.selectedTicketId = ticketId;
  ui.reminderExpanded = true;
  navigateTo("ticket-detail");
}
function toggleReminderExpand() {
  ui.reminderExpanded = !ui.reminderExpanded;
  render();
}
function contactReporterFromTicket(ticketId) {
  const t = db.tickets.find(x => x.id === ticketId);
  if (!t) return;
  let m = db.messages.find(x => x.ticketId === ticketId || x.reporter === t.reporter);
  if (!m) {
    m = {
      id: "msg-" + Date.now(),
      reporter: t.reporter,
      contact: t.contact,
      date: t.date,
      shortDate: t.date.slice(0, 12),
      status: "Read",
      done: t.status === "Done",
      category: t.category,
      complaint: t.complaint,
      ticketId: t.id,
      solution: "",
      chat: [{ type: "incoming", date: "12 Mar 2026", time: "09:00", text: t.complaint }]
    };
    db.messages.unshift(m);
    saveData();
  }
  ui.selectedMsgId = m.id;
  navigateTo("messages");
}

function markTicketDone(ticketId) {
  const t = db.tickets.find(x => x.id === ticketId);
  if (!t) return;
  t.status = "Done";
  t.latestProgress = "Pelapor mengonfirmasi penyelesaian. Tiket ditutup oleh CS Iza.";
  t.progress.unshift({
    date: "12 Mar 2026, " + nowTimeStr(),
    tag: "Done · Confirmed by Client",
    text: "Pelapor mengonfirmasi masalah telah teratasi. Tiket ditandai Done oleh CS Iza."
  });
  const m = db.messages.find(x => x.ticketId === ticketId || x.reporter === t.reporter);
  if (m) m.done = true;
  saveData();
  showToast("Ticket Marked as Done", `Tiket ${t.id} berhasil ditandai selesai (Done).`);
  render();
}

/* Previous Solutions Handlers (CS09) */
function onSolSearch(val) { ui.solSearch = val; render(); }
function setSolCat(cat) { ui.solCatFilter = cat; ui.openDropdown = null; render(); }
function selectSolution(id) { ui.selectedSolId = id; render(); }
function copySolutionText(id) {
  const s = db.solutions.find(x => x.id === id);
  if (!s) return;
  const fullText = s.steps.map((st, i) => `${i + 1}. ${st}`).join("\n");
  if (navigator.clipboard) navigator.clipboard.writeText(fullText).catch(() => {});
  ui.copiedSolId = id;
  showToast("Solution Copied", "Resolution steps copied to clipboard.");
  render();
}

/* ==========================================================================
   MODALS: CS04 (Mark Done), CS05 (Create/Update Ticket), CS06 (Assign), CS07 (Remind)
   ========================================================================== */
function openModal(html) {
  document.getElementById("modalDialog").innerHTML = html;
  document.getElementById("modalBackdrop").classList.remove("hidden");
}
function closeModal() {
  document.getElementById("modalBackdrop").classList.add("hidden");
  document.getElementById("modalDialog").innerHTML = "";
}

/* CS04: Mark as Done Modal (Disabled until solution is filled + Previous Solutions picker) */
function openMarkDoneModal(msgId, prefill = "") {
  const m = db.messages.find(x => x.id === msgId);
  if (!m) return;
  const hasReplied = m.chat.some(c => c.type === "outgoing");
  if (m.done || m.ticketId || !m.category || !hasReplied) return;
  const hasSol = prefill.trim().length > 0;
  openModal(`
    <div class="modal-hdr">
      <div>
        <div class="modal-title">Mark as Done — ${escapeHtml(m.reporter)}</div>
        <div class="modal-sub">Category: ${escapeHtml(m.category || 'Uncategorized')} · Wajib mengisi solusi sebelum menutup keluhan</div>
      </div>
      <button class="modal-close-btn" onclick="closeModal()">${SVG_CLOSE}</button>
    </div>

    <div class="form-field">
      <div class="form-label-row">
        <label class="form-label">Solution (Required)</label>
        <button class="btn btn-primary" style="height:28px; font-size:11px;" onclick="openPickSolutionModal('${msgId}')">
          ${SVG_HIST} Previous Solutions
        </button>
      </div>
      <textarea class="form-textarea" id="doneSolutionInput" placeholder="Tuliskan langkah solusi yang diberikan kepada pelapor..." oninput="onDoneSolutionInput(this.value)">${escapeHtml(prefill)}</textarea>
    </div>

    <div class="modal-footer">
      <button class="btn btn-outline" onclick="closeModal()">Cancel</button>
      <button class="btn ${hasSol ? 'btn-success' : 'btn-disabled'}" id="confirmDoneBtn" ${hasSol ? '' : 'disabled'} onclick="submitMarkDone('${msgId}')">
        ${SVG_CHECK} Mark as Done
      </button>
    </div>
  `);
}

function onDoneSolutionInput(val) {
  const btn = document.getElementById("confirmDoneBtn");
  if (!btn) return;
  const ok = val.trim().length > 0;
  btn.disabled = !ok;
  btn.className = `btn ${ok ? 'btn-success' : 'btn-disabled'}`;
}

function openPickSolutionModal(msgId) {
  closeModal();
  ui.pickingSolutionForMsgId = msgId;
  navigateTo("solutions");
}

function cancelPickSolution() {
  const msgId = ui.pickingSolutionForMsgId;
  ui.pickingSolutionForMsgId = null;
  if (msgId) {
    ui.selectedMsgId = msgId;
    navigateTo("messages");
    openMarkDoneModal(msgId, "");
  } else {
    navigateTo("messages");
  }
}

function applyPickedSolution(msgId, solId) {
  const s = db.solutions.find(x => x.id === solId);
  const text = s ? s.steps.map((st, i) => `${i + 1}. ${st}`).join("\n") : "";
  ui.pickingSolutionForMsgId = null;
  ui.selectedMsgId = msgId;
  navigateTo("messages");
  openMarkDoneModal(msgId, text);
  showToast("Solution Copied", "Solusi terdahulu dimasukkan ke kolom penyelesaian.");
}

function submitMarkDone(msgId) {
  const val = (document.getElementById("doneSolutionInput")?.value || "").trim();
  if (!val) return;
  const m = db.messages.find(x => x.id === msgId);
  if (!m) return;
  m.done = true;
  m.solution = val;

  // SRS CS04 AC 4 & CS09: Simpan solusi ke riwayat Previous Solutions agar bisa dicari/disalin lagi
  const newSolId = `SOL-2026-${String(db.solutions.length + 42).padStart(3, "0")}`;
  db.solutions.unshift({
    id: newSolId,
    fromTicket: m.ticketId || "Direct CS",
    resolvedDate: "12 Mar 2026",
    title: m.complaint.slice(0, 72),
    summary: val.split("\n")[0].slice(0, 80),
    category: m.category || "Network & Infrastructure",
    staffId: "st-dimas",
    steps: val.split("\n").map(s => s.replace(/^\d+\.\s*/, "").trim()).filter(Boolean)
  });

  saveData();
  closeModal();
  showToast("Complaint Marked as Done", "Solution saved to history and status updated to Done.");
  render();
}

/* CS05: Create Ticket Modal (Directly from Complaint Messages!) */
function generateNextTicketId(categoryName) {
  const cat = CATEGORIES.find(c => c.name === categoryName) || CATEGORIES[0];
  const prefix = cat.prefix;
  const existingNums = db.tickets
    .filter(t => t.id.startsWith(prefix + "-"))
    .map(t => parseInt(t.id.split("-")[1], 10))
    .filter(n => !isNaN(n));
  const next = existingNums.length ? Math.max(...existingNums) + 1 : 12;
  return `${prefix}-${String(next).padStart(2, "0")}`;
}

function openCreateTicketModal(msgId) {
  const m = db.messages.find(x => x.id === msgId);
  if (!m) return;
  const cat = m.category || "Network & Infrastructure";
  const nextId = m.ticketId || (cat === "Network & Infrastructure" && !db.tickets.some(t => t.id === "NI-12") ? "NI-12" : generateNextTicketId(cat));

  openModal(`
    <div class="modal-hdr">
      <div>
        <div class="modal-title">Create Ticket</div>
        <div class="modal-sub">Buat tiket eskalasi langsung dari halaman Pesan Keluhan tanpa berpindah halaman</div>
      </div>
      <button class="modal-close-btn" onclick="closeModal()">${SVG_CLOSE}</button>
    </div>

    <div class="form-grid-2">
      <div class="form-field">
        <label class="form-label">Ticket ID (Auto-generated)</label>
        <input class="form-input" id="ctTicketId" value="${escapeHtml(nextId)}" readonly />
      </div>
      <div class="form-field">
        <label class="form-label">Category</label>
        <select class="form-input" id="ctCategory" onchange="document.getElementById('ctTicketId').value = generateNextTicketId(this.value)">
          ${CATEGORIES.filter(c => c.group === "IT SUPPORT").map(c => `<option value="${c.name}" ${c.name === cat ? 'selected' : ''}>${c.name}</option>`).join("")}
        </select>
      </div>
    </div>

    <div class="form-grid-2">
      <div class="form-field">
        <label class="form-label">Reporter</label>
        <input class="form-input" value="${escapeHtml(m.reporter)}" readonly />
      </div>
      <div class="form-field">
        <label class="form-label">Contact</label>
        <input class="form-input" value="${escapeHtml(m.contact)}" readonly />
      </div>
    </div>

    <div class="form-field">
      <label class="form-label">Complaint</label>
      <textarea class="form-textarea" id="ctComplaint" style="min-height:68px;" oninput="onCreateComplaintInput(this.value)">${escapeHtml(m.complaint)}</textarea>
    </div>

    <div class="form-field">
      <label class="form-label">Additional Notes (Optional)</label>
      <input class="form-input" id="ctNotes" value="Lampu indikator Wi-Fi di laptop pelapor muncul tanda seru kuning di Lantai 2." placeholder="Tambahkan catatan teknis untuk Staff IT..." />
    </div>

    <div class="modal-footer">
      <button class="btn btn-outline" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary" id="confirmCreateTicketBtn" onclick="submitCreateTicket('${msgId}')">${SVG_PLUS} Create Ticket</button>
    </div>
  `);
}

function onCreateComplaintInput(val) {
  const btn = document.getElementById("confirmCreateTicketBtn");
  if (!btn) return;
  const ok = val.trim().length > 0;
  btn.disabled = !ok;
  btn.className = `btn ${ok ? 'btn-primary' : 'btn-disabled'}`;
}

function submitCreateTicket(msgId) {
  const m = db.messages.find(x => x.id === msgId);
  if (!m) return;
  const ticketId = document.getElementById("ctTicketId").value.trim();
  const category = document.getElementById("ctCategory").value;
  const complaint = document.getElementById("ctComplaint").value.trim() || m.complaint;
  const notes = document.getElementById("ctNotes").value.trim();

  m.category = category;
  m.ticketId = ticketId;
  if (m.status === "Unread") m.status = "Read";

  const newTicket = {
    id: ticketId,
    reporter: m.reporter,
    contact: m.contact,
    category,
    complaint,
    date: "12 Mar 2026, " + nowTimeStr(),
    age: "New",
    ageDays: "0 working days",
    status: "Unassigned",
    assignedTo: "-",
    latestProgress: "Menunggu penugasan Staff IT",
    notes,
    reporterConfirmed: false,
    reminders: [],
    progress: [
      { date: "12 Mar 2026, " + nowTimeStr(), tag: "Working Day 1 · Created", text: "Tiket dibuat oleh CS Iza dari halaman Pesan Keluhan." }
    ]
  };
  db.tickets.unshift(newTicket);

  m.chat.push({
    type: "ticket",
    date: "12 Mar 2026",
    time: nowTimeStr(),
    ticketId,
    category
  });

  saveData();
  closeModal();
  showToast("Ticket Created Successfully", `Ticket ${ticketId} created and sent to ${m.reporter}.`);
  render();
}

/* CS05/CS06: Standalone Create Ticket Modal from Complaint Tickets page */
function openStandaloneCreateTicketModal() {
  const defaultCat = "Network & Infrastructure";
  const nextId = !db.tickets.some(t => t.id === "NI-12") ? "NI-12" : generateNextTicketId(defaultCat);
  openModal(`
    <div class="modal-hdr">
      <div>
        <div class="modal-title">Create Ticket</div>
        <div class="modal-sub">Buat tiket keluhan eskalasi baru untuk diteruskan ke Staff IT</div>
      </div>
      <button class="modal-close-btn" onclick="closeModal()">${SVG_CLOSE}</button>
    </div>

    <div class="form-grid-2">
      <div class="form-field">
        <label class="form-label">Ticket ID (Auto-generated)</label>
        <input class="form-input" id="sctTicketId" value="${escapeHtml(nextId)}" readonly />
      </div>
      <div class="form-field">
        <label class="form-label">Category</label>
        <select class="form-input" id="sctCategory" onchange="document.getElementById('sctTicketId').value = generateNextTicketId(this.value)">
          ${CATEGORIES.filter(c => c.group === "IT SUPPORT").map(c => `<option value="${c.name}" ${c.name === defaultCat ? 'selected' : ''}>${c.name}</option>`).join("")}
        </select>
      </div>
    </div>

    <div class="form-grid-2">
      <div class="form-field">
        <label class="form-label">Reporter</label>
        <input class="form-input" id="sctReporter" placeholder="Nama pelapor..." value="Rizky Pratama" oninput="onStandaloneTicketInput()" />
      </div>
      <div class="form-field">
        <label class="form-label">Contact</label>
        <input class="form-input" id="sctContact" placeholder="08xx-xxxx-xxxx" value="0812-3456-7890" />
      </div>
    </div>

    <div class="form-field">
      <label class="form-label">Complaint</label>
      <textarea class="form-textarea" id="sctComplaint" style="min-height:68px;" placeholder="Tuliskan detail keluhan..." oninput="onStandaloneTicketInput()">Wi-Fi di perpustakaan tidak dapat digunakan sejak pagi. Perangkat saya tersambung tetapi tidak ada internet.</textarea>
    </div>

    <div class="form-field">
      <label class="form-label">Additional Notes (Optional)</label>
      <input class="form-input" id="sctNotes" value="Lampu indikator Wi-Fi di laptop pelapor muncul tanda seru kuning di Lantai 2." placeholder="Tambahkan catatan teknis untuk Staff IT..." />
    </div>

    <div class="modal-footer">
      <button class="btn btn-outline" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary" id="confirmStandaloneTicketBtn" onclick="submitStandaloneCreateTicket()">${SVG_PLUS} Create Ticket</button>
    </div>
  `);
}

function onStandaloneTicketInput() {
  const btn = document.getElementById("confirmStandaloneTicketBtn");
  const rep = (document.getElementById("sctReporter")?.value || "").trim();
  const comp = (document.getElementById("sctComplaint")?.value || "").trim();
  if (!btn) return;
  const ok = rep.length > 0 && comp.length > 0;
  btn.disabled = !ok;
  btn.className = `btn ${ok ? 'btn-primary' : 'btn-disabled'}`;
}

function submitStandaloneCreateTicket() {
  const ticketId = document.getElementById("sctTicketId").value.trim();
  const category = document.getElementById("sctCategory").value;
  const reporter = document.getElementById("sctReporter").value.trim();
  const contact = document.getElementById("sctContact").value.trim() || "-";
  const complaint = document.getElementById("sctComplaint").value.trim();
  const notes = document.getElementById("sctNotes").value.trim();
  if (!reporter || !complaint) return;

  const newTicket = {
    id: ticketId,
    reporter,
    contact,
    category,
    complaint,
    date: "12 Mar 2026, " + nowTimeStr(),
    age: "New",
    ageDays: "0 working days",
    status: "Unassigned",
    assignedTo: "-",
    latestProgress: "Menunggu penugasan Staff IT",
    notes,
    reporterConfirmed: false,
    reminders: [],
    progress: [
      { date: "12 Mar 2026, " + nowTimeStr(), tag: "Working Day 1 · Created", text: "Tiket dibuat oleh CS Iza melalui halaman Complaint Tickets." }
    ]
  };
  db.tickets.unshift(newTicket);

  // Sync to matching message conversation if reporter exists
  const matchedMsg = db.messages.find(m => m.reporter.toLowerCase() === reporter.toLowerCase() && !m.ticketId);
  if (matchedMsg) {
    matchedMsg.category = category;
    matchedMsg.ticketId = ticketId;
    if (matchedMsg.status === "Unread") matchedMsg.status = "Read";
    matchedMsg.chat.push({ type: "ticket", date: "12 Mar 2026", time: nowTimeStr(), ticketId, category });
  }

  saveData();
  closeModal();
  showToast("Ticket Created Successfully", `Ticket ${ticketId} created for ${reporter}.`);
  render();
}

/* CS05: Update Ticket Details Modal */
function openUpdateTicketModal(ticketId) {
  const t = db.tickets.find(x => x.id === ticketId);
  if (!t) return;
  openModal(`
    <div class="modal-hdr">
      <div>
        <div class="modal-title">Update Ticket Details — ${escapeHtml(t.id)}</div>
        <div class="modal-sub">Perbarui catatan tambahan untuk membantu penanganan Staff IT</div>
      </div>
      <button class="modal-close-btn" onclick="closeModal()">${SVG_CLOSE}</button>
    </div>

    <div class="form-field">
      <label class="form-label">Complaint</label>
      <textarea class="form-textarea" id="utComplaint" style="min-height:68px;" oninput="onUpdateComplaintInput(this.value)">${escapeHtml(t.complaint)}</textarea>
    </div>

    <div class="form-field">
      <label class="form-label">Additional Notes</label>
      <textarea class="form-textarea" id="utNotes" placeholder="Contoh: Indikator Wi-Fi di laptop pelapor muncul tanda seru kuning di Lantai 2...">${escapeHtml(t.notes || 'Lampu indikator Wi-Fi di laptop pelapor muncul tanda seru kuning di Lantai 2.')}</textarea>
    </div>

    <div class="modal-footer">
      <button class="btn btn-outline" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary" id="confirmUpdateTicketBtn" onclick="submitUpdateTicket('${t.id}')">Save Changes</button>
    </div>
  `);
}

function onUpdateComplaintInput(val) {
  const btn = document.getElementById("confirmUpdateTicketBtn");
  if (!btn) return;
  const ok = val.trim().length > 0;
  btn.disabled = !ok;
  btn.className = `btn ${ok ? 'btn-primary' : 'btn-disabled'}`;
}

function submitUpdateTicket(ticketId) {
  const t = db.tickets.find(x => x.id === ticketId);
  if (!t) return;
  t.complaint = document.getElementById("utComplaint").value.trim() || t.complaint;
  t.notes = document.getElementById("utNotes").value.trim();
  saveData();
  closeModal();
  showToast("Ticket Updated Successfully", `Additional notes saved to ticket ${t.id}.`);
  render();
}

/* CS06: Assign IT Staff Modal (Recommended + Semantic Workload Badges) */
let selectedStaffForAssign = null;

function openAssignModal(ticketId) {
  const t = db.tickets.find(x => x.id === ticketId);
  if (!t) return;

  // Sort staff: recommended first (matching ticket category), then lowest workload
  const sorted = [...db.staff].sort((a, b) => {
    const aRec = a.skills.includes(t.category) ? 0 : 1;
    const bRec = b.skills.includes(t.category) ? 0 : 1;
    if (aRec !== bRec) return aRec - bRec;
    return a.activeTickets - b.activeTickets;
  });
  selectedStaffForAssign = sorted[0]?.id || null;

  openModal(`
    <div class="modal-hdr">
      <div>
        <div class="modal-title">Assign IT Staff — Recommended for '${escapeHtml(t.category)}'</div>
        <div class="modal-sub">Showing category expertise match and current active ticket workload for ticket <strong>${escapeHtml(t.id)}</strong></div>
      </div>
      <button class="modal-close-btn" onclick="closeModal()">${SVG_CLOSE}</button>
    </div>

    <div class="staff-option-list" id="staffOptionList">
      ${sorted.map(st => {
        const isRec = st.skills.includes(t.category);
        return `
          <div class="staff-option-card ${selectedStaffForAssign === st.id ? 'selected' : ''}" data-staff-id="${st.id}" onclick="pickAssignStaff('${st.id}')">
            <div class="staff-option-left">
              ${avatarGreySvg(36)}
              <div>
                <div class="staff-option-name-row">
                  <span class="staff-option-name">${escapeHtml(st.name)}</span>
                  <span class="badge ${isRec ? 'badge-recommended' : 'badge-other'}">${isRec ? 'Recommended' : 'Other Category'}</span>
                </div>
                <div class="staff-option-skills">Skills: ${escapeHtml(st.skills.join(", "))}</div>
              </div>
            </div>
            <span class="badge ${workloadBadgeClass(st.activeTickets)}">${st.activeTickets} Active ${st.activeTickets === 1 ? 'Ticket' : 'Tickets'}</span>
          </div>
        `;
      }).join("")}
    </div>

    <div class="modal-footer">
      <button class="btn btn-outline" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary" onclick="submitAssignStaff('${t.id}')">Confirm Assignment</button>
    </div>
  `);
}

function pickAssignStaff(staffId) {
  selectedStaffForAssign = staffId;
  document.querySelectorAll("#staffOptionList .staff-option-card").forEach(el => {
    el.classList.toggle("selected", el.dataset.staffId === staffId);
  });
}

function submitAssignStaff(ticketId) {
  const t = db.tickets.find(x => x.id === ticketId);
  const st = db.staff.find(x => x.id === selectedStaffForAssign);
  if (!t || !st) return;
  t.status = "Assigned";
  t.assignedTo = st.name;
  t.latestProgress = `Tiket ditugaskan oleh CS Iza kepada Staff IT ${st.name}.`;
  t.progress.unshift({
    date: "12 Mar 2026, " + nowTimeStr(),
    tag: "Assigned",
    text: `Tiket ditugaskan oleh CS Iza kepada Staff IT ${st.name}.`
  });
  st.activeTickets += 1;
  saveData();
  closeModal();
  showToast("IT Staff Assigned", `Ticket ${t.id} assigned to ${st.name}.`);
  render();
}

/* CS07: Remind IT Staff Modal (Amber Send Reminder + updates Reminder History) */
function openRemindModal(ticketId) {
  const t = db.tickets.find(x => x.id === ticketId);
  if (!t) return;
  const defaultMsg = `Halo ${t.assignedTo.split(" ")[0]}, mohon memberikan update terkait progres penanganan tiket ${t.id}. Terima kasih.`;
  openModal(`
    <div class="modal-hdr">
      <div>
        <div class="modal-title">Remind IT Staff — ${escapeHtml(t.id)}</div>
        <div class="modal-sub">Assigned IT Staff: ${escapeHtml(t.assignedTo)} · Ticket Age: ${escapeHtml(t.ageDays)} (${escapeHtml(t.age)})</div>
      </div>
      <button class="modal-close-btn" onclick="closeModal()">${SVG_CLOSE}</button>
    </div>

    <div class="form-field">
      <label class="form-label">Reminder Message</label>
      <textarea class="form-textarea" id="remindMsgInput" oninput="onRemindMsgInput(this.value)">${escapeHtml(defaultMsg)}</textarea>
    </div>

    <div class="modal-footer">
      <button class="btn btn-outline" onclick="closeModal()">Cancel</button>
      <button class="btn btn-amber" id="confirmRemindBtn" onclick="submitRemindStaff('${t.id}')">${SVG_SEND} Send Reminder</button>
    </div>
  `);
}

function onRemindMsgInput(val) {
  const btn = document.getElementById("confirmRemindBtn");
  if (!btn) return;
  const ok = val.trim().length > 0;
  btn.disabled = !ok;
  btn.className = `btn ${ok ? 'btn-amber' : 'btn-disabled'}`;
}

function submitRemindStaff(ticketId) {
  const t = db.tickets.find(x => x.id === ticketId);
  const msg = (document.getElementById("remindMsgInput")?.value || "").trim();
  if (!t || !msg) return;
  t.reminders.unshift({
    time: `12 Mar 2026, ${nowTimeStr()} · CS Iza`,
    message: msg
  });
  ui.reminderExpanded = true;
  saveData();
  closeModal();
  showToast("Reminder Sent Successfully", `Reminder sent to ${t.assignedTo} for ticket ${t.id}.`);
  render();
}

// Initial render
render();
