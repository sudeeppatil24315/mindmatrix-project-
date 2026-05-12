export const translations = {
  wiki: { en: 'Wiki', kn: 'ವಿಕಿ' },
  alerts: { en: 'Alerts', kn: 'ಎಚ್ಚರಿಕೆ' },
  report: { en: 'Report', kn: 'ವರದಿ' },
  safety: { en: 'Safety', kn: 'ಸುರಕ್ಷತೆ' },
  sounds: { en: 'Sounds', kn: 'ಶಬ್ದಗಳು' },
  search: { en: 'Search species...', kn: 'ಪ್ರಭೇದಗಳನ್ನು ಹುಡುಕಿ...' },
  filter: { en: 'Filter', kn: 'ಫಿಲ್ಟರ್' },
  allStatuses: { en: 'All Statuses', kn: 'ಎಲ್ಲಾ ಸ್ಥಿತಿಗಳು' },
  allDiets: { en: 'All Diets', kn: 'ಎಲ್ಲಾ ಆಹಾರಗಳು' },
  statusEndangered: { en: 'Endangered', kn: 'ಅಳಿವಿನಂಚಿನಲ್ಲಿರುವ' },
  statusVulnerable: { en: 'Vulnerable', kn: 'ದುರ್ಬಲ' },
  statusLeastConcern: { en: 'Least Concern', kn: 'ಕಡಿಮೆ ಕಾಳಜಿ' },
  statusNearThreatened: { en: 'Near Threatened', kn: 'ಬೆದರಿಕೆಯ ಸಮೀಪ' },
  carnivore: { en: 'Carnivore', kn: 'ಮಾಂಸಾಹಾರಿ' },
  herbivore: { en: 'Herbivore', kn: 'ಸಸ್ಯಾಹಾರಿ' },
  omnivore: { en: 'Omnivore', kn: 'ಮಿಶ್ರಾಹಾರಿ' },
  weight: { en: 'Weight', kn: 'ತೂಕ' },
  length: { en: 'Length', kn: 'ಉದ್ದ' },
  diet: { en: 'Diet', kn: 'ಆಹಾರ' },
  habitat: { en: 'Habitat', kn: 'ಆವಾಸಸ್ಥಾನ' },
  characteristics: { en: 'Key Characteristics', kn: 'ಪ್ರಮುಖ ಲಕ್ಷಣಗಳು' },
  vanyaSays: { en: 'Vanya Says...', kn: 'ವನ್ಯಾ ಹೇಳುತ್ತಾಳೆ...' },
  conservation: { en: 'Conservation Status', kn: 'ರಕ್ಷಣಾ ಸ್ಥಿತಿ' },
  conservationDesc: { en: 'Populations are closely monitored. Community alerts are vital for tracking wildlife movements.', kn: 'ಜನಸಂಖ್ಯೆಯನ್ನು ನಿಕಟವಾಗಿ ವೀಕ್ಷಿಸಲಾಗುತ್ತಿದೆ. ವನ್ಯಜೀವಿ ಚಲನೆಯನ್ನು ಪತ್ತೆಹಚ್ಚಲು ಸಮುದಾಯದ ಎಚ್ಚರಿಕೆಗಳು ಅತ್ಯಗತ್ಯ.' },
  reportSighting: { en: 'REPORT SIGHTING', kn: 'ವೀಕ್ಷಣೆ ವರದಿ ಮಾಡಿ' },
  related: { en: 'Related', kn: 'ಸಂಬಂಧಿತ' },
  prideOfKarnataka: { en: "Pride of Karnataka's Wild", kn: "ಕರ್ನಾಟಕದ ವನ್ಯಜೀವಿ ಹೆಮ್ಮೆ" },
  langToggle: { en: 'ಕನ್ನಡ', kn: 'EN' },
  noResults: { en: 'No matching species found.', kn: 'ಯಾವುದೇ ಪ್ರಭೇದಗಳು ಕಂಡುಬಂದಿಲ್ಲ.' }
};

export type TranslationKey = keyof typeof translations;

export const t = (key: TranslationKey, lang: 'en' | 'kn'): string => {
  return translations[key]?.[lang] || key;
};
