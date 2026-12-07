export const clinicConfig = {
  doctor: {
    name: 'Dr. Meriam Nasfi Bahri',
    nameAr: 'الدكتورة مريم ناصفي بحري',
    profession: 'Orthodontiste',
    professionAr: 'إخصائية في تقويم الأسنان و الفكين',
    qualification:
      'Graduated from Faculté de Médecine Dentaire de Monastir.',
    qualificationAr: 'متخرجة من كلية طب الأسنان بالمنستير.',
    portrait: 'images/doctor/portrait.jpg',
    portraitAlt:
      'Portrait du Dr. Meriam Nasfi Bahri, orthodontiste à Gabès',
  },
  clinic: {
    name: 'Cabinet d’orthodontie — Gabès',
    address:
      'Immeuble Dar Attabib, Bloc B, 3ème étage, Rue Taieb Mhiri, 6000 Gabès, Tunisie',
    addressAr: 'عمارة دار الطبيب، بلوك B، الطابق الثالث، شارع الطيب مهيري، 6000 قابس، تونس',
    phoneMain: '+216 29 595 314',
    phoneMainHref: 'tel:+21629595314',
    phoneSecondary: '+216 75 220 777',
    phoneSecondaryHref: 'tel:+21675220777',
    whatsappNumber: '21629595314',
    whatsappUrl: 'https://wa.me/21629595314',
    mapsUrl:
      'https://www.google.com/maps/place/cabinet+Dr+meriam+nasfi/@33.8834452,10.106938,627m/data=!3m2!1e3!4b1!4m6!3m5!1s0x12556f001c6c2177:0x137b4adb902abc68!8m2!3d33.8834452!4d10.106938!16s%2Fg%2F11x0hqjzrb',
    mapsEmbed:
      'https://www.google.com/maps?q=33.8834452,10.106938&z=16&output=embed',
  },
  images: {
    reception: 'images/clinic/reception.webp',
    treatmentRoom: 'images/clinic/treatment-room.svg',
    equipment: 'images/clinic/equipment.svg',
    aligners: 'images/treatments/aligners.webp',
    clearAligners: 'images/treatments/clear-aligners.jpg',
    child: 'images/treatments/child.jpg',
    adult: 'images/treatments/adult.jpg',
    invisible: 'images/treatments/invisible.jpg',
    dentofacial: 'images/treatments/dentofacial.jpg',
  },
  results: [
    { before: 'images/results/case1-before.jpg', after: 'images/results/case1-after.jpg' },
    { before: 'images/results/case2-before.jpg', after: 'images/results/case2-after.jpg' },
    { before: 'images/results/case3-before.jpg', after: 'images/results/case3-after.jpg' },
    { before: 'images/results/case4-before.jpg', after: 'images/results/case4-after.jpg' },
    { before: 'images/results/case5-before.jpg', after: 'images/results/case5-after.jpg' },
    { before: 'images/results/case6-before.jpg', after: 'images/results/case6-after.jpg' },
  ],
} as const;
