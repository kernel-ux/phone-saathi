import type { ScamLesson } from '../types';

export const SCAM_LESSONS_B: ScamLesson[] = [
  {
    id: 'scam-investment',
    order: 9,
    category: 'apps',
    title: { en: '9. Fake Investment Schemes', hi: '9. नकली निवेश (Double Money) योजनाएँ', kn: '9. ನಕಲಿ ಹೂಡಿಕೆ ಯೋಜನೆಗಳು' },
    shortTag: { en: 'Too Good To Be True', hi: 'दोगुने मुनाफ़े का लालच', kn: 'ಅತಿ ಲಾಭದ ಆಸೆ' },
    whatIsIt: {
      en: 'WhatsApp/Telegram groups or social ads promise guaranteed 30%–200% profits in stock tips, gold, or crypto within days—using fake profit charts to steal retirement savings.',
      hi: 'व्हाट्सऐप/टेलीग्राम ग्रुप या विज्ञापन कुछ ही दिनों में शेयर, सोने या क्रिप्टो में 30% से 200% पक्के मुनाफ़े का झूठा वादा करके जीवन भर की बचत ठग लेते हैं।',
      kn: 'ವಾಟ್ಸಾಪ್/ಟೆಲಿಗ್ರಾಮ್ ಗ್ರೂಪ್‌ಗಳಲ್ಲಿ ಕೆಲವೇ ದಿನಗಳಲ್ಲಿ 30%–200% ಲಾಭದ ಸುಳ್ಳು ಭರವಸೆ ನೀಡಿ ನಿವೃತ್ತಿ ಉಳಿತಾಯವನ್ನು ಕದಿಯುವ ವಂಚನೆ.',
    },
    howItHappens: {
      en: 'Strangers add you to a "VIP Stock Experts Group" with fake actors praising daily profits. They show fake app screens making ₹5,000 look like ₹15,000, persuade you to deposit lakhs, and then vanish when you try to withdraw.',
      hi: 'अजनबी आपको "VIP शेयर ग्रुप" में जोड़ते हैं जहाँ नकली सदस्य मुनाफ़े की तारीफ करते हैं। शुरू में छोटा फायदा दिखाकर जब आप बड़ी रकम लगाते हैं, तो वे पैसे निकालने का विकल्प बंद कर देते हैं।',
      kn: 'ಅಪರಿಚಿತರು ನಿಮ್ಮನ್ನು "VIP ಹೂಡಿಕೆ ಗ್ರೂಪ್" ಗೆ ಸೇರಿಸುತ್ತಾರೆ. ಮೊದಲು ಸಣ್ಣ ಲಾಭ ತೋರಿಸಿ ದೊಡ್ಡ ಹಣ ಹಾಕಿಸಿದ ನಂತರ ಹಣ ವಾಪಸ್ ತೆಗೆಯಲು ಬಿಡುವುದಿಲ್ಲ.',
    },
    exampleLabel: { en: 'Fictional Investment Group Chat', hi: 'काल्पनिक निवेश ग्रुप उदाहरण', kn: 'ಕಾಲ್ಪನಿಕ ಹೂಡಿಕೆ ಗ್ರೂಪ್ ಉದಾಹರಣೆ' },
    exampleTitle: { en: '"Guaranteed Daily 15% Return" Group', hi: '"रोज़ 15% पक्का मुनाफ़ा" वाला नकली ग्रुप', kn: '"ಪ್ರತಿದಿನ 15% ಖಚಿತ ಲಾಭ" ಗ್ರೂಪ್' },
    exampleSender: 'Added by Unknown: +91 90000 00707',
    exampleMessage: {
      en: '"Join Prof. Kapoor’s VIP Wealth Club! Minimum ₹25,000 turns into ₹1,00,000 in 14 days—100% guaranteed zero risk!"',
      hi: '"प्रो. कपूर के VIP क्लब से जुड़ें! केवल ₹25,000 को 14 दिन में ₹1,00,000 बनाएँ—100% पक्का और बिना जोखिम!"',
      kn: '"VIP ವೆಲ್ತ್ ಕ್ಲಬ್ ಸೇರಿ! ₹25,000 ಹೂಡಿದರೆ 14 ದಿನದಲ್ಲಿ ₹1,00,000 ಸಿಗುತ್ತದೆ—100% ಗ್ಯಾರಂಟಿ!"',
    },
    warningSigns: {
      en: [
        'Promises "guaranteed" high returns with zero risk—real investments always carry market risk.',
        'Randomly added to unknown WhatsApp/Telegram trading groups.',
        'Asks you to transfer money to random personal bank accounts or install an unlisted APK trading app.',
      ],
      hi: [
        'बिना जोखिम के "100% पक्के" बहुत ज़्यादा मुनाफ़े का वादा।',
        'बिना पूछे अनजान निवेश ग्रुप में जोड़ दिया जाना।',
        'निजी बैंक खातों में पैसे भेजने या अनजान ऐप डालने को कहना।',
      ],
      kn: [
        'ಯಾವುದೇ ನಷ್ಟವಿಲ್ಲದೆ "100% ಖಚಿತ" ಅಧಿಕ ಲಾಭದ ಭರವಸೆ.',
        'ನಿಮ್ಮ ಅನುಮತಿಯಿಲ್ಲದೆ ಅಪರಿಚಿತ ಗ್ರೂಪ್‌ಗೆ ಸೇರಿಸಿರುವುದು.',
        'ವೈಯಕ್ತಿಕ ಖಾತೆಗಳಿಗೆ ಹಣ ಕಳುಹಿಸಲು ಹೇಳುವುದು.',
      ],
    },
    neverShare: {
      en: ['Retirement savings or FD funds with unverified online strangers', 'Bank/Aadhaar documents to unverified trading apps'],
      hi: ['अजनबियों के साथ अपनी बचत या FD के पैसे', 'अनजान ट्रेडिंग ऐप में बैंक/आधार दस्तावेज़'],
      kn: ['ಅಪರಿಚಿತ ಆನ್‌ಲೈನ್ ಗುಂಪುಗಳಿಗೆ ನಿಮ್ಮ ಉಳಿತಾಯದ ಹಣ', 'ಬ್ಯಾಂಕ್/ಆಧಾರ್ ದಾಖಲೆಗಳು'],
    },
    whatToDo: {
      en: [
        'Exit unknown investment groups immediately and set WhatsApp Group Privacy to "My Contacts".',
        'Only invest through your known bank branch or SEBI-registered advisors verified with your family.',
      ],
      hi: [
        'तुरंत ऐसे अनजान ग्रुप से बाहर निकलें (Exit Group) और व्हाट्सऐप में केवल "मेरे संपर्क" सेटिंग लगाएँ।',
        'निवेश हमेशा अपनी बैंक शाखा या परिवार द्वारा जाँचे गए पंजीकृत सलाहकार से ही करें।',
      ],
      kn: [
        'ತಕ್ಷಣ ಅಪರಿಚಿತ ಗ್ರೂಪ್‌ನಿಂದ ಹೊರಬನ್ನಿ ಮತ್ತು ವಾಟ್ಸಾಪ್ ಗ್ರೂಪ್ ಗೌಪ್ಯತೆಯನ್ನು "My Contacts" ಗೆ ಬದಲಿಸಿ.',
        'ಹೂಡಿಕೆಯನ್ನು ಕೇವಲ ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಅಥವಾ ಕುಟುಂಬದವರ ಸಲಹೆಯೊಂದಿಗೆ SEBI ನೋಂದಾಯಿತ ಸಂಸ್ಥೆಗಳಲ್ಲಿ ಮಾತ್ರ ಮಾಡಿ.',
      ],
    },
    ifAlreadyAffected: {
      en: [
        'Stop paying any extra "tax or withdrawal fee" they demand—that is another trap! Report immediately on 1930 and cybercrime.gov.in.',
      ],
      hi: [
        'पैसे निकालने के नाम पर कोई अतिरिक्त "टैक्स या फीस" बिल्कुल न भरें! तुरंत 1930 और cybercrime.gov.in पर रिपोर्ट करें।',
      ],
      kn: [
        'ಹಣ ವಾಪಸ್ ಪಡೆಯಲು ಯಾವುದೇ ಹೆಚ್ಚುವರಿ "ತೆರಿಗೆ ಅಥವಾ ಶುಲ್ಕ" ಕಟ್ಟಬೇಡಿ! ತಕ್ಷಣ 1930 ಮತ್ತು cybercrime.gov.in ಗೆ ವರದಿ ಮಾಡಿ.',
      ],
    },
  },
  {
    id: 'scam-lottery',
    order: 10,
    category: 'apps',
    title: { en: '10. Lottery and Prize Scams', hi: '10. लॉटरी और इनाम धोखाधड़ी', kn: '10. ಲಾಟರಿ ಮತ್ತು ಬಹುಮಾನ ವಂಚನೆಗಳು' },
    shortTag: { en: 'Fake Prize', hi: 'नकली इनाम', kn: 'ನಕಲಿ ಬಹುಮಾನ' },
    whatIsIt: {
      en: 'A message or call congratulates you on winning a TV show jackpot, car, or ₹25 lakh lucky draw you never entered—then asks for "processing fees" or "tax".',
      hi: 'कोई कॉल या संदेश बधाई देता है कि आपने टीवी शो, कार या ₹25 लाख की लॉटरी जीत ली है—और इनाम पाने से पहले "प्रोसेसिंग फीस या टैक्स" माँगता है।',
      kn: 'ನೀವು ಭಾಗವಹಿಸದ ಟಿವಿ ಶೋ, ಕಾರು ಅಥವಾ ₹25 ಲಕ್ಷ ಲಾಟರಿ ಗೆದ್ದಿದ್ದೀರಿ ಎಂದು ಹೇಳಿ "ಪ್ರೊಸೆಸಿಂಗ್ ಶುಲ್ಕ ಅಥವಾ ತೆರಿಗೆ" ಕೇಳುವ ವಂಚನೆ.',
    },
    howItHappens: {
      en: 'They show fake certificates with official-looking stamps and tell you to transfer ₹5,000 first for "GST clearance" before receiving the ₹25 lakh prize. They keep inventing new fees until you stop paying.',
      hi: 'वे नकली मुहर वाले सर्टिफिकेट भेजकर ₹25 लाख मिलने से पहले "GST या रजिस्ट्रेशन" के नाम पर ₹5,000 मँगवाते हैं और बार-बार पैसे ठगते रहते हैं।',
      kn: 'ನಕಲಿ ಪ್ರಮಾಣಪತ್ರ ತೋರಿಸಿ ₹25 ಲಕ್ಷ ಪಡೆಯಲು ಮೊದಲು "GST ಶುಲ್ಕ" ₹5,000 ಕಟ್ಟಿ ಎಂದು ಹಂತ ಹಂತವಾಗಿ ಹಣ ಕೀಳುತ್ತಾರೆ.',
    },
    exampleLabel: { en: 'Fictional Lottery WhatsApp Message', hi: 'काल्पनिक लॉटरी संदेश उदाहरण', kn: 'ಕಾಲ್ಪನಿಕ ಲಾಟರಿ ಸಂದೇಶ ಉದಾಹರಣೆ' },
    exampleTitle: { en: '"Congratulations! Lucky Number Won ₹25,00,000"', hi: '"बधाई हो! आपका नंबर ₹25,00,000 जीता है"', kn: '"ಅಭಿನಂದನೆಗಳು! ₹25,00,000 ಬಹುಮಾನ"' },
    exampleSender: '+91 98000 00112 (Unknown)',
    exampleMessage: {
      en: '"CONGRATULATIONS! Your mobile number won ₹25,00,000 in Mega TV Lucky Draw! Send ₹4,500 processing fee today to receive prize!"',
      hi: '"बधाई! आपके नंबर ने मेगा टीवी लकी ड्रॉ में ₹25,00,000 जीते हैं! इनाम पाने के लिए आज ₹4,500 प्रोसेसिंग फीस भेजें!"',
      kn: '"ಅಭಿನಂದನೆಗಳು! ಮೆಗಾ ಟಿವಿ ಲಕ್ಕಿ ಡ್ರಾದಲ್ಲಿ ₹25,00,000 ಗೆದ್ದಿದ್ದೀರಿ! ಬಹುಮಾನ ಪಡೆಯಲು ಇಂದು ₹4,500 ಶುಲ್ಕ ಕಳುಹಿಸಿ!"',
    },
    warningSigns: {
      en: [
        'Winning a lottery or contest you never even bought a ticket for.',
        'Asking you to PAY money first to claim a free prize.',
        'Urgency ("claim within 24 hours or prize goes to next person").',
      ],
      hi: [
        'बिना किसी प्रतियोगिता में हिस्सा लिए लाखों का इनाम निकलना।',
        'मुफ्त इनाम पाने के लिए पहले पैसे भेजने की शर्त।',
        '24 घंटे में दावा करने की जल्दबाज़ी।',
      ],
      kn: [
        'ನೀವು ಭಾಗವಹಿಸದ ಸ್ಪರ್ಧೆಯಲ್ಲಿ ಲಕ್ಷಾಂತರ ಬಹುಮಾನ ಬಂದಿರುವುದು.',
        'ಉಚಿತ ಬಹುಮಾನ ಪಡೆಯಲು ಮೊದಲೇ ಹಣ ಕಟ್ಟಲು ಕೇಳುವುದು.',
        '24 ಗಂಟೆಯಲ್ಲಿ ಹಣ ಕಟ್ಟುವಂತೆ ಒತ್ತಾಯ.',
      ],
    },
    neverShare: {
      en: ['Any processing fee, tax, or registration payment', 'Bank passbook photos or Aadhaar copies'],
      hi: ['कोई भी प्रोसेसिंग फीस, टैक्स या रजिस्ट्रेशन राशि', 'बैंक या आधार की कॉपी'],
      kn: ['ಯಾವುದೇ ಪ್ರೊಸೆಸಿಂಗ್ ಶುಲ್ಕ ಅಥವಾ ತೆರಿಗೆ ಹಣ', 'ಬ್ಯಾಂಕ್ ಅಥವಾ ಆಧಾರ್ ಪ್ರತಿಗಳು'],
    },
    whatToDo: {
      en: [
        'Remember: genuine prizes NEVER require winners to send money first.',
        'Block and report the sender immediately.',
      ],
      hi: [
        'याद रखें: असली इनाम पाने के लिए कभी पहले पैसे नहीं भेजने पड़ते।',
        'उस नंबर को तुरंत ब्लॉक और रिपोर्ट करें।',
      ],
      kn: [
        'ನೆನಪಿಡಿ: ನಿಜವಾದ ಬಹುಮಾನ ಪಡೆಯಲು ಎಂದಿಗೂ ಮೊದಲೇ ಹಣ ಕಟ್ಟಬೇಕಾಗಿಲ್ಲ.',
        'ಆ ಸಂಖ್ಯೆಯನ್ನು ತಕ್ಷಣ ಬ್ಲಾಕ್ ಮತ್ತು ವರದಿ ಮಾಡಿ.',
      ],
    },
    ifAlreadyAffected: {
      en: [
        'Stop sending any further money immediately and report the transaction on 1930 and cybercrime.gov.in.',
      ],
      hi: [
        'तुरंत आगे कोई पैसा भेजना बंद करें और 1930 व cybercrime.gov.in पर रिपोर्ट दर्ज करें।',
      ],
      kn: [
        'ತಕ್ಷಣ ಇನ್ನಷ್ಟು ಹಣ ಕಳುಹಿಸುವುದನ್ನು ನಿಲ್ಲಿಸಿ ಮತ್ತು 1930 ಹಾಗೂ cybercrime.gov.in ಗೆ ವರದಿ ಮಾಡಿ.',
      ],
    },
  },
  {
    id: 'scam-remote-access',
    order: 11,
    category: 'apps',
    title: { en: '11. Remote-Access App Scams', hi: '11. रिमोट-एक्सेस (स्क्रीन-शेयरिंग) ऐप धोखाधड़ी', kn: '11. ರಿಮೋಟ್-ಆ್ಯಕ್ಸೆಸ್ ಆ್ಯಪ್ ವಂಚನೆಗಳು' },
    shortTag: { en: 'High Danger', hi: 'बड़ा खतरा', kn: 'ಹೆಚ್ಚಿನ ಅಪಾಯ' },
    whatIsIt: {
      en: 'A scammer persuades you to install a screen-sharing / remote-control app from the app store, allowing them to watch everything on your screen and even tap buttons remotely.',
      hi: 'ठग आपसे स्क्रीन-शेयरिंग या रिमोट-कंट्रोल ऐप डाउनलोड करवाते हैं, जिससे वे आपके फ़ोन की पूरी स्क्रीन देख सकते हैं और दूर बैठे आपका फ़ोन चला सकते हैं।',
      kn: 'ವಂಚಕರು ನಿಮ್ಮ ಫೋನ್‌ನಲ್ಲಿ ಸ್ಕ್ರೀನ್-ಶೇರಿಂಗ್ ಆ್ಯಪ್ ಹಾಕಿಸಿ, ದೂರದಿಂದಲೇ ನಿಮ್ಮ ಪರದೆಯನ್ನು ನೋಡಲು ಮತ್ತು ನಿಮ್ಮ ಫೋನ್ ನಿಯಂತ್ರಿಸಲು ಬಳಸುವ ವಂಚನೆ.',
    },
    howItHappens: {
      en: 'Posing as bank support, telecom KYC help, or pension officers, they say "Install this helper app and tell me the 9-digit number on screen." They then ask you to open your banking or UPI app and quietly read your PIN/OTP or transfer money while your screen goes black.',
      hi: 'बैंक या कस्टमर केयर बनकर वे कहते हैं "यह मदद वाला ऐप डालें और 9 अंकों का कोड बताएँ।" फिर आपसे बैंक ऐप खुलवाकर वे आपके OTP पढ़ लेते हैं और पैसे निकाल लेते हैं।',
      kn: 'ಬ್ಯಾಂಕ್ ಸಹಾಯದ ನೆಪದಲ್ಲಿ 9 ಅಂಕಿಯ ಕೋಡ್ ಕೇಳುತ್ತಾರೆ. ನಂತರ ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಆ್ಯಪ್ ತೆರೆಯಲು ಹೇಳಿ ನಿಮ್ಮ OTP ಮತ್ತು ಪಿನ್ ನೋಡಿ ಹಣ ಕದಿಯುತ್ತಾರೆ.',
    },
    exampleLabel: { en: 'Fictional Support Message', hi: 'काल्पनिक सपोर्ट संदेश', kn: 'ಕಾಲ್ಪನಿಕ ಸಪೋರ್ಟ್ ಸಂದೇಶ' },
    exampleTitle: { en: '"Install Screen Helper to Fix KYC"', hi: '"KYC ठीक करने के लिए स्क्रीन हेल्पर ऐप डालें"', kn: '"KYC ಸರಿಪಡಿಸಲು ಸ್ಕ್ರೀನ್ ಹೆಲ್ಪರ್ ಹಾಕಿ"' },
    exampleSender: 'Fake Tech Helper (Fictional)',
    exampleMessage: {
      en: '"Sir, download QuickViewSupport Demo from Play Store and read the 9-digit session ID so our officer can fix your pension form."',
      hi: '"सर, प्ले स्टोर से QuickViewSupport Demo डाउनलोड करें और स्क्रीन पर दिख रहा 9 अंकों का नंबर बताएँ ताकि हमारा अधिकारी फॉर्म ठीक करे।"',
      kn: '"ಸರ್, ಪ್ಲೇ ಸ್ಟೋರ್‌ನಿಂದ QuickViewSupport Demo ಹಾಕಿ 9 ಅಂಕಿಯ ಕೋಡ್ ಹೇಳಿ, ನಾವೇ ಸರಿಪಡಿಸುತ್ತೇವೆ."',
    },
    warningSigns: {
      en: [
        'Caller asks you to install a remote-control or screen-sharing app.',
        'Asks for a 9-digit screen connection code.',
        'Tells you to open your banking/UPI app while connected.',
      ],
      hi: [
        'कॉलर द्वारा स्क्रीन-शेयरिंग या रिमोट ऐप डाउनलोड करने के लिए कहना।',
        '9 अंकों का कनेक्शन कोड माँगना।',
        'कनेक्ट होने के बाद बैंक या UPI ऐप खोलने को कहना।',
      ],
      kn: [
        'ರಿಮೋಟ್ ಅಥವಾ ಸ್ಕ್ರೀನ್-ಶೇರಿಂಗ್ ಆ್ಯಪ್ ಹಾಕಿಕೊಳ್ಳಲು ಹೇಳುವುದು.',
        '9 ಅಂಕಿಯ ಸೆಷನ್ ಕೋಡ್ ಕೇಳುವುದು.',
        'ಕನೆಕ್ಟ್ ಆದ ಮೇಲೆ ಬ್ಯಾಂಕ್/UPI ಆ್ಯಪ್ ತೆರೆಯಲು ಹೇಳುವುದು.',
      ],
    },
    neverShare: {
      en: ['Screen-sharing session codes with strangers', 'Any banking/UPI screen while sharing'],
      hi: ['अजनबियों के साथ स्क्रीन-शेयरिंग कोड', 'स्क्रीन शेयर होने के दौरान कोई भी बैंकिंग ऐप'],
      kn: ['ಅಪರಿಚಿತರೊಂದಿಗೆ ಸ್ಕ್ರೀನ್-ಶೇರಿಂಗ್ ಕೋಡ್', 'ಬ್ಯಾಂಕ್ ಅಥವಾ UPI ಪರದೆ'],
    },
    whatToDo: {
      en: [
        'Never install remote-access apps for strangers. Hang up right away.',
        'If already installed, turn off internet/Wi-Fi immediately and ask a family member to uninstall the remote app.',
      ],
      hi: [
        'अजनबियों के कहने पर कभी रिमोट ऐप न डालें। तुरंत कॉल काटें।',
        'यदि डाल लिया हो, तो तुरंत इंटरनेट बंद करें और परिवार की मदद से वह ऐप हटा दें।',
      ],
      kn: [
        'ಅಪರಿಚಿತರಿಗಾಗಿ ರಿಮೋಟ್ ಆ್ಯಪ್ ಹಾಕಬೇಡಿ. ತಕ್ಷಣ ಕರೆ ಕಟ್ ಮಾಡಿ.',
        'ಹಾಕಿದ್ದರೆ ತಕ್ಷಣ ಇಂಟರ್ನೆಟ್ ಆಫ್ ಮಾಡಿ ಮತ್ತು ಕುಟುಂಬದವರ ಸಹಾಯದಿಂದ ಆ ಆ್ಯಪ್ ಅನ್‌ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ.',
      ],
    },
    ifAlreadyAffected: {
      en: [
        'Disconnect Wi-Fi & mobile data, uninstall the remote app, call your bank to freeze accounts, and dial 1930.',
      ],
      hi: [
        'तुरंत डेटा/वाई-फ़ाई बंद करें, ऐप हटाएँ, बैंक से खाता रुकवाएँ और 1930 पर कॉल करें।',
      ],
      kn: [
        'ತಕ್ಷಣ ಇಂಟರ್ನೆಟ್ ನಿಲ್ಲಿಸಿ, ಆ್ಯಪ್ ತೆಗೆಯಿರಿ, ಬ್ಯಾಂಕ್ ಖಾತೆ ಸ್ಥಗಿತಗೊಳಿಸಿ ಮತ್ತು 1930 ಗೆ ಕರೆ ಮಾಡಿ.',
      ],
    },
  },
  {
    id: 'scam-job',
    order: 12,
    category: 'apps',
    title: { en: '12. Job & Part-Time Earning Scams', hi: '12. घर बैठे नौकरी / टास्क कमाई धोखाधड़ी', kn: '12. ಪಾರ್ಟ್-ಟೈಮ್ ಕೆಲಸ ಮತ್ತು ಗಳಿಕೆ ವಂಚನೆ' },
    shortTag: { en: 'Task Fraud', hi: 'टास्क ठगी', kn: 'ಟಾಸ್ಕ್ ವಂಚನೆ' },
    whatIsIt: {
      en: 'Messages offer ₹2,000–₹5,000 per day from home simply for liking videos, rating hotels, or typing reviews—then trap victims into depositing large "prepaid task" sums.',
      hi: 'घर बैठे वीडियो लाइक करने या होटल रेटिंग देने के लिए रोज़ ₹2,000–₹5,000 देने का लालच देकर लोगों से बड़े "प्रीपेड टास्क" जमा करवाकर पैसे हड़प लिए जाते हैं।',
      kn: 'ಮನೆಯಿಂದಲೇ ವೀಡಿಯೊ ಲೈಕ್ ಅಥವಾ ರಿವ್ಯೂ ಬರೆಯಲು ದಿನಕ್ಕೆ ₹2,000–₹5,000 ಕೊಡುವುದಾಗಿ ನಂಬಿಸಿ "ಪ್ರೀಪೇಯ್ಡ್ ಟಾಸ್ಕ್" ಹೆಸರಿನಲ್ಲಿ ಹಣ ಕದಿಯುವ ವಂಚನೆ.',
    },
    howItHappens: {
      en: 'First, they pay a tiny ₹150–₹300 reward to gain trust! Next, they move you to a "Merchant Task" where you must deposit ₹5,000, ₹25,000, or ₹1,00,000 to unlock bigger payouts—and then refuse to return your deposit.',
      hi: 'शुरू में भरोसा जीतने के लिए वे सच में ₹150–₹300 भेजते हैं! फिर "प्रीपेड टास्क" के नाम पर ₹5,000 से लाखों रुपये जमा करवाकर सब हड़प लेते हैं।',
      kn: 'ಮೊದಲು ನಂಬಿಕೆ ಬರಲು ₹150–₹300 ಕೊಡುತ್ತಾರೆ! ನಂತರ ದೊಡ್ಡ ಮೊತ್ತ ಗಳಿಸಲು ನೀವೇ ₹10,000 ಅಥವಾ ₹50,000 ಕಟ್ಟಬೇಕು ಎಂದು ಹೇಳಿ ಮೋಸ ಮಾಡುತ್ತಾರೆ.',
    },
    exampleLabel: { en: 'Fictional WhatsApp Task Offer', hi: 'काल्पनिक नौकरी संदेश उदाहरण', kn: 'ಕಾಲ್ಪನಿಕ ಕೆಲಸದ ಸಂದೇಶ ಉದಾಹರಣೆ' },
    exampleTitle: { en: '"Earn ₹3,000 Daily Liking Videos From Home"', hi: '"घर बैठे वीडियो लाइक करके रोज़ ₹3,000 कमाएँ"', kn: '"ಮನೆಯಿಂದಲೇ ದಿನಕ್ಕೆ ₹3,000 ಗಳಿಸಿ"' },
    exampleSender: 'International / Unknown +44 / +91 Demo',
    exampleMessage: {
      en: '"Hello! Part-time work from home for retired & home users: earn ₹3,000–₹6,000 daily just liking 5 videos! Reply YES to start."',
      hi: '"नमस्ते! सेवानिवृत्त लोगों के लिए घर बैठे काम: बस 5 वीडियो लाइक करके रोज़ ₹3,000–₹6,000 कमाएँ! शुरू करने के लिए YES लिखें।"',
      kn: '"ನಮಸ್ಕಾರ! ಮನೆಯಿಂದಲೇ ಸುಲಭ ಪಾರ್ಟ್-ಟೈಮ್ ಕೆಲಸ: ಕೇವಲ 5 ವೀಡಿಯೊ ಲೈಕ್ ಮಾಡಿ ದಿನಕ್ಕೆ ₹3,000 ಗಳಿಸಿ! YES ಎಂದು ಉತ್ತರಿಸಿ."',
    },
    warningSigns: {
      en: [
        'Unsolicited job offer from an unknown number or foreign code.',
        'Huge daily pay for tiny effortless tasks.',
        'Asks YOU to pay money ("security deposit" or "merchant task") to earn wages.',
      ],
      hi: [
        'अनजान नंबर से बिना आवेदन किए नौकरी का संदेश आना।',
        'बहुत छोटे काम के लिए हज़ारों रुपये रोज़ देने का वादा।',
        'कमाई के बदले आपसे ही पहले पैसे जमा करवाना।',
      ],
      kn: [
        'ನೀವು ಅರ್ಜಿ ಹಾಕದಿದ್ದರೂ ಅಪರಿಚಿತ ಸಂಖ್ಯೆಯಿಂದ ಕೆಲಸದ ಆಫರ್.',
        'ಸಣ್ಣ ಕೆಲಸಕ್ಕೆ ಸಾವಿರಾರು ರೂಪಾಯಿ ಸಂಬಳದ ಭರವಸೆ.',
        'ಸಂಬಳ ಪಡೆಯಲು ನೀವೇ ಮೊದಲೇ ಹಣ ಕಟ್ಟಬೇಕೆಂಬ ಷರತ್ತು.',
      ],
    },
    neverShare: {
      en: ['Upfront deposits or "task investments"', 'Bank details to random Telegram job bots'],
      hi: ['कोई भी अग्रिम जमा या "टास्क निवेश"', 'टेलीग्राम बॉट को बैंक विवरण'],
      kn: ['ಯಾವುದೇ ಮುಂಗಡ ಹಣ ಅಥವಾ "ಟಾಸ್ಕ್ ಠೇವಣಿ"', 'ಬ್ಯಾಂಕ್ ವಿವರಗಳು'],
    },
    whatToDo: {
      en: [
        'Remember: real jobs pay YOU—you never pay money to unlock a salary.',
        'Ignore, block, and report unsolicited task offers.',
      ],
      hi: [
        'याद रखें: असली नौकरी में आपको पैसे मिलते हैं—वेतन लेने के लिए पैसे देने नहीं पड़ते।',
        'ऐसे संदेशों को तुरंत ब्लॉक और रिपोर्ट करें।',
      ],
      kn: [
        'ನೆನಪಿಡಿ: ನಿಜವಾದ ಕೆಲಸ ನಿಮಗೆ ಸಂಬಳ ಕೊಡುತ್ತದೆ—ನೀವು ಹಣ ಕಟ್ಟಬೇಕಾಗಿಲ್ಲ.',
        'ಇಂತಹ ಸಂದೇಶಗಳನ್ನು ತಕ್ಷಣ ಬ್ಲಾಕ್ ಮತ್ತು ವರದಿ ಮಾಡಿ.',
      ],
    },
    ifAlreadyAffected: {
      en: [
        'Stop paying immediately (never pay "unlock fees"), save all chats and bank slips, and report on 1930 and cybercrime.gov.in.',
      ],
      hi: [
        'आगे कोई पैसा देना तुरंत बंद करें, चैट व रसीदें संभालें और 1930 व cybercrime.gov.in पर रिपोर्ट करें।',
      ],
      kn: [
        'ಇನ್ನಷ್ಟು ಹಣ ಕಟ್ಟುವುದನ್ನು ತಕ್ಷಣ ನಿಲ್ಲಿಸಿ, ಚಾಟ್ ಮತ್ತು ರಸೀದಿ ಉಳಿಸಿ 1930 ಹಾಗೂ cybercrime.gov.in ಗೆ ವರದಿ ಮಾಡಿ.',
      ],
    },
  },
  {
    id: 'scam-ai-voice-video',
    order: 13,
    category: 'calls',
    title: { en: '13. AI Voice & Video Impersonation', hi: '13. AI नकली आवाज़ और वीडियो धोखाधड़ी', kn: '13. AI ನಕಲಿ ಧ್ವನಿ ಮತ್ತು ವೀಡಿಯೊ ವಂಚನೆ' },
    shortTag: { en: 'New Threat', hi: 'नया खतरा', kn: 'ಹೊಸ ಅಪಾಯ' },
    whatIsIt: {
      en: 'Modern computer tools (AI) can mimic a short clip of a relative’s voice or face from social media videos to sound or look like your child/grandchild in trouble.',
      hi: 'आजकल AI तकनीक से सोशल मीडिया के किसी छोटे वीडियो से आवाज़ या चेहरे की नकल करके आपके बच्चे या रिश्तेदार की आवाज़ में मदद माँगने का नाटक किया जाता है।',
      kn: 'ಸೋಶಿಯಲ್ ಮೀಡಿಯಾ ವೀಡಿಯೊಗಳಿಂದ ನಿಮ್ಮ ಮಕ್ಕಳು ಅಥವಾ ಸಂಬಂಧಿಕರ ಧ್ವನಿ ಮತ್ತು ಮುಖವನ್ನು AI ಮೂಲಕ ನಕಲು ಮಾಡಿ ತುರ್ತು ಹಣ ಕೇಳುವ ಹೊಸ ವಂಚನೆ.',
    },
    howItHappens: {
      en: 'A 15-second frightening call from a strange number sounds like your son/granddaughter crying in a noisy place saying "Accident/Police trouble, send ₹25,000 quickly, my battery is dying!" before hanging up or keeping you panicked.',
      hi: 'किसी अनजान नंबर से 15 सेकंड की घबराहट भरी कॉल आती है जिसमें आपके बेटे या पोती जैसी आवाज़ सुनाई देती है: "मेरा एक्सीडेंट हो गया, बैटरी खत्म हो रही है, तुरंत ₹25,000 भेज दो!"',
      kn: 'ಅಪರಿಚಿತ ಸಂಖ್ಯೆಯಿಂದ ನಿಮ್ಮ ಮಗ ಅಥವಾ ಮೊಮ್ಮಗಳ ಧ್ವನಿಯಂತೆ ಕೇಳಿಸಿ "ಅಪಘಾತವಾಗಿದೆ, ಫೋನ್ ಚಾರ್ಜ್ ಮುಗಿಯುತ್ತಿದೆ, ಬೇಗ ₹25,000 ಕಳುಹಿಸಿ" ಎಂದು ಗಾಬರಿಗೊಳಿಸುತ್ತಾರೆ.',
    },
    exampleLabel: { en: 'Fictional AI Voice Call Scenario', hi: 'काल्पनिक AI आवाज़ कॉल उदाहरण', kn: 'ಕಾಲ್ಪನಿಕ AI ಧ್ವನಿ ಕರೆ ಉದಾಹರಣೆ' },
    exampleTitle: { en: 'Short Noisy Emergency Call From Unknown Number', hi: 'अनजान नंबर से घबराहट वाली नकली आवाज़ कॉल', kn: 'ಅಪರಿಚಿತ ಸಂಖ್ಯೆಯಿಂದ ತುರ್ತು ನಕಲಿ ಧ್ವನಿ ಕರೆ' },
    exampleSender: 'Unknown Number: +91 90000 00881',
    exampleMessage: {
      en: '"Papa/Dadi, please help! My phone broke, I am in trouble at the station—don’t call back, just send ₹20,000 to my friend’s UPI right now!"',
      hi: '"पापा/दादी, मदद कीजिए! मेरा फ़ोन टूट गया, मैं मुसीबत में हूँ—वापस कॉल मत करना, बस दोस्त के UPI पर ₹20,000 भेज दो!"',
      kn: '"ಅಪ್ಪ/ಅಜ್ಜಿ, ಸಹಾಯ ಮಾಡಿ! ನನ್ನ ಫೋನ್ ಒಡೆದು ಹೋಗಿದೆ, ತೊಂದರೆಯಲ್ಲಿದ್ದೇನೆ—ಕರೆ ಮಾಡಬೇಡಿ, ಸ್ನೇಹಿತನ UPI ಗೆ ₹20,000 ಕಳುಹಿಸಿ!"',
    },
    warningSigns: {
      en: [
        'Unknown number + sudden emergency + noisy background + short hurried clip.',
        'Urges immediate payment to a stranger’s UPI ID.',
        'Discourages calling the family member’s regular number.',
      ],
      hi: [
        'अनजान नंबर + अचानक मुसीबत + शोर भरा बैकग्राउंड।',
        'किसी अजनबी के UPI पर तुरंत पैसे भेजने का दबाव।',
        'परिवार के असली नंबर पर कॉल करने से रोकना।',
      ],
      kn: [
        'ಅಪರಿಚಿತ ಸಂಖ್ಯೆ + ಹಠಾತ್ ತುರ್ತು ಪರಿಸ್ಥಿತಿ + ಗದ್ದಲದ ಹಿನ್ನೆಲೆ.',
        'ಬೇರೊಬ್ಬರ UPI ಗೆ ತಕ್ಷಣ ಹಣ ಕಳುಹಿಸಲು ಒತ್ತಾಯ.',
        'ಅವರ ಹಳೆಯ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡದಂತೆ ತಡೆಯುವುದು.',
      ],
    },
    neverShare: {
      en: ['Money before verifying calmly on the person’s real saved number'],
      hi: ['असली सहेजे गए नंबर पर कॉल करके जाँच किए बिना कोई भी पैसा'],
      kn: ['ಅವರ ನಿಜವಾದ ಸೇವ್ ಮಾಡಿದ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳದೆ ಹಣ'],
    },
    whatToDo: {
      en: [
        'Hang up, take one deep breath, and call your relative’s ORIGINAL saved number (or another family member).',
        'Families can even agree on a cheerful private "family check question" (e.g., "What did we name our old dog?") to verify urgent calls.',
      ],
      hi: [
        'कॉल काटें, एक गहरी साँस लें और तुरंत रिश्तेदार के असली सहेजे नंबर पर (या दूसरे सदस्य को) कॉल करें।',
        'परिवार आपस में एक आसान "परिवार कोड सवाल" भी तय कर सकता है।',
      ],
      kn: [
        'ಕರೆ ಕಟ್ ಮಾಡಿ, ನಿಟ್ಟುಸಿರು ಬಿಟ್ಟು ತಕ್ಷಣ ಅವರ ಹಳೆಯ ಸೇವ್ ಮಾಡಿದ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿ.',
        'ಕುಟುಂಬದವರು ತುರ್ತು ಪರಿಸ್ಥಿತಿಗಾಗಿ ಒಂದು ಖಾಸಗಿ "ಕುಟುಂಬದ ಪ್ರಶ್ನೆ" ಇಟ್ಟುಕೊಳ್ಳುವುದು ಒಳ್ಳೆಯದು.',
      ],
    },
    ifAlreadyAffected: {
      en: [
        'Tell family immediately, call your bank + 1930, and report the caller number on cybercrime.gov.in.',
      ],
      hi: [
        'तुरंत परिवार को बताएँ, बैंक व 1930 पर कॉल करें और नंबर की शिकायत दर्ज करें।',
      ],
      kn: [
        'ತಕ್ಷಣ ಕುಟುಂಬಕ್ಕೆ ತಿಳಿಸಿ, ಬ್ಯಾಂಕ್ + 1930 ಗೆ ಕರೆ ಮಾಡಿ ಮತ್ತು ವರದಿ ದಾಖಲಿಸಿ.',
      ],
    },
  },
  {
    id: 'scam-blackmail',
    order: 14,
    category: 'calls',
    title: { en: '14. Online Blackmail & Intimidation', hi: '14. ऑनलाइन ब्लैकमेल और धमकी', kn: '14. ಆನ್‌ಲೈನ್ ಬ್ಲ್ಯಾಕ್‌ಮೇಲ್ ಮತ್ತು ಬೆದರಿಕೆ' },
    shortTag: { en: 'Stay Calm', hi: 'घबराएँ नहीं', kn: 'ಗಾಬರಿಯಾಗಬೇಡಿ' },
    whatIsIt: {
      en: 'Strangers make sudden video calls, capture/edit fake photos or videos, or invent false accusations and demand money while threatening to send them to your family.',
      hi: 'अजनबी अचानक वीडियो कॉल करके या नकली/एडिटेड फ़ोटो बनाकर पैसे माँगते हैं और परिवार को भेजने की धमकी देते हैं।',
      kn: 'ಅಪರಿಚಿತರು ಹಠಾತ್ ವೀಡಿಯೊ ಕರೆ ಮಾಡಿ, ನಕಲಿ ಫೋಟೋ/ವೀಡಿಯೊ ಸೃಷ್ಟಿಸಿ ಕುಟುಂಬದವರಿಗೆ ಕಳುಹಿಸುವುದಾಗಿ ಬೆದರಿಸಿ ಹಣ ಕೇಳುವ ವಂಚನೆ.',
    },
    howItHappens: {
      en: 'They rely completely on fear and shame. If a victim pays once out of panic, blackmailers only demand larger amounts repeatedly.',
      hi: 'वे पूरी तरह डर और शर्म का फायदा उठाते हैं। यदि कोई घबराकर एक बार पैसे दे दे, तो वे बार-बार और ज़्यादा पैसे माँगते रहते हैं।',
      kn: 'ಅವರು ಸಂಪೂರ್ಣವಾಗಿ ಭಯ ಮತ್ತು ನಾಚಿಕೆಯನ್ನು ಬಳಸಿಕೊಳ್ಳುತ್ತಾರೆ. ಭಯದಿಂದ ಒಮ್ಮೆ ಹಣ ಕೊಟ್ಟರೆ ಪದೇ ಪದೇ ಹೆಚ್ಚು ಹಣ ಕೇಳುತ್ತಾರೆ.',
    },
    exampleLabel: { en: 'Fictional Intimidation Message', hi: 'काल्पनिक धमकी संदेश', kn: 'ಕಾಲ್ಪನಿಕ ಬೆದರಿಕೆ ಸಂದೇಶ' },
    exampleTitle: { en: 'Threat Demanding Money for Silence', hi: 'नकली वीडियो दिखाकर पैसे की माँग', kn: 'ನಕಲಿ ವೀಡಿಯೊ ತೋರಿಸಿ ಹಣಕ್ಕಾಗಿ ಬೆದರಿಕೆ' },
    exampleSender: 'Unknown Sender (Fictional)',
    exampleMessage: {
      en: '"We recorded a fake clip of you and will send it to your contact list unless you pay ₹15,000 in 20 minutes!"',
      hi: '"हमने आपका वीडियो रिकॉर्ड किया है—20 मिनट में ₹15,000 नहीं भेजे तो आपके परिवार को भेज देंगे!"',
      kn: '"ನಿಮ್ಮ ವೀಡಿಯೊ ರೆಕಾರ್ಡ್ ಮಾಡಿದ್ದೇವೆ—20 ನಿಮಿಷದಲ್ಲಿ ₹15,000 ಕಳುಹಿಸದಿದ್ದರೆ ಕುಟುಂಬಕ್ಕೆ ಕಳುಹಿಸುತ್ತೇವೆ!"',
    },
    warningSigns: {
      en: [
        'Unsolicited video calls from unknown strangers.',
        'Sudden extortion threat demanding money within minutes.',
        'Pressures you to keep it secret from your loved ones.',
      ],
      hi: [
        'अजनबियों से अचानक वीडियो कॉल आना।',
        'कुछ ही मिनटों में पैसे माँगकर बदनाम करने की धमकी।',
        'परिवार को न बताने का दबाव डालना।',
      ],
      kn: [
        'ಅಪರಿಚಿತರಿಂದ ಹಠಾತ್ ವೀಡಿಯೊ ಕರೆ ಬರುವುದು.',
        'ಕೆಲವೇ ನಿಮಿಷಗಳಲ್ಲಿ ಹಣ ಕೇಳಿ ಮಾನಹಾನಿ ಬೆದರಿಕೆ.',
        'ಕುಟುಂಬದವರಿಗೆ ಹೇಳದಂತೆ ಒತ್ತಾಯಿಸುವುದು.',
      ],
    },
    neverShare: {
      en: ['A single rupee to blackmailers—paying never makes them stop', 'Additional personal details'],
      hi: ['ब्लैकमेलर को एक भी रुपया—पैसे देने से वे कभी नहीं रुकते', 'कोई अतिरिक्त निजी जानकारी'],
      kn: ['ಬ್ಲ್ಯಾಕ್‌ಮೇಲರ್‌ಗಳಿಗೆ ಒಂದು ರೂಪಾಯಿಯನ್ನೂ ಕೊಡಬೇಡಿ', 'ಹೆಚ್ಚುವರಿ ವೈಯಕ್ತಿಕ ವಿವರಗಳು'],
    },
    whatToDo: {
      en: [
        'Never answer video calls from unknown numbers (enable "Silence unknown callers" in WhatsApp).',
        'Do NOT pay! Block immediately, keep screenshots, and speak openly with a trusted child or family member—scammers target innocent people every day.',
      ],
      hi: [
        'अनजान नंबर से वीडियो कॉल न उठाएँ (व्हाट्सऐप में "Silence unknown callers" चालू रखें)।',
        'पैसे बिल्कुल न दें! तुरंत ब्लॉक करें, स्क्रीनशॉट रखें और बिना डरे परिवार को बताएँ—यह एक आम ठगी है, इसमें आपकी कोई गलती नहीं।',
      ],
      kn: [
        'ಅಪರಿಚಿತ ಸಂಖ್ಯೆಗಳಿಂದ ಬರುವ ವೀಡಿಯೊ ಕರೆ ಎತ್ತಬೇಡಿ (ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ "Silence unknown callers" ಆನ್ ಮಾಡಿ).',
        'ಹಣ ಕಟ್ಟಬೇಡಿ! ತಕ್ಷಣ ಬ್ಲಾಕ್ ಮಾಡಿ, ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಉಳಿಸಿ ಮತ್ತು ಕುಟುಂಬದವರೊಂದಿಗೆ ಮುಕ್ತವಾಗಿ ಹಂಚಿಕೊಳ್ಳಿ.',
      ],
    },
    ifAlreadyAffected: {
      en: [
        'Stop all contact and payments, save evidence screenshots, inform a trusted family member, and report at cybercrime.gov.in or 1930.',
      ],
      hi: [
        'संपर्क व भुगतान तुरंत रोकें, सबूत रखें, परिवार की मदद लें और cybercrime.gov.in या 1930 पर शिकायत करें।',
      ],
      kn: [
        'ಎಲ್ಲಾ ಸಂಪರ್ಕ ಮತ್ತು ಪಾವತಿ ನಿಲ್ಲಿಸಿ, ಸಾಕ್ಷ್ಯ ಉಳಿಸಿ, ಕುಟುಂಬದ ನೆರವು ಪಡೆದು cybercrime.gov.in ಅಥವಾ 1930 ಗೆ ವರದಿ ಮಾಡಿ.',
      ],
    },
  },
  {
    id: 'scam-digital-arrest',
    order: 15,
    category: 'calls',
    title: { en: '15. Fake Government / Police ("Digital Arrest")', hi: '15. नकली पुलिस या सरकारी अधिकारी ("डिजिटल अरेस्ट")', kn: '15. ನಕಲಿ ಸರ್ಕಾರಿ / ಪೊಲೀಸ್ ("ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್") ವಂಚನೆ' },
    shortTag: { en: 'Critical Alert', hi: 'अति महत्वपूर्ण', kn: 'ಅತ್ಯಂತ ಮುಖ್ಯ' },
    whatIsIt: {
      en: 'Scammers dress in fake police/CBI uniforms or display fake court logos on video calls, claiming your Aadhaar or parcel is linked to a crime and placing you under fake "Digital Arrest" until you transfer money.',
      hi: 'ठग वीडियो कॉल पर नकली पुलिस/CBI वर्दी पहनकर या नकली कोर्ट चिह्न दिखाकर कहते हैं कि आपका आधार या पार्सल किसी अपराध में फँसा है, और पैसे देने तक आपको "डिजिटल अरेस्ट" में रहने को कहते हैं।',
      kn: 'ವಂಚಕರು ವೀಡಿಯೊ ಕರೆಯಲ್ಲಿ ನಕಲಿ ಪೊಲೀಸ್/CBI ಸಮವಸ್ತ್ರ ಧರಿಸಿ ನಿಮ್ಮ ಆಧಾರ್ ಅಥವಾ ಪಾರ್ಸೆಲ್ ಅಪರಾಧಕ್ಕೆ ಸಿಲುಕಿದೆ ಎಂದು ಹೆದರಿಸಿ ಹಣ ಕಳುಹಿಸುವವರೆಗೆ "ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್" ಎಂದು ನಟಿಸುವ ವಂಚನೆ.',
    },
    howItHappens: {
      en: 'Usually starts with an automated call saying "A parcel/SIM in your name is blocked by Customs/TRAI; press 1." A fake officer then moves you to video chat, forbids telling family, and demands a "refundable RBI verification transfer" to clear your name.',
      hi: 'शुरुआत में रिकॉर्डेड कॉल आती है: "आपके नाम का पार्सल/सिम बंद हो रहा है, 1 दबाएँ।" फिर नकली अफसर वीडियो कॉल पर परिवार को बताने से मना करता है और "जाँच जमा राशि" के नाम पर पैसे ट्रांसफर करवाता है।',
      kn: '"ನಿಮ್ಮ ಹೆಸರಿನ ಪಾರ್ಸೆಲ್/ಸಿಮ್ ಕಸ್ಟಮ್ಸ್‌ನಲ್ಲಿ ಸಿಕ್ಕಿಬಿದ್ದಿದೆ, 1 ಒತ್ತಿ" ಎಂಬ ಕರೆಯಿಂದ ಶುರುವಾಗುತ್ತದೆ. ನಂತರ ನಕಲಿ ಅಧಿಕಾರಿ ವೀಡಿಯೊ ಕರೆಯಲ್ಲಿ ಕುಟುಂಬಕ್ಕೆ ಹೇಳದಂತೆ ತಡೆದು "ಭದ್ರತಾ ಹಣ" ಕೇಳುತ್ತಾರೆ.',
    },
    exampleLabel: { en: 'Fictional Intimidation Video Call', hi: 'काल्पनिक वीडियो कॉल धमकी', kn: 'ಕಾಲ್ಪನಿಕ ವೀಡಿಯೊ ಕರೆ ಬೆದರಿಕೆ' },
    exampleTitle: { en: 'Fake "Cyber / Customs Clearance Deposit"', hi: 'नकली "पुलिस क्लीयरेंस जमा राशि" की माँग', kn: 'ನಕಲಿ "ಪೊಲೀಸ್ ಕ್ಲಿಯರೆನ್ಸ್ ಠೇವಣಿ" ಬೆದರಿಕೆ' },
    exampleSender: 'Fake Uniform Video Call (Fictional)',
    exampleMessage: {
      en: '"You are under Digital Arrest! Keep your camera on, do not speak to your children, and transfer ₹50,000 for RBI verification within 30 minutes!"',
      hi: '"आप डिजिटल अरेस्ट में हैं! कैमरा चालू रखें, बच्चों से बात न करें और 30 मिनट में जाँच के लिए ₹50,000 भेजें!"',
      kn: '"ನೀವು ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್‌ನಲ್ಲಿದ್ದೀರಿ! ಕ್ಯಾಮೆರಾ ಆನ್ ಇಡಿ, ಮಕ್ಕಳಿಗೆ ಹೇಳಬೇಡಿ ಮತ್ತು 30 ನಿಮಿಷದಲ್ಲಿ ₹50,000 ಕಳುಹಿಸಿ!"',
    },
    warningSigns: {
      en: [
        'Any mention of "Digital Arrest"—Indian law has NO such thing as online or video-call arrest!',
        'Orders you to stay on video secretly without telling your family.',
        'Real police, CBI, customs, or courts NEVER ask you to transfer money on a call to prove innocence.',
      ],
      hi: [
        '"डिजिटल अरेस्ट" शब्द का उपयोग—भारतीय कानून में वीडियो कॉल पर कोई गिरफ्तारी नहीं होती!',
        'परिवार को न बताने और कॉल पर अकेले बने रहने का आदेश।',
        'असली पुलिस, CBI या अदालत कभी निर्दोष साबित करने के लिए बैंक ट्रांसफर नहीं कराती।',
      ],
      kn: [
        '"ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್" ಎಂಬ ಪದ ಬಳಕೆ—ಭಾರತೀಯ ಕಾನೂನಿನಲ್ಲಿ ವೀಡಿಯೊ ಕರೆ ಬಂಧನ ಎಂಬುದೇ ಇಲ್ಲ!',
        'ಕುಟುಂಬದವರಿಗೆ ತಿಳಿಸದಂತೆ ರಹಸ್ಯವಾಗಿ ಕರೆಯಲ್ಲಿರಲು ಒತ್ತಾಯಿಸುವುದು.',
        'ನಿಜವಾದ ಪೊಲೀಸರು ಅಥವಾ ನ್ಯಾಯಾಲಯಗಳು ಎಂದಿಗೂ ಕರೆಯಲ್ಲಿ ಹಣ ವರ್ಗಾವಣೆ ಕೇಳುವುದಿಲ್ಲ.',
      ],
    },
    neverShare: {
      en: ['Any bank transfer, FD liquidation, or savings', 'Secrecy—always tell your family right away!'],
      hi: ['कोई भी बैंक ट्रांसफर या FD तोड़कर पैसे भेजना', 'चुप्पी—हमेशा तुरंत परिवार को बताएँ!'],
      kn: ['ಯಾವುದೇ ಬ್ಯಾಂಕ್ ವರ್ಗಾವಣೆ ಅಥವಾ ಉಳಿತಾಯ ಹಣ', 'ರಹಸ್ಯ—ಯಾವಾಗಲೂ ತಕ್ಷಣ ಕುಟುಂಬಕ್ಕೆ ತಿಳಿಸಿ!'],
    },
    whatToDo: {
      en: [
        'Hang up immediately—no officer can arrest you through a phone screen.',
        'Call your son, daughter, or neighbour right away, and verify at your local police station or call 1930 if worried.',
      ],
      hi: [
        'तुरंत कॉल काट दें—कोई आपको फ़ोन की स्क्रीन से गिरफ्तार नहीं कर सकता।',
        'तुरंत अपने बच्चों, परिवार या पड़ोसी से बात करें और चिंता हो तो 1930 पर पूछें।',
      ],
      kn: [
        'ತಕ್ಷಣ ಕರೆ ಕಟ್ ಮಾಡಿ—ಫೋನ್ ಪರದೆಯ ಮೂಲಕ ಯಾರೂ ನಿಮ್ಮನ್ನು ಬಂಧಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.',
        'ತಕ್ಷಣ ಮಕ್ಕಳಿಗೆ ಅಥವಾ ಕುಟುಂಬದವರಿಗೆ ಕರೆ ಮಾಡಿ, ಮತ್ತು ಅನುಮಾನವಿದ್ದರೆ 1930 ಗೆ ತಿಳಿಸಿ.',
      ],
    },
    ifAlreadyAffected: {
      en: [
        'Call 1930 immediately (the faster you call, the higher the chance banks can freeze funds), contact your bank, and report at cybercrime.gov.in.',
      ],
      hi: [
        'तुरंत 1930 पर कॉल करें, अपने बैंक को सूचित करें और cybercrime.gov.in पर रिपोर्ट दर्ज करें।',
      ],
      kn: [
        'ತಕ್ಷಣ 1930 ಗೆ ಕರೆ ಮಾಡಿ, ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಸಂಪರ್ಕಿಸಿ ಮತ್ತು cybercrime.gov.in ನಲ್ಲಿ ವರದಿ ದಾಖಲಿಸಿ.',
      ],
    },
  },
];
