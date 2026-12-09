/* =====================================================================
   EVENT SETTINGS – the only file you edit for a new event.
   Put this file in the event's folder next to:
     banner.svg (or .jpg/.png – change `banner` below), logo-192.png,
     logo-192.webp, logo-512.webp
   Everything shown on the check-in page, live board, attendance report
   and volunteer guide comes from here.
   ===================================================================== */
window.EVENT = {
  id: 'diwali-2026',                       // unique; also keeps each event's sign-in separate
  name: 'Diwali Celebration',
  tagline: 'Sparkle of Joy',               // optional second line, '' for none
  dateLong: 'Wed, 18 Nov 2026',
  timeRange: '5:00 – 8:00 PM CST',
  dateShort: '18 Nov 2026 · 5–8 PM CST',   // compact version for the check-in header
  venue: '7750 LBJ Freeway, Dallas, TX 75251',
  host: 'Hindus of DFW',
  hostLine: 'Hosted by Hindus of DFW',
  greeting: 'Happy Diwali! 🪔',             // shown after each check-in and in footers
  arriveBy: '4:45 PM',                     // volunteers logged in by (guide)
  endTime: '8:00 PM',                      // guide: "At the end"
  timezone: 'America/Chicago',             // report times are shown in this zone
  tzLabel: 'CT',

  /* Apps Script web app for THIS event's Google Sheet (ends with /exec) */
  scriptUrl: 'https://script.google.com/macros/s/AKfycbz7xI6ig_f3PvgI7gkpCJQtvfmb6_6WimK4tKDhqCSzAS5Tfs7CILkLyF6nGnRfbyTDWQ/exec',

  /* Which guest details this event uses. false = never asked for or shown anywhere
     (guest cards, search, walk-in form, board, report, CSV, volunteer guide).
     true = shown when the sheet has them. */
  fields: {
    phone: true,     // sheet column "Phone no" – search by last 4 digits
    email: true,     // sheet column "Email ads"
    empId: false,    // sheet column "Employee ID" – search by ID
    number: true     // sheet column "Seat No" – the big number on the check-in screen
  },

  /* What the number in the sheet's "Seat No" column means for this event */
  number: {
    label: 'Serial No.',                   // column heading / label above the big number
    noun: 'serial number',                 // used in sentences
    missingShort: 'No serial',
    missingLong: 'No serial no. – send to help desk',
    prefixHash: true,                      // show plain numbers as #27
    walkinLabel: 'Serial no. (if giving a badge)',
    // shown under the big number after check-in; {n} = the number. '' for none.
    hint: 'Please collect the badge for Group <b>{n}</b> at the badge table.<br>Your seat number is on the badge.',
    // volunteer guide: what to say to the guest
    tellGuest: 'Tell the guest their number and send them to the <b>badge table</b>: "You\'re number <b>27</b>. Please pick up badge 27 at the next table. Your seat is on the badge. Happy Diwali!"',
    missingAdvice: 'They\'re checked in, but have no badge number on the list. Send them to the <b>help desk</b> for a badge and seat.',
    walkinAdvice: 'Send them to the help desk for a badge and seat.',
    lookupTip: 'Badge table needs to look someone up'
  },

  /* Volunteer guide: how guests are looked up at the door (HTML allowed) */
  lookup: {
    ask: 'Ask: <b>"May I have the last 4 digits of your phone?"</b> The name works too.',
    sameName: 'Ask for the <b>last 4 digits of their phone</b> or their email and match it to the grey line under the name.',
    notFound: 'Try another spelling, their phone number, or their partner\'s name (couples often RSVP once).',
    greetTip: 'Greet first, then search: "Happy Diwali! Last 4 of your phone?"',
    fastTip: 'Search by phone digits. It\'s the fastest and avoids spelling issues.'
  },

  /* Look */
  logoShape: 'circle',                     // 'circle' for round emblems, 'rect' for wordmarks
  banner: 'banner.svg',
  theme: {
    themeColor: '#5A1046',
    // banner / hero colours
    hero: { '--hero-bg': '#2A0B3A', '--shade-rgb': '20,6,30', '--hl-rgb': '255,210,122', '--hl2-rgb': '255,231,176',
            '--glow1-rgb': '255,200,90', '--glow2-rgb': '255,140,0',
            '--bar-grad': 'linear-gradient(90deg, #FB8500, #FFB703)', '--kpi-grad': 'linear-gradient(135deg, #5A1046, #8E2A12)' },
    light: { '--accent': '#B4380C', '--accent-dark': '#8C2A08', '--accent-pale': '#FFF0E0', '--bar': '#C2410C',
             '--text': '#23140F', '--text-2': '#5A463C', '--muted': '#7D6A60',
             '--bg': '#FFF9F2', '--card': '#FFFFFF', '--border': '#F0DFCF', '--row-alt': '#FFFBF6', '--grid': '#F1E6DC' },
    dark:  { '--accent': '#FFA45C', '--accent-dark': '#FF8A3D', '--accent-pale': '#3A1E10', '--bar': '#FF9F5A',
             '--text': '#FBF1E8', '--text-2': '#D9C6B8', '--muted': '#A8968A',
             '--bg': '#170C12', '--card': '#23151C', '--border': '#3D2A30', '--row-alt': '#281920', '--grid': '#33232A' }
  },
  csvName: 'diwali-2026-attendance.csv'
};
