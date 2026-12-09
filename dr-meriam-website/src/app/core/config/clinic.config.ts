/**
 * Single source of truth for clinic facts and media paths.
 * Text that changes with the language uses `{ fr, ar, en? }` (see LanguageService.pick);
 * longer UI copy lives in public/i18n/*.json.
 */
export const clinicConfig = {
  doctor: {
    name: { fr: 'Dr. Meriam Nasfi Bahri', ar: 'الدكتورة مريم ناصفي بحري' },
    profession: {
      fr: 'Orthodontiste',
      en: 'Orthodontist',
      ar: 'أخصائية في تقويم الأسنان والفكين',
    },
    qualification: {
      fr: 'Diplômée de la Faculté de Médecine Dentaire de Monastir.',
      en: 'Graduated from the Faculty of Dental Medicine of Monastir.',
      ar: 'متخرجة من كلية طب الأسنان بالمنستير.',
    },
  },
  clinic: {
    address: {
      fr: 'Immeuble Dar Attabib, Bloc B, 3ème étage, Rue Taieb Mhiri, 6000 Gabès, Tunisie',
      en: 'Dar Attabib Building, Block B, 3rd floor, Rue Taieb Mhiri, 6000 Gabès, Tunisia',
      ar: 'عمارة دار الطبيب، بلوك B، الطابق الثالث، شارع الطيب مهيري، 6000 قابس، تونس',
    },
    city: { fr: 'Gabès, Tunisie', en: 'Gabès, Tunisia', ar: 'قابس، تونس' },
    phoneMain: '+216 29 595 314',
    phoneMainHref: 'tel:+21629595314',
    phoneSecondary: '+216 75 220 777',
    phoneSecondaryHref: 'tel:+21675220777',
    whatsappUrl: 'https://wa.me/21629595314',
    mapsUrl:
      'https://www.google.com/maps/place/cabinet+Dr+meriam+nasfi/@33.8834452,10.106938,627m/data=!3m2!1e3!4b1!4m6!3m5!1s0x12556f001c6c2177:0x137b4adb902abc68!8m2!3d33.8834452!4d10.106938!16s%2Fg%2F11x0hqjzrb',
    mapsEmbed: 'https://www.google.com/maps?q=33.8834452,10.106938&z=16&output=embed',
  },
  images: {
    reception: 'images/clinic/reception.webp',
    clearAligners: 'images/treatments/clear-aligners.jpg',
    child: 'images/treatments/child.jpg',
    adult: 'images/treatments/adult.jpg',
    invisible: 'images/treatments/invisible.jpg',
    dentofacial: 'images/treatments/dentofacial.jpg',
  },
  /**
   * Cabinet page photos, in the same order as `gallery.items` (alt + caption) in i18n.
   * `null` = an empty slot ready for a new photo: put the file in public/images/clinic/,
   * write its path here, and update that slot's alt + caption in the three i18n files.
   * Empty slots show a dashed frame during development (ng serve) and are hidden in
   * production builds. 3, 6 or 9 photos fill the grid without gaps.
   */
  gallery: [
    'images/clinic/reception.webp', // 1 — treatment room (large tile)
    'images/clinic/doctor-portrait.jpg', // 2 — waiting room
    'images/clinic/aligners.webp', // 3 — reception desk
    null, // 4
    null, // 5
    null, // 6
    null, // 7
    null, // 8 — large tile
    null, // 9
  ],
  results: [
    { before: 'images/results/case1-before.jpg', after: 'images/results/case1-after.jpg' },
    { before: 'images/results/case2-before.jpg', after: 'images/results/case2-after.jpg' },
    { before: 'images/results/case3-before.jpg', after: 'images/results/case3-after.jpg' },
    { before: 'images/results/case4-before.jpg', after: 'images/results/case4-after.jpg' },
    { before: 'images/results/case5-before.jpg', after: 'images/results/case5-after.jpg' },
    { before: 'images/results/case6-before.jpg', after: 'images/results/case6-after.jpg' },
  ],
} as const;
