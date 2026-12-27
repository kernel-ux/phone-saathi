import type { LocalizedList, LocalizedText } from '../types';

export interface PaymentSafetyTopic {
  id: string;
  order: number;
  title: LocalizedText;
  summary: LocalizedText;
  points: LocalizedList;
  exampleNote: LocalizedText;
}

export const PAYMENT_SAFETY_TOPICS: PaymentSafetyTopic[] = [
  {
    id: 'pay-pin-sending',
    order: 1,
    title: {
      en: '1. UPI PIN Is Only for Sending Money',
      hi: '1. UPI पिन केवल पैसे भेजने के लिए होता है',
      kn: '1. UPI ಪಿನ್ ಹಣ ಕಳುಹಿಸಲು ಮಾತ್ರ',
    },
    summary: {
      en: 'Think of your UPI PIN as the key that opens your wallet to take money out.',
      hi: 'अपने UPI पिन को उस चाबी की तरह समझें जो केवल पैसे बाहर निकालने के लिए बटुआ खोलती है।',
      kn: 'ನಿಮ್ಮ UPI ಪಿನ್ ಅನ್ನು ಹಣ ಹೊರತೆಗೆಯಲು ಪರ್ಸ್ ತೆರೆಯುವ ಬೀಗದ ಕೈಯಂತೆ ಭಾವಿಸಿ.',
    },
    points: {
      en: [
        'Receiving money in your bank account happens automatically without pressing any PIN.',
        'If a screen says "Enter PIN to receive ₹2,000" or "Enter PIN for cashback", stop immediately—that is a scam.',
        'Never tell anyone your 4-digit or 6-digit UPI PIN, not even a helpful stranger or caller.',
      ],
      hi: [
        'खाते में पैसे आने के लिए कोई पिन नहीं डालना पड़ता; वे अपने आप जमा हो जाते हैं।',
        'यदि स्क्रीन पर लिखा हो "₹2,000 पाने के लिए पिन डालें" या "कैशबैक के लिए पिन डालें", तो तुरंत रुकें—यह ठगी है।',
        'अपना 4 या 6 अंकों का UPI पिन किसी को भी न बताएँ।',
      ],
      kn: [
        'ನಿಮ್ಮ ಖಾತೆಗೆ ಹಣ ಬರಲು ಯಾವುದೇ ಪಿನ್ ಒತ್ತುವ ಅಗತ್ಯವಿಲ್ಲ; ಅದು ತಾನಾಗಿಯೇ ಬರುತ್ತದೆ.',
        '"₹2,000 ಪಡೆಯಲು ಪಿನ್ ಹಾಕಿ" ಎಂದು ಪರದೆ ತೋರಿಸಿದರೆ ತಕ್ಷಣ ನಿಲ್ಲಿಸಿ—ಅದು ವಂಚನೆ.',
        'ನಿಮ್ಮ 4 ಅಥವಾ 6 ಅಂಕಿಯ UPI ಪಿನ್ ಅನ್ನು ಯಾರಿಗೂ ಹೇಳಬೇಡಿ.',
      ],
    },
    exampleNote: {
      en: 'Safe Habit: Cover your phone screen gently with your other hand when typing your PIN in a shop.',
      hi: 'सुरक्षित आदत: दुकान पर पिन डालते समय दूसरे हाथ से स्क्रीन को हल्का ढक लें।',
      kn: 'ಸುರಕ್ಷಿತ ಅಭ್ಯಾಸ: ಅಂಗಡಿಯಲ್ಲಿ ಪಿನ್ ಹಾಕುವಾಗ ಇನ್ನೊಂದು ಕೈಯಿಂದ ಪರದೆಯನ್ನು ಸ್ವಲ್ಪ ಮರೆಮಾಡಿ.',
    },
  },
  {
    id: 'pay-check-name-amount',
    order: 2,
    title: {
      en: '2. Always Check Two Things Before Paying: Name & Amount',
      hi: '2. भुगतान से पहले हमेशा दो बातें जाँचें: नाम और राशि',
      kn: '2. ಪಾವತಿ ಮಾಡುವ ಮೊದಲು ಎರಡು ವಿಷಯ ಗಮನಿಸಿ: ಹೆಸರು ಮತ್ತು ಮೊತ್ತ',
    },
    summary: {
      en: 'Before you enter your UPI PIN, pause for 3 seconds and read the name and rupee amount clearly.',
      hi: 'अपना UPI पिन डालने से पहले 3 सेकंड रुकें और प्राप्तकर्ता का नाम तथा रुपये की संख्या ध्यान से पढ़ें।',
      kn: 'UPI ಪಿನ್ ಹಾಕುವ ಮೊದಲು 3 ಸೆಕೆಂಡ್ ನಿಂತು, ಹಣ ಪಡೆಯುವವರ ಹೆಸರು ಮತ್ತು ರೂಪಾಯಿ ಮೊತ್ತವನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ಓದಿ.',
    },
    points: {
      en: [
        'Verify the shopkeeper’s or relative’s registered name shown on the screen.',
        'Check the zeros carefully! Make sure ₹500 did not accidentally become ₹5,000.',
        'Wait for the green confirmation tick and payment sound or SMS before leaving the shop.',
      ],
      hi: [
        'स्क्रीन पर दिख रहा दुकानदार या रिश्तेदार का पंजीकृत नाम ज़रूर पढ़ें।',
        'शून्य (0) ध्यान से गिनें! सुनिश्चित करें कि ₹500 की जगह गलती से ₹5,000 न लिखा हो।',
        'दुकान से जाने से पहले हरे रंग का सही निशान और भुगतान की पुष्टि ज़रूर देखें।',
      ],
      kn: [
        'ಪರದೆಯ ಮೇಲೆ ಕಾಣುವ ಅಂಗಡಿಯವರ ಅಥವಾ ಸಂಬಂಧಿಕರ ಹೆಸರನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.',
        'ಸೊನ್ನೆಗಳನ್ನು ಎಚ್ಚರಿಕೆಯಿಂದ ನೋಡಿ! ₹500 ಬದಲು ₹5,000 ಆಗಿಲ್ಲ ತಾನೇ ಎಂದು ಪರಿಶೀಲಿಸಿ.',
        'ಹಸಿರು ಗುರುತು ಮತ್ತು ಪಾವತಿ ಯಶಸ್ವಿ ಸಂದೇಶ ಬರುವವರೆಗೆ ಕಾಯಿರಿ.',
      ],
    },
    exampleNote: {
      en: 'Safe Habit: Take your reading glasses before paying so numbers are crisp and clear.',
      hi: 'सुरक्षित आदत: भुगतान करते समय चश्मा पहन लें ताकि अंक साफ़ दिखें।',
      kn: 'ಸುರಕ್ಷಿತ ಅಭ್ಯಾಸ: ಪಾವತಿಸುವಾಗ ಕನ್ನಡಕ ಧರಿಸಿ ಇದರಿಂದ ಅಂಕೆಗಳು ಸ್ಪಷ್ಟವಾಗಿ ಕಾಣುತ್ತವೆ.',
    },
  },
  {
    id: 'pay-qr-caution',
    order: 3,
    title: {
      en: '3. QR Code Safety: Only Scan Codes at Trusted Shops',
      hi: '3. QR कोड सुरक्षा: केवल भरोसेमंद दुकानों पर ही कोड स्कैन करें',
      kn: '3. QR ಕೋಡ್ ಸುರಕ್ಷತೆ: ನಂಬಿಕಸ್ತ ಅಂಗಡಿಗಳಲ್ಲಿ ಮಾತ್ರ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ',
    },
    summary: {
      en: 'A QR code is like a digital payment address for paying someone—not for receiving gifts or refunds.',
      hi: 'QR कोड किसी को पैसे देने का पता होता है—रिफ़ंड या इनाम पाने का नहीं।',
      kn: 'QR ಕೋಡ್ ಯಾರಿಗಾದರೂ ಹಣ ಪಾವತಿಸುವ ವಿಳಾಸವಿದ್ದಂತೆ—ಹಣ ಪಡೆಯಲು ಅಲ್ಲ.',
    },
    points: {
      en: [
        'Never scan a QR code sent on WhatsApp by a stranger or an online buyer.',
        'Ask the shopkeeper to confirm their name once you scan their counter stand.',
        'Do not scan random QR posters pasted on poles or promising "free recharge".',
      ],
      hi: [
        'किसी अनजान व्यक्ति या ऑनलाइन खरीदार द्वारा व्हाट्सऐप पर भेजा गया QR कोड कभी स्कैन न करें।',
        'दुकान के स्टैंड से स्कैन करने पर दुकानदार से एक बार नाम की पुष्टि कर लें।',
        '"मुफ्त रिचार्ज" वाले अनजान पोस्टरों के QR कोड स्कैन न करें।',
      ],
      kn: [
        'ಅಪರಿಚಿತರು ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕಳುಹಿಸಿದ QR ಕೋಡ್ ಅನ್ನು ಎಂದಿಗೂ ಸ್ಕ್ಯಾನ್ ಮಾಡಬೇಡಿ.',
        'ಅಂಗಡಿಯ ಕೌಂಟರ್‌ನಲ್ಲಿ ಸ್ಕ್ಯಾನ್ ಮಾಡಿದ ನಂತರ ಹೆಸರನ್ನು ಅಂಗಡಿಯವರೊಂದಿಗೆ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.',
        '"ಉಚಿತ ರೀಚಾರ್ಜ್" ಎಂಬ ರಸ್ತೆ ಬದಿಯ ಪೋಸ್ಟರ್ QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಬೇಡಿ.',
      ],
    },
    exampleNote: {
      en: 'Safe Habit: If you want someone to pay you, simply give them your mobile number or your own "Receive Money" QR—you do not scan theirs.',
      hi: 'सुरक्षित आदत: यदि किसी को आपको पैसे भेजने हैं, तो वे आपका कोड स्कैन करेंगे—आप उनका नहीं।',
      kn: 'ಸುರಕ್ಷಿತ ಅಭ್ಯಾಸ: ಯಾರಾದರೂ ನಿಮಗೆ ಹಣ ಕಳುಹಿಸಬೇಕಿದ್ದರೆ, ಅವರು ನಿಮ್ಮ QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಬೇಕು—ನೀವು ಅವರದಲ್ಲ.',
    },
  },
  {
    id: 'pay-collect-requests',
    order: 4,
    title: {
      en: '4. Reject Unexpected "Pay / Collect" Requests',
      hi: '4. अनजान "Pay / Collect" अनुरोध को अस्वीकार (Decline) करें',
      kn: '4. ಅಪರಿಚಿತ "Pay / Collect" ವಿನಂತಿಗಳನ್ನು ತಿರಸ್ಕರಿಸಿ (Decline)',
    },
    summary: {
      en: 'Sometimes scammers send a payment request disguised with words like "Prize Approved" or "Electricity Refund".',
      hi: 'कभी-कभी ठग "इनाम स्वीकृत" या "बिजली बिल रिफ़ंड" लिखकर पैसे काटने का अनुरोध भेजते हैं।',
      kn: 'ಕೆಲವೊಮ್ಮೆ ವಂಚಕರು "ಬಹುಮಾನ" ಅಥವಾ "ವಿದ್ಯುತ್ ಬಿಲ್ ಮರುಪಾವತಿ" ಎಂದು ಬರೆದು ಹಣ ಕೇಳುವ ವಿನಂತಿ ಕಳುಹಿಸುತ್ತಾರೆ.',
    },
    points: {
      en: [
        'A button saying "Pay" or "Approve" takes money OUT of your bank account.',
        'If you did not request a bill payment yourself, tap "Decline" or close the app.',
        'Check your bank passbook or official app balance separately to verify any claim.',
      ],
      hi: [
        '"Pay" या "Approve" बटन दबाने से पैसे आपके खाते से बाहर जाते हैं।',
        'यदि आपने खुद कोई बिल नहीं मँगवाया है, तो "Decline" दबाएँ या ऐप बंद कर दें।',
        'किसी भी दावे की जाँच के लिए अलग से अपना बैंक बैलेंस देखें।',
      ],
      kn: [
        '"Pay" ಅಥವಾ "Approve" ಒತ್ತುವುದರಿಂದ ನಿಮ್ಮ ಖಾತೆಯಿಂದ ಹಣ ಕಡಿತವಾಗುತ್ತದೆ.',
        'ನೀವೇ ಸ್ವತಃ ಬಿಲ್ ಪಾವತಿಸದಿದ್ದರೆ, "Decline" ಒತ್ತಿ ಅಥವಾ ಆ್ಯಪ್ ಮುಚ್ಚಿ.',
        'ಯಾವುದೇ ಹಣ ಬಂದಿದೆಯೇ ಎಂದು ಪ್ರತ್ಯೇಕವಾಗಿ ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಬ್ಯಾಲೆನ್ಸ್ ಪರಿಶೀಲಿಸಿ.',
      ],
    },
    exampleNote: {
      en: 'Safe Habit: Never rush when a notification pops up. Read "Pay" vs "Received" carefully.',
      hi: 'सुरक्षित आदत: कोई सूचना आने पर जल्दबाज़ी न करें। ध्यान से देखें कि पैसा आ रहा है या जा रहा है।',
      kn: 'ಸುರಕ್ಷಿತ ಅಭ್ಯಾಸ: ನೋಟಿಫಿಕೇಶನ್ ಬಂದಾಗ ಅವಸರ ಪಡಬೇಡಿ. ಹಣ ಬರುತ್ತಿದೆಯೇ ಅಥವಾ ಹೋಗುತ್ತಿದೆಯೇ ಎಂದು ಓದಿ.',
    },
  },
];
