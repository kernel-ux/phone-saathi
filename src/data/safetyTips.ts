import type { LocalizedText } from '../types';

export interface SafetyTip {
  id: string;
  title: LocalizedText;
  body: LocalizedText;
}

export const SAFETY_TIPS: SafetyTip[] = [
  {
    id: 'tip-otp',
    title: {
      en: 'Keep Your OTP Private Like Your House Key',
      hi: 'अपना OTP घर की चाबी की तरह गुप्त रखें',
      kn: 'ನಿಮ್ಮ OTP ಅನ್ನು ಮನೆಯ ಬೀಗದ ಕೈಯಂತೆ ರಹಸ್ಯವಾಗಿಡಿ',
    },
    body: {
      en: 'No real bank, government office, or courier company ever needs your 4-digit or 6-digit OTP on a phone call. If anyone asks for an OTP, politely hang up right away.',
      hi: 'कोई भी असली बैंक, सरकारी कार्यालय या कूरियर कंपनी फ़ोन पर आपका OTP नहीं माँगती। यदि कोई OTP पूछे, तो तुरंत फ़ोन रख दें।',
      kn: 'ಯಾವುದೇ ನಿಜವಾದ ಬ್ಯಾಂಕ್ ಅಥವಾ ಸರ್ಕಾರಿ ಕಚೇರಿ ಫೋನ್ ಕರೆಯಲ್ಲಿ ನಿಮ್ಮ OTP ಕೇಳುವುದಿಲ್ಲ. ಯಾರಾದರೂ OTP ಕೇಳಿದರೆ ತಕ್ಷಣ ಕರೆ ಕಟ್ ಮಾಡಿ.',
    },
  },
  {
    id: 'tip-upi-receive',
    title: {
      en: 'You Never Need a PIN to Receive Money',
      hi: 'पैसे लेने के लिए कभी पिन की ज़रूरत नहीं होती',
      kn: 'ಹಣ ಪಡೆಯಲು ಎಂದಿಗೂ ಪಿನ್ ಅಗತ್ಯವಿಲ್ಲ',
    },
    body: {
      en: 'When someone sends money to your bank account via UPI, it arrives automatically. Entering your UPI PIN or scanning a QR code always sends money OUT of your account.',
      hi: 'जब कोई आपको UPI से पैसे भेजता है, तो वे अपने आप खाते में आ जाते हैं। UPI पिन डालने या QR कोड स्कैन करने से पैसे आपके खाते से कटते हैं।',
      kn: 'ಯಾರಾದರೂ ನಿಮಗೆ UPI ಮೂಲಕ ಹಣ ಕಳುಹಿಸಿದರೆ ಅದು ತಾನಾಗಿಯೇ ಬರುತ್ತದೆ. UPI ಪಿನ್ ಹಾಕುವುದರಿಂದ ಅಥವಾ QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡುವುದರಿಂದ ನಿಮ್ಮ ಖಾತೆಯಿಂದ ಹಣ ಕಡಿತವಾಗುತ್ತದೆ.',
    },
  },
  {
    id: 'tip-verify-family',
    title: {
      en: 'Pause & Call Back Before Helping an "Urgent" Message',
      hi: '"तुरंत मदद" वाले संदेश पर पैसे भेजने से पहले कॉल करके जाँचें',
      kn: '"ತುರ್ತು ಸಹಾಯ" ಸಂದೇಶಕ್ಕೆ ಹಣ ಕಳುಹಿಸುವ ಮೊದಲು ಕರೆ ಮಾಡಿ ಪರಿಶೀಲಿಸಿ',
    },
    body: {
      en: 'If a message from an unknown number claims to be your child or relative asking for urgent money, call their saved phone number directly to confirm it is really them.',
      hi: 'यदि किसी अनजान नंबर से आपका बेटा, बेटी या रिश्तेदार बनकर तुरंत पैसे माँगे जाएँ, तो पहले से सेव किए उनके पुराने नंबर पर कॉल करके पक्का करें।',
      kn: 'ಅಪರಿಚಿತ ಸಂಖ್ಯೆಯಿಂದ ನಿಮ್ಮ ಮಕ್ಕಳು ಅಥವಾ ಸಂಬಂಧಿಕರ ಹೆಸರಿನಲ್ಲಿ ತುರ್ತಾಗಿ ಹಣ ಕೇಳಿದರೆ, ನಿಮ್ಮಲ್ಲಿರುವ ಅವರ ಹಳೆಯ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.',
    },
  },
  {
    id: 'tip-bank-number',
    title: {
      en: 'Trust the Number on Your Bank Card, Not Random Search Results',
      hi: 'इंटरनेट सर्च के नंबर नहीं, अपने बैंक कार्ड के पीछे लिखा नंबर इस्तेमाल करें',
      kn: 'ಇಂಟರ್ನೆಟ್ ಹುಡುಕಾಟದ ಸಂಖ್ಯೆಯಲ್ಲ, ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಕಾರ್ಡ್ ಹಿಂದಿರುವ ಸಂಖ್ಯೆ ಬಳಸಿ',
    },
    body: {
      en: 'Fake customer-care numbers often appear at the top of online searches. Look at the back of your debit card or passbook when you need to call your bank.',
      hi: 'ऑनलाइन सर्च में कई बार ठगों के नकली नंबर ऊपर दिखते हैं। बैंक से बात करने के लिए हमेशा अपने डेबिट कार्ड या पासबुक पर छपा नंबर ही देखें।',
      kn: 'ಆನ್‌ಲೈನ್ ಹುಡುಕಾಟದಲ್ಲಿ ನಕಲಿ ಕಸ್ಟಮರ್ ಕೇರ್ ಸಂಖ್ಯೆಗಳು ಕಾಣಿಸಬಹುದು. ಬ್ಯಾಂಕ್‌ಗೆ ಕರೆ ಮಾಡಲು ನಿಮ್ಮ ಡೆಬಿಟ್ ಕಾರ್ಡ್ ಅಥವಾ ಪಾಸ್‌ಬುಕ್‌ನಲ್ಲಿರುವ ಸಂಖ್ಯೆಯನ್ನೇ ಬಳಸಿ.',
    },
  },
  {
    id: 'tip-digital-arrest',
    title: {
      en: 'Police Never Arrest Anyone Over a Video Call',
      hi: 'पुलिस कभी वीडियो कॉल पर "डिजिटल अरेस्ट" नहीं करती',
      kn: 'ಪೊಲೀಸರು ಎಂದಿಗೂ ವೀಡಿಯೊ ಕರೆಯಲ್ಲಿ "ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್" ಮಾಡುವುದಿಲ್ಲ',
    },
    body: {
      en: 'Scammers wearing fake uniforms on video calls may threaten arrest and ask you to pay a fine to stay safe. Real police or courts never demand money over phone or video calls.',
      hi: 'वीडियो कॉल पर नकली वर्दी पहनकर कोई गिरफ्तारी की धमकी दे और पैसे माँगे, तो वह 100% धोखा है। असली पुलिस कभी वीडियो कॉल पर पैसे नहीं माँगती।',
      kn: 'ವೀಡಿಯೊ ಕರೆಯಲ್ಲಿ ನಕಲಿ ಸಮವಸ್ತ್ರ ಧರಿಸಿ ಬಂಧನದ ಬೆದರಿಕೆ ಹಾಕಿ ಹಣ ಕೇಳಿದರೆ ಅದು 100% ವಂಚನೆ. ನಿಜವಾದ ಪೊಲೀಸರು ಎಂದಿಗೂ ಕರೆಯಲ್ಲಿ ಹಣ ಕೇಳುವುದಿಲ್ಲ.',
    },
  },
];
