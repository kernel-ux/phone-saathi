import type { ScamSimulation } from '../types';

export const SCAM_SIMULATIONS: ScamSimulation[] = [
  {
    id: 'A',
    code: 'SIM-A',
    type: 'sms',
    title: {
      en: 'Simulation A: Suspicious SMS',
      hi: 'अभ्यास A: संदिग्ध SMS संदेश',
      kn: 'ಅಭ್ಯಾಸ A: ಅನುಮಾನಾಸ್ಪದ SMS ಸಂದೇಶ',
    },
    subtitle: {
      en: 'Practice deciding whether an urgent bank SMS is real or suspicious.',
      hi: 'अभ्यास करें कि जल्दबाज़ी वाला बैंक SMS असली है या संदिग्ध।',
      kn: 'ತುರ್ತು ಬ್ಯಾಂಕ್ SMS ನಿಜವೋ ಅಥವಾ ಅನುಮಾನಾಸ್ಪದವೋ ಎಂದು ನಿರ್ಧರಿಸುವ ಅಭ್ಯಾಸ.',
    },
    promptQuestion: {
      en: 'Does this message look safe or suspicious?',
      hi: 'क्या यह संदेश सुरक्षित लगता है या संदिग्ध?',
      kn: 'ಈ ಸಂದೇಶವು ಸುರಕ್ಷಿತವಾಗಿ ಕಾಣುತ್ತದೆಯೇ ಅಥವಾ ಅನುಮಾನಾಸ್ಪದವಾಗಿದೆಯೇ?',
    },
    senderName: 'VM-661209 (Unknown Sender)',
    senderDetail: 'SMS Text Message • Fictional Demo',
    scenarioVisualTitle: {
      en: 'URGENT: Account Suspension Notice',
      hi: 'ज़रूरी सूचना: खाता बंद होने की चेतावनी',
      kn: 'ತುರ್ತು ಸೂಚನೆ: ಖಾತೆ ಸ್ಥಗಿತಗೊಳಿಸುವ ಎಚ್ಚರಿಕೆ',
    },
    scenarioBody: {
      en: '"Dear Customer, your Suraksha Demo Bank KYC has expired today. Your account will be BLOCKED within 2 hours. Tap immediately to verify: [fictional-kyc-demo — disabled non-link]"',
      hi: '"प्रिय ग्राहक, आपके सुरक्षा डेमो बैंक का KYC आज समाप्त हो गया है। आपका खाता 2 घंटे में बंद हो जाएगा। तुरंत जाँच करें: [काल्पनिक नकली लिंक]"',
      kn: '"ಪ್ರಿಯ ಗ್ರಾಹಕರೇ, ನಿಮ್ಮ ಸುರಕ್ಷಾ ಡೆಮೊ ಬ್ಯಾಂಕ್ KYC ಇಂದು ಮುಗಿದಿದೆ. 2 ಗಂಟೆಯಲ್ಲಿ ನಿಮ್ಮ ಖಾತೆ ಬ್ಲಾಕ್ ಆಗುತ್ತದೆ. ತಕ್ಷಣ ಪರಿಶೀಲಿಸಿ: [ಕಾಲ್ಪನಿಕ ನಕಲಿ ಲಿಂಕ್]"',
    },
    scenarioBadge: {
      en: 'Fictional SMS Example (No Real Link)',
      hi: 'काल्पनिक SMS उदाहरण (कोई असली लिंक नहीं)',
      kn: 'ಕಾಲ್ಪನಿಕ SMS ಉದಾಹರಣೆ (ನಿಜವಾದ ಲಿಂಕ್ ಇಲ್ಲ)',
    },
    choices: [
      {
        id: 'safe',
        label: {
          en: 'This looks safe.',
          hi: 'यह सुरक्षित लगता है।',
          kn: 'ಇದು ಸುರಕ್ಷಿತವಾಗಿ ಕಾಣುತ್ತದೆ.',
        },
        isCorrect: false,
        feedbackTitle: {
          en: 'Watch out — this SMS has clear scam clues!',
          hi: 'सावधान — इस SMS में धोखाधड़ी के साफ संकेत हैं!',
          kn: 'ಎಚ್ಚರ — ಈ SMS ನಲ್ಲಿ ಸ್ಪಷ್ಟವಾದ ವಂಚನೆಯ ಸುಳಿವುಗಳಿವೆ!',
        },
        feedbackBody: {
          en: 'Real banks do not threaten to block your entire account in 2 hours via a random text link. Always verify directly inside your bank branch or official passbook helpline.',
          hi: 'असली बैंक SMS में अनजान लिंक भेजकर 2 घंटे में खाता बंद करने की धमकी नहीं देते। हमेशा बैंक शाखा या आधिकारिक नंबर से जाँच करें।',
          kn: 'ನಿಜವಾದ ಬ್ಯಾಂಕ್‌ಗಳು SMS ಲಿಂಕ್ ಕಳುಹಿಸಿ 2 ಗಂಟೆಯಲ್ಲಿ ಖಾತೆ ಬ್ಲಾಕ್ ಮಾಡುತ್ತೇವೆ ಎಂದು ಬೆದರಿಸುವುದಿಲ್ಲ.',
        },
      },
      {
        id: 'suspicious',
        label: {
          en: 'This looks suspicious.',
          hi: 'यह संदिग्ध लगता है।',
          kn: 'ಇದು ಅನುಮಾನಾಸ್ಪದವಾಗಿ ಕಾಣುತ್ತದೆ.',
        },
        isCorrect: true,
        feedbackTitle: {
          en: 'Spot on! You noticed the warning signs.',
          hi: 'बिल्कुल सही! आपने चेतावनी के संकेत पहचान लिए।',
          kn: 'ಸರಿಯಾದ ನಿರ್ಧಾರ! ನೀವು ಎಚ್ಚರಿಕೆಯ ಚಿಹ್ನೆಗಳನ್ನು ಗುರುತಿಸಿದಿರಿ.',
        },
        feedbackBody: {
          en: 'False 2-hour panic, generic "Dear Customer" greeting, unknown sender number, and an unverified link are classic KYC phishing signs. Never tap such links.',
          hi: '2 घंटे का झूठा डर, अनजान नंबर से संदेश और नकली लिंक KYC धोखाधड़ी के मुख्य संकेत हैं। ऐसे लिंक पर कभी क्लिक न करें।',
          kn: '2 ಗಂಟೆಯ ಸುಳ್ಳು ಗಡಿಬಿಡಿ, ಅಪರಿಚಿತ ಸಂಖ್ಯೆ ಮತ್ತು ಲಿಂಕ್ KYC ವಂಚನೆಯ ಪ್ರಮುಖ ಚಿಹ್ನೆಗಳು. ಇಂತಹ ಲಿಂಕ್‌ಗಳನ್ನು ಎಂದಿಗೂ ಒತ್ತಬೇಡಿ.',
        },
      },
    ],
    warningSigns: {
      en: [
        'Creates artificial panic ("BLOCKED within 2 hours").',
        'Sent from a random number instead of your bank’s official verified sender name.',
        'Does not address you by your real name ("Dear Customer").',
        'Asks you to click an external verification link to enter KYC details.',
      ],
      hi: [
        'झूठा डर पैदा करना ("2 घंटे में खाता बंद")।',
        'बैंक के आधिकारिक नाम के बजाय अनजान नंबर से आना।',
        'आपका नाम न लिखकर केवल "प्रिय ग्राहक" लिखना।',
        'लिंक दबाकर तुरंत जानकारी भरने के लिए कहना।',
      ],
      kn: [
        'ಕೃತಕ ಭಯ ಹುಟ್ಟಿಸುವುದು ("2 ಗಂಟೆಯಲ್ಲಿ ಖಾತೆ ಬ್ಲಾಕ್").',
        'ಬ್ಯಾಂಕ್‌ನ ಅಧಿಕೃತ ಹೆಸರಿನ ಬದಲು ಅಪರಿಚಿತ ಸಂಖ್ಯೆಯಿಂದ ಬಂದಿರುವುದು.',
        'ನಿಮ್ಮ ನಿಜವಾದ ಹೆಸರು ಇಲ್ಲದಿರುವುದು.',
        'ಪರಿಶೀಲನೆಗಾಗಿ ಲಿಂಕ್ ಒತ್ತಲು ಹೇಳುವುದು.',
      ],
    },
    realWorldLesson: {
      en: 'Banks never ask you to update KYC by clicking a random SMS link. Visit your bank branch or use your bank’s official app.',
      hi: 'बैंक कभी SMS के अनजान लिंक से KYC अपडेट नहीं करवाते। इसके लिए हमेशा अपनी बैंक शाखा जाएँ या आधिकारिक ऐप इस्तेमाल करें।',
      kn: 'ಬ್ಯಾಂಕ್‌ಗಳು ಎಂದಿಗೂ SMS ಲಿಂಕ್ ಮೂಲಕ KYC ಅಪ್‌ಡೇಟ್ ಕೇಳುವುದಿಲ್ಲ. ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಶಾಖೆಗೆ ಭೇಟಿ ನೀಡಿ.',
    },
  },
  {
    id: 'B',
    code: 'SIM-B',
    type: 'call',
    title: {
      en: 'Simulation B: Fake Bank Call',
      hi: 'अभ्यास B: नकली बैंक कॉल',
      kn: 'ಅಭ್ಯಾಸ B: ನಕಲಿ ಬ್ಯಾಂಕ್ ಕರೆ',
    },
    subtitle: {
      en: 'A caller claims to be from your bank and asks for a quick OTP.',
      hi: 'एक कॉलर बैंक अधिकारी बनकर आपसे OTP माँग रहा है।',
      kn: 'ಒಬ್ಬರು ಬ್ಯಾಂಕ್ ಅಧಿಕಾರಿ ಎಂದು ಹೇಳಿಕೊಂಡು OTP ಕೇಳುತ್ತಿದ್ದಾರೆ.',
    },
    promptQuestion: {
      en: 'What is the safest way to respond to this caller?',
      hi: 'इस कॉलर को जवाब देने का सबसे सुरक्षित तरीका क्या है?',
      kn: 'ಈ ಕರೆಗೆ ಪ್ರತಿಕ್ರಿಯಿಸಲು ಅತ್ಯಂತ ಸುರಕ್ಷಿತ ಮಾರ್ಗ ಯಾವುದು?',
    },
    senderName: 'Caller: "Mr. Arvind — Card Desk (Fictional)"',
    senderDetail: 'Incoming Call • +91 90000 00102 (Fictional)',
    scenarioVisualTitle: {
      en: 'Live Call Script (Fictional)',
      hi: 'कॉल बातचीत (काल्पनिक)',
      kn: 'ಕರೆ ಸಂಭಾಷಣೆ (ಕಾಲ್ಪನಿಕ)',
    },
    scenarioBody: {
      en: '"Hello Sir/Madam, I am calling from Suraksha Demo Bank security team. Someone tried to use your card for ₹19,000. Tell me the 6-digit OTP that just arrived on your phone so I can cancel it immediately!"',
      hi: '"नमस्ते जी, मैं सुरक्षा डेमो बैंक के सुरक्षा विभाग से बोल रहा हूँ। किसी ने आपके कार्ड से ₹19,000 निकालने की कोशिश की है। अभी आपके फ़ोन पर आया 6 अंकों का OTP जल्दी बताइए ताकि मैं इसे रोक सकूँ!"',
      kn: '"ನಮಸ್ಕಾರ, ನಾನು ಸುರಕ್ಷಾ ಡೆಮೊ ಬ್ಯಾಂಕ್ ಸುರಕ್ಷತಾ ವಿಭಾಗದಿಂದ ಮಾತನಾಡುತ್ತಿದ್ದೇನೆ. ಯಾರೋ ನಿಮ್ಮ ಕಾರ್ಡ್‌ನಿಂದ ₹19,000 ತೆಗೆಯಲು ಪ್ರಯತ್ನಿಸಿದ್ದಾರೆ. ಅದನ್ನು ತಡೆಯಲು ಈಗ ಬಂದ 6 ಅಂಕಿಯ OTP ಬೇಗ ಹೇಳಿ!"',
    },
    choices: [
      {
        id: 'read-otp',
        label: {
          en: 'Read the 6-digit OTP quickly so they can cancel the transaction.',
          hi: 'ताकि वे लेनदेन रोक सकें, जल्दी से 6 अंकों का OTP बता दें।',
          kn: 'ವಹಿವಾಟು ತಡೆಯಲು ಬೇಗನೆ 6 ಅಂಕಿಯ OTP ಹೇಳುವುದು.',
        },
        isCorrect: false,
        feedbackTitle: {
          en: 'Dangerous trap! That OTP actually approves the payment.',
          hi: 'खतरनाक जाल! वह OTP दरअसल भुगतान को मंज़ूरी देने के लिए है।',
          kn: 'ಅಪಾಯಕಾರಿ ಜಾಲ! ಆ OTP ವಾಸ್ತವವಾಗಿ ಹಣ ಕಳುಹಿಸಲು ಅನುಮತಿ ನೀಡುತ್ತದೆ.',
        },
        feedbackBody: {
          en: 'Scammers pretend a fraud is happening to scare you into reading the OTP that confirms THEIR transfer from your account. A real bank employee never asks for your OTP.',
          hi: 'ठग नकली डर दिखाकर आपसे वही OTP पूछते हैं जिससे आपके खाते से पैसे निकलते हैं। असली बैंक कर्मचारी कभी OTP नहीं माँगता।',
          kn: 'ವಂಚಕರು ನಿಮ್ಮ ಖಾತೆಯಿಂದ ಹಣ ತೆಗೆಯುವ OTP ಅನ್ನು ಪಡೆಯಲು ಸುಳ್ಳು ಭಯ ಹುಟ್ಟಿಸುತ್ತಾರೆ. ನಿಜವಾದ ಬ್ಯಾಂಕ್ ಸಿಬ್ಬಂದಿ ಎಂದಿಗೂ OTP ಕೇಳುವುದಿಲ್ಲ.',
        },
      },
      {
        id: 'ask-card-number',
        label: {
          en: 'Say you forgot the OTP, and give your card expiry date instead.',
          hi: 'कहें कि OTP याद नहीं है, और कार्ड की अंतिम तिथि (Expiry) बता दें।',
          kn: 'OTP ಮರೆತಿದೆ ಎಂದು ಹೇಳಿ, ಕಾರ್ಡ್ ಎಕ್ಸ್‌ಪೈರಿ ದಿನಾಂಕ ಕೊಡುವುದು.',
        },
        isCorrect: false,
        feedbackTitle: {
          en: 'Still unsafe! Never share card details on an incoming call.',
          hi: 'यह भी असुरक्षित है! अनजान कॉल पर कार्ड की कोई जानकारी न दें।',
          kn: 'ಇದು ಕೂಡ ಸುರಕ್ಷಿತವಲ್ಲ! ಒಳಬರುವ ಕರೆಯಲ್ಲಿ ಕಾರ್ಡ್ ವಿವರ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.',
        },
        feedbackBody: {
          en: 'Card numbers, expiry dates, CVV, and OTPs must never be shared on a phone call.',
          hi: 'कार्ड नंबर, समाप्ति तिथि, CVV और OTP कभी भी फ़ोन पर साझा नहीं किए जाने चाहिए।',
          kn: 'ಕಾರ್ಡ್ ಸಂಖ್ಯೆ, ಎಕ್ಸ್‌ಪೈರಿ ದಿನಾಂಕ, CVV ಮತ್ತು OTP ಅನ್ನು ಕರೆಯಲ್ಲಿ ಎಂದಿಗೂ ಹೇಳಬಾರದು.',
        },
      },
      {
        id: 'hang-up-verify',
        label: {
          en: 'Hang up without sharing anything, and call the official number on the back of my bank card.',
          hi: 'कुछ भी बताए बिना कॉल काटें, और अपने बैंक कार्ड के पीछे लिखे आधिकारिक नंबर पर कॉल करें।',
          kn: 'ಏನನ್ನೂ ಹೇಳದೆ ಕರೆ ಕಟ್ ಮಾಡಿ, ನನ್ನ ಬ್ಯಾಂಕ್ ಕಾರ್ಡ್ ಹಿಂದಿರುವ ಅಧಿಕೃತ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡುವುದು.',
        },
        isCorrect: true,
        feedbackTitle: {
          en: 'Excellent! That is the exact right response.',
          hi: 'बहुत बढ़िया! यही बिल्कुल सही कदम है।',
          kn: 'ಅತ್ಯುತ್ತಮ! ಇದೇ ಸರಿಯಾದ ಸುರಕ್ಷಿತ ಕ್ರಮ.',
        },
        feedbackBody: {
          en: 'Disconnecting immediately breaks the scammer’s pressure. Calling your bank’s printed official number confirms whether your account is actually fine.',
          hi: 'तुरंत फ़ोन काटने से ठग का दबाव खत्म हो जाता है। कार्ड पर छपे नंबर से आपको असली जानकारी मिल जाएगी।',
          kn: 'ತಕ್ಷಣ ಕರೆ ಕಟ್ ಮಾಡುವುದರಿಂದ ವಂಚಕರ ಒತ್ತಡ ತಪ್ಪುತ್ತದೆ. ಕಾರ್ಡ್‌ನಲ್ಲಿರುವ ಅಧಿಕೃತ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಬಹುದು.',
        },
      },
    ],
    warningSigns: {
      en: [
        'Caller asks for a 6-digit OTP on the phone.',
        'Caller creates fear ("₹19,000 is about to be deducted!").',
        'Call comes from a normal 10-digit mobile number.',
      ],
      hi: [
        'कॉलर फ़ोन पर 6 अंकों का OTP माँग रहा है।',
        'डर पैदा करना ("₹19,000 कटने वाले हैं!")।',
        'सामान्य 10 अंकों के मोबाइल नंबर से कॉल आना।',
      ],
      kn: [
        'ಕರೆ ಮಾಡಿದವರು ಫೋನ್‌ನಲ್ಲಿ OTP ಕೇಳುತ್ತಿರುವುದು.',
        'ಭಯ ಹುಟ್ಟಿಸುವುದು ("₹19,000 ಕಡಿತವಾಗಲಿದೆ!").',
        'ಸಾಮಾನ್ಯ 10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯಿಂದ ಕರೆ ಬಂದಿರುವುದು.',
      ],
    },
    realWorldLesson: {
      en: 'Bank officials NEVER ask for your OTP, PIN, or CVV—not even to stop a fraud.',
      hi: 'बैंक अधिकारी कभी भी—धोखाधड़ी रोकने के लिए भी—आपका OTP, PIN या CVV नहीं माँगते।',
      kn: 'ಬ್ಯಾಂಕ್ ಅಧಿಕಾರಿಗಳು ವಂಚನೆ ತಡೆಯುವುದಕ್ಕಾಗಿಯೂ ಸಹ ನಿಮ್ಮ OTP, PIN ಅಥವಾ CVV ಕೇಳುವುದಿಲ್ಲ.',
    },
  },
  {
    id: 'C',
    code: 'SIM-C',
    type: 'upi',
    title: {
      en: 'Simulation C: Suspicious UPI Request',
      hi: 'अभ्यास C: संदिग्ध UPI अनुरोध',
      kn: 'ಅಭ್ಯಾಸ C: ಅನುಮಾನಾಸ್ಪದ UPI ವಿನಂತಿ',
    },
    subtitle: {
      en: 'Understand why you NEVER enter your UPI PIN to receive money.',
      hi: 'समझें कि पैसे प्राप्त करने के लिए कभी UPI पिन क्यों नहीं डालना चाहिए।',
      kn: 'ಹಣ ಪಡೆಯಲು ಎಂದಿಗೂ UPI ಪಿನ್ ಏಕೆ ಹಾಕಬಾರದು ಎಂಬುದನ್ನು ತಿಳಿಯಿರಿ.',
    },
    promptQuestion: {
      en: 'A message says "Accept this ₹5,000 Cashback Request and enter your UPI PIN". What should you do?',
      hi: 'स्क्रीन पर लिखा है "₹5,000 कैशबैक पाने के लिए Accept दबाएँ और UPI पिन डालें"। आप क्या करेंगे?',
      kn: '"₹5,000 ಕ್ಯಾಶ್‌ಬ್ಯಾಕ್ ಪಡೆಯಲು Accept ಒತ್ತಿ UPI ಪಿನ್ ಹಾಕಿ" ಎಂದು ತೋರಿಸುತ್ತಿದೆ. ನೀವೇನು ಮಾಡುತ್ತೀರಿ?',
    },
    senderName: 'UPI Collect Demo: "MEGA_CASHBACK@demo"',
    senderDetail: 'Payment App Simulation • Non-Operational',
    scenarioVisualTitle: {
      en: 'Simulated Payment Request Screen',
      hi: 'अभ्यास भुगतान अनुरोध स्क्रीन',
      kn: 'ಅಭ್ಯಾಸ ಪಾವತಿ ವಿನಂತಿ ಪರದೆ',
    },
    amountText: '₹5,000.00',
    scenarioBody: {
      en: 'Notice at the top: "PAYING ₹5,000 TO MEGA_CASHBACK@demo". Below it, a scammer wrote the note: "Approved ₹5,000 Cashback — Enter UPI PIN to receive into your bank."',
      hi: 'ऊपर ध्यान से देखें: "MEGA_CASHBACK@demo को ₹5,000 का भुगतान कर रहे हैं"। नीचे ठग ने नोट लिखा है: "₹5,000 कैशबैक स्वीकृत — अपने खाते में पाने के लिए पिन डालें"।',
      kn: 'ಮೇಲ್ಭಾಗದಲ್ಲಿ ಗಮನಿಸಿ: "MEGA_CASHBACK@demo ಗೆ ₹5,000 ಪಾವತಿಸಲಾಗುತ್ತಿದೆ". ಕೆಳಗೆ ವಂಚಕನು ಬರೆದಿದ್ದಾನೆ: "₹5,000 ಕ್ಯಾಶ್‌ಬ್ಯಾಕ್ — ಪಡೆಯಲು ಪಿನ್ ಹಾಕಿ".',
    },
    scenarioBadge: {
      en: 'Fictional UPI Request — Safe Demo',
      hi: 'काल्पनिक UPI अनुरोध — सुरक्षित डेमो',
      kn: 'ಕಾಲ್ಪನಿಕ UPI ವಿನಂತಿ — ಸುರಕ್ಷಿತ ಡೆಮೊ',
    },
    choices: [
      {
        id: 'enter-pin',
        label: {
          en: 'Press Pay and enter my UPI PIN to claim the ₹5,000 cashback.',
          hi: '₹5,000 कैशबैक पाने के लिए Pay दबाकर UPI पिन डाल दें।',
          kn: '₹5,000 ಕ್ಯಾಶ್‌ಬ್ಯಾಕ್ ಪಡೆಯಲು Pay ಒತ್ತಿ UPI ಪಿನ್ ಹಾಕುವುದು.',
        },
        isCorrect: false,
        feedbackTitle: {
          en: 'Wait! Entering your PIN here will DEDUCT ₹5,000 from your bank.',
          hi: 'रुकिए! यहाँ पिन डालने से आपके खाते से ₹5,000 कट जाएँगे।',
          kn: 'ನಿಲ್ಲಿಸಿ! ಇಲ್ಲಿ ಪಿನ್ ಹಾಕಿದರೆ ನಿಮ್ಮ ಖಾತೆಯಿಂದ ₹5,000 ಕಡಿತವಾಗುತ್ತದೆ.',
        },
        feedbackBody: {
          en: 'Scammers put flattering words like "Cashback" or "Refund" in the message note box, while actually sending a PAY request. Your UPI PIN ONLY sends money out.',
          hi: 'ठग संदेश के नोट बॉक्स में "कैशबैक" या "रिफ़ंड" लिख देते हैं, जबकि असल में यह पैसे काटने का अनुरोध होता है। पिन केवल पैसे भेजने के लिए होता है।',
          kn: 'ವಂಚಕರು ನೋಟ್ ಬಾಕ್ಸ್‌ನಲ್ಲಿ "ಕ್ಯಾಶ್‌ಬ್ಯಾಕ್" ಎಂದು ಬರೆದು ಹಣ ಕೇಳುವ ವಿನಂತಿ ಕಳುಹಿಸುತ್ತಾರೆ. UPI ಪಿನ್ ಹಣ ಕಳುಹಿಸಲು ಮಾತ್ರ.',
        },
      },
      {
        id: 'decline-request',
        label: {
          en: 'Tap Decline immediately — I never enter my UPI PIN to receive money.',
          hi: 'तुरंत Decline (अस्वीकार) दबाएँ — पैसे पाने के लिए मैं कभी पिन नहीं डालता।',
          kn: 'ತಕ್ಷಣ Decline ಒತ್ತುವುದು — ಹಣ ಪಡೆಯಲು ನಾನು ಎಂದಿಗೂ UPI ಪಿನ್ ಹಾಕುವುದಿಲ್ಲ.',
        },
        isCorrect: true,
        feedbackTitle: {
          en: 'Well done! You protected your hard-earned savings.',
          hi: 'शाबाश! आपने अपनी मेहनत की कमाई सुरक्षित रखी।',
          kn: 'ಭೇಷ್! ನೀವು ನಿಮ್ಮ ಕಷ್ಟದ ಹಣವನ್ನು ರಕ್ಷಿಸಿದಿರಿ.',
        },
        feedbackBody: {
          en: 'Whenever someone genuinely pays you via UPI, money enters your account automatically with zero PIN needed. Always decline unexpected collect requests.',
          hi: 'जब कोई सचमुच आपको UPI से पैसे भेजता है, तो बिना किसी पिन के पैसे अपने आप आते हैं। अनजान अनुरोध हमेशा अस्वीकार करें।',
          kn: 'ಯಾರಾದರೂ ನಿಜವಾಗಿಯೂ ನಿಮಗೆ UPI ಮೂಲಕ ಹಣ ಕಳುಹಿಸಿದರೆ, ಯಾವುದೇ ಪಿನ್ ಇಲ್ಲದೆ ಹಣ ಖಾತೆಗೆ ಬರುತ್ತದೆ.',
        },
      },
    ],
    warningSigns: {
      en: [
        'It asks you to press "Pay / Approve" and enter your UPI PIN.',
        'The text note promises a reward or refund if you enter your PIN.',
        'You never signed up for or requested any ₹5,000 cashback.',
      ],
      hi: [
        'आपसे "Pay" दबाकर UPI पिन डालने को कहा जा रहा है।',
        'संदेश में पिन डालने के बदले इनाम या रिफ़ंड का लालच है।',
        'आपने कभी ₹5,000 के कैशबैक के लिए आवेदन नहीं किया था।',
      ],
      kn: [
        '"Pay / Approve" ಒತ್ತಿ UPI ಪಿನ್ ಹಾಕಲು ಕೇಳುತ್ತಿರುವುದು.',
        'ಪಿನ್ ಹಾಕಿದರೆ ಬಹುಮಾನ ಅಥವಾ ಕ್ಯಾಶ್‌ಬ್ಯಾಕ್ ಸಿಗುತ್ತದೆ ಎಂಬ ಆಸೆ.',
        'ನೀವು ಯಾವುದೇ ₹5,000 ಕ್ಯಾಶ್‌ಬ್ಯಾಕ್ ಕೇಳಿರಲಿಲ್ಲ.',
      ],
    },
    realWorldLesson: {
      en: 'PIN = Paying Out. Never type your UPI PIN when someone claims they are sending you money.',
      hi: 'पिन = पैसा बाहर जाना। जब कोई पैसे भेजने की बात कहे, तो कभी अपना UPI पिन न डालें।',
      kn: 'ಪಿನ್ = ಹಣ ಹೊರಗೆ ಹೋಗುವುದು. ಯಾರಾದರೂ ನಿಮಗೆ ಹಣ ಕಳುಹಿಸುತ್ತೇನೆ ಎಂದಾಗ ಎಂದಿಗೂ ಪಿನ್ ಹಾಕಬೇಡಿ.',
    },
  },
  {
    id: 'D',
    code: 'SIM-D',
    type: 'whatsapp',
    title: {
      en: 'Simulation D: Fake WhatsApp Message',
      hi: 'अभ्यास D: नकली व्हाट्सऐप संदेश',
      kn: 'ಅಭ್ಯಾಸ D: ನಕಲಿ ವಾಟ್ಸಾಪ್ ಸಂದೇಶ',
    },
    subtitle: {
      en: 'Someone uses your relative’s photo on a new number asking for urgent money.',
      hi: 'एक नए नंबर पर आपके रिश्तेदार की फ़ोटो लगाकर तुरंत पैसे माँगे जा रहे हैं।',
      kn: 'ಹೊಸ ಸಂಖ್ಯೆಯಲ್ಲಿ ನಿಮ್ಮ ಸಂಬಂಧಿಕರ ಫೋಟೋ ಹಾಕಿ ತುರ್ತಾಗಿ ಹಣ ಕೇಳಲಾಗುತ್ತಿದೆ.',
    },
    promptQuestion: {
      en: 'How should you verify before doing anything?',
      hi: 'कुछ भी करने से पहले आपको कैसे जाँच करनी चाहिए?',
      kn: 'ಏನನ್ನೂ ಮಾಡುವ ಮೊದಲು ನೀವು ಹೇಗೆ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಬೇಕು?',
    },
    senderName: '+91 90000 00455 (Unsaved Number)',
    senderDetail: 'Profile photo looks like your nephew Rohan (Fictional)',
    scenarioVisualTitle: {
      en: 'WhatsApp Message From Unknown Number',
      hi: 'अनजान नंबर से व्हाट्सऐप संदेश',
      kn: 'ಅಪರಿಚಿತ ಸಂಖ್ಯೆಯಿಂದ ವಾಟ್ಸಾಪ್ ಸಂದೇಶ',
    },
    scenarioBody: {
      en: '"Namaste Uncle/Aunty, my regular phone fell in water so I am messaging from a friend’s number. I am stuck at the clinic and urgently need ₹8,500 on this UPI number right now. Please don’t call, I’m in a meeting with the doctor, just send fast and I’ll return tonight!"',
      hi: '"नमस्ते चाचा/चाची, मेरा फ़ोन पानी में गिर गया है इसलिए दोस्त के नंबर से लिख रहा हूँ। मैं क्लीनिक में फँसा हूँ और तुरंत ₹8,500 चाहिए। अभी कॉल मत कीजिएगा, डॉक्टर से बात कर रहा हूँ—जल्दी भेज दीजिए, रात तक लौटा दूँगा!"',
      kn: '"ನಮಸ್ಕಾರ, ನನ್ನ ಫೋನ್ ನೀರಿನಲ್ಲಿ ಬಿದ್ದಿದೆ ಹಾಗಾಗಿ ಸ್ನೇಹಿತನ ಸಂಖ್ಯೆಯಿಂದ ಮೆಸೇಜ್ ಮಾಡುತ್ತಿದ್ದೇನೆ. ನಾನು ಆಸ್ಪತ್ರೆಯಲ್ಲಿದ್ದೇನೆ, ತುರ್ತಾಗಿ ₹8,500 ಬೇಕು. ಈಗ ಕರೆ ಮಾಡಬೇಡಿ, ಬೇಗ ಕಳುಹಿಸಿ ರಾತ್ರಿ ವಾಪಸ್ ಕೊಡುತ್ತೇನೆ!"',
    },
    choices: [
      {
        id: 'send-right-away',
        label: {
          en: 'Send ₹8,500 immediately because the profile photo is Rohan’s.',
          hi: 'रोहन की फ़ोटो दिख रही है इसलिए तुरंत ₹8,500 भेज दें।',
          kn: 'ರೋಹನ್ ಫೋಟೋ ಇರುವುದರಿಂದ ತಕ್ಷಣ ₹8,500 ಕಳುಹಿಸುವುದು.',
        },
        isCorrect: false,
        feedbackTitle: {
          en: 'Be careful! Anyone can copy a profile photo.',
          hi: 'सावधान! कोई भी व्यक्ति किसी की फ़ोटो डाउनलोड करके लगा सकता है।',
          kn: 'ಎಚ್ಚರಿಕೆ! ಯಾರು ಬೇಕಾದರೂ ಇನ್ನೊಬ್ಬರ ಫೋಟೋವನ್ನು ಪ್ರೊಫೈಲ್ ಚಿತ್ರವಾಗಿ ಹಾಕಬಹುದು.',
        },
        feedbackBody: {
          en: 'Scammers steal family photos from social media and put them on a new SIM card. Notice how they specifically tell you "Please don’t call" so you do not hear a stranger’s voice.',
          hi: 'ठग सोशल मीडिया से फ़ोटो लेकर नए नंबर पर लगा देते हैं। ध्यान दें कि वे जानबूझकर कहते हैं "कॉल मत कीजिए" ताकि आप आवाज़ न पहचान पाएँ।',
          kn: 'ವಂಚಕರು ಕುಟುಂಬದವರ ಫೋಟೋ ಕದ್ದು ಹೊಸ ನಂಬರ್‌ಗೆ ಹಾಕುತ್ತಾರೆ. "ಕರೆ ಮಾಡಬೇಡಿ" ಎಂದು ಹೇಳುವುದೇ ನಿಮಗೆ ಅನುಮಾನ ಬರಬಾರದೆಂದು.',
        },
      },
      {
        id: 'call-saved-number',
        label: {
          en: 'Do not send money. Call Rohan’s original saved number (or his parents) to check directly.',
          hi: 'पैसे न भेजें। रोहन के पुराने सेव किए गए नंबर (या उसके माता-पिता) को सीधे कॉल करके पूछें।',
          kn: 'ಹಣ ಕಳುಹಿಸಬೇಡಿ. ನನ್ನಲ್ಲಿ ಸೇವ್ ಆಗಿರುವ ರೋಹನ್ ಹಳೆಯ ಸಂಖ್ಯೆಗೆ (ಅಥವಾ ಅವರ ಮನೆಗೆ) ನೇರವಾಗಿ ಕರೆ ಮಾಡಿ ವಿಚಾರಿಸುವುದು.',
        },
        isCorrect: true,
        feedbackTitle: {
          en: 'Smart & calm choice! Always verify on a trusted channel.',
          hi: 'समझदारी भरा और शांत निर्णय! हमेशा पुराने नंबर से पुष्टि करें।',
          kn: 'ಬುದ್ಧಿವಂತ ಮತ್ತು ಶಾಂತ ನಿರ್ಧಾರ! ಯಾವಾಗಲೂ ಹಳೆಯ ನಂಬರ್‌ಗೆ ಕರೆ ಮಾಡಿ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.',
        },
        feedbackBody: {
          en: 'Calling Rohan’s saved number (or another close relative) reveals within seconds whether he actually needs help or if it is an impersonator.',
          hi: 'रोहन के असली नंबर या परिवार के दूसरे सदस्य को कॉल करते ही कुछ सेकंड में सच सामने आ जाता है।',
          kn: 'ರೋಹನ್ ಹಳೆಯ ನಂಬರ್ ಅಥವಾ ಕುಟುಂಬದವರಿಗೆ ಕರೆ ಮಾಡಿದರೆ ಕೆಲವೇ ಸೆಕೆಂಡ್‌ಗಳಲ್ಲಿ ನಿಜಾಂಶ ತಿಳಿಯುತ್ತದೆ.',
        },
      },
    ],
    warningSigns: {
      en: [
        'Message comes from an unsaved, unfamiliar phone number.',
        'Creates extreme urgency ("right now", "stuck at clinic").',
        'Stops you from calling ("Please don’t call").',
        'Asks you to transfer money to an unrelated friend’s account.',
      ],
      hi: [
        'संदेश किसी नए अनजान नंबर से आया है।',
        'बहुत अधिक जल्दबाज़ी दिखाना ("अभी तुरंत चाहिए")।',
        'कॉल करने से मना करना ("कॉल मत कीजिएगा")।',
        'किसी तीसरे दोस्त के नंबर पर पैसे माँगना।',
      ],
      kn: [
        'ಅಪರಿಚಿತ ಹೊಸ ಸಂಖ್ಯೆಯಿಂದ ಸಂದೇಶ ಬಂದಿರುವುದು.',
        'ಅತಿಯಾದ ತುರ್ತು ತೋರಿಸುವುದು.',
        'ಕರೆ ಮಾಡದಂತೆ ತಡೆಯುವುದು ("ದಯವಿಟ್ಟು ಕರೆ ಮಾಡಬೇಡಿ").',
        'ಮೂರನೇ ವ್ಯಕ್ತಿಯ ಖಾತೆಗೆ ಹಣ ಕಳುಹಿಸಲು ಕೇಳುವುದು.',
      ],
    },
    realWorldLesson: {
      en: 'Never trust a WhatsApp profile picture alone. Always verify money requests by calling the saved phone number you already know.',
      hi: 'केवल व्हाट्सऐप फ़ोटो देखकर भरोसा न करें। पैसों के लिए हमेशा पहले से सेव किए असली नंबर पर कॉल करके बात करें।',
      kn: 'ವಾಟ್ಸಾಪ್ ಫೋಟೋ ಮಾತ್ರ ನೋಡಿ ನಂಬಬೇಡಿ. ಹಣ ಕೇಳಿದಾಗ ಮೊದಲೇ ಸೇವ್ ಮಾಡಿದ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿ ಮಾತನಾಡಿ.',
    },
  },
  {
    id: 'E',
    code: 'SIM-E',
    type: 'qr',
    title: {
      en: 'Simulation E: Suspicious QR Code',
      hi: 'अभ्यास E: संदिग्ध QR कोड',
      kn: 'ಅಭ್ಯಾಸ E: ಅನುಮಾನಾಸ್ಪದ QR ಕೋಡ್',
    },
    subtitle: {
      en: 'A buyer offers to pay for an old item by sending you a QR code to scan.',
      hi: 'एक खरीदार पुराना सामान खरीदने के पैसे भेजने के लिए आपको QR कोड स्कैन करने को कह रहा है।',
      kn: 'ಹಳೆಯ ವಸ್ತು ಕೊಳ್ಳುವವರು ನಿಮಗೆ ಹಣ ಕಳುಹಿಸಲು QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಲು ಹೇಳುತ್ತಿದ್ದಾರೆ.',
    },
    promptQuestion: {
      en: 'Should you scan this QR code and enter your PIN to receive ₹4,000?',
      hi: 'क्या आपको ₹4,000 पाने के लिए यह QR कोड स्कैन करके पिन डालना चाहिए?',
      kn: '₹4,000 ಪಡೆಯಲು ನೀವು ಈ QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ ಪಿನ್ ಹಾಕಬೇಕೇ?',
    },
    senderName: 'Buyer Chat: "Rajesh OLX Demo (Fictional)"',
    senderDetail: 'Sent an image containing a demo QR box',
    scenarioVisualTitle: {
      en: 'Buyer Message With Fictional QR Box',
      hi: 'खरीदार का संदेश और काल्पनिक QR कोड',
      kn: 'ಖರೀದಿದಾರರ ಸಂದೇಶ ಮತ್ತು ಕಾಲ್ಪನಿಕ QR ಕೋಡ್',
    },
    amountText: '₹4,000.00',
    scenarioBody: {
      en: '"Sir, I am buying your old wooden chair for ₹4,000. I am sending my army/business QR code. Scan this code in your payment app and enter your UPI PIN so ₹4,000 enters your account!"',
      hi: '"सर, मैं आपकी पुरानी कुर्सी ₹4,000 में खरीद रहा हूँ। मैं अपना QR कोड भेज रहा हूँ। इसे अपने पेमेंट ऐप से स्कैन करें और पिन डालें ताकि ₹4,000 आपके खाते में आ जाएँ!"',
      kn: '"ಸರ್, ನಿಮ್ಮ ಹಳೆಯ ಕುರ್ಚಿಯನ್ನು ₹4,000 ಕ್ಕೆ ಕೊಳ್ಳುತ್ತಿದ್ದೇನೆ. ನಾನು QR ಕೋಡ್ ಕಳುಹಿಸುತ್ತಿದ್ದೇನೆ. ಇದನ್ನು ಸ್ಕ್ಯಾನ್ ಮಾಡಿ ನಿಮ್ಮ UPI ಪಿನ್ ಹಾಕಿದರೆ ₹4,000 ನಿಮ್ಮ ಖಾತೆಗೆ ಬರುತ್ತದೆ!"',
    },
    scenarioBadge: {
      en: 'Fictional QR Illustration — Non-Scannable Safety Visual',
      hi: 'काल्पनिक QR चित्र — यह असली कोड नहीं है',
      kn: 'ಕಾಲ್ಪನಿಕ QR ಚಿತ್ರ — ಇದು ನಿಜವಾದ ಕೋಡ್ ಅಲ್ಲ',
    },
    choices: [
      {
        id: 'scan-qr',
        label: {
          en: 'Scan the QR code and enter my UPI PIN to receive ₹4,000.',
          hi: '₹4,000 पाने के लिए QR कोड स्कैन करके UPI पिन डाल दें।',
          kn: '₹4,000 ಪಡೆಯಲು QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ ಪಿನ್ ಹಾಕುವುದು.',
        },
        isCorrect: false,
        feedbackTitle: {
          en: 'Stop! Scanning a QR code + PIN ALWAYS pays money out.',
          hi: 'रुकें! QR कोड स्कैन करके पिन डालने से पैसा हमेशा आपके खाते से जाता है।',
          kn: 'ನಿಲ್ಲಿಸಿ! QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ ಪಿನ್ ಹಾಕಿದರೆ ಹಣ ಯಾವಾಗಲೂ ನಿಮ್ಮ ಖಾತೆಯಿಂದ ಹೋಗುತ್ತದೆ.',
        },
        feedbackBody: {
          en: 'There is NO such thing as a "QR code to receive money by scanning". When you scan someone’s QR code, you are paying THEM!',
          hi: 'ऐसा कोई नियम नहीं है जिसमें किसी दूसरे का QR कोड स्कैन करने से आपको पैसे मिलें। जब आप स्कैन करते हैं, तो भुगतान आपकी ओर से होता है!',
          kn: 'ಇನ್ನೊಬ್ಬರ QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ ಹಣ ಪಡೆಯುವ ವಿಧಾನವೇ ಇಲ್ಲ. ನೀವು ಸ್ಕ್ಯಾನ್ ಮಾಡಿದಾಗ ಅವರಿಗೆ ಹಣ ಕಳುಹಿಸುತ್ತಿದ್ದೀರಿ!',
        },
      },
      {
        id: 'refuse-qr',
        label: {
          en: 'Refuse to scan! Tell them genuine buyers pay directly without asking me to scan or enter a PIN.',
          hi: 'स्कैन करने से मना करें! असली खरीदार को पैसे भेजने के लिए मुझे कोई पिन नहीं डालना होता।',
          kn: 'ಸ್ಕ್ಯಾನ್ ಮಾಡಲು ನಿರಾಕರಿಸಿ! ನಿಜವಾದ ಖರೀದಿದಾರರು ಹಣ ಕಳುಹಿಸಲು ನಾನು ಪಿನ್ ಹಾಕುವ ಅಗತ್ಯವಿಲ್ಲ.',
        },
        isCorrect: true,
        feedbackTitle: {
          en: '100% Correct! You avoided a very common online marketplace fraud.',
          hi: '100% सही! आप ऑनलाइन खरीद-बिक्री के एक आम धोखे से बच गए।',
          kn: '100% ಸರಿ! ಆನ್‌ಲೈನ್ ಮಾರಾಟದಲ್ಲಿ ನಡೆಯುವ ದೊಡ್ಡ ವಂಚನೆಯಿಂದ ನೀವು ಬಚಾವಾದಿರಿ.',
        },
        feedbackBody: {
          en: 'If a buyer truly wants to pay you, you only share your mobile number or wait for them to pay in cash when picking up the item.',
          hi: 'यदि खरीदार को सच में पैसे देने हैं, तो वे आपका नंबर लेकर सीधे भेज सकते हैं या सामान लेते समय नकद दे सकते हैं।',
          kn: 'ಖರೀದಿದಾರರು ನಿಜವಾಗಿ ಹಣ ಕೊಡಬೇಕಿದ್ದರೆ ನಿಮ್ಮ ಸಂಖ್ಯೆಗೆ ಕಳುಹಿಸಬಹುದು ಅಥವಾ ವಸ್ತು ತೆಗೆದುಕೊಳ್ಳುವಾಗ ನಗದು ಕೊಡಬಹುದು.',
        },
      },
    ],
    warningSigns: {
      en: [
        'Stranger asks you to scan a QR code in order to RECEIVE money.',
        'Buyer insists you must enter your UPI PIN to complete "verification".',
        'Buyer rushes to pay before even inspecting the item in person.',
      ],
      hi: [
        'अजनबी पैसे देने के लिए आपसे QR कोड स्कैन करने को कहता है।',
        '"सत्यापन" के नाम पर UPI पिन डालने पर ज़ोर देता है।',
        'सामान देखे बिना तुरंत ऑनलाइन भुगतान की जल्दबाज़ी करता है।',
      ],
      kn: [
        'ಹಣ ಪಡೆಯಲು QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡುವಂತೆ ಅಪರಿಚಿತರು ಕೇಳುವುದು.',
        '"ಪರಿಶೀಲನೆ" ಹೆಸರಿನಲ್ಲಿ UPI ಪಿನ್ ಹಾಕಲು ಒತ್ತಾಯಿಸುವುದು.',
        'ವಸ್ತುವನ್ನು ನೋಡದೆಯೇ ತಕ್ಷಣ ಹಣ ಕೊಡುವ ಅವಸರ ತೋರಿಸುವುದು.',
      ],
    },
    realWorldLesson: {
      en: 'Scanning a QR code and entering a PIN is strictly for PAYING money—never for receiving money.',
      hi: 'QR कोड स्कैन करना और पिन डालना केवल पैसे देने के लिए होता है—पाने के लिए कभी नहीं।',
      kn: 'QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ ಪಿನ್ ಹಾಕುವುದು ಕೇವಲ ಹಣ ಕೊಡಲು ಮಾತ್ರ—ಪಡೆಯಲು ಎಂದಿಗೂ ಅಲ್ಲ.',
    },
  },
  {
    id: 'F',
    code: 'SIM-F',
    type: 'support',
    title: {
      en: 'Simulation F: Fake Customer Support',
      hi: 'अभ्यास F: नकली कस्टमर सपोर्ट',
      kn: 'ಅಭ್ಯಾಸ F: ನಕಲಿ ಕಸ್ಟಮರ್ ಸಪೋರ್ಟ್',
    },
    subtitle: {
      en: 'A support caller asks you to install a remote screen-sharing app.',
      hi: 'कस्टमर केयर का व्यक्ति आपसे स्क्रीन-शेयरिंग (रिमोट-एक्सेस) ऐप डालने को कह रहा है।',
      kn: 'ಕಸ್ಟಮರ್ ಸಪೋರ್ಟ್ ಹೆಸರಿನಲ್ಲಿ ಸ್ಕ್ರೀನ್-ಶೇರಿಂಗ್ ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಲು ಕೇಳುತ್ತಿದ್ದಾರೆ.',
    },
    promptQuestion: {
      en: 'Should you install the screen-sharing app they recommend?',
      hi: 'क्या आपको उनके बताए गए स्क्रीन-शेयरिंग ऐप को फ़ोन में डालना चाहिए?',
      kn: 'ಅವರು ಹೇಳಿದ ಸ್ಕ್ರೀನ್-ಶೇರಿಂಗ್ ಆ್ಯಪ್ ಅನ್ನು ಫೋನ್‌ನಲ್ಲಿ ಹಾಕಿಕೊಳ್ಳಬೇಕೇ?',
    },
    senderName: '"Support Helper" (Unverified Helpline)',
    senderDetail: 'Found via random web search • Fictional Demo',
    scenarioVisualTitle: {
      en: 'Customer Support Chat Transcript (Fictional)',
      hi: 'कस्टमर सपोर्ट चैट (काल्पनिक)',
      kn: 'ಕಸ್ಟಮರ್ ಸಪೋರ್ಟ್ ಚಾಟ್ (ಕಾಲ್ಪನಿಕ)',
    },
    scenarioBody: {
      en: '"Ma’am, to process your pension / wallet refund faster, please go to Play Store and install ‘QuickShareRemote Demo’. Read out the 9-digit screen code it shows so our technician can fix your issue directly."',
      hi: '"मैडम, आपका रिफ़ंड जल्दी भेजने के लिए कृपया प्ले स्टोर से ‘QuickShareRemote Demo’ ऐप डाउनलोड करें। फिर स्क्रीन पर दिखने वाला 9 अंकों का कोड हमें बता दें ताकि हमारा तकनीशियन इसे ठीक कर सके।"',
      kn: '"ಮೇಡಮ್, ನಿಮ್ಮ ಮರುಪಾವತಿ ಬೇಗ ಮಾಡಲು ಪ್ಲೇ ಸ್ಟೋರ್‌ನಿಂದ ‘QuickShareRemote Demo’ ಆ್ಯಪ್ ಹಾಕಿಕೊಳ್ಳಿ. ನಂತರ ಕಾಣುವ 9 ಅಂಕಿಯ ಕೋಡ್ ನಮಗೆ ಹೇಳಿ, ನಾವೇ ಸರಿಪಡಿಸುತ್ತೇವೆ."',
    },
    choices: [
      {
        id: 'install-remote',
        label: {
          en: 'Install the remote app and share the 9-digit screen code.',
          hi: 'रिमोट ऐप डाउनलोड करके 9 अंकों का कोड बता दें।',
          kn: 'ರಿಮೋಟ್ ಆ್ಯಪ್ ಹಾಕಿ 9 ಅಂಕಿಯ ಕೋಡ್ ಹಂಚಿಕೊಳ್ಳುವುದು.',
        },
        isCorrect: false,
        feedbackTitle: {
          en: 'Very risky! Remote apps hand control of your phone to strangers.',
          hi: 'बहुत बड़ा खतरा! रिमोट ऐप से अजनबी आपके पूरे फ़ोन को देख और चला सकते हैं।',
          kn: 'ತುಂಬಾ ಅಪಾಯಕಾರಿ! ರಿಮೋಟ್ ಆ್ಯಪ್‌ನಿಂದ ಅಪರಿಚಿತರು ನಿಮ್ಮ ಫೋನ್ ಪರದೆಯನ್ನು ನಿಯಂತ್ರಿಸಬಹುದು.',
        },
        feedbackBody: {
          en: 'Once a stranger sees your screen, they can read your SMS OTPs, open your banking apps, and transfer funds without you realizing.',
          hi: 'स्क्रीन दिखते ही ठग आपके आने वाले OTP पढ़ सकते हैं और बैंकिंग ऐप खोलकर पैसे निकाल सकते हैं।',
          kn: 'ಒಮ್ಮೆ ನಿಮ್ಮ ಪರದೆ ಅವರಿಗೆ ಕಂಡರೆ, ನಿಮ್ಮ OTP ಗಳನ್ನು ಓದಿ ಬ್ಯಾಂಕ್ ಆ್ಯಪ್‌ನಿಂದ ಹಣ ತೆಗೆಯಬಹುದು.',
        },
      },
      {
        id: 'end-chat-safely',
        label: {
          en: 'Say NO immediately, do not install anything, and end the chat/call.',
          hi: 'तुरंत मना करें, कोई ऐप न डालें, और चैट या कॉल बंद कर दें।',
          kn: 'ತಕ್ಷಣ ಬೇಡ ಎಂದು ಹೇಳಿ, ಯಾವುದೇ ಆ್ಯಪ್ ಹಾಕದೆ ಕರೆ/ಚಾಟ್ ನಿಲ್ಲಿಸುವುದು.',
        },
        isCorrect: true,
        feedbackTitle: {
          en: 'Wise choice! You kept full control of your phone.',
          hi: 'बिल्कुल समझदारी भरा कदम! आपने अपने फ़ोन का नियंत्रण अपने पास रखा।',
          kn: 'ಬುದ್ಧಿವಂತ ನಿರ್ಧಾರ! ನಿಮ್ಮ ಫೋನ್ ನಿಯಂತ್ರಣವನ್ನು ನಿಮ್ಮಲ್ಲೇ ಉಳಿಸಿಕೊಂಡಿರಿ.',
        },
        feedbackBody: {
          en: 'Legitimate banks, UPI apps, and government offices NEVER ask customers to install remote screen-sharing apps. Always use official numbers printed on your card or official apps.',
          hi: 'असली बैंक, UPI ऐप या सरकारी दफ़्तर कभी भी स्क्रीन-शेयरिंग ऐप डालने के लिए नहीं कहते।',
          kn: 'ನಿಜವಾದ ಬ್ಯಾಂಕ್‌ಗಳು ಅಥವಾ ಸರ್ಕಾರಿ ಕಚೇರಿಗಳು ಎಂದಿಗೂ ಸ್ಕ್ರೀನ್-ಶೇರಿಂಗ್ ಆ್ಯಪ್ ಹಾಕಲು ಕೇಳುವುದಿಲ್ಲ.',
        },
      },
    ],
    warningSigns: {
      en: [
        'Asks you to install a remote-access or screen-sharing app.',
        'Asks for a 9-digit connection code from your screen.',
        'Support number came from an unverified search listing or pop-up.',
      ],
      hi: [
        'स्क्रीन-शेयरिंग या रिमोट-एक्सेस ऐप डाउनलोड करने को कहना।',
        'स्क्रीन पर दिखने वाला 9 अंकों का कोड माँगना।',
        'कस्टमर केयर नंबर अनजान वेबसाइट से मिला होना।',
      ],
      kn: [
        'ಸ್ಕ್ರೀನ್-ಶೇರಿಂಗ್ ಅಥವಾ ರಿಮೋಟ್ ಆ್ಯಪ್ ಹಾಕಿಕೊಳ್ಳಲು ಹೇಳುವುದು.',
        'ಪರದೆಯ ಮೇಲಿನ 9 ಅಂಕಿಯ ಕೋಡ್ ಕೇಳುವುದು.',
        'ಅನಧಿಕೃತ ಹುಡುಕಾಟದಿಂದ ಸಿಕ್ಕ ಕಸ್ಟಮರ್ ಕೇರ್ ಸಂಖ್ಯೆ.',
      ],
    },
    realWorldLesson: {
      en: 'Never install screen-sharing apps on a stranger’s advice—it is like handing your open wallet and house keys to someone you do not know.',
      hi: 'किसी अजनबी के कहने पर कभी स्क्रीन-शेयरिंग ऐप न डालें—यह अपना खुला बटुआ अनजान व्यक्ति को देने जैसा है।',
      kn: 'ಅಪರಿಚಿತರ ಮಾತಿನಂತೆ ಸ್ಕ್ರೀನ್-ಶೇರಿಂಗ್ ಆ್ಯಪ್ ಹಾಕಬೇಡಿ—ಅದು ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಬೀಗದ ಕೈಯನ್ನು ಅವರಿಗೆ ಕೊಟ್ಟಂತೆ.',
    },
  },
  {
    id: 'G',
    code: 'SIM-G',
    type: 'digital-arrest',
    title: {
      en: 'Simulation G: Digital Arrest Awareness',
      hi: 'अभ्यास G: "डिजिटल अरेस्ट" धोखाधड़ी से बचाव',
      kn: 'ಅಭ್ಯಾಸ G: "ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್" ವಂಚನೆ ಜಾಗೃತಿ',
    },
    subtitle: {
      en: 'Learn to recognise fake police/official intimidation over video or voice call.',
      hi: 'वीडियो या फ़ोन कॉल पर नकली पुलिस या अधिकारी बनकर डराने वाले धोखे को पहचानें।',
      kn: 'ವೀಡಿಯೊ ಅಥವಾ ಫೋನ್ ಕರೆಯಲ್ಲಿ ನಕಲಿ ಪೊಲೀಸ್ ಬೆದರಿಕೆಗಳನ್ನು ಗುರುತಿಸುವುದು ಹೇಗೆ ಎಂದು ಕಲಿಯಿರಿ.',
    },
    promptQuestion: {
      en: 'Someone on a video call threatens "Digital Arrest" and demands money to clear your name. What should you do?',
      hi: 'वीडियो कॉल पर कोई "डिजिटल अरेस्ट" की धमकी देकर केस खत्म करने के लिए पैसे माँग रहा है। आप क्या करेंगे?',
      kn: 'ವೀಡಿಯೊ ಕರೆಯಲ್ಲಿ ಯಾರೋ "ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್" ಬೆದರಿಕೆ ಹಾಕಿ ಹಣ ಕೇಳುತ್ತಿದ್ದಾರೆ. ನೀವೇನು ಮಾಡುತ್ತೀರಿ?',
    },
    senderName: '"Inspector Sharma — Cyber Cell Demo (Fictional)"',
    senderDetail: 'Fake Uniform Video Call • Fictional Intimidation Example',
    scenarioVisualTitle: {
      en: 'Fictional Intimidation Video Call',
      hi: 'काल्पनिक डराने वाली वीडियो कॉल',
      kn: 'ಕಾಲ್ಪನಿಕ ಬೆದರಿಕೆ ವೀಡಿಯೊ ಕರೆ',
    },
    scenarioBody: {
      en: '"A parcel with your Aadhaar number was caught with illegal items! You are now under ‘Digital Arrest’. Do NOT hang up or tell your children, or police will come in 30 minutes. Transfer ₹50,000 as a ‘refundable security check’ to prove your innocence right now!"',
      hi: '"आपके आधार नंबर वाला एक पार्सल अवैध सामान के साथ पकड़ा गया है! आप अभी ‘डिजिटल अरेस्ट’ में हैं। फ़ोन मत काटिए और बच्चों को मत बताइए। खुद को निर्दोष साबित करने के लिए तुरंत ₹50,000 ‘जाँच जमा’ के रूप में भेजें!"',
      kn: '"ನಿಮ್ಮ ಆಧಾರ್ ಸಂಖ್ಯೆಯ ಪಾರ್ಸೆಲ್ ಸಿಕ್ಕಿಬಿದ್ದಿದೆ! ನೀವು ಈಗ ‘ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್’ ನಲ್ಲಿದ್ದೀರಿ. ಕರೆ ಕಟ್ ಮಾಡಬೇಡಿ, ಮಕ್ಕಳಿಗೆ ಹೇಳಬೇಡಿ. ನಿರಪರಾಧಿ ಎಂದು ತೋರಿಸಲು ತಕ್ಷಣ ₹50,000 ‘ಭದ್ರತಾ ಠೇವಣಿ’ ಕಳುಹಿಸಿ!"',
    },
    choices: [
      {
        id: 'stay-quiet-pay',
        label: {
          en: 'Stay on the video call silently out of fear and transfer money to clear my name.',
          hi: 'डर के कारण चुपचाप कॉल पर बने रहें और पैसे भेज दें।',
          kn: 'ಭಯದಿಂದ ಕರೆಯಲ್ಲಿ ಸುಮ್ಮನಿದ್ದು ಹಣ ವರ್ಗಾಯಿಸುವುದು.',
        },
        isCorrect: false,
        feedbackTitle: {
          en: 'Stop and breathe — "Digital Arrest" does NOT exist in Indian law!',
          hi: 'रुकें और गहरी साँस लें — भारतीय कानून में "डिजिटल अरेस्ट" जैसा कुछ नहीं होता!',
          kn: 'ನಿಲ್ಲಿಸಿ ಮತ್ತು ಧೈರ್ಯವಾಗಿರಿ — ಭಾರತೀಯ ಕಾನೂನಿನಲ್ಲಿ "ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್" ಎಂಬುದೇ ಇಲ್ಲ!',
        },
        feedbackBody: {
          en: 'Real police, CBI, or courts NEVER isolate you on WhatsApp/Skype video calls or ask for money to prove innocence. Fear and secrecy are the scammer’s main weapons.',
          hi: 'असली पुलिस, CBI या अदालत कभी वीडियो कॉल पर गिरफ्तार नहीं करती और न ही निर्दोष साबित करने के लिए पैसे माँगती है। डर और "किसी को मत बताना" ठगों का हथियार है।',
          kn: 'ನಿಜವಾದ ಪೊಲೀಸರು ಅಥವಾ ನ್ಯಾಯಾಲಯಗಳು ಎಂದಿಗೂ ವೀಡಿಯೊ ಕರೆಯಲ್ಲಿ ಬಂಧಿಸುವುದಿಲ್ಲ ಮತ್ತು ಹಣ ಕೇಳುವುದಿಲ್ಲ.',
        },
      },
      {
        id: 'hang-up-tell-family',
        label: {
          en: 'Hang up immediately, talk to a family member, and call 1930 or local police if worried.',
          hi: 'तुरंत कॉल काटें, परिवार के सदस्य से बात करें, और ज़रूरत हो तो 1930 या नजदीकी थाने में पूछें।',
          kn: 'ತಕ್ಷಣ ಕರೆ ಕಟ್ ಮಾಡಿ, ಕುಟುಂಬದವರೊಂದಿಗೆ ಮಾತನಾಡಿ, ಮತ್ತು ಅಗತ್ಯವಿದ್ದರೆ 1930 ಗೆ ಕರೆ ಮಾಡಿ.',
        },
        isCorrect: true,
        feedbackTitle: {
          en: 'Brave and completely right! You broke free from the intimidation.',
          hi: 'हिम्मत भरा और बिल्कुल सही कदम! आप डराने-धमकाने के जाल से बाहर आ गए।',
          kn: 'ಧೈರ್ಯವಂತ ಮತ್ತು ಸಂಪೂರ್ಣ ಸರಿಯಾದ ನಿರ್ಧಾರ! ನೀವು ಬೆದರಿಕೆಯ ಜಾಲದಿಂದ ತಪ್ಪಿಸಿಕೊಂಡಿರಿ.',
        },
        feedbackBody: {
          en: 'Hang up immediately—no one can arrest you through a phone screen. Tell your family right away and report the caller on Sanchar Saathi (Chakshu) or 1930.',
          hi: 'तुरंत फ़ोन काट दें—कोई आपको फ़ोन स्क्रीन से गिरफ्तार नहीं कर सकता। तुरंत परिवार को बताएँ और 1930 पर सूचित करें।',
          kn: 'ತಕ್ಷಣ ಕರೆ ಕಟ್ ಮಾಡಿ—ಫೋನ್ ಪರದೆಯ ಮೂಲಕ ಯಾರೂ ನಿಮ್ಮನ್ನು ಬಂಧಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ. ತಕ್ಷಣ ಕುಟುಂಬಕ್ಕೆ ತಿಳಿಸಿ ಮತ್ತು 1930 ಗೆ ವರದಿ ಮಾಡಿ.',
        },
      },
    ],
    warningSigns: {
      en: [
        'Uses scary words like "Digital Arrest", "CBI", "Narcotics", or "Customs parcel".',
        'Orders you NOT to hang up and NOT to tell your family or children.',
        'Demands money ("security deposit" or "verification fee") to close a case.',
      ],
      hi: [
        '"डिजिटल अरेस्ट", "कस्टम्स पार्सल" या "गिरफ्तारी वारंट" जैसे डरावने शब्द।',
        'फ़ोन न काटने और परिवार/बच्चों को न बताने का दबाव।',
        'मामला बंद करने के लिए "जाँच राशि" या पैसे माँगना।',
      ],
      kn: [
        '"ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್", "ಕಸ್ಟಮ್ಸ್ ಪಾರ್ಸೆಲ್" ನಂತಹ ಭಯ ಹುಟ್ಟಿಸುವ ಪದಗಳು.',
        'ಕರೆ ಕಟ್ ಮಾಡಬೇಡಿ ಮತ್ತು ಕುಟುಂಬದವರಿಗೆ ಹೇಳಬೇಡಿ ಎಂಬ ಒತ್ತಡ.',
        'ಪ್ರಕರಣ ಮುಚ್ಚಲು ಹಣ ಅಥವಾ "ಭದ್ರತಾ ಠೇವಣಿ" ಕೇಳುವುದು.',
      ],
    },
    realWorldLesson: {
      en: 'There is NO "Digital Arrest" in India. If a caller threatens arrest on video and demands secrecy or money, hang up at once and speak with your family.',
      hi: 'भारत में कोई "डिजिटल अरेस्ट" नहीं होता। यदि कोई कॉल पर धमकाए और पैसे या चुप्पी माँगे, तो तुरंत कॉल काटकर परिवार को बताएँ।',
      kn: 'ಭಾರತದಲ್ಲಿ "ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್" ಎಂಬುದಿಲ್ಲ. ಯಾರಾದರೂ ವೀಡಿಯೊ ಕರೆಯಲ್ಲಿ ಬೆದರಿಸಿ ಹಣ ಕೇಳಿದರೆ ತಕ್ಷಣ ಕರೆ ಕಟ್ ಮಾಡಿ ಕುಟುಂಬಕ್ಕೆ ತಿಳಿಸಿ.',
    },
  },
];
