// Drop your achievement photos into src/assets/ and import them here,
// or replace the `image` URLs with your local imports.
import winterHackathon from '../assets/winter-hackathon.jpeg'
import pblExhibition from '../assets/pbl-exhibition.jpeg'
import secqrptPblDay from '../assets/secqrpt-pbl-2026.jpeg'
import vtuYouthFestival from '../assets/vtu-youth-festival-2026.jpeg'

export const ACHIEVEMENTS = [
  {
    id: 'winter-hackathon-2026',
    title: 'Winter Hackathon 2026 — 2nd Runners-Up',
    event: 'Winter Hackathon 2026',
    date: 'Jan 2026',
    caption:
      'Built SurakshaMap, a community-powered safety incident map with Google Maps API, Firebase Storage, and an institutional verification dashboard.',
    image: winterHackathon,
    placeholderLabel: 'Add Winter Hackathon 2026 Photo',
  },
  {
    id: 'pbl-exhibition-2025',
    title: 'PBL Project Exhibition — 1st Prize',
    event: 'Project-Based Learning Exhibition · Donor Connect',
    date: '2025',
    caption:
      'Awarded 1st Prize for Donor Connect, a unified blood & financial donor platform featuring live Socket.IO GPS ambulance tracking.',
    image: pblExhibition,
    placeholderLabel: 'Add PBL Exhibition 1st Prize Photo',
  },
  {
    id: 'secqrpt-pbl-day-2026',
    title: '1st Prize — PBL Day Project Exhibition',
    event: 'PBL Day Project Exhibition · secQRypt',
    date: '2026',
    caption:
      'Won 1st place for secQRypt, a cross-platform QR payment security app that checks merchant QR codes against approved registrations using SHA-256 fingerprints, with separate consumer, merchant, and admin workflows.',
    image: secqrptPblDay,
  },
  {
    id: 'vtu-youth-festival-2026',
    title: 'Participant — 25th VTU State Level Youth Festival',
    event: 'Acharya VTU Habba 2026 · Bengaluru',
    date: '2026',
    caption:
      'Represented St. Joseph Engineering College at the 25th VTU State Level Youth Festival held at Acharya Institute of Technology, Bengaluru.',
    image: vtuYouthFestival,
  },
]
