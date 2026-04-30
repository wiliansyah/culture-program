import React, { useState, useEffect, useMemo } from 'react';
import {
  Heart,
  Users,
  Calendar,
  Activity,
  MapPin,
  Plus,
  TrendingUp,
  Trophy,
  Search,
  Award,
  FileText,
  CheckCircle2,
  Building2,
  Map,
  Clock,
  CreditCard,
  Users2,
  Edit2,
  Trash2,
  X,
  ChevronRight,
  Info,
  Settings,
  ArrowUpDown,
  ChevronUp,
  ChevronDown,
} from 'lucide-react';
import { initializeApp } from 'firebase/app';
import { getAuth, signInAnonymously, onAuthStateChanged } from 'firebase/auth';
import { getFirestore, doc, onSnapshot, setDoc } from 'firebase/firestore';

// --- CONSTANTS ---
const EXPERTISE_CONTACTS = [
  {
    id: 1,
    name: 'Annisa Maulidya Rahma',
    dept: 'Corporate Communication',
    related: 'Event',
    notes: 'PIC Public Relations, terkadang juga membantu di event internal',
  },
  {
    id: 2,
    name: 'Iklillah Muzayanah Dini Majriyah',
    dept: 'Corporate Communication',
    related: 'Event',
    notes: 'PIC Event Internal',
  },
  {
    id: 3,
    name: 'Purnama Aditya',
    dept: 'Corporate Communication',
    related: 'Event',
    notes: 'Head of Corporate Communication',
  },
  {
    id: 4,
    name: 'Jeff Lino',
    dept: 'Corporate Communication',
    related: '-',
    notes: 'Videographer',
  },
  {
    id: 5,
    name: 'Geraldonis Kurniawan Tielman',
    dept: 'Corporate Communication',
    related: '-',
    notes: 'Graphic Designer - Poster, dll',
  },
  {
    id: 6,
    name: 'Meliza Latuputty',
    dept: 'Liner Commercial',
    related: 'Happiness Program HO',
    notes: 'PIC Badminton Surabaya',
  },
  {
    id: 7,
    name: 'Pambudi Laksono',
    dept: 'Liner Commercial',
    related: 'Happiness Program HO',
    notes: 'PIC Futsal Surabaya',
  },
  {
    id: 8,
    name: 'Muhamad Rahim',
    dept: 'Liner Ops',
    related: 'Happiness Program HO',
    notes: 'PIC Basket Surabaya',
  },
  {
    id: 9,
    name: 'Yugo Adi Prawira',
    dept: 'Asset & Charter',
    related: 'Happiness Program HO',
    notes: 'PIC Yoga Surabaya',
  },
  {
    id: 10,
    name: 'Danang',
    dept: 'Liner Trade',
    related: 'Happiness Program HO',
    notes: 'PIC Padel Surabaya',
  },
  {
    id: 11,
    name: 'Olivia Aritonang',
    dept: 'Meratus Foundation',
    related: 'Kolaborasi CSR',
    notes: '',
  },
  {
    id: 12,
    name: 'Shafa Annisa Rahmasari',
    dept: 'Meratus Foundation',
    related: 'Kolaborasi CSR',
    notes: '',
  },
  {
    id: 13,
    name: 'Arsyita Intan Amelia',
    dept: 'Meratus Foundation',
    related: 'Kolaborasi CSR',
    notes: '',
  },
  {
    id: 14,
    name: 'Rima',
    dept: 'Instruktur Yoga',
    related: 'Happiness Program HO',
    notes: '0815-5300-4865',
  },
  {
    id: 15,
    name: 'Nay',
    dept: 'Instruktur Zumba',
    related: 'Happiness Program HO',
    notes: '0858-0476-3454',
  },
  {
    id: 16,
    name: 'Elizabeth',
    dept: 'Instruktur Poundfit',
    related: 'Happiness Program HO',
    notes: '0812-3019-9199',
  },
];

const HO_HAPPINESS_PROGRAMS = [
  {
    id: 1,
    name: 'Badminton',
    frequency: 'Setiap Minggu',
    day: 'Senin',
    costPerMonth: 1926500,
    adminFee: 6500,
    sessions: 4,
  },
  {
    id: 2,
    name: 'Futsal',
    frequency: 'Setiap Minggu',
    day: 'Selasa',
    costPerMonth: 1226000,
    adminFee: 26000,
    sessions: 4,
  },
  {
    id: 3,
    name: 'Basket',
    frequency: '2 Kali Sebulan',
    day: 'Selasa',
    costPerMonth: 1437000,
    adminFee: 25000,
    sessions: 2,
  },
  {
    id: 4,
    name: 'Yoga & Poundfit',
    frequency: 'Setiap Minggu',
    day: 'Jumat',
    costPerMonth: 2026000,
    adminFee: 26000,
    sessions: 4,
  },
  {
    id: 5,
    name: 'Padel',
    frequency: '2 Kali Sebulan',
    day: 'Random',
    costPerMonth: 3225000,
    adminFee: 25000,
    sessions: 2,
  },
];

const BRANCH_HAPPINESS_PROGRAMS = [
  {
    id: 1,
    type: 'Zumba',
    branch: 'Jakarta',
    frequency: '2x Sebulan',
    totalCost: 1200000,
    pic: 'Rasito',
  },
  {
    id: 2,
    type: 'Badminton',
    branch: 'Jakarta',
    frequency: '4x Sebulan',
    totalCost: 800000,
    pic: 'Rasito',
  },
  {
    id: 3,
    type: 'Badminton',
    branch: 'Palu',
    frequency: '4x Sebulan',
    totalCost: 2000000,
    pic: 'Yanuar Rahmad Sambada',
  },
  {
    id: 4,
    type: 'PoundFit',
    branch: 'Enggano',
    frequency: '1x Sebulan',
    totalCost: 600000,
    pic: 'Rasito',
  },
  {
    id: 5,
    type: 'Zumba',
    branch: 'Enggano',
    frequency: '1x Sebulan',
    totalCost: 700000,
    pic: 'Rasito',
  },
  {
    id: 6,
    type: 'Badminton',
    branch: 'Toli',
    frequency: '4x Sebulan',
    totalCost: 300000,
    pic: 'Yanuar Rahmad Sambada',
  },
  {
    id: 7,
    type: 'Badminton',
    branch: 'Makassar',
    frequency: '4x Sebulan',
    totalCost: 2800000,
    pic: 'Yohanis Sattu',
  },
  {
    id: 8,
    type: 'Badminton',
    branch: 'Enggano',
    frequency: '4x Sebulan',
    totalCost: 480000,
    pic: 'Rasito',
  },
  {
    id: 9,
    type: 'Badminton',
    branch: 'Kumai',
    frequency: '4x Sebulan',
    totalCost: 340000,
    pic: 'Rosaria Sithe',
  },
  {
    id: 10,
    type: 'Futsal',
    branch: 'Semarang',
    frequency: '4x Sebulan',
    totalCost: 1200000,
    pic: 'Lelly Kusuma',
  },
];

const CULTURE_CALENDAR_2026 = [
  {
    month: 'May 2026',
    events: ['7: Cust. Gathering Kupang', '29: Blood Donation'],
    theme: 'Human Connection & Communal Care / Ripple Effect of Kindness',
    value: 'We Aim for Customer Excellence (Proactive/Caring)',
  },
  {
    month: 'June 2026',
    events: [
      '5: World Environment Day',
      '8: World Ocean Day',
      '25: Day of Seafarer',
    ],
    theme: 'Unsung Heroes / Shore to Sea Synergy',
    value: 'We Aim for Customer Excellence (Proactive & Collaboration)',
  },
  {
    month: 'July 2026',
    events: [
      '2: National Ocean Day',
      '12: Fun Run - Semarang',
      '22 & 23: Sports Competition',
    ],
    theme: 'Synergy in Motion / The Agility Game',
    value: 'Boldness (Agile) & Intrapreneurship (Result Oriented)',
  },
  {
    month: 'August 2026',
    events: [
      '2: Fun Run - Makassar',
      '5 & 6: Sports Competition',
      '10-14: Independence Day Celebration',
    ],
    theme: 'Own the Future / Freedom to Innovate',
    value:
      'Boldness (Creative & Innovative) & Intrapreneurship (Sense of Ownership)',
  },
  {
    month: 'September 2026',
    events: ['6: Fun Run - Belawan', '20: World Clean Up Day'],
    theme: '-',
    value: '-',
  },
  {
    month: 'October 2026',
    events: [
      '4: Fun Run - Jakarta',
      '17: Meratus 69 Anniversary',
      '25: Fun Run - Surabaya',
    ],
    theme: 'Stepping into the Next Chapter',
    value:
      'Intrapreneurship (Sense of Ownership) & We Put People First (Develop Talent)',
  },
  {
    month: 'November 2026',
    events: ['10: National Heroes Day'],
    theme: 'Modern Heroes / Legacy of Integrity',
    value: 'Integrity (Walk the Talk) & Intrapreneurship (Sense of Ownership)',
  },
  {
    month: 'December 2026',
    events: ['21: Christmas & New Year Celebration'],
    theme: 'Year-End Reflection & Gratitude / Joy of Teamwork',
    value:
      'Integrity (Walk the Talk) & We Aim for Customer Excellence (Collaboration)',
  },
  {
    month: 'Additional',
    events: ['Oct 4 (World Animal Day)', 'Nov 30 (Alternative World Pet Day)'],
    theme: 'Paws & Play / Bonding Beyond the Desk',
    value:
      'We Put People First (Be a Buddy) & We Aim for Customer Excellence (Caring)',
  },
];

const WORKFLOWS = [
  {
    title: 'Event Activation (Perencanaan Program Culture)',
    frequency: 'Monthly',
    desc: 'Melakukan perencanaan program culture berdasarkan Calendar Culture tahun berjalan, termasuk penentuan konsep kegiatan dan nilai budaya yang akan dibawakan sebelum tahap implementasi.',
    alur: [
      'Pada setiap bulan berjalan, brainstorming antara tim Culture & Corp Comm untuk menentukan 1) Konsep program, 2) Nilai budaya.',
      'Corporate Communication menyusun proposal kegiatan culture.',
      'Proposal dipresentasikan kepada Head of Learning, Culture & People Development untuk review & approval.',
      'Revisi proposal jika belum disetujui hingga mendapatkan persetujuan.',
    ],
    docs: [
      'Calendar Culture Tahun Berjalan',
      'Proposal Program / Event Culture',
      'Materi presentasi proposal',
    ],
    color: 'blue',
  },
  {
    title: 'Event Activation (Pelaksanaan & Monitoring)',
    frequency: 'Monthly',
    desc: 'Melakukan pelaksanaan program culture yang disetujui serta monitoring efektivitas dan partisipasi karyawan.',
    alur: [
      'Program dilaksanakan sesuai konsep dan timeline.',
      'Koordinasi dengan Corporate Communication dan area terkait.',
      'Pencarian crew / panitia acara jika dibutuhkan.',
      'Monitoring partisipasi dan respon karyawan.',
      'Rekap dan evaluasi hasil kegiatan sebagai bahan perbaikan.',
    ],
    docs: [
      'Materi komunikasi & internalisasi',
      'Dokumentasi pelaksanaan',
      'Rekap partisipasi dan hasil monitoring',
    ],
    color: 'emerald',
  },
  {
    title: 'Monthly Happiness Program (HO)',
    frequency: 'Weekly',
    desc: 'Pengelolaan program wellness sport di HO secara operasional: pengajuan, pengelolaan PIC, approval anggaran, monitoring kas & pelaporan.',
    alur: [
      'Pengajuan proposal wellness sport.',
      'Menentukan PIC kegiatan (koordinasi lapangan, absen, dokumentasi, kuitansi).',
      'Penyusunan budget & approval anggaran (Tanda tangan CHRO).',
      'Pembayaran oleh HRD (cash management Finance) menjelang kegiatan.',
      'Rekap mingguan kegiatan.',
      'Update kas secara berkala & pastikan balance.',
    ],
    docs: [
      'Proposal kegiatan',
      'Daftar PIC & tugas',
      'Approval anggaran & CHRO',
      'Absensi & dokumentasi',
      'Kuitansi & bukti',
      'Rekap mingguan',
      'Rekap kas',
    ],
    color: 'amber',
  },
  {
    title: 'Branch Monthly Happiness Program',
    frequency: 'Monthly',
    desc: 'Pengelolaan wellness sport di Branch via petty cash, sesuai anggaran tim HRD.',
    alur: [
      'HRD menyusun rincian kegiatan & estimasi anggaran.',
      'Pengajuan & penetapan budgeting.',
      'Dana dialokasikan ke petty cash branch.',
      'Pelaksanaan kegiatan di branch.',
      'Branch mengelola petty cash untuk kebutuhan acara.',
      'Rekap kegiatan & penggunaan petty cash untuk monitoring.',
    ],
    docs: [
      'Rincian kegiatan branch',
      'Persetujuan budgeting',
      'Bukti petty cash',
      'Rekap pelaksanaan kegiatan',
    ],
    color: 'purple',
  },
  {
    title: 'Pendanaan Happiness Program',
    frequency: 'Daily',
    desc: 'Pendanaan wellness sport via transfer oleh PIC HRD. Sudah memiliki panduan step-by-step terstandardisasi.',
    alur: [
      'Login dan transfer melalui Cash Management Platform sesuai SOP.',
      'Mendokumentasikan bukti transfer.',
      'Update kas Happiness Program.',
    ],
    docs: ['SOP Transfer HO', 'Contoh Bukti Transfer', 'Template Update Kas'],
    color: 'slate',
  },
];

const DEFAULT_GASING_DATA = {
  title: 'Meratus x Gasing',
  subtitle:
    'Building a numerically intelligent generation from the extended Meratus family environment through learning methods that are Easy, Fun, and Enjoyable.',
  dateRange: 'June 22 - July 8, 2026',
  participants: '±50 Children of Employees',
  duration: '10 Days Intensive',
  schedule: '10 days onsite • 07:30–14:30 daily (excluding Sundays & hols)',
  venue: 'Designated Meratus Group facility — structured & conducive',
  deliverables:
    'Score improvement ≥30%, 24 certified mentors, 200 books, 50 kits',
  budgetTotal: 458000000,
  budgetAllocated: 353254000,
  budgetCore: 185000000,
  budgetCoreDesc: 'Trainers, materials & learning kits',
  budgetLocal: 168254000,
  budgetLocalDesc: 'Meals, travel & transport (managed in-kind)',
  pic: 'Corporate Communication & Foundation',
  status: 'Preparation',
};

// --- FIREBASE CONFIGURATION ---
const firebaseConfig = {
  apiKey: 'AIzaSyAgZUtc5aZguYz_MW5zISkuLvDgPmDixfg',
  authDomain: 'meratus-frd-lms-10276.firebaseapp.com',
  projectId: 'meratus-frd-lms-10276',
  storageBucket: 'meratus-frd-lms-10276.firebasestorage.app',
  messagingSenderId: '845694770386',
  appId: '1:845694770386:web:2cc945da40fb4e5ffd610b',
  measurementId: 'G-B630DF0RRP',
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const APP_ID = 'vzfx7rgnr6y24h4ohgsuip-387809178329';

// --- MAIN COMPONENT ---
export default function CultureHappiness() {
  const [activeTab, setActiveTab] = useState('workflows');
  const [user, setUser] = useState<any>(null);

  // Data State (Synced with Firestore)
  const [workflows, setWorkflows] = useState<any[]>(WORKFLOWS);
  const [eventsData, setEventsData] = useState<any[]>(CULTURE_CALENDAR_2026);
  const [hoPrograms, setHoPrograms] = useState<any[]>(HO_HAPPINESS_PROGRAMS);
  const [branchPrograms, setBranchPrograms] = useState<any[]>(
    BRANCH_HAPPINESS_PROGRAMS
  );
  const [contacts, setContacts] = useState<any[]>(EXPERTISE_CONTACTS);
  const [gasingData, setGasingData] = useState<any>(DEFAULT_GASING_DATA);

  // Modal & Toast State
  const [modalType, setModalType] = useState<string | null>(null);
  const [editingItem, setEditingItem] = useState<any>(null);
  const [toast, setToast] = useState<{
    message: string;
    type: 'success' | 'error';
  } | null>(null);

  // Filter & Sort State
  const [searchQuery, setSearchQuery] = useState('');
  const [sortConfig, setSortConfig] = useState<{
    key: string;
    direction: 'asc' | 'desc';
  } | null>(null);

  // Reset Sort ketika berpindah tab
  useEffect(() => {
    setSortConfig(null);
  }, [activeTab]);

  // Authentication & Firestore Sync
  useEffect(() => {
    const initAuth = async () => {
      try {
        await signInAnonymously(auth);
      } catch (error) {
        console.error('Auth error:', error);
      }
    };
    initAuth();

    const unsubscribe = onAuthStateChanged(auth, setUser);
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!user) return;

    const docRef = doc(
      db,
      'artifacts',
      APP_ID,
      'public',
      'data',
      'culture',
      'mainDoc_v1'
    );
    const unsub = onSnapshot(
      docRef,
      (snap) => {
        if (snap.exists()) {
          const data = snap.data();
          if (data.workflows) setWorkflows(data.workflows);
          if (data.eventsData) setEventsData(data.eventsData);
          if (data.hoPrograms) setHoPrograms(data.hoPrograms);
          if (data.branchPrograms) setBranchPrograms(data.branchPrograms);
          if (data.contacts) setContacts(data.contacts);
          if (data.gasingData) setGasingData(data.gasingData);
        } else {
          // Init default data if doc doesn't exist
          setDoc(
            docRef,
            {
              workflows: WORKFLOWS,
              eventsData: CULTURE_CALENDAR_2026,
              hoPrograms: HO_HAPPINESS_PROGRAMS,
              branchPrograms: BRANCH_HAPPINESS_PROGRAMS,
              contacts: EXPERTISE_CONTACTS,
              gasingData: DEFAULT_GASING_DATA,
            },
            { merge: true }
          ).catch(console.error);
        }
      },
      (error) => {
        console.error('Firestore Error:', error);
        showToast('Gagal terhubung ke database.', 'error');
      }
    );

    return () => unsub();
  }, [user]);

  const saveToFirebase = async (payload: any) => {
    if (!user) {
      showToast('Autentikasi diperlukan untuk menyimpan', 'error');
      return;
    }
    try {
      const docRef = doc(
        db,
        'artifacts',
        APP_ID,
        'public',
        'data',
        'culture',
        'mainDoc_v1'
      );
      await setDoc(docRef, payload, { merge: true });
    } catch (error) {
      console.error('Error saving data:', error);
      showToast('Gagal menyimpan ke database', 'error');
    }
  };

  const showToast = (
    message: string,
    type: 'success' | 'error' = 'success'
  ) => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleDelete = async (type: string, id: any) => {
    if (!confirm('Are you sure you want to delete this item?')) return;

    let updatedPayload: any = {};
    if (type === 'workflow') {
      updatedPayload = { workflows: workflows.filter((_, idx) => idx !== id) };
    } else if (type === 'event') {
      updatedPayload = {
        eventsData: eventsData.filter((_, idx) => idx !== id),
      };
    } else if (type === 'ho') {
      updatedPayload = { hoPrograms: hoPrograms.filter((h) => h.id !== id) };
    } else if (type === 'branch') {
      updatedPayload = {
        branchPrograms: branchPrograms.filter((b) => b.id !== id),
      };
    } else if (type === 'contact') {
      updatedPayload = { contacts: contacts.filter((c) => c.id !== id) };
    }

    await saveToFirebase(updatedPayload);
    showToast('Item deleted successfully');
  };

  const openModal = (type: string, item: any = null) => {
    setModalType(type);
    setEditingItem(item);
  };

  // --- SORTING HELPERS ---
  const handleSort = (key: string) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (
      sortConfig &&
      sortConfig.key === key &&
      sortConfig.direction === 'asc'
    ) {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const SortIcon = ({ columnKey }: { columnKey: string }) => {
    if (sortConfig?.key !== columnKey)
      return <ArrowUpDown className="w-3 h-3 text-slate-300 inline ml-1" />;
    return sortConfig.direction === 'asc' ? (
      <ChevronUp className="w-4 h-4 text-blue-600 inline ml-1" />
    ) : (
      <ChevronDown className="w-4 h-4 text-blue-600 inline ml-1" />
    );
  };

  const getSortedData = (data: any[]) => {
    if (!sortConfig) return data;
    return [...data].sort((a, b) => {
      let aVal = a[sortConfig.key];
      let bVal = b[sortConfig.key];

      // Custom sorting untuk total cost (karena dijumlahkan dari 2 field)
      if (sortConfig.key === 'totalHoCost') {
        aVal = (Number(a.costPerMonth) || 0) + (Number(a.adminFee) || 0);
        bVal = (Number(b.costPerMonth) || 0) + (Number(b.adminFee) || 0);
      }

      // Handle null/undefined
      if (aVal === undefined || aVal === null) aVal = '';
      if (bVal === undefined || bVal === null) bVal = '';

      // Type casting untuk comparison
      if (typeof aVal === 'string') aVal = aVal.toLowerCase();
      if (typeof bVal === 'string') bVal = bVal.toLowerCase();

      if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
  };

  const renderWorkflows = () => {
    const filteredWorkflows = workflows.filter(
      (wf) =>
        wf.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        wf.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
        wf.frequency.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
      <div className="space-y-6 animate-in fade-in duration-500">
        <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-slate-200">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
              <Activity size={20} />
            </div>
            <div>
              <h3 className="font-bold text-slate-800">
                Standard Operating Procedures
              </h3>
              <p className="text-xs text-slate-500">
                Manage daily and monthly culture workflows
              </p>
            </div>
          </div>
          <button
            onClick={() => openModal('workflow')}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700 shadow-sm transition-colors"
          >
            <Plus className="w-4 h-4" /> Add Workflow
          </button>
        </div>

        {filteredWorkflows.length === 0 ? (
          <div className="text-center py-10 text-slate-500">
            Pencarian tidak menemukan hasil.
          </div>
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {filteredWorkflows.map((wf, idx) => (
              <div
                key={idx}
                className="bg-white border text-sm border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 relative group flex flex-col h-full"
              >
                <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 backdrop-blur px-2 py-1 rounded-full shadow-sm">
                  <button
                    onClick={() =>
                      openModal('workflow', { ...wf, _index: idx })
                    }
                    className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
                  >
                    <Edit2 size={14} />
                  </button>
                  <button
                    onClick={() => handleDelete('workflow', idx)}
                    className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>

                <div className="flex justify-between items-start mb-4 pr-16">
                  <h3 className="text-lg font-bold text-slate-800 leading-tight">
                    {wf.title}
                  </h3>
                  <span
                    className={`px-2.5 py-1 text-xs font-bold rounded-full uppercase tracking-wider whitespace-nowrap ${
                      wf.frequency === 'Monthly'
                        ? 'bg-blue-50 text-blue-700'
                        : wf.frequency === 'Weekly'
                        ? 'bg-amber-50 text-amber-700'
                        : 'bg-emerald-50 text-emerald-700'
                    }`}
                  >
                    {wf.frequency}
                  </span>
                </div>
                <p className="text-slate-600 mb-6 flex-grow">{wf.desc}</p>

                <div className="space-y-6 mt-auto">
                  <div>
                    <h4 className="font-bold text-xs text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                      <ChevronRight size={14} /> Alur Pelaksanaan
                    </h4>
                    <div className="space-y-3 relative before:absolute before:inset-0 before:ml-2.5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
                      {wf.alur?.map((step: string, i: number) => (
                        <div
                          key={i}
                          className="relative flex items-start gap-3"
                        >
                          <div className="relative z-10 shrink-0 w-6 h-6 rounded-full bg-slate-100 border-2 border-white text-slate-700 flex items-center justify-center text-xs font-bold shadow-sm">
                            {i + 1}
                          </div>
                          <span className="text-slate-600 mt-0.5">{step}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100">
                    <h4 className="font-bold text-xs text-slate-400 uppercase tracking-wider mb-3">
                      Dokumen Terkait
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {wf.docs?.map((doc: string, i: number) => (
                        <span
                          key={i}
                          className="px-3 py-1.5 flex items-center gap-2 bg-slate-50 border border-slate-200 hover:border-slate-300 text-slate-700 rounded-lg text-xs font-medium transition-colors cursor-pointer"
                        >
                          <FileText size={12} className="text-slate-400" />{' '}
                          {doc}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  const renderEvents = () => {
    const filteredEvents = eventsData.filter(
      (cal) =>
        cal.month.toLowerCase().includes(searchQuery.toLowerCase()) ||
        cal.theme?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        cal.events?.some((e: string) =>
          e.toLowerCase().includes(searchQuery.toLowerCase())
        )
    );

    return (
      <div className="space-y-6 animate-in fade-in duration-500">
        <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-slate-200">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
              <Calendar size={20} />
            </div>
            <div>
              <h3 className="font-bold text-slate-800">
                Culture Events & Calendar 2026
              </h3>
              <p className="text-xs text-slate-500">
                GAS POLL, PLAYFUL - Meratus Academy
              </p>
            </div>
          </div>
          <button
            onClick={() => openModal('event')}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-semibold hover:bg-indigo-700 shadow-sm transition-colors"
          >
            <Plus className="w-4 h-4" /> Add Month
          </button>
        </div>

        {filteredEvents.length === 0 ? (
          <div className="text-center py-10 bg-white rounded-2xl border border-slate-200 text-slate-500">
            Pencarian tidak menemukan hasil event.
          </div>
        ) : (
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
            <div className="divide-y divide-slate-100">
              {filteredEvents.map((cal, idx) => (
                <div
                  key={idx}
                  className="p-6 flex flex-col md:flex-row gap-6 hover:bg-slate-50/50 transition-colors relative group"
                >
                  <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() =>
                        openModal('event', { ...cal, _index: idx })
                      }
                      className="p-2 text-slate-400 hover:text-indigo-600 bg-white rounded-full shadow-sm border border-slate-100"
                    >
                      <Edit2 size={14} />
                    </button>
                    <button
                      onClick={() => handleDelete('event', idx)}
                      className="p-2 text-slate-400 hover:text-red-600 bg-white rounded-full shadow-sm border border-slate-100"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>

                  <div className="md:w-1/4 shrink-0 border-l-4 border-indigo-500 pl-4">
                    <h4 className="text-xl font-black text-slate-800 uppercase tracking-tight">
                      {cal.month}
                    </h4>
                    <div className="mt-4 space-y-2.5">
                      {cal.events?.map((evt: string, i: number) => (
                        <div
                          key={i}
                          className="text-sm font-semibold text-slate-700 flex items-start gap-2 bg-white px-3 py-2 rounded-lg border border-slate-100 shadow-sm"
                        >
                          <Calendar className="w-4 h-4 text-indigo-400 mt-0.5 shrink-0" />
                          {evt}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="md:w-3/4 space-y-4 md:pl-6 md:border-l border-slate-100 flex flex-col justify-center">
                    {cal.theme && cal.theme !== '-' && (
                      <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                        <h5 className="text-xs uppercase font-bold tracking-widest text-slate-400 mb-1 flex items-center gap-2">
                          <Heart size={12} /> Theme / Concept
                        </h5>
                        <p className="text-slate-800 font-bold">{cal.theme}</p>
                      </div>
                    )}
                    {cal.value && cal.value !== '-' && (
                      <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                        <h5 className="text-xs uppercase font-bold tracking-widest text-slate-400 mb-1 flex items-center gap-2">
                          <Award size={12} /> Target Value
                        </h5>
                        <p className="text-slate-600">{cal.value}</p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderHappiness = () => {
    // 1. Calculations
    const totalHO = hoPrograms.reduce(
      (sum, item) =>
        sum + (Number(item.costPerMonth) || 0) + (Number(item.adminFee) || 0),
      0
    );
    const totalBranch = branchPrograms.reduce(
      (sum, item) => sum + (Number(item.totalCost) || 0),
      0
    );

    // 2. Filtering
    const filteredHO = hoPrograms.filter(
      (ho) =>
        ho.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ho.day.toLowerCase().includes(searchQuery.toLowerCase())
    );
    const filteredBranch = branchPrograms.filter(
      (b) =>
        b.branch.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.pic.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // 3. Sorting
    const sortedHO = getSortedData(filteredHO);
    const sortedBranch = getSortedData(filteredBranch);

    return (
      <div className="space-y-8 animate-in fade-in duration-500">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-blue-500 to-blue-700 p-6 rounded-2xl text-white shadow-lg shadow-blue-500/20">
            <h4 className="text-blue-100 font-medium text-sm mb-1 flex items-center gap-2">
              <Building2 size={16} /> HO Monthly Budget
            </h4>
            <div className="text-3xl font-black">
              Rp {totalHO.toLocaleString()}
            </div>
            <p className="text-blue-200 text-xs mt-2">
              {hoPrograms.length} Active Programs
            </p>
          </div>
          <div className="bg-gradient-to-br from-emerald-500 to-emerald-700 p-6 rounded-2xl text-white shadow-lg shadow-emerald-500/20">
            <h4 className="text-emerald-100 font-medium text-sm mb-1 flex items-center gap-2">
              <Map size={16} /> Branch Monthly Budget
            </h4>
            <div className="text-3xl font-black">
              Rp {totalBranch.toLocaleString()}
            </div>
            <p className="text-emerald-200 text-xs mt-2">
              {branchPrograms.length} Active Programs across branches
            </p>
          </div>
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-2xl text-white shadow-lg shadow-slate-900/20">
            <h4 className="text-slate-400 font-medium text-sm mb-1 flex items-center gap-2">
              <TrendingUp size={16} /> Total Happiness Budget
            </h4>
            <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
              Rp {(totalHO + totalBranch).toLocaleString()}
            </div>
            <p className="text-slate-400 text-xs mt-2">Per Month Allocation</p>
          </div>
        </div>

        {/* Head Office */}
        <div>
          <div className="flex justify-between items-center mb-4 px-1">
            <h3 className="text-xl font-black text-slate-800 flex items-center gap-2">
              Head Office (Surabaya)
            </h3>
            <button
              onClick={() => openModal('ho')}
              className="flex items-center gap-2 px-4 py-2 bg-white text-slate-700 border border-slate-200 rounded-lg text-sm font-semibold hover:bg-slate-50 shadow-sm transition-colors"
            >
              <Plus className="w-4 h-4" /> Add Program
            </button>
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="px-6 py-4 font-bold text-slate-600 uppercase tracking-wider text-xs">
                      <button
                        onClick={() => handleSort('day')}
                        className="flex items-center hover:text-blue-600"
                      >
                        Hari <SortIcon columnKey="day" />
                      </button>
                    </th>
                    <th className="px-6 py-4 font-bold text-slate-600 uppercase tracking-wider text-xs">
                      <button
                        onClick={() => handleSort('name')}
                        className="flex items-center hover:text-blue-600"
                      >
                        Kegiatan <SortIcon columnKey="name" />
                      </button>
                    </th>
                    <th className="px-6 py-4 font-bold text-slate-600 uppercase tracking-wider text-xs">
                      Frekuensi
                    </th>
                    <th className="px-6 py-4 font-bold text-slate-600 uppercase tracking-wider text-xs text-right">
                      <button
                        onClick={() => handleSort('totalHoCost')}
                        className="flex items-center justify-end w-full hover:text-blue-600"
                      >
                        Biaya/Bulan <SortIcon columnKey="totalHoCost" />
                      </button>
                    </th>
                    <th className="px-6 py-4 font-bold text-slate-600 uppercase tracking-wider text-xs text-center">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {sortedHO.map((ho, index) => (
                    <tr
                      key={ho.id || index}
                      className="hover:bg-slate-50/80 transition-colors group"
                    >
                      <td className="px-6 py-4 font-bold text-slate-800">
                        {ho.day}
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-700 font-bold rounded-full text-xs">
                          <Activity size={12} /> {ho.name}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-slate-600 font-medium">
                        {ho.frequency}{' '}
                        <span className="text-slate-400 font-normal">
                          ({ho.sessions}x)
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right font-black text-slate-800">
                        Rp{' '}
                        {(
                          (Number(ho.costPerMonth) || 0) +
                          (Number(ho.adminFee) || 0)
                        ).toLocaleString()}
                      </td>
                      <td className="px-6 py-4 text-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => openModal('ho', ho)}
                          className="text-slate-400 hover:text-blue-600 p-1.5"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete('ho', ho.id)}
                          className="text-slate-400 hover:text-red-600 p-1.5 ml-1"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {sortedHO.length === 0 && (
                    <tr>
                      <td
                        colSpan={5}
                        className="text-center py-8 text-slate-400 font-medium"
                      >
                        Data HO tidak ditemukan
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Branches */}
        <div>
          <div className="flex justify-between items-center mb-4 px-1">
            <h3 className="text-xl font-black text-slate-800 flex items-center gap-2">
              Cabang (Branches)
            </h3>
            <button
              onClick={() => openModal('branch')}
              className="flex items-center gap-2 px-4 py-2 bg-white text-slate-700 border border-slate-200 rounded-lg text-sm font-semibold hover:bg-slate-50 shadow-sm transition-colors"
            >
              <Plus className="w-4 h-4" /> Add Program
            </button>
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="px-6 py-4 font-bold text-slate-600 uppercase tracking-wider text-xs">
                      <button
                        onClick={() => handleSort('branch')}
                        className="flex items-center hover:text-blue-600"
                      >
                        Cabang <SortIcon columnKey="branch" />
                      </button>
                    </th>
                    <th className="px-6 py-4 font-bold text-slate-600 uppercase tracking-wider text-xs">
                      <button
                        onClick={() => handleSort('type')}
                        className="flex items-center hover:text-blue-600"
                      >
                        Kegiatan <SortIcon columnKey="type" />
                      </button>
                    </th>
                    <th className="px-6 py-4 font-bold text-slate-600 uppercase tracking-wider text-xs">
                      Frekuensi
                    </th>
                    <th className="px-6 py-4 font-bold text-slate-600 uppercase tracking-wider text-xs">
                      <button
                        onClick={() => handleSort('pic')}
                        className="flex items-center hover:text-blue-600"
                      >
                        PIC Internal <SortIcon columnKey="pic" />
                      </button>
                    </th>
                    <th className="px-6 py-4 font-bold text-slate-600 uppercase tracking-wider text-xs text-right">
                      <button
                        onClick={() => handleSort('totalCost')}
                        className="flex items-center justify-end w-full hover:text-blue-600"
                      >
                        Anggaran <SortIcon columnKey="totalCost" />
                      </button>
                    </th>
                    <th className="px-6 py-4 font-bold text-slate-600 uppercase tracking-wider text-xs text-center">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {sortedBranch.map((b, index) => (
                    <tr
                      key={b.id || index}
                      className="hover:bg-slate-50/80 transition-colors group"
                    >
                      <td className="px-6 py-4 font-black text-slate-800 flex items-center gap-2">
                        <MapPin size={14} className="text-slate-400" />{' '}
                        {b.branch}
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-700 font-bold rounded-full text-xs">
                          {b.type}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-slate-600 font-medium">
                        {b.frequency}
                      </td>
                      <td className="px-6 py-4 text-slate-600 flex items-center gap-2">
                        <Users2 size={14} className="text-slate-400" /> {b.pic}
                      </td>
                      <td className="px-6 py-4 text-right font-black text-slate-800">
                        Rp {(Number(b.totalCost) || 0).toLocaleString()}
                      </td>
                      <td className="px-6 py-4 text-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => openModal('branch', b)}
                          className="text-slate-400 hover:text-blue-600 p-1.5"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete('branch', b.id)}
                          className="text-slate-400 hover:text-red-600 p-1.5 ml-1"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {sortedBranch.length === 0 && (
                    <tr>
                      <td
                        colSpan={6}
                        className="text-center py-8 text-slate-400 font-medium"
                      >
                        Data Cabang tidak ditemukan
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderGasing = () => {
    // Menghitung persentase budget dinamis
    const budgetTotalVal = Number(gasingData.budgetTotal) || 0;
    const budgetAllocatedVal = Number(gasingData.budgetAllocated) || 0;
    const budgetCoreVal = Number(gasingData.budgetCore) || 0;
    const budgetLocalVal = Number(gasingData.budgetLocal) || 0;

    const corePercentage =
      budgetCoreVal + budgetLocalVal > 0
        ? Math.round((budgetCoreVal / (budgetCoreVal + budgetLocalVal)) * 100)
        : 52;
    const localPercentage = 100 - corePercentage;

    return (
      <div className="space-y-6 animate-in fade-in duration-500">
        <div className="flex justify-end">
          <button
            onClick={() => openModal('gasing', gasingData)}
            className="flex items-center gap-2 px-4 py-2 bg-slate-800 text-white rounded-lg text-sm font-semibold hover:bg-slate-900 shadow-sm transition-colors"
          >
            <Settings className="w-4 h-4" /> Edit Gasing Info
          </button>
        </div>

        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-[#0F172A] to-blue-900 text-white p-10 shadow-2xl group">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          <div className="relative z-10 max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="px-4 py-1.5 bg-blue-500/20 text-blue-300 rounded-full font-black uppercase tracking-widest text-xs border border-blue-500/30 backdrop-blur-sm">
                Strategic Collaboration
              </span>
              {gasingData.status && (
                <span
                  className={`px-4 py-1.5 rounded-full font-black uppercase tracking-widest text-xs border backdrop-blur-sm ${
                    gasingData.status.toLowerCase() === 'ongoing'
                      ? 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                      : gasingData.status.toLowerCase() === 'completed'
                      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                      : 'bg-slate-500/20 text-slate-300 border-slate-500/30'
                  }`}
                >
                  Status: {gasingData.status}
                </span>
              )}
            </div>

            <h2 className="text-5xl md:text-6xl font-black mb-6 tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-200">
              {gasingData.title}
            </h2>
            <p className="text-blue-100/80 text-lg md:text-xl mb-8 leading-relaxed font-medium">
              {gasingData.subtitle}
            </p>

            <div className="flex flex-wrap gap-4 font-semibold text-sm">
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-5 py-3 rounded-2xl border border-white/10 shadow-xl">
                <div className="p-2 bg-blue-500/20 rounded-lg">
                  <Calendar size={20} className="text-blue-300" />
                </div>
                <span>{gasingData.dateRange}</span>
              </div>
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-5 py-3 rounded-2xl border border-white/10 shadow-xl">
                <div className="p-2 bg-emerald-500/20 rounded-lg">
                  <Users size={20} className="text-emerald-300" />
                </div>
                <span>{gasingData.participants}</span>
              </div>
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-5 py-3 rounded-2xl border border-white/10 shadow-xl">
                <div className="p-2 bg-amber-500/20 rounded-lg">
                  <Clock size={20} className="text-amber-300" />
                </div>
                <span>{gasingData.duration}</span>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex items-center gap-3">
              <div className="p-1.5 bg-white/10 rounded-full">
                <Users2 size={16} className="text-blue-200" />
              </div>
              <span className="text-sm font-medium text-blue-200">
                PIC:{' '}
                <span className="text-white font-bold">{gasingData.pic}</span>
              </span>
            </div>
          </div>
          <svg
            className="absolute right-0 bottom-0 h-full w-2/3 opacity-10 pointer-events-none transform translate-x-1/4 translate-y-1/4"
            viewBox="0 0 200 200"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fill="#FFFFFF"
              d="M44.7,-76.4C58.8,-69.2,71.8,-59.1,81.3,-46.3C90.8,-33.5,96.8,-18.1,96.5,-3C96.2,12.1,89.5,26.7,80.1,38.9C70.7,51.1,58.5,60.9,45.2,68.6C31.9,76.3,17.4,81.9,2.4,78.5C-12.6,75.1,-27.1,62.8,-40.5,51.5C-53.9,40.2,-66.2,30,-73.8,16.5C-81.4,3,-84.3,-13.7,-78.9,-27.9C-73.5,-42.1,-59.8,-53.8,-45.5,-61C-31.2,-68.2,-16.3,-70.9,-1.1,-69.2C14.1,-67.5,28.2,-61.4,40.1,-54.2L44.7,-76.4Z"
              transform="translate(100 100) scale(1.1)"
            />
          </svg>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200 p-8 rounded-3xl shadow-sm hover:shadow-md transition-shadow">
            <h3 className="font-black text-xl mb-6 text-slate-800 flex items-center gap-3">
              <Activity className="text-blue-500" /> Program Implementation
            </h3>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 shadow-inner">
                  <Calendar size={20} />
                </div>
                <div>
                  <strong className="block text-slate-800 font-bold mb-1">
                    Schedule
                  </strong>
                  <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                    {gasingData.schedule}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0 shadow-inner">
                  <MapPin size={20} />
                </div>
                <div>
                  <strong className="block text-slate-800 font-bold mb-1">
                    Venue
                  </strong>
                  <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                    {gasingData.venue}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 shadow-inner">
                  <CheckCircle2 size={20} />
                </div>
                <div>
                  <strong className="block text-slate-800 font-bold mb-1">
                    Target Deliverables
                  </strong>
                  <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                    {gasingData.deliverables}
                  </p>
                </div>
              </li>
            </ul>
          </div>

          <div className="bg-white border border-slate-200 p-8 rounded-3xl shadow-sm hover:shadow-md transition-shadow">
            <h3 className="font-black text-xl mb-6 text-slate-800 flex items-center gap-3">
              <CreditCard className="text-indigo-500" /> Financial Structure
            </h3>
            <div className="mb-8 p-6 bg-slate-50 rounded-2xl border border-slate-100">
              <h4 className="text-3xl lg:text-4xl font-black text-slate-800">
                {(budgetAllocatedVal / 1000000).toLocaleString()}M{' '}
                <span className="text-base font-bold text-slate-400">
                  / {(budgetTotalVal / 1000000).toLocaleString()}M Total
                </span>
              </h4>
              <p className="text-sm text-slate-500 mt-2 font-medium">
                Total combined budget allocated for smooth operation.
              </p>
            </div>

            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-bold text-slate-700">
                    Core Training (Component A)
                  </span>
                  <span className="font-black text-slate-800">
                    {corePercentage}%
                  </span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-slate-800 h-full rounded-full"
                    style={{ width: `${corePercentage}%` }}
                  ></div>
                </div>
                <p className="text-xs text-slate-500 mt-2 font-medium flex items-center gap-1.5">
                  <Info size={12} /> {gasingData.budgetCoreDesc} (Rp{' '}
                  {budgetCoreVal.toLocaleString()})
                </p>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-bold text-slate-700">
                    Local Operations (Component B)
                  </span>
                  <span className="font-black text-slate-800">
                    {localPercentage}%
                  </span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-indigo-500 h-full rounded-full"
                    style={{ width: `${localPercentage}%` }}
                  ></div>
                </div>
                <p className="text-xs text-slate-500 mt-2 font-medium flex items-center gap-1.5">
                  <Info size={12} /> {gasingData.budgetLocalDesc} (Rp{' '}
                  {budgetLocalVal.toLocaleString()})
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderContacts = () => {
    // 1. Filtering
    const filteredContacts = contacts.filter(
      (c) =>
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.dept.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.related.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // 2. Sorting
    const sortedContacts = getSortedData(filteredContacts);

    return (
      <div className="space-y-6 animate-in fade-in duration-500">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 rounded-xl shadow-sm border border-slate-200">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-pink-50 text-pink-600 rounded-lg">
              <Heart size={20} />
            </div>
            <div>
              <h3 className="font-bold text-slate-800">Key Contacts & PIC</h3>
              <p className="text-xs text-slate-500">
                Daftar PIC Culture, Event & Happiness Program
              </p>
            </div>
          </div>
          <button
            onClick={() => openModal('contact')}
            className="flex items-center justify-center gap-2 px-4 py-2 bg-pink-600 text-white rounded-lg text-sm font-semibold hover:bg-pink-700 shadow-sm transition-colors w-full sm:w-auto"
          >
            <Plus className="w-4 h-4" /> Add Contact
          </button>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4 font-bold text-slate-600 uppercase tracking-wider text-xs">
                    <button
                      onClick={() => handleSort('name')}
                      className="flex items-center hover:text-blue-600"
                    >
                      Name <SortIcon columnKey="name" />
                    </button>
                  </th>
                  <th className="px-6 py-4 font-bold text-slate-600 uppercase tracking-wider text-xs">
                    <button
                      onClick={() => handleSort('dept')}
                      className="flex items-center hover:text-blue-600"
                    >
                      Department <SortIcon columnKey="dept" />
                    </button>
                  </th>
                  <th className="px-6 py-4 font-bold text-slate-600 uppercase tracking-wider text-xs">
                    <button
                      onClick={() => handleSort('related')}
                      className="flex items-center hover:text-blue-600"
                    >
                      Related Area <SortIcon columnKey="related" />
                    </button>
                  </th>
                  <th className="px-6 py-4 font-bold text-slate-600 uppercase tracking-wider text-xs">
                    Notes / Contact
                  </th>
                  <th className="px-6 py-4 font-bold text-slate-600 uppercase tracking-wider text-xs text-center">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {sortedContacts.map((contact, index) => (
                  <tr
                    key={contact.id || index}
                    className="hover:bg-slate-50/80 transition-colors group"
                  >
                    <td className="px-6 py-4 font-bold text-slate-800 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-100 to-rose-100 text-pink-700 flex items-center justify-center font-black shadow-sm border border-pink-200">
                        {contact.name.charAt(0)}
                      </div>
                      {contact.name}
                    </td>
                    <td className="px-6 py-4 text-slate-600 font-medium">
                      {contact.dept}
                    </td>
                    <td className="px-6 py-4">
                      {contact.related && contact.related !== '-' ? (
                        <span className="px-3 py-1 bg-slate-100 text-slate-700 font-bold rounded-full text-xs border border-slate-200">
                          {contact.related}
                        </span>
                      ) : (
                        <span className="text-slate-400">-</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-slate-500 font-medium">
                      {contact.notes || '-'}
                    </td>
                    <td className="px-6 py-4 text-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => openModal('contact', contact)}
                        className="text-slate-400 hover:text-blue-600 p-1.5"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete('contact', contact.id)}
                        className="text-slate-400 hover:text-red-600 p-1.5 ml-1"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
                {sortedContacts.length === 0 && (
                  <tr>
                    <td
                      colSpan={5}
                      className="text-center py-8 text-slate-400 font-medium"
                    >
                      Data Kontak tidak ditemukan
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  const handleModalSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const fd = new FormData(e.target as HTMLFormElement);
    const data = Object.fromEntries(fd.entries());

    let updatedPayload: any = {};

    if (modalType === 'workflow') {
      const isNew = editingItem?._index === undefined;
      const wfConfig = {
        title: data.title,
        frequency: data.frequency,
        desc: data.desc,
        alur: (data.alur as string).split('\n').filter((s) => s.trim() !== ''),
        docs: (data.docs as string).split('\n').filter((s) => s.trim() !== ''),
      };

      const updated = [...workflows];
      if (isNew) updated.push(wfConfig);
      else updated[editingItem._index] = wfConfig;
      updatedPayload = { workflows: updated };
    } else if (modalType === 'event') {
      const isNew = editingItem?._index === undefined;
      const evtConfig = {
        month: data.month,
        events: (data.events as string)
          .split('\n')
          .filter((s) => s.trim() !== ''),
        theme: data.theme || '-',
        value: data.value || '-',
      };

      const updated = [...eventsData];
      if (isNew) updated.push(evtConfig);
      else updated[editingItem._index] = evtConfig;
      updatedPayload = { eventsData: updated };
    } else if (modalType === 'ho') {
      const isNew = !editingItem?.id;
      const hoConfig = {
        id: isNew ? Date.now() : editingItem.id,
        name: data.name,
        frequency: data.frequency,
        day: data.day,
        costPerMonth: Number(data.costPerMonth) || 0,
        adminFee: Number(data.adminFee) || 0,
        sessions: Number(data.sessions) || 1,
      };
      updatedPayload = {
        hoPrograms: isNew
          ? [...hoPrograms, hoConfig]
          : hoPrograms.map((h) => (h.id === hoConfig.id ? hoConfig : h)),
      };
    } else if (modalType === 'branch') {
      const isNew = !editingItem?.id;
      const bConfig = {
        id: isNew ? Date.now() : editingItem.id,
        branch: data.branch,
        type: data.type,
        frequency: data.frequency,
        pic: data.pic,
        totalCost: Number(data.totalCost) || 0,
      };
      updatedPayload = {
        branchPrograms: isNew
          ? [...branchPrograms, bConfig]
          : branchPrograms.map((b) => (b.id === bConfig.id ? bConfig : b)),
      };
    } else if (modalType === 'contact') {
      const isNew = !editingItem?.id;
      const cConfig = {
        id: isNew ? Date.now() : editingItem.id,
        name: data.name,
        dept: data.dept,
        related: data.related || '-',
        notes: data.notes || '',
      };
      updatedPayload = {
        contacts: isNew
          ? [...contacts, cConfig]
          : contacts.map((c) => (c.id === cConfig.id ? cConfig : c)),
      };
    } else if (modalType === 'gasing') {
      const gConfig = {
        title: data.title,
        subtitle: data.subtitle,
        dateRange: data.dateRange,
        participants: data.participants,
        duration: data.duration,
        schedule: data.schedule,
        venue: data.venue,
        deliverables: data.deliverables,
        budgetTotal: Number(data.budgetTotal) || 0,
        budgetAllocated: Number(data.budgetAllocated) || 0,
        budgetCore: Number(data.budgetCore) || 0,
        budgetCoreDesc: data.budgetCoreDesc,
        budgetLocal: Number(data.budgetLocal) || 0,
        budgetLocalDesc: data.budgetLocalDesc,
        pic: data.pic,
        status: data.status,
      };
      updatedPayload = { gasingData: gConfig };
    }

    await saveToFirebase(updatedPayload);
    setModalType(null);
    showToast(`${modalType} saved successfully!`);
  };

  const tabs = [
    { id: 'workflows', label: 'Workflows & SOP' },
    { id: 'events', label: 'Culture Events' },
    { id: 'happiness', label: 'Happiness Program' },
    { id: 'gasing', label: 'Meratus x Gasing' },
    { id: 'contacts', label: 'Key Contacts' },
  ];

  return (
    <div className="flex flex-col h-screen bg-slate-50 font-sans text-slate-800">
      {/* Navbar/Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 px-8 py-5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-widest bg-blue-100 text-blue-700">
                Internal
              </span>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                Dashboard v2.0
              </span>
            </div>
            <h1 className="text-3xl font-black text-slate-800 tracking-tight">
              Culture & Happiness
            </h1>
            <p className="text-slate-500 text-sm mt-1 font-medium">
              Managing employee engagement workflows, wellness budgets, and
              cultural calendars.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search in active tab..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all w-full md:w-64"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Tabs - Modern Segmented Control Style */}
          <div className="flex overflow-x-auto no-scrollbar pb-2">
            <div className="flex bg-white p-1.5 rounded-xl border border-slate-200 shadow-sm gap-1 min-w-max">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-5 py-2.5 text-sm font-bold rounded-lg transition-all duration-200 ${
                    activeTab === tab.id
                      ? 'bg-slate-800 text-white shadow-md'
                      : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <div className="pb-20">
            {activeTab === 'workflows' && renderWorkflows()}
            {activeTab === 'events' && renderEvents()}
            {activeTab === 'happiness' && renderHappiness()}
            {activeTab === 'gasing' && renderGasing()}
            {activeTab === 'contacts' && renderContacts()}
          </div>
        </div>
      </main>

      {/* Modern Modal */}
      {modalType && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
          <div
            className={`bg-white rounded-2xl shadow-2xl w-full ${
              modalType === 'gasing' ? 'max-w-3xl' : 'max-w-lg'
            } overflow-hidden border border-slate-200 transform scale-100 animate-in zoom-in-95 duration-200`}
          >
            <div className="flex items-center justify-between p-6 border-b border-slate-100">
              <h3 className="text-xl font-black text-slate-800">
                {editingItem && modalType !== 'gasing' ? 'Edit' : 'Add'}{' '}
                <span className="capitalize">
                  {modalType === 'gasing' ? 'Gasing Configuration' : modalType}
                </span>
              </h3>
              <button
                onClick={() => setModalType(null)}
                className="p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600 rounded-full transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleModalSave}>
              <div className="p-6 space-y-5 max-h-[70vh] overflow-y-auto no-scrollbar">
                {modalType === 'gasing' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Header Info */}
                    <div className="md:col-span-2 space-y-4">
                      <h4 className="font-black text-slate-800 border-b pb-2 mb-2">
                        1. Header Information
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                            Main Title
                          </label>
                          <input
                            name="title"
                            defaultValue={editingItem?.title}
                            required
                            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                            Status
                          </label>
                          <select
                            name="status"
                            defaultValue={editingItem?.status}
                            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium"
                          >
                            <option>Preparation</option>
                            <option>Ongoing</option>
                            <option>Completed</option>
                          </select>
                        </div>
                        <div className="md:col-span-2">
                          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                            Subtitle / Description
                          </label>
                          <textarea
                            name="subtitle"
                            defaultValue={editingItem?.subtitle}
                            required
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 resize-none h-20 font-medium"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Key Metrics */}
                    <div className="md:col-span-2 space-y-4">
                      <h4 className="font-black text-slate-800 border-b pb-2 mb-2">
                        2. Key Information & Implementation
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                            Date Range
                          </label>
                          <input
                            name="dateRange"
                            defaultValue={editingItem?.dateRange}
                            required
                            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 font-medium"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                            Participants
                          </label>
                          <input
                            name="participants"
                            defaultValue={editingItem?.participants}
                            required
                            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 font-medium"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                            Duration / Type
                          </label>
                          <input
                            name="duration"
                            defaultValue={editingItem?.duration}
                            required
                            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 font-medium"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                            Schedule Details
                          </label>
                          <textarea
                            name="schedule"
                            defaultValue={editingItem?.schedule}
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none h-20 font-medium"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                            Venue Details
                          </label>
                          <textarea
                            name="venue"
                            defaultValue={editingItem?.venue}
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none h-20 font-medium"
                          />
                        </div>
                        <div className="md:col-span-2">
                          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                            Target Deliverables
                          </label>
                          <textarea
                            name="deliverables"
                            defaultValue={editingItem?.deliverables}
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none h-20 font-medium"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Financials & Other */}
                    <div className="md:col-span-2 space-y-4">
                      <h4 className="font-black text-slate-800 border-b pb-2 mb-2">
                        3. Financials & Management
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                            Total Project Value (Rp)
                          </label>
                          <input
                            type="number"
                            name="budgetTotal"
                            defaultValue={editingItem?.budgetTotal}
                            required
                            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                            Allocated Budget (Rp)
                          </label>
                          <input
                            type="number"
                            name="budgetAllocated"
                            defaultValue={editingItem?.budgetAllocated}
                            required
                            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                            Budget: Core Training (Rp)
                          </label>
                          <input
                            type="number"
                            name="budgetCore"
                            defaultValue={editingItem?.budgetCore}
                            required
                            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                            Core Training Desc
                          </label>
                          <input
                            name="budgetCoreDesc"
                            defaultValue={editingItem?.budgetCoreDesc}
                            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                            Budget: Local Ops (Rp)
                          </label>
                          <input
                            type="number"
                            name="budgetLocal"
                            defaultValue={editingItem?.budgetLocal}
                            required
                            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                            Local Ops Desc
                          </label>
                          <input
                            name="budgetLocalDesc"
                            defaultValue={editingItem?.budgetLocalDesc}
                            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium"
                          />
                        </div>

                        <div className="md:col-span-2">
                          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                            PIC (Person/Dept In Charge)
                          </label>
                          <input
                            name="pic"
                            defaultValue={editingItem?.pic}
                            required
                            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {modalType === 'workflow' && (
                  <>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                        Title
                      </label>
                      <input
                        name="title"
                        defaultValue={editingItem?.title}
                        required
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                        Frequency
                      </label>
                      <select
                        name="frequency"
                        defaultValue={editingItem?.frequency || 'Monthly'}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium"
                      >
                        <option>Monthly</option>
                        <option>Weekly</option>
                        <option>Daily</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                        Description
                      </label>
                      <textarea
                        name="desc"
                        defaultValue={editingItem?.desc}
                        required
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 resize-none h-24 font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                        Alur (1 per baris)
                      </label>
                      <textarea
                        name="alur"
                        defaultValue={editingItem?.alur?.join('\n')}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 resize-none h-32 font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                        Doc Links (1 per baris)
                      </label>
                      <textarea
                        name="docs"
                        defaultValue={editingItem?.docs?.join('\n')}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 resize-none h-24 font-medium"
                      />
                    </div>
                  </>
                )}
                {modalType === 'event' && (
                  <>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                        Month & Year (e.g., May 2026)
                      </label>
                      <input
                        name="month"
                        defaultValue={editingItem?.month}
                        required
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                        Events (1 per baris, format: "Tgl: Nama")
                      </label>
                      <textarea
                        name="events"
                        defaultValue={editingItem?.events?.join('\n')}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 resize-none h-32 font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                        Theme
                      </label>
                      <input
                        name="theme"
                        defaultValue={editingItem?.theme}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                        Target Value
                      </label>
                      <input
                        name="value"
                        defaultValue={editingItem?.value}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium"
                      />
                    </div>
                  </>
                )}
                {modalType === 'ho' && (
                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2">
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                        Program Name
                      </label>
                      <input
                        name="name"
                        defaultValue={editingItem?.name}
                        required
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                        Day
                      </label>
                      <input
                        name="day"
                        defaultValue={editingItem?.day}
                        required
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                        Sessions/Month
                      </label>
                      <input
                        type="number"
                        name="sessions"
                        defaultValue={editingItem?.sessions}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                        Frequency Text
                      </label>
                      <input
                        name="frequency"
                        defaultValue={editingItem?.frequency}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                        Cost (Rp)
                      </label>
                      <input
                        type="number"
                        name="costPerMonth"
                        defaultValue={editingItem?.costPerMonth}
                        required
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                        Admin Fee (Rp)
                      </label>
                      <input
                        type="number"
                        name="adminFee"
                        defaultValue={editingItem?.adminFee}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium"
                      />
                    </div>
                  </div>
                )}
                {modalType === 'branch' && (
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                        Branch Name
                      </label>
                      <input
                        name="branch"
                        defaultValue={editingItem?.branch}
                        required
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                        Activity Type
                      </label>
                      <input
                        name="type"
                        defaultValue={editingItem?.type}
                        required
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                        Frequency
                      </label>
                      <input
                        name="frequency"
                        defaultValue={editingItem?.frequency}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                        PIC Internal
                      </label>
                      <input
                        name="pic"
                        defaultValue={editingItem?.pic}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                        Total Budget (Rp)
                      </label>
                      <input
                        type="number"
                        name="totalCost"
                        defaultValue={editingItem?.totalCost}
                        required
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium"
                      />
                    </div>
                  </div>
                )}
                {modalType === 'contact' && (
                  <>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                        Full Name
                      </label>
                      <input
                        name="name"
                        defaultValue={editingItem?.name}
                        required
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                        Department / Position
                      </label>
                      <input
                        name="dept"
                        defaultValue={editingItem?.dept}
                        required
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                        Related Area (Optional)
                      </label>
                      <input
                        name="related"
                        defaultValue={editingItem?.related}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                        Contact Info / Notes
                      </label>
                      <input
                        name="notes"
                        defaultValue={editingItem?.notes}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium"
                      />
                    </div>
                  </>
                )}
              </div>

              <div className="p-6 border-t border-slate-100 flex justify-end gap-3 bg-slate-50/50">
                <button
                  type="button"
                  onClick={() => setModalType(null)}
                  className="px-5 py-2.5 text-slate-600 bg-white border border-slate-200 hover:bg-slate-50 rounded-xl font-bold transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 shadow-md shadow-blue-500/20 transition-colors"
                >
                  Save Data
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Toast Notifications */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 animate-in slide-in-from-bottom-5 fade-in duration-300">
          <div
            className={`px-4 py-3 rounded-xl shadow-lg border font-bold text-sm flex items-center gap-3 ${
              toast.type === 'success'
                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                : 'bg-red-50 text-red-800 border-red-200'
            }`}
          >
            <CheckCircle2
              size={18}
              className={
                toast.type === 'success' ? 'text-emerald-500' : 'text-red-500'
              }
            />
            {toast.message}
          </div>
        </div>
      )}
    </div>
  );
}
