import britanniaLogo from '../assets/logos/britannia.webp'
import imahLogo from '../assets/logos/imah.webp'
import bankLogo from '../assets/logos/bank-hospital.webp'
import jubailLogo from '../assets/logos/jubail.webp'
import bethelLogo from '../assets/logos/bethel.webp'
import ugmcLogo from '../assets/logos/ugmc.webp'
import focosLogo from '../assets/logos/focos.webp'
import stMichaelsLogo from '../assets/logos/st-michaels.webp'
import sgmcLogo from '../assets/logos/sgmc.webp'
import luccaLogo from '../assets/logos/lucca.svg'

import britannia from '../assets/images/hospital-britannia.webp'
import lucca from '../assets/images/hospital-lucca.webp'
import bank from '../assets/images/hospital-bank.webp'
import jubail from '../assets/images/hospital-jubail.webp'
import focos from '../assets/images/hospital-focos.webp'
import imah from '../assets/images/hospital-imah.webp'
import stMichaels from '../assets/images/hospital-st-michaels.webp'
import sweden from '../assets/images/hospital-sweden-ghana.webp'
import ugmc from '../assets/images/hospital-ugmc.webp'
import bethel from '../assets/images/hospital-bethel.webp'

import kobby from '../assets/images/director-kobby.webp'
import frimpong from '../assets/images/director-frimpong.webp'
import ampomah from '../assets/images/director-ampomah.webp'
import mensah from '../assets/images/director-mensah.webp'
import mensahPhone from '../assets/images/director-mensah-phone.webp'
import okyere from '../assets/images/director-okyere.webp'
import okyerePhone from '../assets/images/director-okyere-phone.webp'

import esp from '../assets/hotels/esp.webp'
import labadi from '../assets/hotels/labadi.webp'
import lancaster from '../assets/hotels/lancaster.webp'
import pelican from '../assets/hotels/pelican.webp'
import coconutGrove from '../assets/hotels/coconut-grove.webp'
import accraCity from '../assets/hotels/accra-city.webp'
import central from '../assets/hotels/central.webp'
import tangPalace from '../assets/hotels/tang-palace.webp'
import villaMonticello from '../assets/hotels/villa-monticello.webp'
import fiestaRoyale from '../assets/hotels/fiesta-royale.webp'
import tills from '../assets/hotels/tills.webp'
import espStraight from '../assets/hotels/esp-straight.webp'
import centralStraight from '../assets/hotels/central-straight.webp'
import pelicanStraight from '../assets/hotels/pelican-straight.webp'
import tillsStraight from '../assets/hotels/tills-straight.webp'

/* The web app address from AMTC's Google account. It ends in /exec and is safe to be public. Setup steps are in README.md. */
export const ENQUIRY_ENDPOINT = ''

/* Choices in the "I am a" list. If you change them, change ROLES in google-apps-script/Code.gs too. */
export const enquiryRoles = ['Patient or family member', 'Hospital or clinic', 'Hotel', 'Travel business']

/* width is the text box width in Figma. */
export const navLinks = [
  { label: 'About', width: 47, target: 'about' },
  { label: 'How it Works', width: 101, target: 'how-it-works' },
  { label: 'Partners', width: 66, target: 'partners' },
  { label: 'FAQ', width: 31, target: 'faq' },
]

/* width is the Figma text width on desktop. */
export const footerLinks = [
  { label: 'About', width: 41, target: 'about' },
  { label: 'How it Works', width: 89, target: 'how-it-works' },
  { label: 'Partners', width: 58, target: 'partners' },
  { label: 'FAQ', width: 28, target: 'faq' },
  { label: 'Start an enquiry', width: 108, target: 'enquiry' },
]

/* Paste each full address, starting with https://. Until then the name shows but cannot be clicked. */
export const socialLinks = [
  { label: 'Instagram', width: 88, url: '' },
  { label: 'TikTok', width: 64, url: '' },
  { label: 'LinkedIn', width: 77, url: '' },
  { label: 'X', width: 30, url: '' },
]
export const PRIVACY_POLICY_URL = ''

/* w and h are the Figma sizes on desktop, phone is [w, h] in the 390px design. */
export const partnerLogos = [
  { name: 'Britannia Medical Centre', src: britanniaLogo, w: 117, h: 30, phone: [96, 24.6] },
  { name: 'International Maritime Hospital', src: imahLogo, w: 117, h: 30, phone: [96, 24.6] },
  { name: 'The Bank Hospital', src: bankLogo, w: 67, h: 30, phone: [89.3, 40] },
  { name: 'Jubail Specialist Hospital', src: jubailLogo, w: 84, h: 30, phone: [96, 34.3] },
  { name: 'Bethel Dental', src: bethelLogo, w: 60, h: 30, phone: [80, 40] },
  { name: 'University of Ghana Medical Centre', src: ugmcLogo, w: 60, h: 30, phone: [80, 40] },
  { name: 'FOCOS Orthopaedic Hospital', src: focosLogo, w: 60, h: 60, phone: [40, 40] },
  { name: "St. Michael's Specialist Hospital", src: stMichaelsLogo, w: 145, h: 59, phone: [96, 39.1] },
  { name: 'Sweden Ghana Medical Centre', src: sgmcLogo, w: 60, h: 60, phone: [40, 40] },
  { name: 'LuccaHealth', src: luccaLogo, w: 211, h: 30, phone: [96, 13.6] },
]

/* phoneImage is for photos the mobile design frames differently. */
export const directors = [
  { name: 'Dr Kobby Appiah Sakyi', role: 'President of the AMTC Council', image: kobby },
  { name: 'Mr Emmanuel Frimpong', role: 'Vice-President of the AMTC Council', image: frimpong },
  { name: 'Dr Opoku Ware Ampomah', role: 'Board member of the AMTC Council', image: ampomah },
  { name: 'Mr Charles Antwi (Esq)', role: 'Board member of the AMTC Council' },
  { name: 'Mr Paul Mensah', role: 'Board member of the AMTC Council', image: mensah, phoneImage: mensahPhone },
  { name: 'Hon Thomas Okyere', role: 'Board chairman of the AMTC Council', image: okyere, phoneImage: okyerePhone },
]

export const hospitals = [
  { name: 'Britannia Medical Center', url: 'https://britanniamedical.org', image: britannia },
  { name: 'Lucca Health Center', url: 'https://luccahealth.com', image: lucca },
  { name: 'The Bank Hospital', url: 'https://thebankhospital.com', image: bank },
  { name: 'Jubail Hospital', url: 'https://jubailhospital.com', image: jubail },
  { name: 'FOCOS Orthopaedic Hospital', url: 'https://focoshospital.org', image: focos },
  { name: 'International Maritime Hospital', url: 'https://imah.com.gh', image: imah },
  { name: 'St Michael’s Specialist Hospital', url: 'https://www.smshgh.com', image: stMichaels },
  { name: 'Sweden Ghana Medical Centre', url: 'https://www.sgmccancercentre.com', image: sweden },
  { name: 'University of Ghana Medical Centre', url: 'https://ugmedicalcentre.org', image: ugmc },
  { name: 'Bethel Hospital', url: 'https://www.betheldentalghana.com', image: bethel },
]

/* x, y, w, h are the positions in the 1440 x 927 Figma frame; pin is the pushpin position.
   card is an untilted logo for the card grid on small tablets. */
export const hotels = [
  { name: 'ESP Hotel', src: esp, card: espStraight, x: 96, y: 638, w: 173.4, h: 173.4, pin: [176, 638] },
  { name: 'Labadi Beach Hotel', src: labadi, x: 257, y: 725, w: 238, h: 101, pin: [351, 714] },
  { name: 'Lancaster Accra', src: lancaster, x: 517, y: 725, w: 246, h: 121, pin: [615, 722] },
  { name: 'The Pelican Hotel', src: pelican, card: pelicanStraight, x: 828, y: 476, w: 524.9, h: 249.1, pin: [856, 585] },
  { name: 'Coconut Grove Hotels', src: coconutGrove, x: 768, y: 725, w: 293, h: 121, pin: [890, 709] },
  { name: 'Accra City Hotel', src: accraCity, x: 225, y: 457, w: 228, h: 121, pin: [310, 440] },
  { name: 'Central Hotel', src: central, card: centralStraight, x: 507, y: 559, w: 148.2, h: 148.2, pin: [543, 557] },
  { name: 'Tang Palace Hotel', src: tangPalace, x: 693, y: 498, w: 118, h: 121, pin: [727, 498] },
  { name: 'Villa Monticello', src: villaMonticello, x: 915, y: 430, w: 121, h: 121, pin: [951, 421] },
  { name: 'Fiesta Royale Hotel', src: fiestaRoyale, x: 1137, y: 704, w: 207, h: 121, pin: [1216, 685] },
  { name: "Till's Beach Resort", src: tills, card: tillsStraight, x: 304.8, y: 602.5, w: 166.3, h: 119.1, pin: [366, 602] },
]

export const faqs = [
  {
    question: 'Is AMTC a government regulator?',
    weight: 400,
    answer: "No. AMTC is an industry led council. In Ghana, doctors, nurses, pharmacists and health facilities are licensed by statutory bodies under the Ministry of Health, such as the Medical and Dental Council. Please check a provider's licence before you book.",
  },
  {
    question: 'Does AMTC coordinate healthcare?',
    weight: 500,
    answer: "Yes. AMTC brings hospitals, hotels and travel partners together so visitors can find planned care in Ghana. We don't treat patients ourselves; independent providers make their own clinical decisions.",
  },
  {
    question: 'Can AMTC help in a medical emergency?',
    weight: 500,
    answer: 'No. AMTC supports planned care and cannot respond to emergencies. In an emergency, call 112 or go to the nearest hospital straight away.',
  },
  {
    question: 'Does AMTC guarantee my treatment?',
    weight: 400,
    answer: 'No. AMTC connects you with independent providers. Your treatment, appointment and results are decided by the hospital and its doctors, not by AMTC.',
  },
]
