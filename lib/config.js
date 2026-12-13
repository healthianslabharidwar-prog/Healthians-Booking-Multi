// यहीं से लैब का नंबर और टेस्ट लिस्ट बदलें / Edit lab number and test list here
export const WHATSAPP_NUMBER = "919520169009"; // देश कोड 91 के साथ, बिना + के
export const AI_NUMBER_DISPLAY = "95201 69009"; // 24x7 AI Health Assistant (WhatsApp)
export const LAB_NAME = "Healthians Lab Haridwar";

// price: 0 = रेट नहीं दिखेगा। असली रेट रुपये में भरें, जैसे price: 350
// नई भाषा में टेस्ट का नाम जोड़ने के लिए हर टेस्ट में उस भाषा का कोड जोड़ें (जैसे pa: "...")
export const TESTS = [
  { id: "cbc", type: "test", price: 0, hi: "CBC (कम्प्लीट ब्लड काउंट)", en: "CBC (Complete Blood Count)" },
  { id: "hba1c", type: "test", price: 0, hi: "HbA1c (3 महीने की शुगर)", en: "HbA1c (3-month sugar)" },
  { id: "fbs", type: "test", price: 0, hi: "ब्लड शुगर (फास्टिंग)", en: "Blood Sugar (Fasting)" },
  { id: "ppbs", type: "test", price: 0, hi: "ब्लड शुगर (खाने के बाद)", en: "Blood Sugar (Post-meal)" },
  { id: "lipid", type: "test", price: 0, hi: "लिपिड प्रोफाइल (कोलेस्ट्रॉल)", en: "Lipid Profile (Cholesterol)" },
  { id: "lft", type: "test", price: 0, hi: "LFT (लिवर फंक्शन)", en: "LFT (Liver Function)" },
  { id: "kft", type: "test", price: 0, hi: "KFT (किडनी फंक्शन)", en: "KFT (Kidney Function)" },
  { id: "thyroid", type: "test", price: 0, hi: "थायरॉइड प्रोफाइल (T3, T4, TSH)", en: "Thyroid Profile (T3, T4, TSH)" },
  { id: "vitd", type: "test", price: 0, hi: "विटामिन D", en: "Vitamin D" },
  { id: "vitb12", type: "test", price: 0, hi: "विटामिन B12", en: "Vitamin B12" },
  { id: "iron", type: "test", price: 0, hi: "आयरन स्टडीज़", en: "Iron Studies" },
  { id: "uric", type: "test", price: 0, hi: "यूरिक एसिड", en: "Uric Acid" },
  { id: "dengue", type: "test", price: 0, hi: "डेंगू (NS1/IgM)", en: "Dengue (NS1/IgM)" },
  { id: "malaria", type: "test", price: 0, hi: "मलेरिया", en: "Malaria" },
  { id: "typhoid", type: "test", price: 0, hi: "टाइफाइड (विडाल)", en: "Typhoid (Widal)" },
  { id: "urine", type: "test", price: 0, hi: "यूरिन रूटीन", en: "Urine Routine" },
  { id: "pkg-basic", type: "package", price: 0, hi: "बेसिक हेल्थ चेकअप पैकेज", en: "Basic Health Checkup Package" },
  { id: "pkg-full", type: "package", price: 0, hi: "फुल बॉडी चेकअप पैकेज", en: "Full Body Checkup Package" },
  { id: "pkg-diabetes", type: "package", price: 0, hi: "डायबिटीज़ केयर पैकेज", en: "Diabetes Care Package" },
  { id: "pkg-heart", type: "package", price: 0, hi: "हार्ट हेल्थ पैकेज", en: "Heart Health Package" },
  { id: "pkg-women", type: "package", price: 0, hi: "वीमेन हेल्थ पैकेज", en: "Women's Health Package" },
  { id: "pkg-senior", type: "package", price: 0, hi: "सीनियर सिटीज़न पैकेज", en: "Senior Citizen Package" },
];
