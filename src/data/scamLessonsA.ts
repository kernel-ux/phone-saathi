import type { ScamLesson } from '../types';

export const SCAM_LESSONS_A: ScamLesson[] = [
  {
    id: 'scam-otp',
    order: 1,
    category: 'payments',
    title: { en: '1. OTP Scams', hi: '1. OTP धोखाधड़ी', kn: '1. OTP ವಂಚನೆಗಳು' },
    shortTag: { en: 'Most Common', hi: 'सबसे आम', kn: 'ಅತ್ಯಂತ ಸಾಮಾನ್ಯ' },
    whatIsIt: {
      en: 'An OTP (One-Time Password) is a temporary 4-digit or 6-digit security key sent to your phone to prove YOU are approving a payment or login. Scammers trick you into reading that secret number aloud.',
      hi: 'OTP एक 4 या 6 अंकों की गुप्त चाबी है जो आपके खाते से भुगतान या लॉगिन पक्का करने के लिए आती है। ठग बातों में उलझाकर आपसे यह नंबर पूछ लेते हैं।',
      kn: 'OTP ಎಂದರೆ ಪಾವತಿ ಅಥವಾ ಲಾಗಿನ್ ಖಚಿತಪಡಿಸಲು ನಿಮ್ಮ ಫೋನ್‌ಗೆ ಬರುವ ತಾತ್ಕಾಲಿಕ ರಹಸ್ಯ ಸಂಖ್ಯೆ. ವಂಚಕರು ನಿಮ್ಮನ್ನು ಮೋಸಗೊಳಿಸಿ ಅದನ್ನು ಕೇಳುತ್ತಾರೆ.',
    },
    howItHappens: {
      en: 'Someone calls politely pretending to be from a bank, pension office, reward department, or delivery company. They say "Just tell me the 6-digit code sent to your SMS so we can update your form or refund." In reality, that OTP lets them transfer money out of your account.',
      hi: 'कोई व्यक्ति बैंक, पेंशन विभाग या डिलीवरी सेवा का अधिकारी बनकर मीठे स्वर में कॉल करता है और कहता है "सिर्फ सत्यापन के लिए SMS वाला 6 अंकों का कोड बता दीजिए।" असल में उसी कोड से वे आपके खाते से पैसे निकालते हैं।',
      kn: 'ಬ್ಯಾಂಕ್, ಪೆನ್ಷನ್ ಅಥವಾ ಕೊರಿಯರ್ ಸಿಬ್ಬಂದಿ ಎಂದು ಕರೆ ಮಾಡಿ "ಪರಿಶೀಲನೆಗೆ SMS ಕೋಡ್ ಹೇಳಿ" ಎನ್ನುತ್ತಾರೆ. ವಾಸ್ತವವಾಗಿ ಆ OTP ನಿಮ್ಮ ಖಾತೆಯಿಂದ ಹಣ ತೆಗೆಯಲು ಬಳಸುತ್ತಾರೆ.',
    },
    exampleLabel: { en: 'Fictional Phone Call Example', hi: 'काल्पनिक फ़ोन कॉल उदाहरण', kn: 'ಕಾಲ್ಪನಿಕ ಫೋನ್ ಕರೆ ಉದಾಹರಣೆ' },
    exampleTitle: {
      en: 'Caller claiming "Pension / Card Renewal Verification"',
      hi: '"पेंशन / कार्ड नवीनीकरण सत्यापन" के नाम पर कॉल',
      kn: '"ಪೆನ್ಷನ್ / ಕಾರ್ಡ್ ನವೀಕರಣ" ಹೆಸರಿನಲ್ಲಿ ಕರೆ',
    },
    exampleSender: 'Caller: +91 90000 00111 (Fictional)',
    exampleMessage: {
      en: '"Namaste ji, your senior-citizen card points worth ₹2,500 expire tonight. I am sending a 6-digit verification number on SMS—please read it out quickly so I can credit it."',
      hi: '"नमस्ते जी, आपके कार्ड के ₹2,500 के पॉइंट्स आज रात समाप्त हो रहे हैं। मैंने SMS पर 6 अंकों का कोड भेजा है, जल्दी पढ़कर बता दीजिए ताकि पैसे खाते में आ जाएँ।"',
      kn: '"ನಮಸ್ಕಾರ, ನಿಮ್ಮ ಕಾರ್ಡ್‌ನ ₹2,500 ಪಾಯಿಂಟ್ಸ್ ಇಂದೇ ಮುಗಿಯುತ್ತದೆ. SMS ಮೂಲಕ ಬಂದಿರುವ 6 ಅಂಕಿಯ ಕೋಡ್ ಬೇಗ ಹೇಳಿ, ಹಣ ಹಾಕುತ್ತೇನೆ."',
    },
    warningSigns: {
      en: [
        'Caller asks for a 4-digit or 6-digit OTP arriving via SMS.',
        'Creates artificial deadline ("expires tonight", "within 5 minutes").',
        'Calls from a regular 10-digit mobile number.',
      ],
      hi: [
        'कॉल करने वाला SMS से आया 4 या 6 अंकों का OTP पूछ रहा है।',
        'तुरंत फैसला लेने का दबाव ("आज रात समाप्त होगा", "5 मिनट में")।',
        'सामान्य 10 अंकों के मोबाइल नंबर से कॉल आना।',
      ],
      kn: [
        'SMS ಮೂಲಕ ಬಂದ OTP ಹೇಳಲು ಕೇಳುತ್ತಿದ್ದಾರೆ.',
        'ತುರ್ತು ಸಮಯದ ಒತ್ತಡ ("ಇಂದೇ ಮುಗಿಯುತ್ತದೆ").',
        'ಸಾಮಾನ್ಯ 10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯಿಂದ ಕರೆ.',
      ],
    },
    neverShare: {
      en: ['Any OTP received by SMS or WhatsApp', 'Your ATM PIN or UPI PIN', 'Card expiry date or CVV'],
      hi: ['SMS या व्हाट्सऐप पर आया कोई भी OTP', 'ATM या UPI पिन', 'कार्ड की समाप्ति तिथि या CVV'],
      kn: ['SMS ಅಥವಾ ವಾಟ್ಸಾಪ್‌ಗೆ ಬಂದ ಯಾವುದೇ OTP', 'ATM ಅಥವಾ UPI ಪಿನ್', 'ಕಾರ್ಡ್ CVV'],
    },
    whatToDo: {
      en: [
        'Say "I do not share OTPs on phone calls" and hang up immediately.',
        'Remember: real banks clearly write "Do NOT share this OTP with anyone" inside the SMS itself.',
      ],
      hi: [
        'कहें "मैं फ़ोन पर OTP नहीं बताता" और तुरंत कॉल काट दें।',
        'SMS में खुद लिखा होता है: "यह OTP किसी से साझा न करें"—उसे ध्यान से पढ़ें।',
      ],
      kn: [
        '"ನಾನು ಫೋನ್‌ನಲ್ಲಿ OTP ಹೇಳುವುದಿಲ್ಲ" ಎಂದು ತಕ್ಷಣ ಕರೆ ಕಟ್ ಮಾಡಿ.',
        'SMS ನಲ್ಲಿಯೇ "ಯಾರೊಂದಿಗೂ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ" ಎಂದು ಬರೆದಿರುತ್ತದೆ, ಅದನ್ನು ಓದಿ.',
      ],
    },
    ifAlreadyAffected: {
      en: [
        'Call your bank’s official helpline (printed on your card/passbook) immediately to freeze transactions.',
        'Dial 1930 and file a complaint at cybercrime.gov.in as fast as possible.',
      ],
      hi: [
        'तुरंत अपने बैंक कार्ड या पासबुक पर लिखे आधिकारिक नंबर पर कॉल करके खाता/कार्ड रोकें।',
        'जितनी जल्दी हो सके 1930 पर कॉल करें और cybercrime.gov.in पर शिकायत दर्ज करें।',
      ],
      kn: [
        'ತಕ್ಷಣ ಬ್ಯಾಂಕ್ ಕಾರ್ಡ್‌ನಲ್ಲಿರುವ ಅಧಿಕೃತ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿ ಖಾತೆ ಸ್ಥಗಿತಗೊಳಿಸಿ.',
        'ತಕ್ಷಣ 1930 ಗೆ ಕರೆ ಮಾಡಿ ಮತ್ತು cybercrime.gov.in ನಲ್ಲಿ ದೂರು ದಾಖಲಿಸಿ.',
      ],
    },
  },
  {
    id: 'scam-upi-fraud',
    order: 2,
    category: 'payments',
    title: { en: '2. UPI and Payment Fraud', hi: '2. UPI और भुगतान धोखाधड़ी', kn: '2. UPI ಮತ್ತು ಪಾವತಿ ವಂಚನೆ' },
    shortTag: { en: 'PIN Trap', hi: 'पिन जाल', kn: 'ಪಿನ್ ಬಲೆ' },
    whatIsIt: {
      en: 'Fraudsters trick learners into approving a "Collect / Pay Request" or scanning a QR code while pretending they are sending you money, cashback, or rent.',
      hi: 'ठग आपको पैसे या कैशबैक भेजने का नाटक करके आपसे "Pay Request" मंज़ूर करवाते हैं या QR कोड स्कैन करवाकर आपके खाते से पैसे काट लेते हैं।',
      kn: 'ನಿಮಗೆ ಹಣ ಅಥವಾ ಕ್ಯಾಶ್‌ಬ್ಯಾಕ್ ಕಳುಹಿಸುವುದಾಗಿ ನಂಬಿಸಿ "Pay Request" ಒಪ್ಪಿಕೊಳ್ಳಲು ಅಥವಾ QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಲು ಹೇಳಿ ಹಣ ಕದಿಯುವ ವಂಚನೆ.',
    },
    howItHappens: {
      en: 'A stranger (such as a fake buyer or fake reward agent) sends a UPI payment request with misleading text like "Receive ₹3,000 Refund". As soon as you press Pay and enter your UPI PIN, ₹3,000 leaves your bank account.',
      hi: 'कोई नकली खरीदार या एजेंट "₹3,000 रिफ़ंड पाएँ" लिखकर भुगतान अनुरोध भेजता है। जैसे ही आप Pay दबाकर पिन डालते हैं, आपके खाते से पैसे कट जाते हैं।',
      kn: 'ವಂಚಕರು "₹3,000 ಮರುಪಾವತಿ ಪಡೆಯಿರಿ" ಎಂಬ ಬರಹದೊಂದಿಗೆ ಹಣ ಕೇಳುವ ವಿನಂತಿ ಕಳುಹಿಸುತ್ತಾರೆ. ಪಿನ್ ಹಾಕಿದ ತಕ್ಷಣ ನಿಮ್ಮ ಖಾತೆಯಿಂದ ಹಣ ಕಡಿತವಾಗುತ್ತದೆ.',
    },
    exampleLabel: { en: 'Fictional UPI Request Preview', hi: 'काल्पनिक UPI अनुरोध उदाहरण', kn: 'ಕಾಲ್ಪನಿಕ UPI ವಿನಂತಿ ಉದಾಹರಣೆ' },
    exampleTitle: {
      en: 'Disguised Collect Request ("Enter PIN to Receive")',
      hi: '"पैसे पाने के लिए पिन डालें" वाला नकली अनुरोध',
      kn: '"ಹಣ ಪಡೆಯಲು ಪಿನ್ ಹಾಕಿ" ಎಂಬ ನಕಲಿ ವಿನಂತಿ',
    },
    exampleSender: 'UPI Demo: PRIZE_CLAIM_DEMO@example',
    exampleMessage: {
      en: '"Request from PRIZE_CLAIM_DEMO: Pay ₹4,999 — Note: Enter UPI PIN to receive ₹4,999 Festival Gift immediately."',
      hi: '"अनुरोध: PRIZE_CLAIM_DEMO को ₹4,999 दें — नोट: ₹4,999 त्योहार उपहार पाने के लिए पिन डालें।"',
      kn: '"ವಿನಂತಿ: PRIZE_CLAIM_DEMO ಗೆ ₹4,999 ಪಾವತಿಸಿ — ₹4,999 ಉಡುಗೊರೆ ಪಡೆಯಲು ಪಿನ್ ಹಾಕಿ."',
    },
    warningSigns: {
      en: [
        'Being asked to enter your UPI PIN in order to RECEIVE money.',
        'Seeing words like "Pay" or "Approve Request" when expecting incoming cash.',
        'A stranger sending you a QR code to scan for receiving payment.',
      ],
      hi: [
        'पैसे लेने के लिए UPI पिन डालने को कहा जाना।',
        'आने वाले पैसों की जगह स्क्रीन पर "Pay" या "Approve" दिखना।',
        'किसी अजनबी का पैसे देने के नाम पर QR कोड भेजना।',
      ],
      kn: [
        'ಹಣ ಪಡೆಯಲು UPI ಪಿನ್ ಹಾಕಲು ಕೇಳುವುದು.',
        'ಪರದೆಯಲ್ಲಿ "Pay" ಅಥವಾ "Approve" ಬಟನ್ ಕಾಣಿಸುವುದು.',
        'ಹಣ ಕೊಡಲು QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಲು ಹೇಳುವುದು.',
      ],
    },
    neverShare: {
      en: ['Your 4-digit or 6-digit UPI PIN', 'Your banking app login password'],
      hi: ['आपका 4 या 6 अंकों का UPI पिन', 'बैंक ऐप पासवर्ड'],
      kn: ['ನಿಮ್ಮ 4 ಅಥವಾ 6 ಅಂಕಿಯ UPI ಪಿನ್', 'ಬ್ಯಾಂಕ್ ಆ್ಯಪ್ ಪಾಸ್‌ವರ್ಡ್'],
    },
    whatToDo: {
      en: [
        'Tap "Decline" immediately and block the requester.',
        'Remember: incoming UPI money enters your account automatically without your PIN.',
      ],
      hi: [
        'तुरंत "Decline (अस्वीकार)" दबाएँ और उस आईडी को ब्लॉक करें।',
        'याद रखें: खाते में पैसे आने के लिए कभी पिन नहीं डालना पड़ता।',
      ],
      kn: [
        'ತಕ್ಷಣ "Decline" ಒತ್ತಿ ಮತ್ತು ಆ ವ್ಯಕ್ತಿಯನ್ನು ಬ್ಲಾಕ್ ಮಾಡಿ.',
        'ನೆನಪಿಡಿ: ನಿಮ್ಮ ಖಾತೆಗೆ ಹಣ ಬರಲು ಪಿನ್ ಅಗತ್ಯವೇ ಇಲ್ಲ.',
      ],
    },
    ifAlreadyAffected: {
      en: [
        'Note the UPI Transaction ID and report immediately on 1930 and cybercrime.gov.in.',
        'Inform your bank branch or official helpline so they can track and block the recipient.',
      ],
      hi: [
        'UPI ट्रांज़ैक्शन आईडी लिखें और तुरंत 1930 व cybercrime.gov.in पर रिपोर्ट करें।',
        'अपने बैंक को तुरंत सूचित करें।',
      ],
      kn: [
        'UPI ವಹಿವಾಟು ಸಂಖ್ಯೆಯನ್ನು ಬರೆದಿಟ್ಟು ತಕ್ಷಣ 1930 ಮತ್ತು cybercrime.gov.in ಗೆ ವರದಿ ಮಾಡಿ.',
        'ನಿಮ್ಮ ಬ್ಯಾಂಕ್‌ಗೆ ತಕ್ಷಣ ತಿಳಿಸಿ.',
      ],
    },
  },
  {
    id: 'scam-fake-bank-call',
    order: 3,
    category: 'calls',
    title: { en: '3. Fake Bank Calls', hi: '3. नकली बैंक कॉल', kn: '3. ನಕಲಿ ಬ್ಯಾಂಕ್ ಕರೆಗಳು' },
    shortTag: { en: 'Impersonation', hi: 'नकली अधिकारी', kn: 'ನಕಲಿ ಅಧಿಕಾರಿ' },
    whatIsIt: {
      en: 'A caller pretends to be your bank manager or card security officer to frighten you about a "card block" or "wrong deduction" and steal banking details.',
      hi: 'कोई व्यक्ति आपके बैंक का मैनेजर या सुरक्षा अधिकारी बनकर "कार्ड बंद होने" या "गलत पैसे कटने" का डर दिखाता है और आपकी जानकारी चुराता है।',
      kn: 'ಬ್ಯಾಂಕ್ ಮ್ಯಾನೇಜರ್ ಅಥವಾ ಭದ್ರತಾ ಅಧಿಕಾರಿ ಎಂದು ನಟಿಸಿ "ಕಾರ್ಡ್ ಬ್ಲಾಕ್" ಅಥವಾ "ಹಣ ಕಡಿತ"ದ ಭಯ ಹುಟ್ಟಿಸಿ ಮಾಹಿತಿ ಕದಿಯುವ ವಂಚನೆ.',
    },
    howItHappens: {
      en: 'They may already know your name or branch area from leaked marketing lists, making them sound convincing. They ask for your card digits, CVV, or OTP to "unblock" your card.',
      hi: 'उनके पास कहीं से आपका नाम या शाखा का नाम हो सकता है जिससे वे असली लगें। वे कार्ड चालू करने के नाम पर कार्ड नंबर, CVV या OTP माँगते हैं।',
      kn: 'ಅವರಿಗೆ ನಿಮ್ಮ ಹೆಸರು ತಿಳಿದಿರಬಹುದು, ಇದರಿಂದ ನಿಜವೆಂದು ನಂಬಿಸುತ್ತಾರೆ. ಕಾರ್ಡ್ ಸರಿಪಡಿಸಲು ಕಾರ್ಡ್ ನಂಬರ್, CVV ಅಥವಾ OTP ಕೇಳುತ್ತಾರೆ.',
    },
    exampleLabel: { en: 'Fictional Call Script', hi: 'काल्पनिक कॉल बातचीत', kn: 'ಕಾಲ್ಪನಿಕ ಕರೆ ಸಂಭಾಷಣೆ' },
    exampleTitle: {
      en: 'Fake "Debit Card Deactivation" Warning',
      hi: 'नकली "डेबिट कार्ड बंद होने" की चेतावनी',
      kn: 'ನಕಲಿ "ಡೆಬಿಟ್ ಕಾರ್ಡ್ ಸ್ಥಗಿತ" ಎಚ್ಚರಿಕೆ',
    },
    exampleSender: 'Unknown Mobile: +91 90000 00203 (Fictional)',
    exampleMessage: {
      en: '"Madam, your Suraksha Demo Bank debit card is being deactivated today. Tell me the 16-digit number on the front and the 3-digit CVV on the back so I can keep it active."',
      hi: '"मैडम, आपका सुरक्षा डेमो बैंक कार्ड आज बंद हो रहा है। इसे चालू रखने के लिए कार्ड पर लिखे 16 अंक और पीछे का 3 अंकों का CVV बताइए।"',
      kn: '"ಮೇಡಮ್, ನಿಮ್ಮ ಡೆಬಿಟ್ ಕಾರ್ಡ್ ಇಂದು ಬಂದ್ ಆಗುತ್ತಿದೆ. ಅದನ್ನು ಚಾಲೂ ಇಡಲು ಕಾರ್ಡ್‌ನ 16 ಅಂಕೆ ಮತ್ತು ಹಿಂದಿರುವ 3 ಅಂಕಿಯ CVV ಹೇಳಿ."',
    },
    warningSigns: {
      en: [
        'Asking for 16-digit card number, expiry date, 3-digit CVV, ATM PIN, or OTP.',
        'Urgency or mild threats ("card will stop working in 1 hour").',
        'Calling from a personal mobile number.',
      ],
      hi: [
        'कार्ड के 16 अंक, अंतिम तिथि, 3 अंकों का CVV, ATM पिन या OTP पूछना।',
        '1 घंटे में कार्ड बंद होने की धमकी।',
        'निजी मोबाइल नंबर से कॉल आना।',
      ],
      kn: [
        'ಕಾರ್ಡ್ ನಂಬರ್, CVV, ATM ಪಿನ್ ಅಥವಾ OTP ಕೇಳುವುದು.',
        '1 ಗಂಟೆಯಲ್ಲಿ ಕಾರ್ಡ್ ಬಂದ್ ಆಗುತ್ತದೆ ಎಂಬ ಬೆದರಿಕೆ.',
        'ವೈಯಕ್ತಿಕ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯಿಂದ ಕರೆ.',
      ],
    },
    neverShare: {
      en: ['Debit/Credit card number, Expiry, CVV', 'ATM PIN or Netbanking password', 'OTP codes'],
      hi: ['कार्ड नंबर, समाप्ति तिथि, CVV', 'ATM पिन या नेटबैंकिंग पासवर्ड', 'OTP कोड'],
      kn: ['ಕಾರ್ಡ್ ಸಂಖ್ಯೆ, ಎಕ್ಸ್‌ಪೈರಿ, CVV', 'ATM ಪಿನ್ ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್', 'OTP ಕೋಡ್'],
    },
    whatToDo: {
      en: [
        'Hang up calmly.',
        'Look at the official helpline printed on the back of your card (or visit your branch) to verify.',
      ],
      hi: [
        'शांति से कॉल काट दें।',
        'संदेह होने पर अपने कार्ड के पीछे छपे आधिकारिक नंबर पर कॉल करें या बैंक शाखा जाएँ।',
      ],
      kn: [
        'ಶಾಂತವಾಗಿ ಕರೆ ಕಟ್ ಮಾಡಿ.',
        'ನಿಮ್ಮ ಕಾರ್ಡ್ ಹಿಂದಿರುವ ಅಧಿಕೃತ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿ ಅಥವಾ ಬ್ಯಾಂಕ್ ಶಾಖೆಗೆ ಭೇಟಿ ನೀಡಿ.',
      ],
    },
    ifAlreadyAffected: {
      en: [
        'Ask your bank to hotlist/block the card immediately and issue a new one.',
        'Report any unauthorised debit on 1930 and cybercrime.gov.in.',
      ],
      hi: [
        'तुरंत बैंक से कार्ड ब्लॉक करवाएँ और नया कार्ड बनवाएँ।',
        'यदि पैसा कटा हो तो 1930 और cybercrime.gov.in पर रिपोर्ट करें।',
      ],
      kn: [
        'ತಕ್ಷಣ ಬ್ಯಾಂಕ್‌ಗೆ ಕರೆ ಮಾಡಿ ಕಾರ್ಡ್ ಬ್ಲಾಕ್ ಮಾಡಿಸಿ.',
        'ಹಣ ಕಡಿತವಾಗಿದ್ದರೆ 1930 ಮತ್ತು cybercrime.gov.in ಗೆ ವರದಿ ಮಾಡಿ.',
      ],
    },
  },
  {
    id: 'scam-kyc',
    order: 4,
    category: 'messages',
    title: { en: '4. KYC Update Scams', hi: '4. KYC अपडेट धोखाधड़ी', kn: '4. KYC ಅಪ್‌ಡೇಟ್ ವಂಚನೆಗಳು' },
    shortTag: { en: 'Very Common', hi: 'बहुत आम', kn: 'ಬಹಳ ಸಾಮಾನ್ಯ' },
    whatIsIt: {
      en: 'Messages or calls claiming your bank account, SIM card, or wallet KYC has expired and will stop working unless you update via a link or call.',
      hi: 'संदेश या कॉल द्वारा दावा किया जाता है कि आपका बैंक, सिम कार्ड या वॉलेट का KYC समाप्त हो गया है और लिंक न दबाने पर नंबर या खाता बंद हो जाएगा।',
      kn: 'ನಿಮ್ಮ ಬ್ಯಾಂಕ್, ಸಿಮ್ ಅಥವಾ ವ್ಯಾಲೆಟ್ KYC ಮುಗಿದಿದೆ, ಲಿಂಕ್ ಒತ್ತಿ ಅಪ್‌ಡೇಟ್ ಮಾಡದಿದ್ದರೆ ಬಂದ್ ಆಗುತ್ತದೆ ಎಂದು ಹೆದರಿಸುವ ವಂಚನೆ.',
    },
    howItHappens: {
      en: 'Scammers send fake SMS or WhatsApp notices with urgent threats like "Account suspended in 24 hours". Clicking their link opens a fake look-alike bank page asking for your PIN, password, or OTP.',
      hi: 'ठग "24 घंटे में खाता बंद" लिखकर नकली लिंक भेजते हैं। लिंक खोलने पर बैंक जैसा दिखने वाला नकली पेज खुलता है जो पासवर्ड, पिन या OTP चुरा लेता है।',
      kn: '"24 ಗಂಟೆಯಲ್ಲಿ ಖಾತೆ ಬಂದ್" ಎಂದು ನಕಲಿ ಲಿಂಕ್ ಕಳುಹಿಸುತ್ತಾರೆ. ಆ ಲಿಂಕ್ ಬ್ಯಾಂಕ್ ತರಹದ ನಕಲಿ ಪುಟಕ್ಕೆ ಕರೆದೊಯ್ದು ನಿಮ್ಮ ಪಿನ್, ಪಾಸ್‌ವರ್ಡ್ ಕದಿಯುತ್ತದೆ.',
    },
    exampleLabel: { en: 'Fictional KYC SMS Example', hi: 'काल्पनिक KYC संदेश उदाहरण', kn: 'ಕಾಲ್ಪನಿಕ KYC ಸಂದೇಶ ಉದಾಹರಣೆ' },
    exampleTitle: { en: 'Fake SIM / Bank KYC Threat', hi: 'नकली सिम / बैंक KYC धमकी', kn: 'ನಕಲಿ ಸಿಮ್ / ಬ್ಯಾಂಕ್ KYC ಬೆದರಿಕೆ' },
    exampleSender: 'AD-981002 (Fictional)',
    exampleMessage: {
      en: '"NOTICE: Your Mobile SIM & Bank KYC is pending. Your SIM will stop in 2 hours. Complete online KYC now: [fictional-kyc-update — disabled non-link]"',
      hi: '"सूचना: आपका सिम और बैंक KYC लंबित है। 2 घंटे में सिम बंद हो जाएगा। अभी पूरा करें: [काल्पनिक नकली लिंक]"',
      kn: '"ಸೂಚನೆ: ನಿಮ್ಮ ಸಿಮ್ ಮತ್ತು ಬ್ಯಾಂಕ್ KYC ಬಾಕಿ ಇದೆ. 2 ಗಂಟೆಯಲ್ಲಿ ಸಿಮ್ ಬಂದ್ ಆಗುತ್ತದೆ. ಈಗಲೇ ಪೂರ್ಣಗೊಳಿಸಿ: [ಕಾಲ್ಪನಿಕ ನಕಲಿ ಲಿಂಕ್]"',
    },
    warningSigns: {
      en: [
        'Short threat window ("2 hours", "today evening").',
        'Includes an unfamiliar link or asks you to call a random 10-digit mobile number.',
        'Threatens sudden SIM card or bank closure.',
      ],
      hi: [
        'बहुत कम समय की धमकी ("2 घंटे में", "आज शाम")।',
        'अनजान लिंक या 10 अंकों के सामान्य नंबर पर कॉल करने को कहना।',
        'तुरंत सिम या बैंक खाता बंद करने की धमकी।',
      ],
      kn: [
        'ಕಡಿಮೆ ಸಮಯದ ಬೆದರಿಕೆ ("2 ಗಂಟೆಯಲ್ಲಿ").',
        'ಅಪರಿಚಿತ ಲಿಂಕ್ ಅಥವಾ ಸಾಮಾನ್ಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಲು ಹೇಳುವುದು.',
        'ಸಿಮ್ ಅಥವಾ ಖಾತೆ ಬಂದ್ ಮಾಡುವ ಬೆದರಿಕೆ.',
      ],
    },
    neverShare: {
      en: ['Bank password or PIN on any SMS link form', 'Aadhaar/PAN photos with random numbers', 'OTPs'],
      hi: ['SMS लिंक से खुले किसी भी पेज पर पासवर्ड या पिन', 'अनजान नंबरों पर आधार/पैन फ़ोटो', 'OTP'],
      kn: ['SMS ಲಿಂಕ್‌ಗಳಲ್ಲಿ ಪಾಸ್‌ವರ್ಡ್ ಅಥವಾ ಪಿನ್', 'ಅಪರಿಚಿತರಿಗೆ ಆಧಾರ್/ಪ್ಯಾನ್ ಫೋಟೋ', 'OTP'],
    },
    whatToDo: {
      en: [
        'Ignore and delete the message.',
        'To check if KYC is actually due, visit your bank branch or telecom store in person.',
      ],
      hi: [
        'संदेश को अनदेखा करें और हटा दें।',
        'KYC सच में ज़रूरी है या नहीं, यह जानने के लिए सीधे अपनी बैंक शाखा या मोबाइल स्टोर पर जाएँ।',
      ],
      kn: [
        'ಸಂದೇಶವನ್ನು ನಿರ್ಲಕ್ಷಿಸಿ ಅಳಿಸಿ.',
        'ನಿಜವಾಗಿಯೂ KYC ಅಗತ್ಯವಿದೆಯೇ ಎಂದು ತಿಳಿಯಲು ನೇರವಾಗಿ ಬ್ಯಾಂಕ್ ಶಾಖೆಗೆ ಭೇಟಿ ನೀಡಿ.',
      ],
    },
    ifAlreadyAffected: {
      en: [
        'Change your banking password immediately using your official app or branch.',
        'Call 1930 and report the suspicious SMS/number on sancharsaathi.gov.in (Chakshu).',
      ],
      hi: [
        'तुरंत बैंक जाकर या आधिकारिक ऐप से पासवर्ड बदलें।',
        '1930 पर कॉल करें और संदिग्ध नंबर को sancharsaathi.gov.in (चक्षु) पर रिपोर्ट करें।',
      ],
      kn: [
        'ತಕ್ಷಣ ಬ್ಯಾಂಕ್ ಪಾಸ್‌ವರ್ಡ್ ಬದಲಾಯಿಸಿ.',
        '1930 ಗೆ ಕರೆ ಮಾಡಿ ಮತ್ತು sancharsaathi.gov.in (ಚಕ್ಷು) ನಲ್ಲಿ ವರದಿ ಮಾಡಿ.',
      ],
    },
  },
  {
    id: 'scam-fake-customer-care',
    order: 5,
    category: 'calls',
    title: { en: '5. Fake Customer-Care Numbers', hi: '5. नकली कस्टमर-केयर नंबर', kn: '5. ನಕಲಿ ಕಸ್ಟಮರ್-ಕೇರ್ ಸಂಖ್ಯೆಗಳು' },
    shortTag: { en: 'Search Trap', hi: 'सर्च जाल', kn: 'ಹುಡುಕಾಟದ ಬಲೆ' },
    whatIsIt: {
      en: 'Scammers publish fake helpline numbers on online maps, classifieds, and search results posing as banks, gas agencies, courier companies, or airlines.',
      hi: 'ठग इंटरनेट सर्च और मैप्स पर बैंक, गैस एजेंसी, कूरियर या एयरलाइन के नकली हेल्पलाइन नंबर डाल देते हैं।',
      kn: 'ವಂಚಕರು ಇಂಟರ್ನೆಟ್ ಹುಡುಕಾಟ ಮತ್ತು ಮ್ಯಾಪ್‌ಗಳಲ್ಲಿ ಬ್ಯಾಂಕ್, ಗ್ಯಾಸ್, ಕೊರಿಯರ್ ಕಂಪನಿಗಳ ಹೆಸರಿನಲ್ಲಿ ನಕಲಿ ಸಹಾಯವಾಣಿ ಸಂಖ್ಯೆಗಳನ್ನು ಹಾಕುತ್ತಾರೆ.',
    },
    howItHappens: {
      en: 'When someone searches "XYZ Bank Helpline Number" or "Courier Support Number" and calls the first number that pops up, a scammer answers politely and tricks them into paying a "₹10 verification fee" or installing a remote app.',
      hi: 'जब कोई व्यक्ति सर्च में पहला नंबर देखकर कॉल करता है, तो ठग मीठी बात करके "₹10 सत्यापन शुल्क" भरने या स्क्रीन-शेयरिंग ऐप डालने को कहता है।',
      kn: 'ಹುಡುಕಾಟದಲ್ಲಿ ಕಾಣಿಸಿದ ಮೊದಲ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿದಾಗ, ವಂಚಕರು ಮಾತನಾಡಿ "₹10 ಶುಲ್ಕ" ಪಾವತಿಸಲು ಅಥವಾ ರಿಮೋಟ್ ಆ್ಯಪ್ ಹಾಕಲು ಹೇಳುತ್ತಾರೆ.',
    },
    exampleLabel: { en: 'Fictional Search Result Warning', hi: 'काल्पनिक सर्च परिणाम उदाहरण', kn: 'ಕಾಲ್ಪನಿಕ ಹುಡುಕಾಟದ ಉದಾಹರಣೆ' },
    exampleTitle: {
      en: 'Unverified Helpline Listing Asking for Refund Form',
      hi: 'रिफ़ंड फॉर्म के नाम पर ठगने वाला नकली हेल्पलाइन नंबर',
      kn: 'ಮರುಪಾವತಿ ನೆಪದಲ್ಲಿ ಮೋಸಗೊಳಿಸುವ ನಕಲಿ ಸಹಾಯವಾಣಿ',
    },
    exampleSender: '"QuickCourier Helpdesk (Unverified Listing)"',
    exampleMessage: {
      en: '"For stuck parcel refund, call our 24h mobile desk +91 90000 00309 and fill the ₹5 re-delivery link."',
      hi: '"रुके पार्सल के रिफ़ंड के लिए हमारे मोबाइल नंबर +91 90000 00309 पर कॉल करें और ₹5 फॉर्म भरें।"',
      kn: '"ಪಾರ್ಸೆಲ್ ಮರುಪಾವತಿಗಾಗಿ +91 90000 00309 ಗೆ ಕರೆ ಮಾಡಿ ಮತ್ತು ₹5 ಫಾರ್ಮ್ ತುಂಬಿ."',
    },
    warningSigns: {
      en: [
        'Customer care number is a personal 10-digit mobile number instead of an official toll-free 1800/bank card number.',
        'Support agent asks for a ₹5–₹10 "token fee" to process a refund.',
        'Asks you to install a remote screen-sharing app.',
      ],
      hi: [
        'आधिकारिक टोल-फ्री नंबर के बजाय सामान्य 10 अंकों का मोबाइल नंबर होना।',
        'रिफ़ंड देने के लिए आपसे ₹5 या ₹10 का शुल्क माँगना।',
        'रिमोट ऐप डाउनलोड करने के लिए कहना।',
      ],
      kn: [
        'ಅಧಿಕೃತ ಟೋಲ್-ಫ್ರೀ ಸಂಖ್ಯೆಯ ಬದಲು ಸಾಮಾನ್ಯ 10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಇರುವುದು.',
        'ಮರುಪಾವತಿಗಾಗಿ ₹5 ಅಥವಾ ₹10 ಕಟ್ಟಲು ಕೇಳುವುದು.',
        'ರಿಮೋಟ್ ಆ್ಯಪ್ ಹಾಕಿಕೊಳ್ಳಲು ಹೇಳುವುದು.',
      ],
    },
    neverShare: {
      en: ['Card details for "₹5 verification"', 'Remote-access codes', 'UPI PIN or OTP'],
      hi: ['"₹5 सत्यापन" के लिए कार्ड विवरण', 'रिमोट ऐप कोड', 'UPI पिन या OTP'],
      kn: ['"₹5 ಪರಿಶೀಲನೆ"ಗಾಗಿ ಕಾರ್ಡ್ ವಿವರ', 'ರಿಮೋಟ್ ಆ್ಯಪ್ ಕೋಡ್', 'UPI ಪಿನ್ ಅಥವಾ OTP'],
    },
    whatToDo: {
      en: [
        'Only get customer-care numbers from the back of your bank card, inside the official app ("Help" menu), or the company’s official .gov.in / verified website.',
        'Ask a family member to verify the official helpline number and save it in your Contacts.',
      ],
      hi: [
        'केवल अपने बैंक कार्ड के पीछे छपा या आधिकारिक ऐप के अंदर दिया गया नंबर ही उपयोग करें।',
        'असली हेल्पलाइन नंबर अपने फ़ोन के Contacts में पहले से सहेज लें।',
      ],
      kn: [
        'ಕೇವಲ ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಕಾರ್ಡ್ ಹಿಂಭಾಗ ಅಥವಾ ಅಧಿಕೃತ ಆ್ಯಪ್ ಒಳಗಿರುವ ಸಹಾಯವಾಣಿ ಸಂಖ್ಯೆಯನ್ನೇ ಬಳಸಿ.',
        'ನಿಜವಾದ ಸಹಾಯವಾಣಿ ಸಂಖ್ಯೆಯನ್ನು ಮೊದಲೇ Contacts ನಲ್ಲಿ ಉಳಿಸಿಡಿ.',
      ],
    },
    ifAlreadyAffected: {
      en: [
        'Disconnect immediately, uninstall any app they told you to download, and call your real bank + 1930.',
      ],
      hi: [
        'तुरंत कॉल काटें, उनके कहने पर डाला गया कोई भी ऐप हटाएँ, और असली बैंक व 1930 पर संपर्क करें।',
      ],
      kn: [
        'ತಕ್ಷಣ ಕರೆ ಕಟ್ ಮಾಡಿ, ಅವರು ಹಾಕಿಸಿದ ಆ್ಯಪ್ ತೆಗೆದುಹಾಕಿ ಮತ್ತು ನಿಜವಾದ ಬ್ಯಾಂಕ್ + 1930 ಗೆ ತಿಳಿಸಿ.',
      ],
    },
  },
  {
    id: 'scam-whatsapp-impersonation',
    order: 6,
    category: 'messages',
    title: { en: '6. WhatsApp Impersonation Scams', hi: '6. व्हाट्सऐप पर परिचित बनकर धोखा', kn: '6. ವಾಟ್ಸಾಪ್ ವೇಷಧಾರಣೆ ವಂಚನೆ' },
    shortTag: { en: 'Fake Relative', hi: 'नकली रिश्तेदार', kn: 'ನಕಲಿ ಸಂಬಂಧಿಕರು' },
    whatIsIt: {
      en: 'A scammer uses your relative’s, friend’s, or boss’s photo on a new WhatsApp number and asks for urgent financial help.',
      hi: 'ठग किसी नए नंबर पर आपके रिश्तेदार या मित्र की प्रोफ़ाइल फ़ोटो लगाकर तुरंत पैसों की मदद माँगते हैं।',
      kn: 'ವಂಚಕರು ಹೊಸ ವಾಟ್ಸಾಪ್ ಸಂಖ್ಯೆಗೆ ನಿಮ್ಮ ಮಕ್ಕಳು ಅಥವಾ ಸಂಬಂಧಿಕರ ಫೋಟೋ ಹಾಕಿ ತುರ್ತಾಗಿ ಹಣ ಕೇಳುತ್ತಾರೆ.',
    },
    howItHappens: {
      en: 'They message: "My phone broke / I am in a hospital or meeting, don’t call, please UPI ₹10,000 to my friend’s account right away." Because you love your family and see their photo, it is easy to panic.',
      hi: 'वे लिखते हैं: "मेरा फ़ोन टूट गया है, अभी कॉल मत कीजिए, अस्पताल में तुरंत ₹10,000 भेज दें।" परिवार की चिंता में लोग बिना जाँचे पैसे भेज बैठते हैं।',
      kn: '"ನನ್ನ ಫೋನ್ ಹಾಳಾಗಿದೆ, ಕರೆ ಮಾಡಬೇಡಿ, ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ತುರ್ತಾಗಿ ₹10,000 ಕಳುಹಿಸಿ" ಎಂದು ಸಂದೇಶ ಕಳುಹಿಸುತ್ತಾರೆ.',
    },
    exampleLabel: { en: 'Fictional WhatsApp Impersonation Example', hi: 'काल्पनिक व्हाट्सऐप उदाहरण', kn: 'ಕಾಲ್ಪನಿಕ ವಾಟ್ಸಾಪ್ ಉದಾಹರಣೆ' },
    exampleTitle: { en: 'New Number Using Nephew’s Photo', hi: 'भतीजे की फ़ोटो वाला नया अनजान नंबर', kn: 'ಸಂಬಂಧಿಕರ ಫೋಟೋ ಇರುವ ಹೊಸ ಸಂಖ್ಯೆ' },
    exampleSender: '+91 90000 00455 (Unsaved)',
    exampleMessage: {
      en: '"Hi Aunty, new temporary number! Urgent hospital bill ₹8,500 needed in 10 mins, can’t talk on phone right now, send to this number and I’ll return evening!"',
      hi: '"नमस्ते चाची, यह मेरा अस्थायी नंबर है! अस्पताल के लिए 10 मिनट में ₹8,500 चाहिए, अभी बात नहीं कर सकता, इस नंबर पर भेज दीजिए!"',
      kn: '"ಹಾಯ್ ಆಂಟಿ, ಇದು ನನ್ನ ಹೊಸ ತಾತ್ಕಾಲಿಕ ನಂಬರ್! ಆಸ್ಪತ್ರೆಗೆ 10 ನಿಮಿಷದಲ್ಲಿ ₹8,500 ಬೇಕು, ಈಗ ಮಾತನಾಡಲು ಆಗಲ್ಲ, ಬೇಗ ಕಳುಹಿಸಿ!"',
    },
    warningSigns: {
      en: [
        'Unsaved phone number claiming "my old phone broke".',
        'Forbids you from calling ("can’t talk right now").',
        'Asks you to pay a third party’s bank/UPI account urgently.',
      ],
      hi: [
        'अनजान नया नंबर और "पुराना फ़ोन खराब हो गया" का बहाना।',
        'फ़ोन पर बात करने से मना करना।',
        'किसी और के नाम वाले नंबर पर तुरंत पैसे मँगाना।',
      ],
      kn: [
        'ಹಳೆಯ ಫೋನ್ ಹಾಳಾಗಿದೆ ಎಂಬ ನೆಪದೊಂದಿಗೆ ಅಪರಿಚಿತ ಸಂಖ್ಯೆ.',
        'ಕರೆ ಮಾಡದಂತೆ ತಡೆಯುವುದು.',
        'ಬೇರೊಬ್ಬರ ಖಾತೆಗೆ ತುರ್ತಾಗಿ ಹಣ ಕೇಳುವುದು.',
      ],
    },
    neverShare: {
      en: ['Money transfers without voice confirmation on the real saved number', 'Family home addresses or PINs'],
      hi: ['पुराने सहेजे नंबर पर बात किए बिना कोई पैसा', 'घर का पता या पिन'],
      kn: ['ಹಳೆಯ ಸೇವ್ ಮಾಡಿದ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡದೆ ಹಣ ಕಳುಹಿಸಬೇಡಿ', 'ಪಾಸ್‌ವರ್ಡ್ ಅಥವಾ ಪಿನ್'],
    },
    whatToDo: {
      en: [
        'Always call the person’s ORIGINAL saved number in your phonebook—or call another family member—before sending a single rupee.',
        'Block and report the fake WhatsApp account once confirmed.',
      ],
      hi: [
        'एक रुपया भी भेजने से पहले हमेशा उनके पुराने सहेजे हुए नंबर या घर के किसी अन्य सदस्य को कॉल करें।',
        'झूठा साबित होने पर तुरंत उस नंबर को ब्लॉक और रिपोर्ट करें।',
      ],
      kn: [
        'ಒಂದು ರೂಪಾಯಿ ಕಳುಹಿಸುವ ಮೊದಲು ಅವರ ಹಳೆಯ ಸೇವ್ ಮಾಡಿದ ಸಂಖ್ಯೆಗೆ ಅಥವಾ ಮನೆಯವರಿಗೆ ಕರೆ ಮಾಡಿ ವಿಚಾರಿಸಿ.',
        'ನಕಲಿ ಎಂದು ತಿಳಿದ ತಕ್ಷಣ ಆ ಸಂಖ್ಯೆಯನ್ನು ಬ್ಲಾಕ್ ಮತ್ತು ವರದಿ ಮಾಡಿ.',
      ],
    },
    ifAlreadyAffected: {
      en: [
        'Save screenshots of the chat and payment receipt, call 1930, and warn your family group so others are not tricked.',
      ],
      hi: [
        'चैट और भुगतान का स्क्रीनशॉट रखें, 1930 पर कॉल करें और परिवार के ग्रुप में सबको सतर्क करें।',
      ],
      kn: [
        'ಚಾಟ್ ಮತ್ತು ರಸೀದಿಯ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಉಳಿಸಿ, 1930 ಗೆ ಕರೆ ಮಾಡಿ ಮತ್ತು ಕುಟುಂಬದವರಿಗೆ ಎಚ್ಚರಿಸಿ.',
      ],
    },
  },
  {
    id: 'scam-fake-delivery',
    order: 7,
    category: 'messages',
    title: { en: '7. Fake Delivery Messages', hi: '7. नकली पार्सल / डिलीवरी संदेश', kn: '7. ನಕಲಿ ಪಾರ್ಸೆಲ್ / ಡೆಲಿವರಿ ಸಂದೇಶಗಳು' },
    shortTag: { en: 'Small Fee Trap', hi: '₹5–₹10 का जाल', kn: 'ಸಣ್ಣ ಶುಲ್ಕದ ಬಲೆ' },
    whatIsIt: {
      en: 'An SMS or WhatsApp message falsely claims a courier parcel could not be delivered and asks you to tap a link or pay ₹5–₹20 for address update.',
      hi: 'एक झूठा SMS या व्हाट्सऐप संदेश बताता है कि आपका पार्सल पता न मिलने से रुक गया है और पता सुधारने के लिए लिंक दबाकर ₹5–₹20 भरने को कहता है।',
      kn: 'ವಿಳಾಸ ಸರಿಯಿಲ್ಲದ ಕಾರಣ ನಿಮ್ಮ ಪಾರ್ಸೆಲ್ ನಿಂತಿದೆ, ₹5–₹20 ಶುಲ್ಕ ಪಾವತಿಸಲು ಲಿಂಕ್ ಒತ್ತಿ ಎಂದು ಹೇಳುವ ಸುಳ್ಳು ಸಂದೇಶ.',
    },
    howItHappens: {
      en: 'The link opens a fake courier form asking for your card number, expiry, CVV, and OTP to pay "₹5". Once you enter the OTP, they charge ₹25,000+ instead of ₹5.',
      hi: 'लिंक खुलने पर "₹5 देने" के लिए कार्ड नंबर, CVV और OTP भरवाते हैं—पर असल में वे ₹5 के बजाय हज़ारों रुपये काट लेते हैं।',
      kn: 'ಲಿಂಕ್ ತೆರೆದು ₹5 ಕಟ್ಟಲು ಕಾರ್ಡ್ ವಿವರ ಮತ್ತು OTP ಕೇಳುತ್ತಾರೆ, ಆದರೆ ₹5 ರ ಬದಲು ದೊಡ್ಡ ಮೊತ್ತವನ್ನು ಕದಿಯುತ್ತಾರೆ.',
    },
    exampleLabel: { en: 'Fictional Parcel SMS', hi: 'काल्पनिक पार्सल SMS उदाहरण', kn: 'ಕಾಲ್ಪನಿಕ ಪಾರ್ಸೆಲ್ SMS ಉದಾಹರಣೆ' },
    exampleTitle: { en: 'Fake "Incomplete Address" Courier Alert', hi: '"अधूरा पता" वाला नकली कूरियर संदेश', kn: '"ಅಪೂರ್ಣ ವಿಳಾಸ" ನಕಲಿ ಕೊರಿಯರ್ ಸಂದೇಶ' },
    exampleSender: 'RapidBox Demo (Fictional)',
    exampleMessage: {
      en: '"RapidBox Demo: Your parcel IN-902 could not be delivered due to incomplete address. Update address & pay ₹5 redelivery fee within 12 hrs: [fictional-parcel-demo — disabled non-link]"',
      hi: '"RapidBox Demo: पता अधूरा होने से पार्सल IN-902 रुका है। 12 घंटे में ₹5 भरें और पता सुधारें: [काल्पनिक नकली लिंक]"',
      kn: '"RapidBox Demo: ವಿಳಾಸ ಅಪೂರ್ಣವಾಗಿರುವುದರಿಂದ ಪಾರ್ಸೆಲ್ ನಿಂತಿದೆ. 12 ಗಂಟೆಯಲ್ಲಿ ₹5 ಕಟ್ಟಿ ವಿಳಾಸ ಸರಿಪಡಿಸಿ: [ಕಾಲ್ಪನಿಕ ನಕಲಿ ಲಿಂಕ್]"',
    },
    warningSigns: {
      en: [
        'You do not remember ordering anything (or no family member told you a parcel is coming).',
        'Asks for a tiny ₹5 or ₹10 online card fee via an SMS link.',
        'Threatens automatic return within hours.',
      ],
      hi: [
        'आपने या परिवार ने कोई सामान मंगवाया ही नहीं था।',
        'SMS लिंक के ज़रिए ₹5 या ₹10 का छोटा ऑनलाइन भुगतान माँगना।',
        'कुछ घंटों में पार्सल वापस जाने की धमकी।',
      ],
      kn: [
        'ನೀವು ಅಥವಾ ಮನೆಯವರು ಏನನ್ನೂ ಆರ್ಡರ್ ಮಾಡಿಲ್ಲ.',
        'SMS ಲಿಂಕ್ ಮೂಲಕ ₹5 ಅಥವಾ ₹10 ಶುಲ್ಕ ಕೇಳುವುದು.',
        'ಕೆಲವೇ ಗಂಟೆಗಳಲ್ಲಿ ಪಾರ್ಸೆಲ್ ವಾಪಸ್ ಹೋಗುತ್ತದೆ ಎಂಬ ಎಚ್ಚರಿಕೆ.',
      ],
    },
    neverShare: {
      en: ['Debit/Credit card numbers on SMS links', 'OTPs for "₹5 verification"'],
      hi: ['SMS लिंक पर कार्ड नंबर', '"₹5 सत्यापन" के लिए OTP'],
      kn: ['SMS ಲಿಂಕ್‌ಗಳಲ್ಲಿ ಕಾರ್ಡ್ ಸಂಖ್ಯೆ', '"₹5 ಪರಿಶೀಲನೆ"ಗೆ OTP'],
    },
    whatToDo: {
      en: [
        'Check with your family first if any parcel was actually sent.',
        'Always track real orders only inside the shopping app (like Amazon/Flipkart/India Post official website), never from random text links.',
      ],
      hi: [
        'पहले घर में पूछें कि क्या सच में कोई पार्सल आ रहा है।',
        'असली ऑर्डर हमेशा उसी शॉपिंग ऐप के अंदर देखें—अजनबी SMS लिंक से नहीं।',
      ],
      kn: [
        'ಮೊದಲು ಮನೆಯಲ್ಲಿ ಯಾರಾದರೂ ಪಾರ್ಸೆಲ್ ಕಳುಹಿಸಿದ್ದಾರೆಯೇ ಎಂದು ಕೇಳಿ.',
        'ನಿಜವಾದ ಆರ್ಡರ್‌ಗಳನ್ನು ಶಾಪಿಂಗ್ ಆ್ಯಪ್ ಒಳಗೆ ಮಾತ್ರ ಪರಿಶೀಲಿಸಿ—SMS ಲಿಂಕ್ ಮೂಲಕ ಅಲ್ಲ.',
      ],
    },
    ifAlreadyAffected: {
      en: [
        'Block your debit/credit card right away through your bank helpline and report the loss on 1930.',
      ],
      hi: [
        'तुरंत बैंक हेल्पलाइन से अपना कार्ड ब्लॉक करवाएँ और 1930 पर रिपोर्ट करें।',
      ],
      kn: [
        'ತಕ್ಷಣ ಬ್ಯಾಂಕ್ ಸಹಾಯವಾಣಿ ಮೂಲಕ ಕಾರ್ಡ್ ಬ್ಲಾಕ್ ಮಾಡಿಸಿ ಮತ್ತು 1930 ಗೆ ವರದಿ ಮಾಡಿ.',
      ],
    },
  },
  {
    id: 'scam-suspicious-links',
    order: 8,
    category: 'messages',
    title: { en: '8. Suspicious Links (Phishing)', hi: '8. संदिग्ध लिंक (फ़िशिंग)', kn: '8. ಅನುಮಾನಾಸ್ಪದ ಲಿಂಕ್‌ಗಳು (Phishing)' },
    shortTag: { en: 'Fake Websites', hi: 'नकली वेबसाइट', kn: 'ನಕಲಿ ವೆಬ್‌ಸೈಟ್' },
    whatIsIt: {
      en: 'Clicking a deceptive web link takes you to a fake website designed to look like a real bank, government subsidy portal, or electricity board in order to steal passwords or install harmful software.',
      hi: 'संदिग्ध लिंक पर दबाने से एक ऐसी नकली वेबसाइट खुलती है जो असली बैंक, सरकारी योजना या बिजली विभाग जैसी दिखती है, ताकि आपका पासवर्ड या जानकारी चुराई जा सके।',
      kn: 'ಮೋಸದ ಲಿಂಕ್ ಒತ್ತುವುದರಿಂದ ನಿಜವಾದ ಬ್ಯಾಂಕ್ ಅಥವಾ ಸರ್ಕಾರಿ ವೆಬ್‌ಸೈಟ್‌ನಂತೆ ಕಾಣುವ ನಕಲಿ ಪುಟ ತೆರೆದು ನಿಮ್ಮ ಪಾಸ್‌ವರ್ಡ್ ಕದಿಯಲಾಗುತ್ತದೆ.',
    },
    howItHappens: {
      en: 'The message promises a free senior pension bonus, free mobile recharge, or threatens disconnection. The link looks slightly misspelled or shortened and leads to a fake data-collecting page.',
      hi: 'संदेश में मुफ्त पेंशन बोनस, मुफ्त रिचार्ज या कनेक्शन कटने की बात होती है। लिंक का नाम थोड़ा बदला हुआ या अजीब होता है।',
      kn: 'ಉಚಿತ ಪೆನ್ಷನ್ ಬೋನಸ್, ಉಚಿತ ರೀಚಾರ್ಜ್ ಅಥವಾ ವಿದ್ಯುತ್ ಕಡಿತದ ಬೆದರಿಕೆ ಇರುತ್ತದೆ. ಲಿಂಕ್ ವಿಳಾಸ ವಿಚಿತ್ರವಾಗಿರುತ್ತದೆ.',
    },
    exampleLabel: { en: 'Fictional Suspicious Link Message', hi: 'काल्पनिक संदिग्ध लिंक उदाहरण', kn: 'ಕಾಲ್ಪನಿಕ ಅನುಮಾನಾಸ್ಪದ ಲಿಂಕ್ ಉದಾಹರಣೆ' },
    exampleTitle: { en: 'Fake "Senior Pension Bonus" Link', hi: '"वरिष्ठ पेंशन बोनस" का नकली लिंक', kn: '"ಹಿರಿಯ ನಾಗರಿಕರ ಪೆನ್ಷನ್ ಬೋನಸ್" ನಕಲಿ ಲಿಂಕ್' },
    exampleSender: 'Forwarded WhatsApp / SMS Demo',
    exampleMessage: {
      en: '"Good news! Senior citizens get ₹7,500 festival pension bonus today. Claim here before 5 PM: [fictional-bonus-claim — disabled non-link]"',
      hi: '"खुशखबरी! वरिष्ठ नागरिकों को आज ₹7,500 त्योहार बोनस मिल रहा है। शाम 5 बजे से पहले यहाँ भरें: [काल्पनिक नकली लिंक]"',
      kn: '"ಶುಭ ಸುದ್ದಿ! ಹಿರಿಯ ನಾಗರಿಕರಿಗೆ ಇಂದು ₹7,500 ಬೋನಸ್ ಸಿಗುತ್ತಿದೆ. ಸಂಜೆ 5 ರೊಳಗೆ ಇಲ್ಲಿ ಪಡೆಯಿರಿ: [ಕಾಲ್ಪನಿಕ ನಕಲಿ ಲಿಂಕ್]"',
    },
    warningSigns: {
      en: [
        'Strange spelling in website address or shortened hidden links.',
        'Promises free government money if you forward to 10 contacts.',
        'Asks for bank account, ATM PIN, or OTP on a web page.',
      ],
      hi: [
        'वेब पते की अजीब स्पेलिंग या छोटा किया गया अनजान लिंक।',
        '10 लोगों को भेजने पर मुफ्त सरकारी पैसे का वादा।',
        'किसी वेब पेज पर बैंक खाता, पिन या OTP माँगना।',
      ],
      kn: [
        'ವೆಬ್ ವಿಳಾಸದಲ್ಲಿ ತಪ್ಪು ಅಕ್ಷರಗಳು ಅಥವಾ ಚಿಕ್ಕದಾಗಿಸಿದ ಲಿಂಕ್.',
        '10 ಜನರಿಗೆ ಕಳುಹಿಸಿದರೆ ಉಚಿತ ಹಣ ಎಂಬ ಸುಳ್ಳು ಭರವಸೆ.',
        'ವೆಬ್ ಪುಟದಲ್ಲಿ ಬ್ಯಾಂಕ್ ಪಿನ್ ಅಥವಾ OTP ಕೇಳುವುದು.',
      ],
    },
    neverShare: {
      en: ['Banking credentials or personal ID details on links arriving via SMS/WhatsApp'],
      hi: ['SMS/व्हाट्सऐप लिंक से खुले फॉर्म में बैंक या निजी जानकारी'],
      kn: ['SMS/ವಾಟ್ಸಾಪ್ ಲಿಂಕ್‌ಗಳಲ್ಲಿ ಬ್ಯಾಂಕ್ ಅಥವಾ ವೈಯಕ್ತಿಕ ವಿವರಗಳು'],
    },
    whatToDo: {
      en: [
        'Do not tap the link or forward it to relatives.',
        'Verify official schemes only on official .gov.in websites or ask a family member to check.',
      ],
      hi: [
        'लिंक पर बिल्कुल क्लिक न करें और न ही किसी को आगे भेजें।',
        'सरकारी योजनाओं की जानकारी केवल आधिकारिक .gov.in वेबसाइट या परिवार की मदद से जाँचें।',
      ],
      kn: [
        'ಲಿಂಕ್ ಒತ್ತಬೇಡಿ ಮತ್ತು ಬೇರೆಯವರಿಗೂ ಫಾರ್ವರ್ಡ್ ಮಾಡಬೇಡಿ.',
        'ಸರ್ಕಾರಿ ಯೋಜನೆಗಳನ್ನು ಕೇವಲ ಅಧಿಕೃತ .gov.in ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ಮಾತ್ರ ಪರಿಶೀಲಿಸಿ.',
      ],
    },
    ifAlreadyAffected: {
      en: [
        'Close the page, run a check with a trusted family member, change any entered passwords, and monitor your bank account.',
      ],
      hi: [
        'पेज तुरंत बंद करें, कोई पासवर्ड डाला हो तो बदलें, परिवार को बताएँ और बैंक खाते की जाँच करें।',
      ],
      kn: [
        'ಪುಟವನ್ನು ಮುಚ್ಚಿ, ಹಾಕಿದ ಪಾಸ್‌ವರ್ಡ್ ಬದಲಿಸಿ, ಕುಟುಂಬಕ್ಕೆ ತಿಳಿಸಿ ಮತ್ತು ಬ್ಯಾಂಕ್ ಖಾತೆ ಪರಿಶೀಲಿಸಿ.',
      ],
    },
  },
];
