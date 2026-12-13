// Company details exactly as published on trafolink.pk
export const company = {
  name: 'Trafo Link (Pvt) Ltd',
  tagline: 'Committed to Engineering Excellence',
  email: 'info@trafolink.pk',
  phones: ['+92 341 4022260', '+92 321 4002734'],
  pakistanAddress: 'Kahna Kacha Rd, Industrial Area Lahore',
  omanAddress: 'Al jifnain industry Area, Muscat, P.O box 2377- PC 130, Sultanate of Oman',
  omanPhone: '+96 895 591215',
  website: 'https://www.trafolink.pk',
  profilePdf: 'https://www.trafolink.pk/img/Trafo-Link-Profile.pdf',
  footerText:
    'Trafo Link (Pvt) Limited was established in 2003 with the objective to manufacture distribution transformers (Pole-Mounted & Pad-Mounted) and power transformers to fulfill requirements of the local market i.e, AJK & private sector.',
  groupOfCompanies: ['Trafo Link Pvt Ltd', 'Spleen Manufacturing Pvt Ltd', 'Gulf Transformers LLC'],
  // The social buttons on the website have empty links. Paste the real page URLs here
  // and the buttons in the app will open them.
  social: {
    facebook: '',
    twitter: '',
    linkedin: '',
    youtube: '',
  },
};

export const telUrl = (phone: string) => 'tel:' + phone.replace(/[^+\d]/g, '');

export const aboutParagraphs = [
  'Trafo Link (Pvt) Limited was established in 2003 with the objective to manufacture distribution transformers (Pole-Mounted & Pad-Mounted) and power transformers to fulfill requirement of the local market i.e, AJK & private sector.',
  'Presently, we are manufacturing 5KVA to 8000 KVA transformers for Area Electricity Boards, private sector. Furnace Transformers for Steel Mills Industry as well as purpose designed transformers for specific application. Our in house design capabilities an extensive. Our transformers are designed by a team of highly qualified engineers. The manufacturing process is supervised by experienced engineers and strict quality control is maintained at all stages. Tests according to relevant standards are carried out before dispatch ISO certification is ongoing at this time.',
];

export const aboutPageParagraphs = [
  'Trafolink (Pvt) Limited was established in 2003 with the objective to manufacture distribution transformers (Pole-Mounted & Pad-Mounted) and power transformers to fulfill requirement of the local market i.e, AJK & private sector.',
  'Presently, we are manufacturing 5KVA to 8000 KVA transformers for Area Electricity Boards, private sector. Furnace Transformers for Steel Mills Industry as well as purpose designed transformers for specific application. Our in house design capabilities an extensive.',
  'Our transformers are designed by a team of highly qualified engineers. The manufacturing process is supervised by experienced engineers and strict quality control is maintained at all stages. Tests according to relevant standards are carried out before dispatch ISO certification is ongoing at this time.',
];
