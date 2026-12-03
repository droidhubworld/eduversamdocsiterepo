export type DocCategory = 'Setup' | 'Academics' | 'People' | 'Finance';

export interface DocGuide {
  id: string;
  title: string;
  shortTitle: string;
  category: DocCategory;
  readTime: string;
  role: string;
  summary: string;
  accentBg: string;
  accentText: string;
  accentBorder: string;
  iconName:
    | 'Building2'
    | 'GraduationCap'
    | 'CalendarDays'
    | 'Users'
    | 'UserCheck'
    | 'HeartHandshake'
    | 'ClipboardCheck'
    | 'Wallet'
    | 'Award'
    | 'BarChart3';
  steps: {
    heading: string;
    detail: string;
  }[];
  proTip: string;
  demoType: 'attendance' | 'timetable' | 'fees' | 'brand' | 'default';
}

export interface PopularTopic {
  id: string;
  guideId: string;
  title: string;
  subtitle: string;
  duration: string;
  tintClass: string;
  iconBgClass: string;
  iconTextClass: string;
  iconName: 'CalendarDays' | 'UserPlus' | 'Wallet' | 'ClipboardCheck' | 'Award';
}

export interface TutorialVideo {
  id: string;
  title: string;
  module: string;
  duration: string;
  summary: string;
  keyTakeaways: string[];
}

export interface SampleTemplate {
  id: string;
  name: string;
  filename: string;
  rowsCount: string;
  description: string;
  csvContent: string;
}

export interface ComparisonRow {
  category: string;
  before: string;
  withEduVersam: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const DOC_GUIDES: DocGuide[] = [
  {
    id: 'organization-setup',
    title: 'Organization Setup',
    shortTitle: 'Organization Setup',
    category: 'Setup',
    readTime: '4 min read',
    role: 'Principal / Admin',
    summary:
      'Configure your school name, academic session dates, branch details, custom logo, and school brand colors across every portal.',
    accentBg: 'bg-sky-50',
    accentText: 'text-sky-700',
    accentBorder: 'border-sky-200/70',
    iconName: 'Building2',
    steps: [
      {
        heading: 'Create your school profile',
        detail:
          'Enter your school name, affiliation board (CBSE, ICSE, State), and primary campus address in Settings > Organization.',
      },
      {
        heading: 'Upload logo and pick brand colors',
        detail:
          'Choose your primary accent color and upload a square crest. Student ID cards, receipts, and parent app headers update automatically.',
      },
      {
        heading: 'Set academic year & working days',
        detail:
          'Define term start and end dates, weekly off days, and gazetted holidays so attendance and timetables stay aligned.',
      },
    ],
    proTip:
      'You can start with sample school settings and adjust your logo or term dates anytime without losing student records.',
    demoType: 'brand',
  },
  {
    id: 'academic-management',
    title: 'Academic Management',
    shortTitle: 'Academic Management',
    category: 'Academics',
    readTime: '5 min read',
    role: 'Academic Coordinator',
    summary:
      'Structure classes, sections, subject allocations, syllabus chapters, and class teacher assignments in one clear hierarchy.',
    accentBg: 'bg-violet-50',
    accentText: 'text-violet-700',
    accentBorder: 'border-violet-200/70',
    iconName: 'GraduationCap',
    steps: [
      {
        heading: 'Define grades & sections',
        detail:
          'Add Nursery to Class 12 along with sections (A, B, C) using bulk quick-create instead of typing each room manually.',
      },
      {
        heading: 'Map subjects & electives',
        detail:
          'Assign core and optional subjects per grade, set weekly period counts, and link subject teachers.',
      },
      {
        heading: 'Assign class teachers',
        detail:
          'Designate a primary class teacher for each section to unlock daily attendance and report card sign-off permissions.',
      },
    ],
    proTip:
      'Copy last year’s class and subject structure in one click when promoting students into a new academic session.',
    demoType: 'default',
  },
  {
    id: 'timetable',
    title: 'Timetable Builder',
    shortTitle: 'Timetable',
    category: 'Academics',
    readTime: '4 min read',
    role: 'Coordinator / Admin',
    summary:
      'Generate clash-free class and teacher timetables automatically by setting period timings, breaks, and teacher availability.',
    accentBg: 'bg-emerald-50',
    accentText: 'text-emerald-700',
    accentBorder: 'border-emerald-200/70',
    iconName: 'CalendarDays',
    steps: [
      {
        heading: 'Set bell timings & breaks',
        detail:
          'Configure assembly time, period length (e.g. 40 mins), and short or lunch breaks for junior and senior wings.',
      },
      {
        heading: 'Add teacher constraints',
        detail:
          'Mark lab slots, combined PT periods, or teachers unavailable during specific hours before generating.',
      },
      {
        heading: 'Auto-generate & detect clashes',
        detail:
          'Click Generate Schedule. Any double-booked teacher or room is flagged immediately so you can swap with one tap.',
      },
    ],
    proTip:
      'Use substitution mode in the morning to assign an available free teacher within 30 seconds when someone is on leave.',
    demoType: 'timetable',
  },
  {
    id: 'staff-management',
    title: 'Staff Management',
    shortTitle: 'Staff Management',
    category: 'People',
    readTime: '4 min read',
    role: 'HR / Principal',
    summary:
      'Onboard teachers and non-teaching staff, manage role-based permissions, track daily leave requests, and organize payroll profiles.',
    accentBg: 'bg-amber-50',
    accentText: 'text-amber-700',
    accentBorder: 'border-amber-200/70',
    iconName: 'Users',
    steps: [
      {
        heading: 'Invite staff via phone or email',
        detail:
          'Import staff from CSV or invite individually. Each teacher receives instant login instructions for the mobile app.',
      },
      {
        heading: 'Set role-based access',
        detail:
          'Grant Teachers access to their assigned classes only, Accountants to fee ledgers, and Admins to school-wide settings.',
      },
      {
        heading: 'Approve leaves & substitutions',
        detail:
          'Review leave requests from your phone and view suggested replacement teachers who have free periods.',
      },
    ],
    proTip:
      'Keep staff documents like qualification certificates and joining letters attached securely to each employee profile.',
    demoType: 'default',
  },
  {
    id: 'student-management',
    title: 'Student Management',
    shortTitle: 'Student Management',
    category: 'People',
    readTime: '6 min read',
    role: 'Office Admin',
    summary:
      'Maintain complete digital student dossiers from admission enquiry to alumni transfer certificates with instant search.',
    accentBg: 'bg-blue-50',
    accentText: 'text-blue-700',
    accentBorder: 'border-blue-200/70',
    iconName: 'UserCheck',
    steps: [
      {
        heading: 'Bulk import from Excel / CSV',
        detail:
          'Upload your existing student spreadsheet using our sample template. EduVersam validates admission numbers and phone digits.',
      },
      {
        heading: 'Link sibling & guardian records',
        detail:
          'Connect siblings under a single parent login so families see all children and combined fee dues on one screen.',
      },
      {
        heading: 'Generate ID cards & bonafide letters',
        detail:
          'Print batch student ID cards or issue transfer and bonafide certificates in seconds using pre-filled student data.',
      },
    ],
    proTip:
      'Download our Student Sample CSV from Quick Links to clean and import 500+ student records in under 3 minutes.',
    demoType: 'default',
  },
  {
    id: 'parent-management',
    title: 'Parent Management',
    shortTitle: 'Parent Management',
    category: 'People',
    readTime: '3 min read',
    role: 'Admin / Class Teacher',
    summary:
      'Keep parents informed without WhatsApp clutter: homework, notices, fee receipts, attendance alerts, and bus tracking in their app.',
    accentBg: 'bg-rose-50',
    accentText: 'text-rose-700',
    accentBorder: 'border-rose-200/70',
    iconName: 'HeartHandshake',
    steps: [
      {
        heading: 'Activate parent mobile access',
        detail:
          'Parents sign in securely using their registered phone number and OTP—no complex passwords to remember.',
      },
      {
        heading: 'Send targeted notices in 12 languages',
        detail:
          'Broadcast circulars to a specific class, bus route, or the whole school with automatic regional language translation.',
      },
      {
        heading: 'Enable two-way fee & PTM updates',
        detail:
          'Parents view fee dues, download receipts, check exam timetables, and confirm PTM slots from their phone.',
      },
    ],
    proTip:
      'Parents get an automated morning alert only if their child is marked absent, preventing unnecessary anxiety and phone calls.',
    demoType: 'default',
  },
  {
    id: 'attendance',
    title: 'Smart Attendance',
    shortTitle: 'Attendance',
    category: 'Academics',
    readTime: '3 min read',
    role: 'Class Teacher',
    summary:
      'Mark an entire class present in one tap, toggle only absentees or late arrivals, and notify parents automatically.',
    accentBg: 'bg-indigo-50',
    accentText: 'text-indigo-700',
    accentBorder: 'border-indigo-200/70',
    iconName: 'ClipboardCheck',
    steps: [
      {
        heading: 'Open today’s roll call',
        detail:
          'Teachers tap their assigned class on mobile or web. Every student defaults to Present for speed.',
      },
      {
        heading: 'Tap only the absentees',
        detail:
          'Tap the few students who are absent or on approved leave—attendance for a 45-student class takes under 15 seconds.',
      },
      {
        heading: 'Submit & notify parents',
        detail:
          'Hitting Submit locks the register, updates monthly percentage totals, and sends an alert to absentee parents.',
      },
    ],
    proTip:
      'Try the interactive 1-tap attendance demo inside this guide to see how fast roll call feels on a mobile screen.',
    demoType: 'attendance',
  },
  {
    id: 'fees-management',
    title: 'Fees Management',
    shortTitle: 'Fees Management',
    category: 'Finance',
    readTime: '5 min read',
    role: 'Accountant / Admin',
    summary:
      'Create fee structures, automate monthly or quarterly invoices, track defaulters in one view, and send instant payment reminders.',
    accentBg: 'bg-orange-50',
    accentText: 'text-orange-700',
    accentBorder: 'border-orange-200/70',
    iconName: 'Wallet',
    steps: [
      {
        heading: 'Configure fee heads & installments',
        detail:
          'Set tuition, transport, lab, and annual charges per grade along with due dates and optional sibling discounts.',
      },
      {
        heading: 'Collect online or counter payments',
        detail:
          'Accept UPI, card, cash, or cheque payments. Branded GST/school receipts are generated and sent to parents immediately.',
      },
      {
        heading: 'Track defaulters & send alerts',
        detail:
          'Open the Defaulters Ledger to filter overdue accounts by class and dispatch polite reminder alerts in one tap.',
      },
    ],
    proTip:
      'Partial payments and late fee waivers are logged with full audit history so your year-end reconciliation stays spotless.',
    demoType: 'fees',
  },
  {
    id: 'examination',
    title: 'Examination & Results',
    shortTitle: 'Examination',
    category: 'Academics',
    readTime: '5 min read',
    role: 'Exam Controller / Teacher',
    summary:
      'Schedule exams, enter subject marks once from phone or desktop, compute grades automatically, and print custom report cards.',
    accentBg: 'bg-teal-50',
    accentText: 'text-teal-700',
    accentBorder: 'border-teal-200/70',
    iconName: 'Award',
    steps: [
      {
        heading: 'Create exam term & grading scale',
        detail:
          'Set up Unit Tests, Half-Yearly, or Final Exams with marks weightage and CBSE/ICSE/custom grade boundaries.',
      },
      {
        heading: 'Enter marks once per subject',
        detail:
          'Subject teachers key in theory and practical scores from any device; totals, ranks, and remarks calculate automatically.',
      },
      {
        heading: 'Publish digital & print report cards',
        detail:
          'Review class summaries, publish PDF report cards to the Parent App, or batch print signed copies.',
      },
    ],
    proTip:
      'Zero manual totalling errors: marks entered by subject teachers flow straight into consolidated mark sheets and transcripts.',
    demoType: 'default',
  },
  {
    id: 'reports',
    title: 'Custom Reports',
    shortTitle: 'Reports',
    category: 'Finance',
    readTime: '4 min read',
    role: 'Principal / Accountant',
    summary:
      'Build custom reports by picking the exact columns and filters you need, then export to Excel, PDF, or share securely.',
    accentBg: 'bg-cyan-50',
    accentText: 'text-cyan-700',
    accentBorder: 'border-cyan-200/70',
    iconName: 'BarChart3',
    steps: [
      {
        heading: 'Pick a dataset & columns',
        detail:
          'Select Students, Daily Fee Collection, Attendance Summary, or Staff Leave, then toggle the exact fields you want.',
      },
      {
        heading: 'Apply class, date, or status filters',
        detail:
          'Filter down to specific classes, payment modes, or attendance thresholds (<75%) in real time.',
      },
      {
        heading: 'Download or schedule',
        detail:
          'Export clean spreadsheets or formatted PDF summaries anytime—your school data is always yours to export.',
      },
    ],
    proTip:
      'Save your favorite monthly board report layout once so you can regenerate it with updated numbers every month.',
    demoType: 'default',
  },
];

export const POPULAR_TOPICS: PopularTopic[] = [
  {
    id: 'topic-timetable',
    guideId: 'timetable',
    title: 'How to Create Timetable',
    subtitle: 'Auto-schedule classes & catch teacher clashes',
    duration: '4 min guide',
    tintClass: 'bg-sky-50/80 border-sky-200/80 hover:border-sky-300',
    iconBgClass: 'bg-sky-100',
    iconTextClass: 'text-sky-700',
    iconName: 'CalendarDays',
  },
  {
    id: 'topic-students',
    guideId: 'student-management',
    title: 'Add & Import Students',
    subtitle: 'Bulk CSV upload & parent linking',
    duration: '6 min guide',
    tintClass: 'bg-rose-50/80 border-rose-200/80 hover:border-rose-300',
    iconBgClass: 'bg-rose-100',
    iconTextClass: 'text-rose-700',
    iconName: 'UserPlus',
  },
  {
    id: 'topic-fees',
    guideId: 'fees-management',
    title: 'Manage Fees & Dues',
    subtitle: 'Receipts, reminders & defaulter list',
    duration: '5 min guide',
    tintClass: 'bg-amber-50/80 border-amber-200/80 hover:border-amber-300',
    iconBgClass: 'bg-amber-100',
    iconTextClass: 'text-amber-700',
    iconName: 'Wallet',
  },
  {
    id: 'topic-attendance',
    guideId: 'attendance',
    title: '1-Tap Roll Call',
    subtitle: 'Mark whole class & alert absentees',
    duration: '3 min guide',
    tintClass: 'bg-indigo-50/80 border-indigo-200/80 hover:border-indigo-300',
    iconBgClass: 'bg-indigo-100',
    iconTextClass: 'text-indigo-700',
    iconName: 'ClipboardCheck',
  },
  {
    id: 'topic-reports',
    guideId: 'examination',
    title: 'Publish Report Cards',
    subtitle: 'Enter marks once & print results',
    duration: '5 min guide',
    tintClass: 'bg-emerald-50/80 border-emerald-200/80 hover:border-emerald-300',
    iconBgClass: 'bg-emerald-100',
    iconTextClass: 'text-emerald-700',
    iconName: 'Award',
  },
];

export const TUTORIAL_VIDEOS: TutorialVideo[] = [
  {
    id: 'vid-onboarding',
    title: '01. Setting up your school workspace in 10 minutes',
    module: 'Organization Setup',
    duration: '04:20',
    summary:
      'Walk through creating your school profile, setting academic session dates, and customizing your school logo and colors.',
    keyTakeaways: [
      'Configure academic year & holiday calendar',
      'Upload school crest and select primary palette',
      'Invite your first coordinator or accountant',
    ],
  },
  {
    id: 'vid-import',
    title: '02. Importing student & parent records from Excel',
    module: 'Student Management',
    duration: '05:15',
    summary:
      'Learn how to clean your existing spreadsheet using our sample template and map sibling accounts automatically.',
    keyTakeaways: [
      'Download & prepare the Student CSV template',
      'Auto-detect duplicate admission numbers',
      'Send instant Parent App activation invites',
    ],
  },
  {
    id: 'vid-attendance-fees',
    title: '03. Daily attendance & monthly fee collection workflow',
    module: 'Attendance & Fees',
    duration: '06:05',
    summary:
      'See how teachers finish attendance in 15 seconds and how accountants track overdue fees with 1-tap reminders.',
    keyTakeaways: [
      'Mark all present and tap absentees only',
      'Collect UPI/cash and issue instant receipts',
      'Filter defaulters by class and send alerts',
    ],
  },
  {
    id: 'vid-timetable',
    title: '04. Clash-free timetable & exam marks entry',
    module: 'Academics',
    duration: '05:40',
    summary:
      'Build weekly class timetables with automatic clash checks and generate term report cards from single marks entry.',
    keyTakeaways: [
      'Define periods, breaks, and teacher availability',
      'Resolve double-booked slots visually',
      'Export and publish PDF report cards',
    ],
  },
];

export const SAMPLE_TEMPLATES: SampleTemplate[] = [
  {
    id: 'tpl-students',
    name: 'Students & Parents Import Template',
    filename: 'eduversam_students_sample.csv',
    rowsCount: '5 sample rows',
    description: 'Pre-formatted columns for admission number, class, section, student name, and parent phone.',
    csvContent: `AdmissionNo,StudentName,Class,Section,Gender,DOB,ParentName,ParentPhone,ParentEmail
EV-2026-001,Aarav Sharma,Class 6,A,Male,2014-05-12,Rajesh Sharma,9876543210,rajesh.sharma@example.com
EV-2026-002,Ananya Verma,Class 6,A,Female,2014-08-24,Meera Verma,9876501234,meera.verma@example.com
EV-2026-003,Rohan Patel,Class 7,B,Male,2013-02-17,Kiran Patel,9811223344,kiran.patel@example.com
EV-2026-004,Zoya Khan,Class 8,A,Female,2012-11-03,Imran Khan,9822334455,imran.khan@example.com
EV-2026-005,Kabir Nair,Class 9,C,Male,2011-07-19,Suresh Nair,9833445566,suresh.nair@example.com`,
  },
  {
    id: 'tpl-fees',
    name: 'Fee Structure Setup Template',
    filename: 'eduversam_fee_structure_sample.csv',
    rowsCount: '4 sample rows',
    description: 'Standard tuition, transport, and annual fee heads mapped by grade and payment frequency.',
    csvContent: `ClassGroup,FeeHead,Frequency,AmountINR,DueDayOfMonth
Primary (1-5),Tuition Fee,Monthly,2400,10
Primary (1-5),Computer & Lab,Quarterly,900,10
Middle (6-8),Tuition Fee,Monthly,2900,10
Senior (9-12),Tuition & Science Lab,Monthly,3600,10`,
  },
  {
    id: 'tpl-timetable',
    name: 'Weekly Timetable Slots Template',
    filename: 'eduversam_timetable_sample.csv',
    rowsCount: '6 sample rows',
    description: 'Sample period matrix with subject codes and assigned teacher emails for quick import.',
    csvContent: `Class,Section,Day,Period,StartTime,EndTime,Subject,TeacherEmail
Class 6,A,Monday,1,08:30,09:10,Mathematics,anita.math@school.edu
Class 6,A,Monday,2,09:10,09:50,Science,vikram.sci@school.edu
Class 6,A,Monday,3,09:50,10:30,English,priya.eng@school.edu
Class 6,A,Tuesday,1,08:30,09:10,Social Studies,deepak.sst@school.edu
Class 6,A,Tuesday,2,09:10,09:50,Hindi,kavita.hin@school.edu
Class 6,A,Tuesday,3,09:50,10:30,Computer Lab,rohit.cs@school.edu`,
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    number: '01',
    title: 'Watch',
    subtitle: 'Interactive screen walkthroughs',
    description:
      'Explore real EduVersam screens with numbered hotspots showing teachers and admins exactly where to tap.',
    tint: 'bg-sky-50/70 border-sky-200/80',
    badgeBg: 'bg-sky-600 text-white',
    guideId: 'attendance',
  },
  {
    number: '02',
    title: 'Fill',
    subtitle: 'One easy question at a time',
    description:
      'Skip complex forms. Answer simple prompts about your classes, timings, and fee cycle—what you enter builds your school.',
    tint: 'bg-amber-50/70 border-amber-200/80',
    badgeBg: 'bg-amber-600 text-white',
    guideId: 'organization-setup',
  },
  {
    number: '03',
    title: 'Go live',
    subtitle: 'Launch your real school in one tap',
    description:
      'Preview your configured timetable, fee structure, and branded portal. Happy with it? Switch your school live immediately.',
    tint: 'bg-emerald-50/70 border-emerald-200/80',
    badgeBg: 'bg-emerald-600 text-white',
    guideId: 'student-management',
  },
];

export const SCHOOL_GAINS = [
  {
    metric: '8+ hrs saved / week',
    title: 'Hours back every week',
    description:
      'Attendance, fee dues, report cards, and parent notices stop being repetitive daily paperwork.',
    surface: 'bg-sky-50/60 border-sky-200/70',
    iconBg: 'bg-sky-100 text-sky-700',
    iconName: 'Clock' as const,
  },
  {
    metric: '1 unified platform',
    title: 'Low cost to run',
    description:
      'One connected app for Principal, Teachers, Accountant, and Parents—no pile of separate tools to pay for.',
    surface: 'bg-emerald-50/60 border-emerald-200/70',
    iconBg: 'bg-emerald-100 text-emerald-700',
    iconName: 'Layers' as const,
  },
  {
    metric: 'Real-time updates',
    title: 'Parents stay in the loop',
    description:
      'Fees, homework, exam results, and school bus updates arrive directly in their own dedicated parent app.',
    surface: 'bg-amber-50/60 border-amber-200/70',
    iconBg: 'bg-amber-100 text-amber-700',
    iconName: 'Smartphone' as const,
  },
  {
    metric: 'Isolated cloud workspace',
    title: "Each school's data is separate",
    description:
      'Encrypted and backed up in the cloud with strict school isolation, so a torn or lost register never happens again.',
    surface: 'bg-violet-50/60 border-violet-200/70',
    iconBg: 'bg-violet-100 text-violet-700',
    iconName: 'ShieldCheck' as const,
  },
];

export const SUPPORTED_LANGUAGES = [
  { code: 'EN', name: 'English', native: 'English', sample: 'School Notice: Annual Sports Day on Friday' },
  { code: 'HI', name: 'Hindi', native: 'हिन्दी', sample: 'विद्यालय सूचना: शुक्रवार को वार्षिक खेल दिवस' },
  { code: 'MR', name: 'Marathi', native: 'मराठी', sample: 'शाळा सूचना: शुक्रवारी वार्षिक क्रीडा दिन' },
  { code: 'TA', name: 'Tamil', native: 'தமிழ்', sample: 'பள்ளி அறிவிப்பு: வெள்ளிக்கிழமை விளையாட்டு விழா' },
  { code: 'TE', name: 'Telugu', native: 'తెలుగు', sample: 'పాఠశాల ప్రకటన: శుక్రవారం వార్షిక క్రీడా దినోత్సవం' },
  { code: 'KN', name: 'Kannada', native: 'ಕನ್ನಡ', sample: 'ಶಾಲಾ ಸೂಚನೆ: ಶುಕ್ರವಾರ ವಾರ್ಷಿಕ ಕ್ರೀಡಾ ದಿನ' },
  { code: 'GU', name: 'Gujarati', native: 'ગુજરાતી', sample: 'શાળા સૂચના: શુક્રવારે વાર્ષિક રમતોત્સવ' },
  { code: 'BN', name: 'Bengali', native: 'বাংলা', sample: 'স্কুল বিজ্ঞপ্তি: শুক্রবার বার্ষিক ক্রীড়া দিবস' },
  { code: 'PA', name: 'Punjabi', native: 'ਪੰਜਾਬੀ', sample: 'ਸਕੂਲ ਸੂਚਨਾ: ਸ਼ੁੱਕਰਵਾਰ ਨੂੰ ਸਾਲਾਨਾ ਖੇਡ ਦਿਵਸ' },
  { code: 'ML', name: 'Malayalam', native: 'മലയാളം', sample: 'സ്കൂൾ അറിയിപ്പ്: വെള്ളിയാഴ്ച വാർഷിക കായിക ദിനം' },
  { code: 'OR', name: 'Odia', native: 'ଓଡ଼ିଆ', sample: 'ବିଦ୍ୟାଳୟ ସୂଚନା: ଶୁକ୍ରବାର ବାର୍ଷିକ କ୍ରୀଡ଼ା ଦିବସ' },
  { code: 'UR', name: 'Urdu', native: 'اردو', sample: 'اسکول نوٹس: جمعہ کو سالانہ کھیلوں کا دن' },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    category: 'Attendance',
    before: 'Every name ticked by hand in registers, then copied again into monthly totals.',
    withEduVersam: 'Mark the whole class present in a tap, change only the absentees.',
  },
  {
    category: 'Fee Dues',
    before: 'Flipping through registers and spreadsheets to find out who owes what.',
    withEduVersam: 'One live list of defaulters, with instant payment alerts you can send.',
  },
  {
    category: 'Report Cards',
    before: 'Marks copied across sheets and added up manually with risk of errors.',
    withEduVersam: 'Marks entered once per subject; formatted result cards printed from them.',
  },
  {
    category: 'Parents',
    before: 'Endless phone calls, paper diary notes, and messy WhatsApp forwards.',
    withEduVersam: 'Fees, homework, results, and bus tracking inside their own parent app.',
  },
  {
    category: 'Records',
    before: 'A torn, water-damaged, or misplaced paper register is gone for good.',
    withEduVersam: "Kept safely in the cloud, with each school's data kept strictly separate.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Can teachers and parents use EduVersam comfortably on a mobile phone?',
    answer:
      'Yes. Daily workflows like 1-tap attendance, homework sharing, fee receipts, and parent notices are designed mobile-first so teachers and parents never need a laptop for everyday tasks.',
  },
  {
    id: 'faq-2',
    question: 'How long does it take to move from paper registers or Excel to EduVersam?',
    answer:
      'Most schools set up their profile and import existing students within 30 to 45 minutes using our sample CSV templates. You can also test everything in Start Experience mode before going live.',
  },
  {
    id: 'faq-3',
    question: 'Is our school student and financial data kept private from other schools?',
    answer:
      "Yes. Every school gets an isolated cloud workspace with role-based permissions. Only authorized staff from your school can view your students' records or fee ledgers.",
  },
  {
    id: 'faq-4',
    question: 'Can we export our data back to Excel or PDF whenever we want?',
    answer:
      'Always. Your data stays yours—you can design custom reports with the exact columns you need and export student lists, fee ledgers, or attendance registers anytime.',
  },
  {
    id: 'faq-5',
    question: 'Does EduVersam support regional Indian languages for parent communication?',
    answer:
      'Yes. The interface and parent circulars support 12 languages including English, Hindi, Marathi, Tamil, Telugu, Kannada, Gujarati, Bengali, Punjabi, Malayalam, Odia, and Urdu.',
  },
];
