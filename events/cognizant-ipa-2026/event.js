/* =====================================================================
   EVENT SETTINGS – Cognizant IPA Family Get Together
   (see SETUP.md → "Adding a new event" for what each setting does)
   ===================================================================== */
window.EVENT = {
  id: 'cognizant-ipa-2026',
  name: 'Cognizant IPA',
  tagline: 'Family Get Together',
  dateLong: 'Thu, 10 Dec 2026',
  timeRange: '6:00 – 9:00 PM CST',
  dateShort: '10 Dec 2026 · 6–9 PM CST',
  venue: 'Plano Office Cafeteria',
  host: 'Cognizant IPA',
  hostLine: 'Hosted by Cognizant IPA',
  greeting: 'Welcome! Enjoy the evening.',
  arriveBy: '5:45 PM',
  endTime: '9:00 PM',
  timezone: 'America/Chicago',
  tzLabel: 'CT',

  /* Apps Script web app for THIS event's Google Sheet (ends with /exec) – paste it here, then rebuild */
  scriptUrl: 'https://script.google.com/macros/s/AKfycbz7obaA8Glg0A4SCAOkemHWNw54nNZvOraUkQdT_KVC95WYUvNI8oVenreDYhhwsBI/exec',

  /* Guest details used at this event – no phone or email collected */
  fields: {
    phone: false,
    email: false,
    empId: true,     // sheet column "Employee ID"
    number: false    // set true + fill "Seat No" if you want a table number shown at check-in
  },

  /* Only used if fields.number is switched on */
  number: {
    label: 'Table',
    noun: 'table number',
    missingShort: 'No table',
    missingLong: 'No table assigned – see the help desk',
    prefixHash: false,
    walkinLabel: 'Table (if assigning one)',
    hint: 'Please take a seat at table <b>{n}</b>.',
    tellGuest: 'Tell the guest their table: "You\'re at table <b>7</b>. Enjoy the evening!"',
    missingAdvice: 'They\'re checked in but have no table. Send them to the <b>help desk</b>.',
    walkinAdvice: 'Send them to the help desk if they need a table.',
    lookupTip: ''
  },

  /* Look – Cognizant navy & blue */
  logoShape: 'rect',
  banner: 'banner.svg',
  theme: {
    themeColor: '#000048',
    hero: { '--hero-bg': '#000048', '--shade-rgb': '0,0,40', '--hl-rgb': '38,239,233', '--hl2-rgb': '201,214,255',
            '--glow1-rgb': '47,120,196', '--glow2-rgb': '38,239,233',
            '--bar-grad': 'linear-gradient(90deg, #2F78C4, #26EFE9)', '--kpi-grad': 'linear-gradient(135deg, #000048, #2F78C4)',
            '--logo-plate': '#000048', '--logo-pad': '0' },
    light: { '--accent': '#1F5FB0', '--accent-dark': '#000048', '--accent-pale': '#EAF1FB', '--bar': '#2F78C4',
             '--text': '#0B1230', '--text-2': '#3C4766', '--muted': '#69728C',
             '--bg': '#F5F8FC', '--card': '#FFFFFF', '--border': '#DCE4F0', '--row-alt': '#F9FBFE', '--grid': '#E6ECF5' },
    dark:  { '--accent': '#6FA8FF', '--accent-dark': '#4C8EF0', '--accent-pale': '#16244A', '--bar': '#5B9BF0',
             '--text': '#EEF3FF', '--text-2': '#C2CCE6', '--muted': '#8E99B8',
             '--bg': '#0A0F24', '--card': '#121A36', '--border': '#26315A', '--row-alt': '#151E3D', '--grid': '#1E2850' }
  },
  csvName: 'cognizant-ipa-2026-attendance.csv'
};
