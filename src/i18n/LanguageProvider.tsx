import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Language = "en" | "hi";
const LANGUAGE_KEY = "forgeline-language";

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

const translations: Record<string, string> = {
  "Dashboard": "डैशबोर्ड",
  "Fabrication OS": "फैब्रिकेशन OS",
  "Workshop overview": "वर्कशॉप अवलोकन",
  "Metal Calculators": "मेटल कैलकुलेटर",
  "Weight & cost tools": "वज़न और लागत टूल",
  "Cutting List": "कटिंग लिस्ट",
  "BOM & production": "BOM और उत्पादन",
  "Material Stock": "मटेरियल स्टॉक",
  "Balances & movement": "बैलेंस और मूवमेंट",
  "Quotations": "कोटेशन",
  "Customer pricing": "ग्राहक मूल्य निर्धारण",
  "Reports": "रिपोर्ट",
  "Insights & exports": "इनसाइट्स और एक्सपोर्ट",
  "Purchases": "खरीद",
  "Incoming material": "आने वाली सामग्री",
  "Sales": "बिक्री",
  "Outgoing material": "जाने वाली सामग्री",
  "Costing": "कॉस्टिंग",
  "Commercial totals": "व्यावसायिक कुल",
  "Reference Tables": "रेफरेंस टेबल",
  "Density & presets": "घनत्व और प्रीसेट",
  "Settings": "सेटिंग्स",
  "Workspace controls": "वर्कस्पेस नियंत्रण",
  "Workspace": "वर्कस्पेस",
  "Operations": "ऑपरेशंस",
  "Local workspace": "लोकल वर्कस्पेस",
  "Private by design. Records stay on this device.": "प्राइवेसी के लिए बनाया गया। रिकॉर्ड इसी डिवाइस पर रहते हैं।",
  "Search workspace": "वर्कस्पेस खोजें",
  "View history": "इतिहास देखें",
  "Open settings": "सेटिंग्स खोलें",
  "New calculation": "नई गणना",
  "Good morning, fabrication team.": "सुप्रभात, फैब्रिकेशन टीम।",
  "Your material intelligence, calculation tools, and job costing are ready in one precise workspace.": "आपकी सामग्री जानकारी, गणना टूल और जॉब कॉस्टिंग एक सटीक वर्कस्पेस में तैयार हैं।",
  "Local workspace online": "लोकल वर्कस्पेस ऑनलाइन",
  "Illustrative demo data": "उदाहरण डेमो डेटा",
  "Total stock": "कुल स्टॉक",
  "Total weight": "कुल वज़न",
  "Purchase value": "खरीद मूल्य",
  "Material used": "उपयोग की गई सामग्री",
  "identities": "आइडेंटिटी",
  "kg on hand": "किलो उपलब्ध",
  "inventory value": "इन्वेंटरी मूल्य",
  "kg dispatched": "किलो जारी",
  "Stock movement": "स्टॉक मूवमेंट",
  "Received versus material used over the last seven days.": "पिछले सात दिनों में प्राप्त और उपयोग की गई सामग्री।",
  "LIVE DATA": "लाइव डेटा",
  "Received": "प्राप्त",
  "Used / scrap": "उपयोग / स्क्रैप",
  "Material health": "मटेरियल स्थिति",
  "Exact identities with attention flags.": "ध्यान देने योग्य सटीक आइटम।",
  "Low": "कम",
  "Review stock balances": "स्टॉक बैलेंस देखें",
  "All material thresholds are healthy.": "सभी मटेरियल थ्रेशोल्ड ठीक हैं।",
  "New alerts will surface here automatically.": "नए अलर्ट यहां अपने आप दिखेंगे।",
  "QUICK ACTIONS": "त्वरित कार्य",
  "Move from idea to shop floor": "आइडिया से शॉप फ्लोर तक",
  "Weight calculator": "वज़न कैलकुलेटर",
  "Sections & mass": "सेक्शन और मास",
  "Cutting list": "कटिंग लिस्ट",
  "Build a BOM": "BOM बनाएं",
  "Stock in / out": "स्टॉक इन / आउट",
  "Track material": "मटेरियल ट्रैक करें",
  "Cost calculator": "कॉस्ट कैलकुलेटर",
  "Price a job": "जॉब की कीमत",
  "New quotation": "नया कोटेशन",
  "WORK LOG": "वर्क लॉग",
  "Recent calculations": "हाल की गणनाएं",
  "Saved work from this browser": "इस ब्राउज़र में सेव किया गया कार्य",
  "View all": "सभी देखें",
  "ACTIVITY": "गतिविधि",
  "Latest movement": "नवीनतम मूवमेंट",
  "FREQUENT SECTIONS": "अक्सर उपयोग किए गए सेक्शन",
  "Jump into a familiar profile": "परिचित प्रोफाइल चुनें",
  "PRECISION ENGINEERING": "सटीक इंजीनियरिंग",
  "Metal weight calculators": "मेटल वज़न कैलकुलेटर",
  "Enter measured dimensions and receive a transparent, geometry-based estimate. Every value stays live as you work.": "मापे गए आयाम दर्ज करें और पारदर्शी, ज्योमेट्री-आधारित अनुमान पाएं। काम करते समय हर मान लाइव रहता है।",
  "Choose a section": "सेक्शन चुनें",
  "Search profiles": "प्रोफाइल खोजें",
  "THEORETICAL BY GEOMETRY": "ज्योमेट्री से सैद्धांतिक",
  "Section dimensions": "सेक्शन आयाम",
  "Use measured outside dimensions and wall thickness where applicable.": "जहां लागू हो, बाहरी आयाम और वॉल थिकनेस का माप उपयोग करें।",
  "Production details": "उत्पादन विवरण",
  "Length and quantity drive the piece and total weight.": "लंबाई और मात्रा पीस तथा कुल वज़न तय करते हैं।",
  "Actual total weight": "वास्तविक कुल वज़न",
  "Optional": "वैकल्पिक",
  "Material and costing": "मटेरियल और कॉस्टिंग",
  "Presets are editable so your shop data stays in control.": "प्रीसेट संपादन योग्य हैं ताकि आपका शॉप डेटा आपके नियंत्रण में रहे।",
  "Material preset": "मटेरियल प्रीसेट",
  "Density": "घनत्व",
  "Material grade": "मटेरियल ग्रेड",
  "Rate per kg": "प्रति किलो दर",
  "Rate per piece": "प्रति पीस दर",
  "Cost basis": "लागत आधार",
  "Save calculation": "गणना सेव करें",
  "Saved locally": "लोकल सेव हुआ",
  "Use in BOM": "BOM में उपयोग करें",
  "Reset": "रीसेट",
  "Live result": "लाइव परिणाम",
  "Material estimate": "मटेरियल अनुमान",
  "Cross-section": "क्रॉस-सेक्शन",
  "Weight / metre": "वज़न / मीटर",
  "Weight / piece": "वज़न / पीस",
  "ACTUAL MEASURED": "वास्तविक माप",
  "Formula & explanation": "फॉर्मूला और विवरण",
  "Estimated cost": "अनुमानित लागत",
  "UTILITY": "यूटिलिटी",
  "Unit converter": "यूनिट कन्वर्टर",
  "Convert before you calculate or issue a quote.": "गणना या कोटेशन से पहले यूनिट बदलें।",
  "Value": "मान",
  "From": "से",
  "To": "तक",
  "Category": "श्रेणी",
  "Length": "लंबाई",
  "Mass": "मास",
  "Copy": "कॉपी",
  "Copied": "कॉपी हुआ",
  "Converted result": "परिवर्तित परिणाम",
  "WORKSPACE CONTROL": "वर्कस्पेस नियंत्रण",
  "Tune material defaults and protect your local records. Data remains on this browser/device only.": "मटेरियल डिफॉल्ट सेट करें और लोकल रिकॉर्ड सुरक्षित रखें। डेटा केवल इसी ब्राउज़र/डिवाइस पर रहता है।",
  "About Developer": "डेवलपर के बारे में",
  "MOBILE ACCESS": "मोबाइल एक्सेस",
  "PWA ACCESS": "PWA एक्सेस",
  "Install FabriMate Circle": "FabriMate Circle इंस्टॉल करें",
  "Use the QR code to open the installable app on a phone or tablet. Replace the preview URL with your public HTTPS URL before sharing it.": "फोन या टैबलेट पर इंस्टॉल होने वाला ऐप खोलने के लिए QR कोड उपयोग करें। साझा करने से पहले प्रीव्यू URL को अपने सार्वजनिक HTTPS URL से बदलें।",
  "App access URL": "ऐप एक्सेस URL",
  "Use the public HTTPS address where FabriMate Circle will be hosted. The link is saved only in this browser.": "वह सार्वजनिक HTTPS पता उपयोग करें जहां FabriMate Circle होस्ट होगा। लिंक केवल इसी ब्राउज़र में सेव होता है।",
  "Install app": "ऐप इंस्टॉल करें",
  "App installed": "ऐप इंस्टॉल है",
  "Open app": "ऐप खोलें",
  "FabriMate Circle is running as an installed app.": "FabriMate Circle इंस्टॉल किए गए ऐप के रूप में चल रहा है।",
  "This browser can install FabriMate Circle now.": "यह ब्राउज़र अभी FabriMate Circle इंस्टॉल कर सकता है।",
  "If Install app is unavailable, use your browser menu and choose Add to home screen.": "यदि ऐप इंस्टॉल विकल्प उपलब्ध नहीं है, तो ब्राउज़र मेन्यू में जाकर होम स्क्रीन पर जोड़ें।",
  "QR code for the FabriMate Circle app": "FabriMate Circle ऐप के लिए QR कोड",
  "Enter a valid app URL to generate the QR code.": "QR कोड बनाने के लिए मान्य ऐप URL दर्ज करें।",
  "Scan to download the APK": "APK डाउनलोड करने के लिए स्कैन करें",
  "Add the hosted FabriMate Circle APK link to create a scannable download QR code for phones and tablets.": "फोन और टैबलेट के लिए स्कैन करने योग्य डाउनलोड QR कोड बनाने हेतु होस्ट किया गया FabriMate Circle APK लिंक जोड़ें।",
  "APK download URL": "APK डाउनलोड URL",
  "Use a public HTTPS link to the APK file or its download page. The link is saved only in this browser.": "APK फ़ाइल या उसके डाउनलोड पेज का सार्वजनिक HTTPS लिंक उपयोग करें। लिंक केवल इसी ब्राउज़र में सेव होता है।",
  "Download APK": "APK डाउनलोड करें",
  "Open link": "लिंक खोलें",
  "Enter a valid APK URL to generate the QR code.": "QR कोड बनाने के लिए मान्य APK URL दर्ज करें।",
  "QR code for the FabriMate Circle APK download": "FabriMate Circle APK डाउनलोड के लिए QR कोड",
  "ABOUT DEVELOPER": "डेवलपर के बारे में",
  "Contact developer": "डेवलपर से संपर्क करें",
  "Copy email": "ईमेल कॉपी करें",
  "Developer profile settings": "डेवलपर प्रोफाइल सेटिंग्स",
  "Developer name": "डेवलपर का नाम",
  "Developer email": "डेवलपर ईमेल",
  "Profile image URL": "प्रोफाइल इमेज URL",
  "optional HTTPS URL": "वैकल्पिक HTTPS URL",
  "ABOUT THIS APP": "ऐप के बारे में",
  "A focused toolkit for fabrication teams.": "फैब्रिकेशन टीमों के लिए एक केंद्रित टूलकिट।",
  "FabriMate Circle brings together dependable metal weight calculations, fabrication planning, material management, and job costing in one local-first workspace.": "FabriMate Circle भरोसेमंद मेटल वज़न गणना, फैब्रिकेशन प्लानिंग, मटेरियल मैनेजमेंट और जॉब कॉस्टिंग को एक लोकल-फर्स्ट वर्कस्पेस में जोड़ता है।",
  "Workshop details": "वर्कशॉप विवरण",
  "Defaults & thresholds": "डिफॉल्ट और थ्रेशोल्ड",
  "Material density presets": "मटेरियल घनत्व प्रीसेट",
  "User section presets": "यूज़र सेक्शन प्रीसेट",
  "Local data safety": "लोकल डेटा सुरक्षा",
  "Export all data": "सारा डेटा एक्सपोर्ट करें",
  "Import data": "डेटा इम्पोर्ट करें",
  "Load sample data": "सैंपल डेटा लोड करें",
  "Reset all data": "सारा डेटा रीसेट करें",
  "What is stored here?": "यहां क्या सेव है?",
  "Developed by": "डेवलपर",
  "Local-first fabrication tools": "लोकल-फर्स्ट फैब्रिकेशन टूल्स",
  "PRODUCTION PLANNING": "उत्पादन योजना",
  "Cutting lists & BOM": "कटिंग लिस्ट और BOM",
  "Build a reusable material list, then see length, theoretical weight, wastage, and pricing together.": "दोबारा उपयोग योग्य मटेरियल लिस्ट बनाएं और लंबाई, सैद्धांतिक वज़न, वेस्टेज और कीमत साथ देखें।",
  "New BOM": "नया BOM",
  "Save BOM": "BOM सेव करें",
  "Saved projects": "सेव किए गए प्रोजेक्ट",
  "Search BOMs": "BOM खोजें",
  "line items": "लाइन आइटम",
  "No customer": "कोई ग्राहक नहीं",
  "No saved BOMs yet.": "अभी कोई BOM सेव नहीं है।",
  "Add a cut item": "कट आइटम जोड़ें",
  "Use the same geometry engine as the calculators.": "कैलकुलेटर जैसा ही ज्योमेट्री इंजन उपयोग करें।",
  "Section calculator": "सेक्शन कैलकुलेटर",
  "Item description": "आइटम विवरण",
  "Add to list": "लिस्ट में जोड़ें",
  "Line items": "लाइन आइटम",
  "Allowance and kerf are added to cutting length, not theoretical mass.": "अलाउंसेंस और कर्फ कटिंग लंबाई में जुड़ते हैं, सैद्धांतिक मास में नहीं।",
  "Costing controls": "कॉस्टिंग नियंत्रण",
  "Wastage": "वेस्टेज",
  "Kerf (mm)": "कर्फ (mm)",
  "Labour (₹)": "लेबर (₹)",
  "Overhead (₹)": "ओवरहेड (₹)",
  "Profit %": "प्रॉफिट %",
  "Discount (₹)": "डिस्काउंट (₹)",
  "Tax %": "टैक्स %",
  "Total cut length": "कुल कट लंबाई",
  "Theoretical weight": "सैद्धांतिक वज़न",
  "Grand total": "कुल योग",
  "MATERIAL CONTROL": "मटेरियल नियंत्रण",
  "Stock management": "स्टॉक मैनेजमेंट",
  "Track exact material identities by size, thickness, grade, quantity, and kilograms.": "साइज़, थिकनेस, ग्रेड, मात्रा और किलो के अनुसार सटीक मटेरियल ट्रैक करें।",
  "Stock in": "स्टॉक इन",
  "Stock out": "स्टॉक आउट",
  "Items tracked": "ट्रैक किए गए आइटम",
  "Total kg on hand": "कुल उपलब्ध किलो",
  "Low-stock warnings": "लो-स्टॉक चेतावनियां",
  "Record a movement": "मूवमेंट रिकॉर्ड करें",
  "Purchase adds balance; sale and scrap reduce the same exact identity.": "खरीद बैलेंस बढ़ाती है; बिक्री और स्क्रैप उसी आइडेंटिटी को घटाते हैं।",
  "Movement type": "मूवमेंट प्रकार",
  "Purchase / Stock in": "खरीद / स्टॉक इन",
  "Sale / Stock out": "बिक्री / स्टॉक आउट",
  "Wastage / Scrap out": "वेस्टेज / स्क्रैप आउट",
  "Adjustment in": "एडजस्टमेंट इन",
  "Supplier / customer": "सप्लायर / ग्राहक",
  "Reference": "रेफरेंस",
  "Notes": "नोट्स",
  "Save movement": "मूवमेंट सेव करें",
  "Current balances": "वर्तमान बैलेंस",
  "Exact matching prevents unlike sizes from being merged.": "सटीक मिलान अलग साइज़ को आपस में जुड़ने से रोकता है।",
  "All items": "सभी आइटम",
  "Steel only": "केवल स्टील",
  "Material identity": "मटेरियल आइडेंटिटी",
  "Balance": "बैलेंस",
  "Weight": "वज़न",
  "Rate": "दर",
  "Status": "स्थिति",
  "Healthy": "ठीक",
  "Low stock": "लो स्टॉक",
  "No exact stock identities match your filter.": "आपके फ़िल्टर से कोई सटीक स्टॉक आइडेंटिटी नहीं मिली।",
  "Transaction history": "ट्रांजैक्शन इतिहास",
  "CUSTOMER PRICING": "ग्राहक मूल्य निर्धारण",
  "Turn a BOM into a clear customer quote with local drafts and a print-ready preview.": "BOM को लोकल ड्राफ्ट और प्रिंट-रेडी प्रीव्यू के साथ स्पष्ट ग्राहक कोटेशन में बदलें।",
  "New quote": "नया कोटेशन",
  "Print preview": "प्रिंट प्रीव्यू",
  "Save quote": "कोटेशन सेव करें",
  "Saved quotes": "सेव किए गए कोटेशन",
  "No saved quotations.": "अभी कोई कोटेशन सेव नहीं है।",
  "QUOTATION": "कोटेशन",
  "Customer / company": "ग्राहक / कंपनी",
  "Project / job": "प्रोजेक्ट / जॉब",
  "Quote status": "कोटेशन स्थिति",
  "Load from saved BOM": "सेव किए गए BOM से लोड करें",
  "Draft": "ड्राफ्ट",
  "Sent": "भेजा गया",
  "Accepted": "स्वीकृत",
  "Quote line items": "कोटेशन लाइन आइटम",
  "Weight and rate are explicit per line.": "हर लाइन में वज़न और दर स्पष्ट है।",
  "Add line": "लाइन जोड़ें",
  "Description": "विवरण",
  "Qty": "मात्रा",
  "Load a BOM or add a manual line item.": "BOM लोड करें या मैनुअल लाइन आइटम जोड़ें।",
  "Material subtotal": "मटेरियल सबटोटल",
  "Wastage + labour": "वेस्टेज + लेबर",
  "Tax": "टैक्स",
  "WORKSHOP INSIGHTS": "वर्कशॉप इनसाइट्स",
  "A simple overview of material movement, planned weight, and commercial activity.": "मटेरियल मूवमेंट, नियोजित वज़न और व्यावसायिक गतिविधि का सरल अवलोकन।",
  "Print": "प्रिंट",
  "Export CSV": "CSV एक्सपोर्ट",
  "Overview": "अवलोकन",
  "Activity": "गतिविधि",
  "Filter type": "प्रकार फ़िल्टर",
  "All record types": "सभी रिकॉर्ड प्रकार",
  "Calculations": "गणनाएं",
  "BOMs": "BOM",
  "Planned BOM weight": "नियोजित BOM वज़न",
  "Stock received": "प्राप्त स्टॉक",
  "Stock out / scrap": "स्टॉक आउट / स्क्रैप",
  "Quote line value": "कोटेशन लाइन मूल्य",
  "Saved BOMs": "सेव किए गए BOM",
  "Transaction report": "ट्रांजैक्शन रिपोर्ट",
  "Date": "तारीख",
  "Type": "प्रकार",
  "Party": "पार्टी",
  "Quantity": "मात्रा",
  "Quotation report": "कोटेशन रिपोर्ट",
};

function translate(value: string, language: Language) {
  if (language === "en") return value;
  const trimmed = value.trim();
  const translated = translations[trimmed];
  return translated ? value.replace(trimmed, translated) : value;
}

function translateDocument(language: Language, originalTexts: Map<Text, string>, originalAttributes: Map<Element, Map<string, string>>) {
  const root = document.body;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node: Node | null = walker.nextNode();
  while (node) {
    const textNode = node as Text;
    const parent = textNode.parentElement;
    if (parent && !["SCRIPT", "STYLE", "INPUT", "TEXTAREA", "SELECT", "OPTION"].includes(parent.tagName)) {
      const current = textNode.nodeValue || "";
      const saved = originalTexts.get(textNode);
      if (!saved) originalTexts.set(textNode, current);
      else if (language === "hi" && current !== translate(saved, "hi") && current !== saved) originalTexts.set(textNode, current);
      else if (language === "en" && current !== saved && current !== translate(saved, "hi")) originalTexts.set(textNode, current);
      const original = originalTexts.get(textNode) || current;
      const translated = translate(original, language);
      if (textNode.nodeValue !== translated) textNode.nodeValue = translated;
    }
    node = walker.nextNode();
  }
  document.querySelectorAll<HTMLElement>("[placeholder], [aria-label], [title], [alt]").forEach(element => {
    const attributes = originalAttributes.get(element) || new Map<string, string>();
    for (const attribute of ["placeholder", "aria-label", "title", "alt"]) {
      const value = element.getAttribute(attribute);
      if (value === null) continue;
      if (!attributes.has(attribute)) attributes.set(attribute, value);
      const translated = translate(attributes.get(attribute) || value, language);
      if (value !== translated) element.setAttribute(attribute, translated);
    }
    originalAttributes.set(element, attributes);
  });
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => (window.localStorage.getItem(LANGUAGE_KEY) as Language) || "en");
  const originalTexts = useMemo(() => new Map<Text, string>(), []);
  const originalAttributes = useMemo(() => new Map<Element, Map<string, string>>(), []);
  const setLanguage = (next: Language) => {
    setLanguageState(next);
    window.localStorage.setItem(LANGUAGE_KEY, next);
  };
  const value = useMemo(() => ({ language, setLanguage, toggleLanguage: () => setLanguage(language === "en" ? "hi" : "en") }), [language]);

  useEffect(() => {
    document.documentElement.lang = language === "hi" ? "hi" : "en";
    document.title = "FabriMate Circle";
    let translating = false;
    const applyTranslations = () => {
      if (translating) return;
      translating = true;
      translateDocument(language, originalTexts, originalAttributes);
      translating = false;
    };
    applyTranslations();
    const observer = new MutationObserver(applyTranslations);
    observer.observe(document.body, { subtree: true, childList: true, characterData: true });
    return () => observer.disconnect();
  }, [language, originalAttributes, originalTexts]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used inside LanguageProvider");
  return context;
}
