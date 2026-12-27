import type { PhoneExercise } from '../types';

export const PHONE_EXERCISES: PhoneExercise[] = [
  {
    id: 'ex-save-contact',
    title: {
      en: 'Task 1: Try saving a contact',
      hi: 'कार्य 1: एक संपर्क (Contact) सहेजने का अभ्यास करें',
      kn: 'ಕಾರ್ಯ 1: ಸಂಪರ್ಕವನ್ನು ಉಳಿಸುವ ಅಭ್ಯಾಸ ಮಾಡಿ',
    },
    description: {
      en: 'Open "Phone & Contacts" on the practice phone, type a name (for example "Dr. Nair") and a demo number, and press Save Contact.',
      hi: 'अभ्यास फ़ोन पर "फ़ोन और संपर्क" खोलें, कोई नाम (जैसे "डॉ. नायर") और काल्पनिक नंबर लिखें, फिर "सहेजें" दबाएँ।',
      kn: 'ಅಭ್ಯಾಸ ಫೋನ್‌ನಲ್ಲಿ "ಫೋನ್ ಮತ್ತು ಸಂಪರ್ಕ" ತೆರೆಯಿರಿ, ಹೆಸರು (ಉದಾ: "ಡಾ. ನಾಯರ್") ಮತ್ತು ಮಾದರಿ ಸಂಖ್ಯೆ ಹಾಕಿ ಉಳಿಸಿ ಒತ್ತಿರಿ.',
    },
    targetScreen: 'phone',
    hint: {
      en: 'Tap the green "Phone & Contacts" icon on the Home Screen, fill the fictional name & phone box, and press Save Contact.',
      hi: 'होम स्क्रीन पर हरे "फ़ोन और संपर्क" आइकन को दबाएँ, नाम और डेमो नंबर भरें, फिर "संपर्क सहेजें" दबाएँ।',
      kn: 'ಹೋಮ್ ಸ್ಕ್ರೀನ್‌ನಲ್ಲಿ ಹಸಿರು "ಫೋನ್ ಮತ್ತು ಸಂಪರ್ಕ" ಒತ್ತಿ, ಹೆಸರು ಮತ್ತು ಸಂಖ್ಯೆ ತುಂಬಿ Save Contact ಒತ್ತಿರಿ.',
    },
    successMessage: {
      en: 'Contact saved on your practice phone! Now you can easily find them anytime.',
      hi: 'संपर्क आपके अभ्यास फ़ोन में सहेजा गया! अब आप उन्हें आसानी से ढूँढ सकते हैं।',
      kn: 'ಸಂಪರ್ಕ ನಿಮ್ಮ ಅಭ್ಯಾಸ ಫೋನ್‌ನಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ! ಈಗ ನೀವು ಸುಲಭವಾಗಿ ಹುಡುಕಬಹುದು.',
    },
  },
  {
    id: 'ex-find-photos',
    title: {
      en: 'Task 2: Take a photo & find your photographs',
      hi: 'कार्य 2: फ़ोटो खींचें और गैलरी में अपनी फ़ोटो ढूँढें',
      kn: 'ಕಾರ್ಯ 2: ಫೋಟೋ ತೆಗೆಯಿರಿ ಮತ್ತು ಗ್ಯಾಲರಿಯಲ್ಲಿ ಹುಡುಕಿ',
    },
    description: {
      en: 'Open Camera to take a practice photo (or open Gallery directly) and tap a photo in the Gallery to view it clearly.',
      hi: 'अभ्यास फ़ोटो लेने के लिए कैमरा खोलें और फिर गैलरी में जाकर किसी फ़ोटो को बड़ा करके देखें।',
      kn: 'ಕ್ಯಾಮೆರಾ ತೆರೆದು ಅಭ್ಯಾಸ ಫೋಟೋ ತೆಗೆಯಿರಿ ಮತ್ತು ನಂತರ ಗ್ಯಾಲರಿ ತೆರೆದು ಫೋಟೋವನ್ನು ದೊಡ್ಡದಾಗಿ ನೋಡಿ.',
    },
    targetScreen: 'gallery',
    hint: {
      en: 'Tap "Gallery" on the Home Screen (or snap one in "Camera" first) and tap any picture thumbnail.',
      hi: 'होम स्क्रीन पर "गैलरी" दबाएँ (या पहले कैमरे से फ़ोटो खींचें) और किसी भी तस्वीर को दबाएँ।',
      kn: 'ಹೋಮ್ ಸ್ಕ್ರೀನ್‌ನಲ್ಲಿ "ಗ್ಯಾಲರಿ" ಒತ್ತಿ (ಅಥವಾ ಮೊದಲು ಕ್ಯಾಮೆರಾದಲ್ಲಿ ಫೋಟೋ ತೆಗೆಯಿರಿ) ಮತ್ತು ಚಿತ್ರವನ್ನು ಒತ್ತಿರಿ.',
    },
    successMessage: {
      en: 'Lovely! You opened a photograph cleanly in the Gallery.',
      hi: 'बहुत सुंदर! आपने गैलरी में फ़ोटो देखना सीख लिया।',
      kn: 'ತುಂಬಾ ಚೆನ್ನಾಗಿದೆ! ನೀವು ಗ್ಯಾಲರಿಯಲ್ಲಿ ಫೋಟೋವನ್ನು ನೋಡಿದ್ದೀರಿ.',
    },
  },
  {
    id: 'ex-adjust-volume',
    title: {
      en: 'Task 3: Try adjusting the volume',
      hi: 'कार्य 3: फ़ोन की आवाज़ (Volume) कम या ज़्यादा करें',
      kn: 'ಕಾರ್ಯ 3: ಫೋನ್ ಶಬ್ದವನ್ನು (Volume) ಬದಲಾಯಿಸಿ',
    },
    description: {
      en: 'Use the side Volume + / - buttons on the edge of the practice phone OR adjust the Volume slider inside Settings.',
      hi: 'अभ्यास फ़ोन के किनारे लगे Volume + / - बटन दबाएँ या सेटिंग्स में जाकर आवाज़ स्लाइडर बदलें।',
      kn: 'ಅಭ್ಯಾಸ ಫೋನ್ ಬದಿಯಲ್ಲಿರುವ Volume + / - ಬಟನ್ ಒತ್ತಿರಿ ಅಥವಾ ಸೆಟ್ಟಿಂಗ್ಸ್‌ನಲ್ಲಿ ಶಬ್ದ ಬದಲಾಯಿಸಿ.',
    },
    targetScreen: 'settings',
    hint: {
      en: 'Press the "Vol +" or "Vol -" buttons on the right frame of the phone, or open "Settings".',
      hi: 'फ़ोन फ्रेम के दाईं ओर बने "Vol +" या "Vol -" बटन दबाएँ, या "सेटिंग्स" खोलें।',
      kn: 'ಫೋನ್ ಬದಿಯ "Vol +" ಅಥವಾ "Vol -" ಬಟನ್ ಒತ್ತಿರಿ, ಅಥವಾ "ಸೆಟ್ಟಿಂಗ್ಸ್" ತೆರೆಯಿರಿ.',
    },
    successMessage: {
      en: 'Awesome! Adjusting volume helps you hear calls clearly without strain.',
      hi: 'बहुत अच्छे! आवाज़ बदलने से आपको कॉल और संदेश साफ़ सुनाई देंगे।',
      kn: 'ಅದ್ಭುತ! ಶಬ್ದ ಹೊಂದಿಸುವುದರಿಂದ ಕರೆಗಳು ಸ್ಪಷ್ಟವಾಗಿ ಕೇಳಿಸುತ್ತವೆ.',
    },
  },
  {
    id: 'ex-check-permission',
    title: {
      en: 'Task 4: Recognise an unfamiliar app permission',
      hi: 'कार्य 4: किसी ऐप की अनावश्यक अनुमति पहचानें',
      kn: 'ಕಾರ್ಯ 4: ಆ್ಯಪ್‌ನ ಅನಗತ್ಯ ಅನುಮತಿಯನ್ನು ಗುರುತಿಸಿ',
    },
    description: {
      en: 'Open "App Permissions" and check why a simple Flashlight app is asking for your Contacts & Microphone—turn that extra permission OFF.',
      hi: '"ऐप अनुमतियाँ" खोलें और देखें कि एक साधारण टॉर्च ऐप आपके संपर्क और माइक की अनुमति क्यों माँग रहा है—उसे बंद (Deny) करें।',
      kn: '"ಆ್ಯಪ್ ಅನುಮತಿಗಳು" ತೆರೆಯಿರಿ ಮತ್ತು ಟಾರ್ಚ್ ಆ್ಯಪ್ ಸಂಪರ್ಕ ಮತ್ತು ಮೈಕ್ ಕೇಳುತ್ತಿರುವುದನ್ನು ಗಮನಿಸಿ—ಅದನ್ನು ನಿಲ್ಲಿಸಿ (Deny).',
    },
    targetScreen: 'permissions',
    hint: {
      en: 'Open "App Permissions" on the Home Screen and switch OFF the unnecessary "Contacts" permission for "BrightTorch Demo".',
      hi: 'होम स्क्रीन पर "ऐप अनुमतियाँ" खोलें और "BrightTorch Demo" की अनावश्यक संपर्क अनुमति बंद करें।',
      kn: 'ಹೋಮ್ ಸ್ಕ್ರೀನ್‌ನಲ್ಲಿ "ಆ್ಯಪ್ ಅನುಮತಿಗಳು" ತೆರೆಯಿರಿ ಮತ್ತು "BrightTorch Demo" ನ ಅನಗತ್ಯ ಅನುಮತಿಯನ್ನು ಆಫ್ ಮಾಡಿ.',
    },
    successMessage: {
      en: 'Smart thinking! A flashlight never needs your contacts or microphone.',
      hi: 'समझदार कदम! एक टॉर्च ऐप को कभी आपके संपर्क या माइक की ज़रूरत नहीं होती।',
      kn: 'ಬುದ್ಧಿವಂತ ನಿರ್ಧಾರ! ಟಾರ್ಚ್ ಆ್ಯಪ್‌ಗೆ ಎಂದಿಗೂ ನಿಮ್ಮ ಸಂಪರ್ಕಗಳು ಬೇಕಾಗಿಲ್ಲ.',
    },
  },
  {
    id: 'ex-spot-sms',
    title: {
      en: 'Task 5: Identify a suspicious message',
      hi: 'कार्य 5: एक संदिग्ध संदेश पहचानें',
      kn: 'ಕಾರ್ಯ 5: ಅನುಮಾನಾಸ್ಪದ ಸಂದೇಶವನ್ನು ಗುರುತಿಸಿ',
    },
    description: {
      en: 'Open "Messages", read the two demo messages, and tap "Mark as Suspicious" on the fake lottery/KYC alert.',
      hi: '"संदेश" खोलें, दोनों डेमो संदेश पढ़ें और नकली इनाम/KYC वाले संदेश पर "संदिग्ध चिह्नित करें" दबाएँ।',
      kn: '"ಸಂದೇಶಗಳು" ತೆರೆಯಿರಿ, ಎರಡು ಸಂದೇಶಗಳನ್ನು ಓದಿ ಮತ್ತು ನಕಲಿ ಸಂದೇಶದ ಮೇಲೆ "ಅನುಮಾನಾಸ್ಪದ ಎಂದು ಗುರುತಿಸಿ" ಒತ್ತಿರಿ.',
    },
    targetScreen: 'messages',
    hint: {
      en: 'Tap "Messages" on the Home Screen, open the urgent KYC/Prize SMS, and tap "Mark as Suspicious".',
      hi: 'होम स्क्रीन पर "संदेश" दबाएँ, जल्दबाज़ी वाले SMS को खोलें और "संदिग्ध चिह्नित करें" दबाएँ।',
      kn: 'ಹೋಮ್ ಸ್ಕ್ರೀನ್‌ನಲ್ಲಿ "ಸಂದೇಶಗಳು" ಒತ್ತಿ, ತುರ್ತು KYC ಸಂದೇಶ ತೆರೆದು "Mark as Suspicious" ಒತ್ತಿರಿ.',
    },
    successMessage: {
      en: 'Well spotted! You caught the fake urgency and did not tap any link.',
      hi: 'बिल्कुल सही पकड़ा! आपने नकली जल्दबाज़ी को पहचान लिया।',
      kn: 'ಸರಿಯಾಗಿ ಗುರುತಿಸಿದಿರಿ! ನೀವು ನಕಲಿ ತುರ್ತು ಸಂದೇಶವನ್ನು ಪತ್ತೆಹಚ್ಚಿದ್ದೀರಿ.',
    },
  },
  {
    id: 'ex-connect-wifi',
    title: {
      en: 'Task 6: Connect safely to Home Wi-Fi',
      hi: 'कार्य 6: सुरक्षित होम वाई-फ़ाई से जुड़ें',
      kn: 'ಕಾರ್ಯ 6: ಸುರಕ್ಷಿತ ಹೋಮ್ ವೈ-ಫೈಗೆ ಸಂಪರ್ಕಿಸಿ',
    },
    description: {
      en: 'Open "Wi-Fi", turn Wi-Fi ON, and connect to the password-protected "Home_Fiber_Demo" instead of an unsecured public network.',
      hi: '"वाई-फ़ाई" खोलें, वाई-फ़ाई चालू करें और खुले सार्वजनिक नेटवर्क के बजाय "Home_Fiber_Demo" से जुड़ें।',
      kn: '"ವೈ-ಫೈ" ತೆರೆಯಿರಿ, ವೈ-ಫೈ ಆನ್ ಮಾಡಿ ಮತ್ತು ತೆರೆದ ಸಾರ್ವಜನಿಕ ನೆಟ್‌ವರ್ಕ್ ಬದಲು "Home_Fiber_Demo" ಗೆ ಸಂಪರ್ಕಿಸಿ.',
    },
    targetScreen: 'wifi',
    hint: {
      en: 'Tap "Wi-Fi" on the Home Screen, switch Wi-Fi ON, and tap "Home_Fiber_Demo".',
      hi: 'होम स्क्रीन पर "वाई-फ़ाई" खोलें, उसे चालू करें और "Home_Fiber_Demo" चुनें।',
      kn: 'ಹೋಮ್ ಸ್ಕ್ರೀನ್‌ನಲ್ಲಿ "ವೈ-ಫೈ" ಒತ್ತಿ, ಆನ್ ಮಾಡಿ ಮತ್ತು "Home_Fiber_Demo" ಆಯ್ಕೆಮಾಡಿ.',
    },
    successMessage: {
      en: 'Connected safely! Password-protected home Wi-Fi is safer than unknown public Wi-Fi.',
      hi: 'सुरक्षित रूप से जुड़ गए! घर का पासवर्ड वाला वाई-फ़ाई अनजान सार्वजनिक वाई-फ़ाई से अधिक सुरक्षित है।',
      kn: 'ಸುರಕ್ಷಿತವಾಗಿ ಸಂಪರ್ಕಗೊಂಡಿದೆ! ಪಾಸ್‌ವರ್ಡ್ ಇರುವ ಮನೆಯ ವೈ-ಫೈ ಹೆಚ್ಚು ಸುರಕ್ಷಿತವಾಗಿದೆ.',
    },
  },
];
