import type { WhatsAppLesson } from '../types';

export const WHATSAPP_LESSONS: WhatsAppLesson[] = [
  {
    id: 'wa-what-is',
    order: 1,
    title: {
      en: '1. What WhatsApp Is',
      hi: '1. व्हाट्सऐप क्या है?',
      kn: '1. ವಾಟ್ಸಾಪ್ ಎಂದರೇನು?',
    },
    summary: {
      en: 'WhatsApp is a free messaging and calling app that lets you send messages, photos, and video calls to family and friends using Wi-Fi or mobile data.',
      hi: 'व्हाट्सऐप एक मुफ्त संदेश और कॉल ऐप है जिससे आप वाई-फ़ाई या मोबाइल डेटा से परिवार और दोस्तों को संदेश, फ़ोटो और वीडियो कॉल कर सकते हैं।',
      kn: 'ವಾಟ್ಸಾಪ್ ಒಂದು ಉಚಿತ ಸಂದೇಶ ಮತ್ತು ಕರೆ ಆ್ಯಪ್ ಆಗಿದ್ದು, ವೈ-ಫೈ ಅಥವಾ ಮೊಬೈಲ್ ಡೇಟಾ ಬಳಸಿ ಕುಟುಂಬದವರಿಗೆ ಸಂದೇಶ, ಫೋಟೋ ಮತ್ತು ವೀಡಿಯೊ ಕರೆ ಮಾಡಬಹುದು.',
    },
    steps: {
      en: [
        'Unlike normal SMS which charges per message or plan, WhatsApp uses your internet connection.',
        'It works with the phone numbers already saved in your Contacts.',
        'You can send text, voice notes, photos, and make voice or video calls—even to relatives in another city or country.',
      ],
      hi: [
        'सामान्य SMS के बजाय व्हाट्सऐप आपके इंटरनेट (वाई-फ़ाई या मोबाइल डेटा) का उपयोग करता है।',
        'यह आपके फ़ोन में सहेजे गए नंबरों से ही काम करता है।',
        'आप दूसरे शहर या देश में रहने वाले बच्चों को भी संदेश, फ़ोटो और वीडियो कॉल कर सकते हैं।',
      ],
      kn: [
        'ಸಾಮಾನ್ಯ SMS ಬದಲು ವಾಟ್ಸಾಪ್ ನಿಮ್ಮ ಇಂಟರ್ನೆಟ್ ಸಂಪರ್ಕವನ್ನು ಬಳಸುತ್ತದೆ.',
        'ಇದು ನಿಮ್ಮ ಫೋನ್ ಸಂಪರ್ಕಗಳಲ್ಲಿ ಉಳಿಸಿದ ಸಂಖ್ಯೆಗಳೊಂದಿಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ.',
        'ದೂರದ ಊರಿನ ಅಥವಾ ವಿದೇಶದ ಸಂಬಂಧಿಕರಿಗೂ ನೀವು ಸಂದೇಶ, ಫೋಟೋ ಮತ್ತು ವೀಡಿಯೊ ಕರೆ ಮಾಡಬಹುದು.',
      ],
    },
    safetyTip: {
      en: 'WhatsApp never charges a monthly subscription fee. Ignore any message claiming "WhatsApp will expire unless you pay".',
      hi: 'व्हाट्सऐप कभी मासिक शुल्क नहीं माँगता। ऐसे झूठे संदेशों को अनदेखा करें।',
      kn: 'ವಾಟ್ಸಾಪ್ ಎಂದಿಗೂ ಮಾಸಿಕ ಶುಲ್ಕ ಕೇಳುವುದಿಲ್ಲ. ಅಂತಹ ಸುಳ್ಳು ಸಂದೇಶಗಳನ್ನು ನಂಬಬೇಡಿ.',
    },
    tryInSimulatorPrompt: {
      en: 'Try opening the WhatsApp Simulator tab above to look around a safe practice chat screen.',
      hi: 'सुरक्षित अभ्यास चैट देखने के लिए ऊपर "इंटरैक्टिव व्हाट्सऐप अभ्यास" टैब खोलें।',
      kn: 'ಸುರಕ್ಷಿತ ಅಭ್ಯಾಸ ಚಾಟ್ ನೋಡಲು ಮೇಲಿನ "ಇಂಟರಾಕ್ಟಿವ್ ವಾಟ್ಸಾಪ್ ಅಭ್ಯಾಸ" ಟ್ಯಾಬ್ ತೆರೆಯಿರಿ.',
    },
  },
  {
    id: 'wa-open-app',
    order: 2,
    title: {
      en: '2. How to Open WhatsApp',
      hi: '2. व्हाट्सऐप कैसे खोलें',
      kn: '2. ವಾಟ್ಸಾಪ್ ತೆರೆಯುವುದು ಹೇಗೆ',
    },
    summary: {
      en: 'Look for the bright green speech-bubble icon with a white telephone inside it.',
      hi: 'हरे रंग के गोल निशान वाला आइकन ढूँढें जिसके अंदर सफेद फ़ोन बना हो।',
      kn: 'ಒಳಗೆ ಬಿಳಿ ಫೋನ್ ಚಿತ್ರವಿರುವ ಹಸಿರು ಬಣ್ಣದ ಐಕಾನ್ ಅನ್ನು ಹುಡುಕಿ.',
    },
    steps: {
      en: [
        'Unlock your phone and look on your Home Screen.',
        'Find the green square or circle labeled "WhatsApp".',
        'Tap it gently once with one finger—your list of recent chats opens right away.',
      ],
      hi: [
        'अपना फ़ोन अनलॉक करें और होम स्क्रीन देखें।',
        '"WhatsApp" लिखा हरा आइकन ढूँढें।',
        'उस पर एक बार हल्के से दबाएँ—आपकी चैट सूची तुरंत खुल जाएगी।',
      ],
      kn: [
        'ನಿಮ್ಮ ಫೋನ್ ಅನ್‌ಲಾಕ್ ಮಾಡಿ ಹೋಮ್ ಸ್ಕ್ರೀನ್ ನೋಡಿ.',
        '"WhatsApp" ಎಂದು ಬರೆದಿರುವ ಹಸಿರು ಐಕಾನ್ ಹುಡುಕಿ.',
        'ಅದರ ಮೇಲೆ ಒಮ್ಮೆ ನಿಧಾನವಾಗಿ ಒತ್ತಿ—ನಿಮ್ಮ ಚಾಟ್ ಪಟ್ಟಿ ತೆರೆಯುತ್ತದೆ.',
      ],
    },
    safetyTip: {
      en: 'If you ever open WhatsApp and see an unfamiliar login screen asking for a 6-digit verification code from someone else, never share that code.',
      hi: 'व्हाट्सऐप का 6 अंकों का सत्यापन कोड कभी किसी दूसरे को न बताएँ।',
      kn: 'ವಾಟ್ಸಾಪ್‌ನ 6 ಅಂಕಿಯ ಪರಿಶೀಲನಾ ಕೋಡ್ ಅನ್ನು ಯಾರೊಂದಿಗೂ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.',
    },
    tryInSimulatorPrompt: {
      en: 'In the WhatsApp Practice Simulator, select any chat on the left to open the conversation.',
      hi: 'व्हाट्सऐप अभ्यास में बाईं ओर किसी भी नाम को दबाकर चैट खोलें।',
      kn: 'ವಾಟ್ಸಾಪ್ ಅಭ್ಯಾಸದಲ್ಲಿ ಎಡಭಾಗದ ಯಾವುದೇ ಹೆಸರನ್ನು ಒತ್ತಿ ಚಾಟ್ ತೆರೆಯಿರಿ.',
    },
  },
  {
    id: 'wa-identify-contacts',
    order: 3,
    title: {
      en: '3. How to Identify Contacts vs Unknown Senders',
      hi: '3. परिचित संपर्क और अनजान नंबर कैसे पहचानें',
      kn: '3. ಪರಿಚಿತ ಸಂಪರ್ಕ ಮತ್ತು ಅಪರಿಚಿತ ಸಂಖ್ಯೆಯನ್ನು ಗುರುತಿಸುವುದು ಹೇಗೆ',
    },
    summary: {
      en: 'Saved family members appear with their name at the top. Strangers only show a +91 phone number.',
      hi: 'सहेजे गए परिवार के लोगों का नाम ऊपर दिखता है। अनजान लोगों का केवल +91 नंबर दिखता है।',
      kn: 'ಉಳಿಸಿದ ಕುಟುಂಬದವರ ಹೆಸರು ಮೇಲ್ಭಾಗದಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ. ಅಪರಿಚಿತರ ಕೇವಲ +91 ಸಂಖ್ಯೆ ಮಾತ್ರ ಕಾಣಿಸುತ್ತದೆ.',
    },
    steps: {
      en: [
        'Look at the top bar of the chat: saved people show a name like "Ananya (Granddaughter)".',
        'If the top only shows a phone number like "+91 98000 00112", they are NOT saved in your phone.',
        'Do not assume an unsaved number is family just because they used a familiar photo.',
      ],
      hi: [
        'चैट के सबसे ऊपर देखें: सहेजे हुए लोगों का नाम जैसे "अनन्या (पोती)" दिखेगा।',
        'यदि ऊपर केवल "+91 98000 00112" जैसा नंबर दिखे, तो वह आपके फ़ोन में सहेजा हुआ नहीं है।',
        'केवल फ़ोटो देखकर किसी अनजान नंबर पर विश्वास न करें।',
      ],
      kn: [
        'ಚಾಟ್ ಮೇಲ್ಭಾಗದಲ್ಲಿ ನೋಡಿ: ಉಳಿಸಿದವರ ಹೆಸರು ಉದಾ. "ಅನನ್ಯಾ" ಎಂದು ಕಾಣಿಸುತ್ತದೆ.',
        'ಕೇವಲ "+91 98000 00112" ನಂತಹ ಸಂಖ್ಯೆ ಮಾತ್ರ ಕಂಡರೆ ಅವರು ನಿಮ್ಮ ಸಂಪರ್ಕದಲ್ಲಿಲ್ಲ.',
        'ಕೇವಲ ಫೋಟೋ ನೋಡಿ ಅಪರಿಚಿತ ಸಂಖ್ಯೆಯನ್ನು ನಂಬಬೇಡಿ.',
      ],
    },
    safetyTip: {
      en: 'A small "~Name" beside an unsaved number is whatever name that stranger typed for themselves—it is not verified.',
      hi: 'अनजान नंबर के पास "~नाम" वह नाम होता है जो उस व्यक्ति ने खुद लिखा है—वह प्रमाणित नहीं होता।',
      kn: 'ಅಪರಿಚಿತ ಸಂಖ್ಯೆಯ ಪಕ್ಕದಲ್ಲಿರುವ "~ಹೆಸರು" ಅವರು ಸ್ವತಃ ಹಾಕಿಕೊಂಡ ಹೆಸರು—ಅದು ಖಚಿತವಲ್ಲ.',
    },
    tryInSimulatorPrompt: {
      en: 'Compare "Ananya (Granddaughter)" and "+91 98000 00112 (Unknown)" in our simulator.',
      hi: 'सिम्युलेटर में "अनन्या" और "+91 98000 00112 (Unknown)" के बीच अंतर देखें।',
      kn: 'ಅಭ್ಯಾಸದಲ್ಲಿ "ಅನನ್ಯಾ" ಮತ್ತು "+91 98000 00112 (Unknown)" ನಡುವಿನ ವ್ಯತ್ಯಾಸ ನೋಡಿ.',
    },
  },
  {
    id: 'wa-send-text',
    order: 4,
    title: {
      en: '4. How to Send a Text Message',
      hi: '4. टेक्स्ट संदेश कैसे भेजें',
      kn: '4. ಟೆಕ್ಸ್ಟ್ ಸಂದೇಶ ಕಳುಹಿಸುವುದು ಹೇಗೆ',
    },
    summary: {
      en: 'Tap the white message box at the bottom, type your message, and press the green arrow button.',
      hi: 'नीचे सफेद बॉक्स पर दबाएँ, अपना संदेश लिखें और हरे तीर वाले बटन को दबाएँ।',
      kn: 'ಕೆಳಗಿನ ಬಿಳಿ ಬಾಕ್ಸ್ ಒತ್ತಿ, ಸಂದೇಶ ಟೈಪ್ ಮಾಡಿ ಮತ್ತು ಹಸಿರು ಬಾಣದ ಬಟನ್ ಒತ್ತಿ.',
    },
    steps: {
      en: [
        'Open the chat of the person you want to write to.',
        'Tap the box at the bottom that says "Type a message".',
        'Type your greeting (e.g., "Good morning beta") and tap the green paper-plane / arrow Send button.',
      ],
      hi: [
        'जिस व्यक्ति को लिखना है उनकी चैट खोलें।',
        'नीचे "संदेश लिखें" वाले बॉक्स पर दबाएँ।',
        'अपना संदेश लिखें (जैसे "शुभ प्रभात") और हरे Send बटन को दबाएँ।',
      ],
      kn: [
        'ನೀವು ಬರೆಯಲು ಬಯಸುವವರ ಚಾಟ್ ತೆರೆಯಿರಿ.',
        'ಕೆಳಗಿರುವ "ಸಂದೇಶ ಟೈಪ್ ಮಾಡಿ" ಬಾಕ್ಸ್ ಒತ್ತಿ.',
        'ನಿಮ್ಮ ಸಂದೇಶ ಟೈಪ್ ಮಾಡಿ (ಉದಾ: "ಶುಭೋದಯ") ಮತ್ತು ಹಸಿರು ಕಳುಹಿಸು ಬಟನ್ ಒತ್ತಿ.',
      ],
    },
    safetyTip: {
      en: 'Two blue ticks mean the person opened and read your message; grey ticks mean it arrived on their phone.',
      hi: 'दो नीले टिक का अर्थ है कि उन्होंने संदेश पढ़ लिया है।',
      kn: 'ಎರಡು ನೀಲಿ ಗುರುತುಗಳು ನಿಮ್ಮ ಸಂದೇಶವನ್ನು ಅವರು ಓದಿದ್ದಾರೆ ಎಂದು ತೋರಿಸುತ್ತವೆ.',
    },
    tryInSimulatorPrompt: {
      en: 'Type a greeting to Ananya in the WhatsApp Simulator and press Send!',
      hi: 'व्हाट्सऐप सिम्युलेटर में अनन्या को एक संदेश लिखकर भेजें!',
      kn: 'ವಾಟ್ಸಾಪ್ ಅಭ್ಯಾಸದಲ್ಲಿ ಅನನ್ಯಾಗೆ ಒಂದು ಸಂದೇಶ ಟೈಪ್ ಮಾಡಿ ಕಳುಹಿಸಿ!',
    },
  },
  {
    id: 'wa-send-photo',
    order: 5,
    title: {
      en: '5. How to Send Photographs',
      hi: '5. फ़ोटो कैसे भेजें',
      kn: '5. ಫೋಟೋಗಳನ್ನು ಕಳುಹಿಸುವುದು ಹೇಗೆ',
    },
    summary: {
      en: 'Use the paperclip or camera icon beside the message box to pick a saved photo and send it.',
      hi: 'संदेश बॉक्स के पास बने पिन या कैमरे के निशान को दबाकर अपनी फ़ोटो चुनें और भेजें।',
      kn: 'ಸಂದೇಶ ಬಾಕ್ಸ್ ಪಕ್ಕದ ಪಿನ್ ಅಥವಾ ಕ್ಯಾಮೆರಾ ಐಕಾನ್ ಒತ್ತಿ ಫೋಟೋ ಆಯ್ಕೆಮಾಡಿ ಕಳುಹಿಸಿ.',
    },
    steps: {
      en: [
        'Open the family member’s chat.',
        'Tap the Camera icon (to snap now) or the Paperclip icon -> Gallery (to pick a saved photo).',
        'Preview the photo to make sure it is the right one, then tap the green Send button.',
      ],
      hi: [
        'परिवार के सदस्य की चैट खोलें।',
        'कैमरा आइकन या पिन आइकन -> गैलरी दबाकर फ़ोटो चुनें।',
        'जाँच लें कि सही फ़ोटो चुनी है, फिर हरे Send बटन को दबाएँ।',
      ],
      kn: [
        'ಕುಟುಂಬದವರ ಚಾಟ್ ತೆರೆಯಿರಿ.',
        'ಕ್ಯಾಮೆರಾ ಅಥವಾ ಪಿನ್ ಐಕಾನ್ -> ಗ್ಯಾಲರಿ ಒತ್ತಿ ಫೋಟೋ ಆಯ್ಕೆಮಾಡಿ.',
        'ಸರಿಯಾದ ಫೋಟೋ ಇದೆಯೇ ಎಂದು ನೋಡಿ ಹಸಿರು ಕಳುಹಿಸು ಬಟನ್ ಒತ್ತಿ.',
      ],
    },
    safetyTip: {
      en: 'Avoid sharing photos of Aadhaar cards, PAN cards, bank passbooks, or debit cards in chats unless absolutely necessary.',
      hi: 'चैट में आधार कार्ड, पैन कार्ड, पासबुक या बैंक कार्ड की फ़ोटो भेजने से बचें।',
      kn: 'ಚಾಟ್‌ನಲ್ಲಿ ಆಧಾರ್, ಪ್ಯಾನ್, ಪಾಸ್‌ಬುಕ್ ಅಥವಾ ಬ್ಯಾಂಕ್ ಕಾರ್ಡ್ ಫೋಟೋಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.',
    },
    tryInSimulatorPrompt: {
      en: 'Click "Send Practice Photo" inside Ananya’s chat in the simulator.',
      hi: 'सिम्युलेटर में अनन्या की चैट में "अभ्यास फ़ोटो भेजें" दबाएँ।',
      kn: 'ಅಭ್ಯಾಸದಲ್ಲಿ ಅನನ್ಯಾ ಚಾಟ್‌ನಲ್ಲಿ "ಅಭ್ಯಾಸ ಫೋಟೋ ಕಳುಹಿಸಿ" ಒತ್ತಿ.',
    },
  },
  {
    id: 'wa-voice-call',
    order: 6,
    title: {
      en: '6. How to Make Voice Calls',
      hi: '6. वॉइस कॉल कैसे करें',
      kn: '6. ಧ್ವನಿ ಕರೆ ಮಾಡುವುದು ಹೇಗೆ',
    },
    summary: {
      en: 'Tap the single telephone handset icon at the top right of a chat to speak for free over Wi-Fi or data.',
      hi: 'चैट में ऊपर दाईं ओर बने फ़ोन आइकन को दबाकर वाई-फ़ाई या डेटा से मुफ्त बात करें।',
      kn: 'ಚಾಟ್ ಮೇಲ್ಭಾಗದ ಬಲಭಾಗದಲ್ಲಿರುವ ಫೋನ್ ಐಕಾನ್ ಒತ್ತಿ ಉಚಿತವಾಗಿ ಮಾತನಾಡಿ.',
    },
    steps: {
      en: [
        'Open the chat of the person you want to call.',
        'Look at the top right corner and tap the Phone icon (next to the video camera).',
        'Tap the Speaker button if you want the voice louder, and tap the red phone button when finished.',
      ],
      hi: [
        'जिससे बात करनी है उसकी चैट खोलें।',
        'ऊपर दाईं ओर फ़ोन के निशान को दबाएँ।',
        'तेज़ सुनने के लिए Speaker दबाएँ और बात पूरी होने पर लाल बटन दबाकर कॉल काटें।',
      ],
      kn: [
        'ನೀವು ಕರೆ ಮಾಡಬೇಕಾದವರ ಚಾಟ್ ತೆರೆಯಿರಿ.',
        'ಮೇಲೆ ಬಲಭಾಗದಲ್ಲಿರುವ ಫೋನ್ ಐಕಾನ್ ಒತ್ತಿ.',
        'ಹೆಚ್ಚು ಜೋರಾಗಿ ಕೇಳಲು Speaker ಒತ್ತಿ ಮತ್ತು ಮುಗಿದ ನಂತರ ಕೆಂಪು ಬಟನ್ ಒತ್ತಿ.',
      ],
    },
    safetyTip: {
      en: 'In WhatsApp Settings -> Privacy -> Calls, you can turn on "Silence unknown callers" so spam callers do not disturb you.',
      hi: 'सेटिंग्स -> गोपनीयता -> कॉल में आप "अनजान कॉलर साइलेंट करें" चालू कर सकते हैं।',
      kn: 'ಸೆಟ್ಟಿಂಗ್ಸ್ -> ಗೌಪ್ಯತೆ -> ಕರೆಗಳಲ್ಲಿ "ಅಪರಿಚಿತ ಕರೆಗಳನ್ನು ಮೌನಗೊಳಿಸಿ" ಆನ್ ಮಾಡಬಹುದು.',
    },
    tryInSimulatorPrompt: {
      en: 'Press the "Voice Call" button at the top of Ananya’s chat in the simulator.',
      hi: 'सिम्युलेटर में ऊपर दिए "वॉइस कॉल" बटन को दबाकर देखें।',
      kn: 'ಅಭ್ಯಾಸದಲ್ಲಿ ಮೇಲಿರುವ "ಧ್ವನಿ ಕರೆ" ಬಟನ್ ಒತ್ತಿ ನೋಡಿ.',
    },
  },
  {
    id: 'wa-video-call',
    order: 7,
    title: {
      en: '7. How to Make Video Calls',
      hi: '7. वीडियो कॉल कैसे करें',
      kn: '7. ವೀಡಿಯೊ ಕರೆ ಮಾಡುವುದು ಹೇಗೆ',
    },
    summary: {
      en: 'Tap the video-camera icon at the top right of a chat to see your loved ones face-to-face.',
      hi: 'चैट में ऊपर दाईं ओर बने वीडियो कैमरा आइकन को दबाकर अपनों को सामने देखकर बात करें।',
      kn: 'ಚಾಟ್ ಮೇಲ್ಭಾಗದ ವೀಡಿಯೊ ಕ್ಯಾಮೆರಾ ಐಕಾನ್ ಒತ್ತಿ ಕುಟುಂಬದವರನ್ನು ನೋಡುತ್ತಾ ಮಾತನಾಡಿ.',
    },
    steps: {
      en: [
        'Sit in a bright spot facing a lamp or window so your family can see your face clearly.',
        'Open their chat and tap the Video Camera icon at the top right.',
        'Hold the phone steady at eye level. Tap the red button when you are ready to end the call.',
      ],
      hi: [
        'रोशनी वाली जगह बैठें ताकि आपका चेहरा साफ़ दिखे।',
        'चैट खोलें और ऊपर दाईं ओर वीडियो कैमरे का निशान दबाएँ।',
        'फ़ोन को आँखों के सामने आराम से पकड़ें। बात समाप्त करने के लिए लाल बटन दबाएँ।',
      ],
      kn: [
        'ಬೆಳಕಿರುವ ಜಾಗದಲ್ಲಿ ಕುಳಿತುಕೊಳ್ಳಿ.',
        'ಚಾಟ್ ತೆರೆದು ಮೇಲ್ಭಾಗದ ವೀಡಿಯೊ ಕ್ಯಾಮೆರಾ ಐಕಾನ್ ಒತ್ತಿ.',
        'ಫೋನ್ ಅನ್ನು ಕಣ್ಣಿನ ಮಟ್ಟದಲ್ಲಿ ಹಿಡಿಯಿರಿ. ಮುಗಿಸಲು ಕೆಂಪು ಬಟನ್ ಒತ್ತಿ.',
      ],
    },
    safetyTip: {
      en: 'Never answer sudden video calls from unknown numbers—scammers sometimes record screens to try blackmail.',
      hi: 'अनजान नंबरों से अचानक आने वाले वीडियो कॉल कभी न उठाएँ।',
      kn: 'ಅಪರಿಚಿತ ಸಂಖ್ಯೆಗಳಿಂದ ಬರುವ ವೀಡಿಯೊ ಕರೆಗಳನ್ನು ಎಂದಿಗೂ ಸ್ವೀಕರಿಸಬೇಡಿ.',
    },
    tryInSimulatorPrompt: {
      en: 'Try tapping "Video Call" in Ananya’s chat in the WhatsApp Simulator.',
      hi: 'व्हाट्सऐप सिम्युलेटर में "वीडियो कॉल" बटन दबाकर अभ्यास करें।',
      kn: 'ವಾಟ್ಸಾಪ್ ಅಭ್ಯಾಸದಲ್ಲಿ "ವೀಡಿಯೊ ಕರೆ" ಬಟನ್ ಒತ್ತಿ ಅಭ್ಯಾಸ ಮಾಡಿ.',
    },
  },
  {
    id: 'wa-voice-messages',
    order: 8,
    title: {
      en: '8. How to Listen to Voice Messages',
      hi: '8. आवाज़ संदेश (Voice Message) कैसे सुनें',
      kn: '8. ಧ್ವನಿ ಸಂದೇಶಗಳನ್ನು (Voice Message) ಕೇಳುವುದು ಹೇಗೆ',
    },
    summary: {
      en: 'If typing feels slow, family may send short spoken clips—just tap the Play triangle to hear them.',
      hi: 'यदि टाइप करना मुश्किल लगे तो लोग बोलकर संदेश भेजते हैं—उसे सुनने के लिए बस Play का त्रिकोण दबाएँ।',
      kn: 'ಟೈಪ್ ಮಾಡುವ ಬದಲು ಮಾತನಾಡಿ ಕಳುಹಿಸಿದ ಸಂದೇಶವನ್ನು ಕೇಳಲು Play ಬಟನ್ ಒತ್ತಿ.',
    },
    steps: {
      en: [
        'Look for a message bubble with a small triangle (Play button) and wavy sound lines.',
        'Tap the Play triangle once and listen through the phone speaker (raise Volume if soft).',
        'To send your own voice note, press and hold the Microphone icon while speaking, then release.',
      ],
      hi: [
        'छोटे त्रिकोण (Play बटन) और लहरों वाली लकीर वाला संदेश देखें।',
        'Play बटन एक बार दबाएँ और सुनें (आवाज़ कम हो तो वॉल्यूम बढ़ाएँ)।',
        'खुद बोलकर भेजने के लिए माइक आइकन को दबाकर बोलें और फिर छोड़ दें।',
      ],
      kn: [
        'ತ್ರಿಕೋನ (Play ಬಟನ್) ಮತ್ತು ಧ್ವನಿ ಅಲೆಗಳಿರುವ ಸಂದೇಶವನ್ನು ನೋಡಿ.',
        'Play ಬಟನ್ ಒಮ್ಮೆ ಒತ್ತಿ ಕೇಳಿ (ಶಬ್ದ ಕಡಿಮೆ ಇದ್ದರೆ Volume ಹೆಚ್ಚಿಸಿ).',
        'ನಿಮ್ಮ ಧ್ವನಿ ಕಳುಹಿಸಲು ಮೈಕ್ ಬಟನ್ ಒತ್ತಿ ಹಿಡಿದು ಮಾತನಾಡಿ, ನಂತರ ಬಿಡಿ.',
      ],
    },
    safetyTip: {
      en: 'Be cautious even of voice notes from unknown numbers—always verify urgent requests with a direct call.',
      hi: 'अनजान नंबरों से आए आवाज़ संदेशों में भी पैसे या मदद की बात पर कॉल करके जाँच करें।',
      kn: 'ಅಪರಿಚಿತ ಸಂಖ್ಯೆಗಳ ಧ್ವನಿ ಸಂದೇಶಗಳಲ್ಲೂ ಹಣ ಕೇಳಿದರೆ ನೇರ ಕರೆ ಮಾಡಿ ಪರಿಶೀಲಿಸಿ.',
    },
    tryInSimulatorPrompt: {
      en: 'Open Ananya’s chat in the simulator and tap "Play Voice Message".',
      hi: 'सिम्युलेटर में अनन्या की चैट खोलें और "आवाज़ संदेश सुनें" दबाएँ।',
      kn: 'ಅಭ್ಯಾಸದಲ್ಲಿ ಅನನ್ಯಾ ಚಾಟ್ ತೆರೆದು "ಧ್ವನಿ ಸಂದೇಶ ಕೇಳಿ" ಒತ್ತಿ.',
    },
  },
  {
    id: 'wa-manage-groups',
    order: 9,
    title: {
      en: '9. How to Manage Groups',
      hi: '9. व्हाट्सऐप ग्रुप कैसे संभालें',
      kn: '9. ವಾಟ್ಸಾಪ್ ಗ್ರೂಪ್‌ಗಳನ್ನು ನಿರ್ವಹಿಸುವುದು ಹೇಗೆ',
    },
    summary: {
      en: 'You can silence noisy notification chimes in groups or leave any group you do not recognise.',
      hi: 'आप शोर करने वाले ग्रुप की आवाज़ (Mute) बंद कर सकते हैं या अनजान ग्रुप से बाहर निकल सकते हैं।',
      kn: 'ಹೆಚ್ಚು ಸಂದೇಶ ಬರುವ ಗ್ರೂಪ್‌ಗಳ ಶಬ್ದವನ್ನು ನಿಲ್ಲಿಸಬಹುದು (Mute) ಅಥವಾ ಅಪರಿಚಿತ ಗ್ರೂಪ್ ಬಿಡಬಹುದು.',
    },
    steps: {
      en: [
        'Open the group chat and tap the Group Name at the very top.',
        'Tap "Mute notifications" (choose Always or 1 Week) to stop frequent beeps without leaving.',
        'If strangers added you to an investment or stock-tip group, scroll down and tap "Exit group".',
      ],
      hi: [
        'ग्रुप चैट खोलें और सबसे ऊपर ग्रुप के नाम पर दबाएँ।',
        'बार-बार की आवाज़ बंद करने के लिए "Notifications बंद (Mute)" चुनें।',
        'यदि किसी अनजान शेयर-बाज़ार या कमाई वाले ग्रुप में जोड़ा गया हो, तो नीचे जाकर "Exit group" दबाएँ।',
      ],
      kn: [
        'ಗ್ರೂಪ್ ಚಾಟ್ ತೆರೆದು ಮೇಲ್ಭಾಗದ ಗ್ರೂಪ್ ಹೆಸರನ್ನು ಒತ್ತಿ.',
        'ಪದೇ ಪದೇ ಶಬ್ದ ಬರದಂತೆ "Mute notifications" ಆಯ್ಕೆಮಾಡಿ.',
        'ಅಪರಿಚಿತರು ಸೇರಿಸಿದ ಹೂಡಿಕೆ ಅಥವಾ ಹಣದ ಗ್ರೂಪ್ ಆಗಿದ್ದರೆ "Exit group" ಒತ್ತಿ ಹೊರಬನ್ನಿ.',
      ],
    },
    safetyTip: {
      en: 'Set Settings -> Privacy -> Groups -> "My Contacts" so unknown scammers cannot add you to random investment groups.',
      hi: 'सेटिंग्स -> गोपनीयता -> ग्रुप्स में "मेरे संपर्क (My Contacts)" चुनें ताकि अनजान लोग आपको ग्रुप में न जोड़ सकें।',
      kn: 'ಸೆಟ್ಟಿಂಗ್ಸ್ -> ಗೌಪ್ಯತೆ -> ಗ್ರೂಪ್ಸ್‌ನಲ್ಲಿ "My Contacts" ಆಯ್ಕೆಮಾಡಿ, ಇದರಿಂದ ಅಪರಿಚಿತರು ನಿಮ್ಮನ್ನು ಸೇರಿಸಲಾರರು.',
    },
    tryInSimulatorPrompt: {
      en: 'Open "Morning Walk Group" in the simulator to see a healthy community group example.',
      hi: 'सिम्युलेटर में "मॉर्निंग वॉक ग्रुप" खोलकर देखें।',
      kn: 'ಅಭ್ಯಾಸದಲ್ಲಿ "Morning Walk Group" ತೆರೆದು ನೋಡಿ.',
    },
  },
  {
    id: 'wa-block-contacts',
    order: 10,
    title: {
      en: '10. How to Block Unwanted Contacts',
      hi: '10. अनचाहे संपर्क को ब्लॉक कैसे करें',
      kn: '10. ಅನಗತ್ಯ ಸಂಪರ್ಕಗಳನ್ನು ಬ್ಲಾಕ್ ಮಾಡುವುದು ಹೇಗೆ',
    },
    summary: {
      en: 'Blocking stops a stranger or nuisance caller from sending you any more messages or calls.',
      hi: 'ब्लॉक करने से कोई भी अजनबी या परेशान करने वाला व्यक्ति आपको फिर संदेश या कॉल नहीं कर सकता।',
      kn: 'ಬ್ಲಾಕ್ ಮಾಡುವುದರಿಂದ ಅಪರಿಚಿತರು ನಿಮಗೆ ಮತ್ತೆ ಸಂದೇಶ ಅಥವಾ ಕರೆ ಮಾಡಲು ಸಾಧ್ಯವಾಗುವುದಿಲ್ಲ.',
    },
    steps: {
      en: [
        'Open the chat from the unknown or unwanted number.',
        'Tap the number at the top (or the 3 dots on the top right -> More -> Block).',
        'Confirm "Block". They are not notified, and they cannot reach you again.',
      ],
      hi: [
        'उस अनजान या परेशान करने वाले नंबर की चैट खोलें।',
        'ऊपर लिखे नंबर पर दबाएँ (या ऊपर तीन बिंदुओं -> More -> Block चुनें)।',
        '"Block" की पुष्टि करें। अब वे आपको संदेश या कॉल नहीं कर पाएँगे।',
      ],
      kn: [
        'ಅಪರಿಚಿತ ಅಥವಾ ಅನಗತ್ಯ ಸಂಖ್ಯೆಯ ಚಾಟ್ ತೆರೆಯಿರಿ.',
        'ಮೇಲಿನ ಸಂಖ್ಯೆಯನ್ನು ಒತ್ತಿ (ಅಥವಾ 3 ಚುಕ್ಕೆಗಳು -> More -> Block).',
        '"Block" ಖಚಿತಪಡಿಸಿ. ಇನ್ನು ಮುಂದೆ ಅವರು ನಿಮಗೆ ಸಂಪರ್ಕಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.',
      ],
    },
    safetyTip: {
      en: 'Never reply angrily to scammers—simply block and delete without engaging.',
      hi: 'ठगों को गुस्से में भी जवाब न दें—सीधे ब्लॉक करें।',
      kn: 'ವಂಚಕರಿಗೆ ಕೋಪದಿಂದಲೂ ಉತ್ತರಿಸಬೇಡಿ—ನೇರವಾಗಿ ಬ್ಲಾಕ್ ಮಾಡಿ.',
    },
    tryInSimulatorPrompt: {
      en: 'Select "+91 98000 00112 (Unknown)" in the simulator and practice tapping "Block Sender".',
      hi: 'सिम्युलेटर में "+91 98000 00112 (Unknown)" चुनें और "संपर्क ब्लॉक करें" दबाकर अभ्यास करें।',
      kn: 'ಅಭ್ಯಾಸದಲ್ಲಿ "+91 98000 00112 (Unknown)" ಆರಿಸಿ "ಬ್ಲಾಕ್ ಮಾಡಿ" ಒತ್ತಿ.',
    },
  },
  {
    id: 'wa-report-accounts',
    order: 11,
    title: {
      en: '11. How to Report Suspicious Accounts',
      hi: '11. संदिग्ध खातों की रिपोर्ट कैसे करें',
      kn: '11. ಅನುಮಾನಾಸ್ಪದ ಖಾತೆಗಳನ್ನು ವರದಿ ಮಾಡುವುದು ಹೇಗೆ',
    },
    summary: {
      en: 'Reporting warns WhatsApp so the same scammer cannot trick other senior citizens.',
      hi: 'रिपोर्ट करने से व्हाट्सऐप को चेतावनी मिलती है ताकि वह ठग दूसरे लोगों को न फँसा सके।',
      kn: 'ವರದಿ ಮಾಡುವುದರಿಂದ ವಾಟ್ಸಾಪ್‌ಗೆ ಎಚ್ಚರಿಕೆ ಹೋಗುತ್ತದೆ ಮತ್ತು ಆ ವಂಚಕ ಇತರರನ್ನು ಮೋಸಗೊಳಿಸಲಾರ.',
    },
    steps: {
      en: [
        'Open the suspicious chat and scroll down inside the contact info screen (or tap the "Report" button WhatsApp shows for unsaved senders).',
        'Tap "Report and Block" so the last few messages are sent to WhatsApp safety reviewers and the chat closes.',
        'If a scam message caused real financial trouble, also report it on Sanchar Saathi Chakshu (sancharsaathi.gov.in).',
      ],
      hi: [
        'संदिग्ध चैट खोलें और संपर्क जानकारी में जाकर "Report" चुनें।',
        '"Report and Block" दबाएँ ताकि व्हाट्सऐप सुरक्षा टीम उस खाते की जाँच कर सके।',
        'यदि कोई बड़ा धोखा हो तो संचार साथी (sancharsaathi.gov.in) पर भी रिपोर्ट करें।',
      ],
      kn: [
        'ಅನುಮಾನಾಸ್ಪದ ಚಾಟ್ ತೆರೆದು ಸಂಪರ್ಕ ವಿವರದಲ್ಲಿ "Report" ಒತ್ತಿ.',
        '"Report and Block" ಒತ್ತುವುದರಿಂದ ಸುರಕ್ಷತಾ ತಂಡ ಪರಿಶೀಲಿಸುತ್ತದೆ.',
        'ತೊಂದರೆಯಾಗಿದ್ದರೆ ಸಂಚಾರ ಸಾಥಿ (sancharsaathi.gov.in) ನಲ್ಲೂ ವರದಿ ಮಾಡಿ.',
      ],
    },
    safetyTip: {
      en: 'Take a screenshot first if money was lost before deleting or clearing the chat.',
      hi: 'यदि पैसे का नुकसान हुआ हो तो चैट हटाने से पहले स्क्रीनशॉट ज़रूर लें।',
      kn: 'ಹಣ ಕಳೆದುಹೋಗಿದ್ದರೆ ಚಾಟ್ ಅಳಿಸುವ ಮೊದಲು ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ತೆಗೆದಿಡಿ.',
    },
    tryInSimulatorPrompt: {
      en: 'Try tapping "Report Suspicious" on the unknown lottery message in the simulator.',
      hi: 'सिम्युलेटर में अनजान इनाम वाले संदेश पर "संदिग्ध रिपोर्ट करें" दबाएँ।',
      kn: 'ಅಭ್ಯಾಸದಲ್ಲಿ ಅಪರಿಚಿತ ಸಂದೇಶದ ಮೇಲೆ "ಅನುಮಾನಾಸ್ಪದ ವರದಿ ಮಾಡಿ" ಒತ್ತಿ.',
    },
  },
  {
    id: 'wa-privacy-settings',
    order: 12,
    title: {
      en: '12. How to Manage Privacy Settings',
      hi: '12. गोपनीयता (Privacy) सेटिंग्स कैसे सुरक्षित रखें',
      kn: '12. ಗೌಪ್ಯತೆ (Privacy) ಸೆಟ್ಟಿಂಗ್ಸ್ ನಿರ್ವಹಿಸುವುದು ಹೇಗೆ',
    },
    summary: {
      en: 'Control who can see your photo, online status, and add you to groups.',
      hi: 'तय करें कि आपकी प्रोफ़ाइल फ़ोटो कौन देख सकता है और आपको ग्रुप में कौन जोड़ सकता है।',
      kn: 'ನಿಮ್ಮ ಫೋಟೋ ಯಾರು ನೋಡಬಹುದು ಮತ್ತು ನಿಮ್ಮನ್ನು ಗ್ರೂಪ್‌ಗಳಿಗೆ ಯಾರು ಸೇರಿಸಬಹುದು ಎಂದು ನಿಯಂತ್ರಿಸಿ.',
    },
    steps: {
      en: [
        'Open WhatsApp -> tap the 3 dots at the top right -> Settings -> Privacy.',
        'Set "Profile photo" to "My contacts" so strangers cannot copy your photo.',
        'Set "Groups" to "My contacts" and turn ON "Silence unknown callers" under Calls.',
      ],
      hi: [
        'व्हाट्सऐप खोलें -> ऊपर तीन बिंदुओं -> Settings -> Privacy पर जाएँ।',
        '"Profile photo" को "My contacts" पर रखें ताकि अजनबी आपकी फ़ोटो न ले सकें।',
        '"Groups" को "My contacts" करें और "Silence unknown callers" चालू करें।',
      ],
      kn: [
        'ವಾಟ್ಸಾಪ್ ತೆರೆಯಿರಿ -> 3 ಚುಕ್ಕೆಗಳು -> Settings -> Privacy ಗೆ ಹೋಗಿ.',
        '"Profile photo" ಅನ್ನು "My contacts" ಗೆ ಹೊಂದಿಸಿ.',
        '"Groups" ಅನ್ನು "My contacts" ಮಾಡಿ ಮತ್ತು "Silence unknown callers" ಆನ್ ಮಾಡಿ.',
      ],
    },
    safetyTip: {
      en: 'Ask a family member once to help enable "Two-Step Verification" (a 6-digit PIN written safely in your home notebook) in Settings -> Account.',
      hi: 'परिवार के साथ मिलकर "Two-Step Verification" चालू करें जिससे कोई आपका व्हाट्सऐप हैक न कर सके।',
      kn: 'ಕುಟುಂಬದವರ ಸಹಾಯದಿಂದ Settings -> Account ನಲ್ಲಿ "Two-Step Verification" ಆನ್ ಮಾಡಿಕೊಳ್ಳಿ.',
    },
    tryInSimulatorPrompt: {
      en: 'Review the privacy checklist in the simulator’s WhatsApp safety banner.',
      hi: 'सिम्युलेटर में व्हाट्सऐप सुरक्षा सुझाव देखें।',
      kn: 'ಅಭ್ಯಾಸದಲ್ಲಿ ವಾಟ್ಸಾಪ್ ಸುರಕ್ಷತಾ ಸೂಚನೆಗಳನ್ನು ಗಮನಿಸಿ.',
    },
  },
  {
    id: 'wa-suspicious-links',
    order: 13,
    title: {
      en: '13. How to Recognise Suspicious Messages & Links',
      hi: '13. संदिग्ध संदेश और लिंक कैसे पहचानें',
      kn: '13. ಅನುಮಾನಾಸ್ಪದ ಸಂದೇಶ ಮತ್ತು ಲಿಂಕ್‌ಗಳನ್ನು ಗುರುತಿಸುವುದು ಹೇಗೆ',
    },
    summary: {
      en: 'Be careful of "Free gifts", "Job from home", ".apk" files, and urgent bank threats on WhatsApp.',
      hi: '"मुफ्त उपहार", "घर बैठे कमाई", ".apk" फ़ाइल और बैंक बंद होने की धमकी वाले लिंक से सावधान रहें।',
      kn: '"ಉಚಿತ ಉಡುಗೊರೆ", "ಮನೆಯಿಂದಲೇ ಕೆಲಸ", ".apk" ಫೈಲ್ ಮತ್ತು ಬ್ಯಾಂಕ್ ಬೆದರಿಕೆ ಲಿಂಕ್‌ಗಳಿಂದ ಎಚ್ಚರವಾಗಿರಿ.',
    },
    steps: {
      en: [
        'Never download files ending in ".apk" sent on WhatsApp (even if named "Bank Update" or "Wedding Card")—they can install harmful apps.',
        'Watch for too-good-to-be-true promises like "Win ₹50,000 today" or "Tap to double your pension".',
        'Even if a friend forwarded a viral message saying "Send to 10 people for free recharge", do not click or forward it.',
      ],
      hi: [
        'व्हाट्सऐप पर आने वाली ".apk" फ़ाइल कभी डाउनलोड न करें (भले ही नाम "बैंक अपडेट" या "शादी का कार्ड" हो)।',
        '"आज ₹50,000 जीतें" या "मुफ्त रिचार्ज" जैसे लालच वाले लिंक पर कभी क्लिक न करें।',
        'भले ही किसी परिचित ने फ़ॉरवर्ड किया हो, संदिग्ध लिंक न खोलें।',
      ],
      kn: [
        'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಬರುವ ".apk" ಫೈಲ್‌ಗಳನ್ನು ಎಂದಿಗೂ ಡೌನ್‌ಲೋಡ್ ಮಾಡಬೇಡಿ (ಅದು "ಮದುವೆ ಕಾರ್ಡ್" ಅಥವಾ "ಬ್ಯಾಂಕ್ ಅಪ್‌ಡೇಟ್" ಹೆಸರಲ್ಲಿದ್ದರೂ ಸರಿ).',
        '"₹50,000 ಗೆಲ್ಲಿ" ಅಥವಾ "ಉಚಿತ ರೀಚಾರ್ಜ್" ಲಿಂಕ್‌ಗಳನ್ನು ಒತ್ತಬೇಡಿ.',
        'ಪರಿಚಿತರು ಫಾರ್ವರ್ಡ್ ಮಾಡಿದ್ದರೂ ಅನುಮಾನಾಸ್ಪದ ಲಿಂಕ್ ತೆರೆಯಬೇಡಿ.',
      ],
    },
    safetyTip: {
      en: 'When in doubt, pause and ask a trusted family member before tapping any link or file.',
      hi: 'ज़रा भी संदेह हो तो किसी लिंक या फ़ाइल पर दबाने से पहले रुकें और परिवार से पूछें।',
      kn: 'ಯಾವುದೇ ಅನುಮಾನ ಬಂದರೆ ಲಿಂಕ್ ಒತ್ತುವ ಮೊದಲು ಕುಟುಂಬದವರನ್ನು ಕೇಳಿ.',
    },
    tryInSimulatorPrompt: {
      en: 'Open "+91 98000 00112 (Unknown)" in the WhatsApp Simulator and inspect the suspicious message clues!',
      hi: 'व्हाट्सऐप सिम्युलेटर में "+91 98000 00112 (Unknown)" खोलें और संदिग्ध संकेत देखें!',
      kn: 'ವಾಟ್ಸಾಪ್ ಅಭ್ಯಾಸದಲ್ಲಿ "+91 98000 00112 (Unknown)" ತೆರೆದು ಅನುಮಾನಾಸ್ಪದ ಸುಳಿವುಗಳನ್ನು ನೋಡಿ!',
    },
  },
];
