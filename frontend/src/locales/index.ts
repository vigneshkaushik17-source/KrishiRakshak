import { en } from './en';
import { kn } from './kn';
import { hi } from './hi';

export type Language = 'en' | 'kn' | 'hi';

export const TRANSLATIONS: Record<Language, Record<string, string>> = {
  en,
  kn,
  hi
};

// Weather conditions translations
export const WEATHER_CONDITIONS: Record<Language, Record<string, string>> = {
  en: {
    'Clear Sky': 'Clear Sky',
    'Mainly Clear': 'Mainly Clear',
    'Partly Cloudy': 'Partly Cloudy',
    'Overcast': 'Overcast',
    'Foggy': 'Foggy',
    'Depositing Rime Fog': 'Depositing Rime Fog',
    'Light Drizzle': 'Light Drizzle',
    'Moderate Drizzle': 'Moderate Drizzle',
    'Dense Drizzle': 'Dense Drizzle',
    'Slight Rain': 'Slight Rain',
    'Moderate Rain': 'Moderate Rain',
    'Heavy Rain': 'Heavy Rain',
    'Slight Rain Showers': 'Slight Rain Showers',
    'Moderate Showers': 'Moderate Showers',
    'Violent Showers': 'Violent Showers',
    'Thunderstorm': 'Thunderstorm',
    'Thunderstorm with Slight Hail': 'Thunderstorm with Hail'
  },
  kn: {
    'Clear Sky': 'ಸ್ವಚ್ಛ ಆಕಾಶ',
    'Mainly Clear': 'ಹೆಚ್ಚಾಗಿ ಸ್ವಚ್ಛ ಆಕಾಶ',
    'Partly Cloudy': 'ಭಾಗಶಃ ಮೋಡ ಕವಿದ ವಾತಾವರಣ',
    'Overcast': 'ದಟ್ಟ ಮೋಡ ಕವಿದ ವಾತಾವರಣ',
    'Foggy': 'ಮಂಜು ಮುಸುಕಿದ ವಾತಾವರಣ',
    'Depositing Rime Fog': 'ದಟ್ಟ ಹಿಮಮಂಜು',
    'Light Drizzle': 'ಹಗುರ ತುಂತುರು ಮಳೆ',
    'Moderate Drizzle': 'ಮಧ್ಯಮ ತುಂತುರು ಮಳೆ',
    'Dense Drizzle': 'ದಟ್ಟ ತುಂತುರು ಮಳೆ',
    'Slight Rain': 'ಸಾಧಾರಣ ಮಳೆ',
    'Moderate Rain': 'ಮಧ್ಯಮ ಮಳೆ',
    'Heavy Rain': 'ಭಾರಿ ಮಳೆ',
    'Slight Rain Showers': 'ಹಗುರ ಮಳೆಯ ಸಿಂಚನ',
    'Moderate Showers': 'ಮಧ್ಯಮ ಮಳೆಯ ಸಿಂಚನ',
    'Violent Showers': 'ತೀವ್ರ ಮಳೆಯ ಅಬ್ಬರ',
    'Thunderstorm': 'ಗುಡುಗು ಸಹಿತ ಮಳೆ',
    'Thunderstorm with Slight Hail': 'ಆಲಿಕಲ್ಲು ಸಹಿತ ಗುಡುಗು ಮಳೆ'
  },
  hi: {
    'Clear Sky': 'साफ आसमान',
    'Mainly Clear': 'मुख्यतः साफ आसमान',
    'Partly Cloudy': 'आंशिक रूप से बादल',
    'Overcast': 'घने बादल',
    'Foggy': 'कोहरा',
    'Depositing Rime Fog': 'घना पाला कोहरा',
    'Light Drizzle': 'हल्की बूंदाबांदी',
    'Moderate Drizzle': 'मध्यम बूंदाबांदी',
    'Dense Drizzle': 'घनी बूंदाबांदी',
    'Slight Rain': 'हल्की बारिश',
    'Moderate Rain': 'मध्यम बारिश',
    'Heavy Rain': 'भारी बारिश',
    'Slight Rain Showers': 'हल्की बौछारें',
    'Moderate Showers': 'मध्यम बौछारें',
    'Violent Showers': 'तेज मूसलाधार बौछारें',
    'Thunderstorm': 'आंधी-तूफान के साथ बारिश',
    'Thunderstorm with Slight Hail': 'ओलावृष्टि के साथ तूफान'
  }
};

// Crop names translations
export const CROP_NAMES: Record<Language, Record<string, string>> = {
  en: {
    'Tomato': 'Tomato',
    'Rice': 'Rice / Paddy',
    'Paddy': 'Paddy',
    'Cotton': 'Cotton',
    'Chilli': 'Chilli',
    'Potato': 'Potato',
    'Wheat': 'Wheat',
    'Sugarcane': 'Sugarcane',
    'Ragi': 'Ragi (Finger Millet)',
    'Maize': 'Maize',
    'Soybean': 'Soybean',
    'Groundnut': 'Groundnut',
    'Apple': 'Apple',
    'Grapes': 'Grapes',
    'Mango': 'Mango',
    'Okra': 'Okra / Bhendi',
    'Cabbage': 'Cabbage',
    'Brinjal': 'Brinjal / Eggplant',
    'Mustard': 'Mustard',
    'Gram': 'Bengal Gram / Chickpea'
  },
  kn: {
    'Tomato': 'ಟೊಮ್ಯಾಟೊ',
    'Rice': 'ಭತ್ತ / ಅಕ್ಕಿ',
    'Paddy': 'ಭತ್ತ',
    'Cotton': 'ಹತ್ತಿ',
    'Chilli': 'ಮೆಣಸಿನಕಾಯಿ',
    'Potato': 'ಆಲೂಗಡ್ಡೆ',
    'Wheat': 'ಗೋಧಿ',
    'Sugarcane': 'ಕಬ್ಬು',
    'Ragi': 'ರಾಗಿ',
    'Maize': 'ಮೆಕ್ಕೆಜೋಳ',
    'Soybean': 'ಸೋಯಾಬೀನ್',
    'Groundnut': 'ಕಡಲೆಕಾಯಿ',
    'Apple': 'ಸೇಬು',
    'Grapes': 'ದ್ರಾಕ್ಷಿ',
    'Mango': 'ಮಾವಿನಕಾಯಿ / ಮಾವು',
    'Okra': 'ಬೆಂಡೆಕಾಯಿ',
    'Cabbage': 'ಎಲೆಕೋಸು',
    'Brinjal': 'ಬದನೆಕಾಯಿ',
    'Mustard': 'ಸಾಸಿವೆ',
    'Gram': 'ಕಡಲೆ'
  },
  hi: {
    'Tomato': 'टमाटर',
    'Rice': 'चावल / धान',
    'Paddy': 'धान',
    'Cotton': 'कपास',
    'Chilli': 'मिर्च',
    'Potato': 'आलू',
    'Wheat': 'गेहूं',
    'Sugarcane': 'गन्ना',
    'Ragi': 'रागी (मडुआ)',
    'Maize': 'मक्का',
    'Soybean': 'सोयाबीन',
    'Groundnut': 'मूंगफली',
    'Apple': 'सेब',
    'Grapes': 'अंगूर',
    'Mango': 'आम',
    'Okra': 'भिंडी',
    'Cabbage': 'पत्तागोभी',
    'Brinjal': 'बैंगन',
    'Mustard': 'सरसों',
    'Gram': 'चना'
  }
};

// Activity types
export const ACTIVITY_TYPES: Record<Language, Record<string, string>> = {
  en: {
    'Spraying': 'Spraying',
    'Organic Treatment': 'Organic Treatment',
    'Fertilizer': 'Fertilizer Application',
    'Irrigation': 'Irrigation',
    'Weeding': 'Weeding',
    'Pruning': 'Pruning',
    'Harvesting': 'Harvesting'
  },
  kn: {
    'Spraying': 'ಔಷಧಿ ಸಿಂಪಡಣೆ',
    'Organic Treatment': 'ಸಾವಯವ ಜೈವಿಕ ಚಿಕಿತ್ಸೆ',
    'Fertilizer': 'ಗೊಬ್ಬರ / ಪೋಷಕಾಂಶ ನೀಡುವುದು',
    'Irrigation': 'ನೀರಾವರಿ',
    'Weeding': 'ಕಳೆ ಕೀಳುವುದು',
    'Pruning': 'ಕತ್ತರಿಸುವುದು (Pruning)',
    'Harvesting': 'ಕೊಯ್ಲು'
  },
  hi: {
    'Spraying': 'दवा का छिड़काव',
    'Organic Treatment': 'जैविक उपचार',
    'Fertilizer': 'उर्वरक / खाद देना',
    'Irrigation': 'सिंचाई',
    'Weeding': 'निराई-गुड़ाई',
    'Pruning': 'कटाई-छंटाई',
    'Harvesting': 'फसल की कटाई'
  }
};

// States
export const STATE_NAMES: Record<Language, Record<string, string>> = {
  en: {
    'Karnataka': 'Karnataka',
    'Maharashtra': 'Maharashtra',
    'Punjab': 'Punjab',
    'Uttar Pradesh': 'Uttar Pradesh',
    'Andhra Pradesh': 'Andhra Pradesh',
    'Rajasthan': 'Rajasthan',
    'Gujarat': 'Gujarat',
    'Madhya Pradesh': 'Madhya Pradesh',
    'Tamil Nadu': 'Tamil Nadu',
    'Telangana': 'Telangana',
    'Bihar': 'Bihar',
    'West Bengal': 'West Bengal'
  },
  kn: {
    'Karnataka': 'ಕರ್ನಾಟಕ',
    'Maharashtra': 'ಮಹಾರಾಷ್ಟ್ರ',
    'Punjab': 'ಪಂಜಾಬ್',
    'Uttar Pradesh': 'ಉತ್ತರ ಪ್ರದೇಶ',
    'Andhra Pradesh': 'ಆಂಧ್ರಪ್ರದೇಶ',
    'Rajasthan': 'ರಾಜಸ್ಥಾನ',
    'Gujarat': 'ಗುಜರಾತ್',
    'Madhya Pradesh': 'ಮಧ್ಯಪ್ರದೇಶ',
    'Tamil Nadu': 'ತಮಿಳುನಾಡು',
    'Telangana': 'ತೆಲಂಗಾಣ',
    'Bihar': 'ಬಿಹಾರ',
    'West Bengal': 'ಪಶ್ಚಿಮ ಬಂಗಾಳ'
  },
  hi: {
    'Karnataka': 'कर्नाटक',
    'Maharashtra': 'महाराष्ट्र',
    'Punjab': 'पंजाब',
    'Uttar Pradesh': 'उत्तर प्रदेश',
    'Andhra Pradesh': 'आंध्र प्रदेश',
    'Rajasthan': 'राजस्थान',
    'Gujarat': 'गुजरात',
    'Madhya Pradesh': 'मध्य प्रदेश',
    'Tamil Nadu': 'तमिलनाडु',
    'Telangana': 'तेलंगाना',
    'Bihar': 'बिहार',
    'West Bengal': 'पश्चिम बंगाल'
  }
};
