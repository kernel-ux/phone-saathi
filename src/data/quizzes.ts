import type { QuizModule } from '../types';

export const QUIZ_MODULES: QuizModule[] = [
  {
    id: 'smartphone-basics',
    title: {
      en: 'Basic Smartphone Quiz',
      hi: 'स्मार्टफ़ोन बुनियादी प्रश्नोत्तरी',
      kn: 'ಸ್ಮಾರ್ಟ್‌ಫೋನ್ ಮೂಲ ರಸಪ್ರಶ್ನೆ',
    },
    description: {
      en: 'Gentle questions about Home Screen, Contacts, Wi-Fi, Volume, and App Permissions.',
      hi: 'होम स्क्रीन, संपर्क, वाई-फ़ाई, आवाज़ और ऐप अनुमतियों से जुड़े सरल सवाल।',
      kn: 'ಹೋಮ್ ಸ್ಕ್ರೀನ್, ಸಂಪರ್ಕ, ವೈ-ಫೈ, ಶಬ್ದ ಮತ್ತು ಆ್ಯಪ್ ಅನುಮತಿಗಳ ಕುರಿತು ಸರಳ ಪ್ರಶ್ನೆಗಳು.',
    },
    badgeHint: {
      en: 'Great warm-up after Module 1!',
      hi: 'मॉड्यूल 1 के बाद बढ़िया अभ्यास!',
      kn: 'ಮಾಡ್ಯೂಲ್ 1 ರ ನಂತರ ಉತ್ತಮ ಅಭ್ಯಾಸ!',
    },
    questions: [
      {
        id: 'sb-1',
        question: {
          en: 'Which button helps you return to your main starting screen if you feel lost inside an app?',
          hi: 'यदि आप किसी ऐप के अंदर खो जाएँ, तो मुख्य शुरुआती स्क्रीन पर लौटने के लिए कौन-सा बटन मदद करता है?',
          kn: 'ನೀವು ಯಾವುದೇ ಆ್ಯಪ್ ಒಳಗೆ ದಾರಿ ತಪ್ಪಿದರೆ ಮುಖ್ಯ ಪರದೆಗೆ ಹಿಂತಿರುಗಲು ಯಾವ ಬಟನ್ ಸಹಾಯ ಮಾಡುತ್ತದೆ?',
        },
        options: {
          en: ['The Home button', 'The Volume button', 'The Camera shutter', 'The Flashlight toggle'],
          hi: ['होम (Home) बटन', 'आवाज़ (Volume) बटन', 'कैमरा शटर', 'टॉर्च बटन'],
          kn: ['ಹೋಮ್ (Home) ಬಟನ್', 'ಶಬ್ದ (Volume) ಬಟನ್', 'ಕ್ಯಾಮೆರಾ ಶಟರ್', 'ಟಾರ್ಚ್ ಬಟನ್'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Tapping the Home button safely brings you back to your familiar Home Screen without deleting anything.',
          hi: 'होम बटन दबाने से आप बिना कुछ खोए अपनी जानी-पहचानी होम स्क्रीन पर वापस आ जाते हैं।',
          kn: 'ಹೋಮ್ ಬಟನ್ ಒತ್ತುವುದರಿಂದ ಏನೂ ಕಳೆದುಕೊಳ್ಳದೆ ಸುರಕ್ಷಿತವಾಗಿ ಮುಖ್ಯ ಪರದೆಗೆ ಬರಬಹುದು.',
        },
      },
      {
        id: 'sb-2',
        question: {
          en: 'Why should you avoid connecting to an unknown open public Wi-Fi without a lock icon when checking banking apps?',
          hi: 'बैंकिंग ऐप देखते समय बिना पासवर्ड वाले अनजान सार्वजनिक वाई-फ़ाई से क्यों बचना चाहिए?',
          kn: 'ಬ್ಯಾಂಕ್ ಆ್ಯಪ್ ಬಳಸುವಾಗ ಪಾಸ್‌ವರ್ಡ್ ಇಲ್ಲದ ಸಾರ್ವಜನಿಕ ವೈ-ಫೈ ಏಕೆ ಬಳಸಬಾರದು?',
        },
        options: {
          en: [
            'It slows down your phone battery charging',
            'Open public networks are less private and less secure for sensitive tasks',
            'Public Wi-Fi deletes your contacts',
            'It turns up your phone brightness automatically',
          ],
          hi: [
            'इससे बैटरी चार्ज होना धीमा होता है',
            'खुले सार्वजनिक नेटवर्क निजी और संवेदनशील कामों के लिए कम सुरक्षित होते हैं',
            'सार्वजनिक वाई-फ़ाई आपके संपर्क मिटा देता है',
            'इससे स्क्रीन की चमक बढ़ जाती है',
          ],
          kn: [
            'ಇದು ಬ್ಯಾಟರಿ ಚಾರ್ಜಿಂಗ್ ನಿಧಾನಗೊಳಿಸುತ್ತದೆ',
            'ತೆರೆದ ಸಾರ್ವಜನಿಕ ನೆಟ್‌ವರ್ಕ್‌ಗಳು ಖಾಸಗಿ ಕೆಲಸಗಳಿಗೆ ಕಡಿಮೆ ಸುರಕ್ಷಿತವಾಗಿರುತ್ತವೆ',
            'ಸಾರ್ವಜನಿಕ ವೈ-ಫೈ ಸಂಪರ್ಕಗಳನ್ನು ಅಳಿಸುತ್ತದೆ',
            'ಇದು ಪರದೆಯ ಬೆಳಕನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ',
          ],
        },
        correctIndex: 1,
        explanation: {
          en: 'Home Wi-Fi with a password or your personal mobile data is much safer for banking and payments.',
          hi: 'बैंक या भुगतान जैसे कामों के लिए घर का पासवर्ड वाला वाई-फ़ाई या आपका मोबाइल डेटा अधिक सुरक्षित है।',
          kn: 'ಬ್ಯಾಂಕ್ ಕೆಲಸಗಳಿಗೆ ಮನೆಯ ಪಾಸ್‌ವರ್ಡ್ ವೈ-ಫೈ ಅಥವಾ ನಿಮ್ಮ ಮೊಬೈಲ್ ಡೇಟಾ ಹೆಚ್ಚು ಸುರಕ್ಷಿತ.',
        },
      },
      {
        id: 'sb-3',
        question: {
          en: 'A simple Flashlight app asks for permission to read your Contacts and access your Microphone. What should you do?',
          hi: 'एक साधारण टॉर्च ऐप आपसे आपके संपर्क (Contacts) और माइक की अनुमति माँगता है। आपको क्या करना चाहिए?',
          kn: 'ಒಂದು ಸರಳ ಟಾರ್ಚ್ ಆ್ಯಪ್ ನಿಮ್ಮ ಸಂಪರ್ಕಗಳು ಮತ್ತು ಮೈಕ್ ಅನುಮತಿ ಕೇಳಿದರೆ ನೀವೇನು ಮಾಡಬೇಕು?',
        },
        options: {
          en: [
            'Allow everything quickly',
            'Deny those unnecessary permissions or uninstall the app',
            'Turn up the phone volume',
            'Restart the router',
          ],
          hi: [
            'जल्दी से सभी अनुमति दे दें',
            'उन अनावश्यक अनुमतियों को मना (Deny) करें या ऐप हटा दें',
            'फ़ोन की आवाज़ बढ़ा दें',
            'राउटर बंद करें',
          ],
          kn: [
            'ಎಲ್ಲದಕ್ಕೂ ಅನುಮತಿ ಕೊಡುವುದು',
            'ಅನಗತ್ಯ ಅನುಮತಿಗಳನ್ನು ನಿರಾಕರಿಸಿ (Deny) ಅಥವಾ ಆ್ಯಪ್ ತೆಗೆದುಹಾಕಿ',
            'ಫೋನ್ ಶಬ್ದ ಹೆಚ್ಚಿಸುವುದು',
            'ರೂಟರ್ ರೀಸ್ಟಾರ್ಟ್ ಮಾಡುವುದು',
          ],
        },
        correctIndex: 1,
        explanation: {
          en: 'A flashlight only needs the camera light—it never needs your contacts or microphone.',
          hi: 'टॉर्च को केवल लाइट की ज़रूरत होती है—उसे आपके संपर्क या माइक से कोई काम नहीं है।',
          kn: 'ಟಾರ್ಚ್ ಆ್ಯಪ್‌ಗೆ ಕೇವಲ ಲೈಟ್ ಸಾಕು—ಸಂಪರ್ಕಗಳು ಅಥವಾ ಮೈಕ್ ಬೇಕಾಗಿಲ್ಲ.',
        },
      },
      {
        id: 'sb-4',
        question: {
          en: 'Where do photographs you capture with the Camera usually get saved?',
          hi: 'कैमरे से खींची गई फ़ोटो आमतौर पर फ़ोन में कहाँ सहेजी जाती हैं?',
          kn: 'ಕ್ಯಾಮೆರಾದಲ್ಲಿ ತೆಗೆದ ಫೋಟೋಗಳು ಸಾಮಾನ್ಯವಾಗಿ ಫೋನ್‌ನಲ್ಲಿ ಎಲ್ಲಿ ಉಳಿಯುತ್ತವೆ?',
        },
        options: {
          en: ['Gallery or Photos app', 'Calculator app', 'Volume settings', 'Bluetooth menu'],
          hi: ['गैलरी (Gallery / Photos) ऐप में', 'कैलकुलेटर में', 'वॉल्यूम सेटिंग्स में', 'ब्लूटूथ में'],
          kn: ['ಗ್ಯಾಲರಿ (Gallery / Photos) ಆ್ಯಪ್‌ನಲ್ಲಿ', 'ಕ್ಯಾಲ್ಕುಲೇಟರ್‌ನಲ್ಲಿ', 'ಶಬ್ದ ಸೆಟ್ಟಿಂಗ್ಸ್‌ನಲ್ಲಿ', 'ಬ್ಲೂಟೂತ್‌ನಲ್ಲಿ'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Every photo you snap is neatly stored in your Gallery / Photos app so you can enjoy or share it later.',
          hi: 'कैमरे से ली गई हर फ़ोटो आपकी गैलरी या फ़ोटो ऐप में सुरक्षित रहती है।',
          kn: 'ನೀವು ತೆಗೆದ ಪ್ರತಿಯೊಂದು ಫೋಟೋ ಗ್ಯಾಲರಿ ಅಥವಾ ಫೋಟೋಸ್ ಆ್ಯಪ್‌ನಲ್ಲಿ ಉಳಿಯುತ್ತದೆ.',
        },
      },
    ],
  },
  {
    id: 'whatsapp-quiz',
    title: {
      en: 'WhatsApp Safety Quiz',
      hi: 'व्हाट्सऐप सुरक्षा प्रश्नोत्तरी',
      kn: 'ವಾಟ್ಸಾಪ್ ಸುರಕ್ಷತಾ ರಸಪ್ರಶ್ನೆ',
    },
    description: {
      en: 'Check how well you know WhatsApp chats, calls, groups, and spotting unknown senders.',
      hi: 'जाँचें कि आप व्हाट्सऐप चैट, कॉल, ग्रुप और अनजान संदेशों के बारे में कितना जानते हैं।',
      kn: 'ವಾಟ್ಸಾಪ್ ಚಾಟ್, ಕರೆ, ಗ್ರೂಪ್ ಮತ್ತು ಅಪರಿಚಿತ ಸಂದೇಶಗಳ ಬಗ್ಗೆ ನಿಮ್ಮ ಜ್ಞಾನ ಪರೀಕ್ಷಿಸಿ.',
    },
    badgeHint: {
      en: 'Builds confidence for family chats!',
      hi: 'परिवार से जुड़ने में आत्मविश्वास बढ़ाता है!',
      kn: 'ಕುಟುಂಬದ ಚಾಟ್‌ಗಳಿಗೆ ಆತ್ಮವಿಶ್ವಾಸ ನೀಡುತ್ತದೆ!',
    },
    questions: [
      {
        id: 'wa-q1',
        question: {
          en: 'What icon do you tap inside a WhatsApp chat to see your grandchild face-to-face?',
          hi: 'व्हाट्सऐप चैट में अपनों को सामने देखकर बात करने के लिए कौन-सा आइकन दबाते हैं?',
          kn: 'ವಾಟ್ಸಾಪ್ ಚಾಟ್‌ನಲ್ಲಿ ಮುಖ ನೋಡುತ್ತಾ ಮಾತನಾಡಲು ಯಾವ ಐಕಾನ್ ಒತ್ತಬೇಕು?',
        },
        options: {
          en: ['The Video Camera icon at the top right', 'The Paperclip icon', 'The Speaker mute button', 'The Delete icon'],
          hi: ['ऊपर दाईं ओर वीडियो कैमरा आइकन', 'पेपरक्लिप आइकन', 'स्पीकर बंद बटन', 'डिलीट आइकन'],
          kn: ['ಮೇಲೆ ಬಲಭಾಗದ ವೀಡಿಯೊ ಕ್ಯಾಮೆರಾ ಐಕಾನ್', 'ಪಿನ್ ಐಕಾನ್', 'ಸ್ಪೀಕರ್ ಮ್ಯೂಟ್ ಬಟನ್', 'ಡಿಲೀಟ್ ಐಕಾನ್'],
        },
        correctIndex: 0,
        explanation: {
          en: 'The video camera icon starts a WhatsApp Video Call, while the telephone icon starts a voice-only call.',
          hi: 'वीडियो कैमरा आइकन से वीडियो कॉल शुरू होती है और फ़ोन आइकन से केवल आवाज़ वाली कॉल।',
          kn: 'ವೀಡಿಯೊ ಕ್ಯಾಮೆರಾ ಐಕಾನ್ ವೀಡಿಯೊ ಕರೆ ಪ್ರಾರಂಭಿಸುತ್ತದೆ ಮತ್ತು ಫೋನ್ ಐಕಾನ್ ಧ್ವನಿ ಕರೆ ಮಾಡುತ್ತದೆ.',
        },
      },
      {
        id: 'wa-q2',
        question: {
          en: 'An unknown number messages you on WhatsApp with a ".apk" file labeled "Wedding_Card.apk". What should you do?',
          hi: 'किसी अनजान नंबर से व्हाट्सऐप पर "Wedding_Card.apk" नाम की फ़ाइल आती है। आपको क्या करना चाहिए?',
          kn: 'ಅಪರಿಚಿತ ಸಂಖ್ಯೆಯಿಂದ "Wedding_Card.apk" ಎಂಬ ಫೈಲ್ ಬಂದರೆ ನೀವೇನು ಮಾಡಬೇಕು?',
        },
        options: {
          en: [
            'Download and install it immediately',
            'Never download or open ".apk" files from unknown senders—block and report instead',
            'Forward it to 5 family groups',
            'Enter your UPI PIN to open the card',
          ],
          hi: [
            'तुरंत डाउनलोड करके खोलें',
            'अनजान नंबर से आई ".apk" फ़ाइल कभी डाउनलोड न करें—ब्लॉक और रिपोर्ट करें',
            'इसे 5 परिवार के ग्रुप में भेजें',
            'कार्ड खोलने के लिए UPI पिन डालें',
          ],
          kn: [
            'ತಕ್ಷಣ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ ತೆರೆಯುವುದು',
            'ಅಪರಿಚಿತರ ".apk" ಫೈಲ್ ಅನ್ನು ಎಂದಿಗೂ ಡೌನ್‌ಲೋಡ್ ಮಾಡಬೇಡಿ—ಬ್ಲಾಕ್ ಮತ್ತು ವರದಿ ಮಾಡಿ',
            '5 ಕುಟುಂಬದ ಗ್ರೂಪ್‌ಗಳಿಗೆ ಕಳುಹಿಸುವುದು',
            'ಕಾರ್ಡ್ ತೆರೆಯಲು UPI ಪಿನ್ ಹಾಕುವುದು',
          ],
        },
        correctIndex: 1,
        explanation: {
          en: 'Scammers disguise harmful apps as ".apk" wedding cards or bank updates. Real photos are images, never ".apk" files.',
          hi: 'ठग खतरनाक ऐप को शादी के कार्ड के नाम से ".apk" फ़ाइल बनाकर भेजते हैं। असली निमंत्रण चित्र या PDF होते हैं, ".apk" नहीं।',
          kn: 'ವಂಚಕರು ಮದುವೆ ಕಾರ್ಡ್ ಹೆಸರಿನಲ್ಲಿ ಅಪಾಯಕಾರಿ ".apk" ಆ್ಯಪ್ ಕಳುಹಿಸುತ್ತಾರೆ. ನಿಜವಾದ ಕಾರ್ಡ್ ಚಿತ್ರವಾಗಿರುತ್ತದೆ, ".apk" ಅಲ್ಲ.',
        },
      },
      {
        id: 'wa-q3',
        question: {
          en: 'How can you stop noisy notifications from a large WhatsApp group without hurting anyone’s feelings by leaving?',
          hi: 'किसी बड़े ग्रुप से बाहर निकले बिना बार-बार आने वाली आवाज़ कैसे बंद कर सकते हैं?',
          kn: 'ದೊಡ್ಡ ವಾಟ್ಸಾಪ್ ಗ್ರೂಪ್ ಬಿಡದೆ ಪದೇ ಪದೇ ಬರುವ ಶಬ್ದವನ್ನು ನಿಲ್ಲಿಸುವುದು ಹೇಗೆ?',
        },
        options: {
          en: ['Turn off your entire phone permanently', 'Use "Mute notifications" in Group Info', 'Delete WhatsApp', 'Block every member'],
          hi: ['फ़ोन हमेशा के लिए बंद कर दें', 'ग्रुप जानकारी में "Mute notifications" चुनें', 'व्हाट्सऐप हटा दें', 'सभी को ब्लॉक करें'],
          kn: ['ಫೋನ್ ಅನ್ನು ಸಂಪೂರ್ಣ ಆಫ್ ಮಾಡುವುದು', 'ಗ್ರೂಪ್ ಮಾಹಿತಿಯಲ್ಲಿ "Mute notifications" ಬಳಸುವುದು', 'ವಾಟ್ಸಾಪ್ ಡಿಲೀಟ್ ಮಾಡುವುದು', 'ಎಲ್ಲರನ್ನೂ ಬ್ಲಾಕ್ ಮಾಡುವುದು'],
        },
        correctIndex: 1,
        explanation: {
          en: 'Muting keeps you inside the group quietly—you can still read messages whenever you feel like it.',
          hi: 'म्यूट करने से आप ग्रुप में बने रहते हैं और जब मन करे तब आराम से संदेश पढ़ सकते हैं।',
          kn: 'ಮ್ಯೂಟ್ ಮಾಡುವುದರಿಂದ ನೀವು ಗ್ರೂಪ್‌ನಲ್ಲಿಯೇ ಇದ್ದು, ನಿಮಗೆ ಸಮಯ ಸಿಕ್ಕಾಗ ಸಂದೇಶ ಓದಬಹುದು.',
        },
      },
    ],
  },
  {
    id: 'payment-safety',
    title: {
      en: 'Digital Payment Safety Quiz',
      hi: 'डिजिटल भुगतान सुरक्षा प्रश्नोत्तरी',
      kn: 'ಡಿಜಿಟಲ್ ಪಾವತಿ ಸುರಕ್ಷತಾ ರಸಪ್ರಶ್ನೆ',
    },
    description: {
      en: 'Master UPI PINs, QR codes, and safe payment checks.',
      hi: 'UPI पिन, QR कोड और सुरक्षित भुगतान जाँच के नियम पक्के करें।',
      kn: 'UPI ಪಿನ್, QR ಕೋಡ್ ಮತ್ತು ಸುರಕ್ಷಿತ ಪಾವತಿ ಪರಿಶೀಲನೆಗಳನ್ನು ಕಲಿಯಿರಿ.',
    },
    badgeHint: {
      en: 'Protects your savings every day!',
      hi: 'हर दिन आपकी बचत की सुरक्षा!',
      kn: 'ಪ್ರತಿದಿನ ನಿಮ್ಮ ಉಳಿತಾಯವನ್ನು ರಕ್ಷಿಸುತ್ತದೆ!',
    },
    questions: [
      {
        id: 'pay-q1',
        question: {
          en: 'When someone sends money to your bank account using UPI, what do you need to enter?',
          hi: 'जब कोई UPI से आपके खाते में पैसे भेजता है, तो आपको क्या डालना पड़ता है?',
          kn: 'ಯಾರಾದರೂ UPI ಮೂಲಕ ನಿಮ್ಮ ಖಾತೆಗೆ ಹಣ ಕಳುಹಿಸಿದಾಗ ನೀವು ಏನನ್ನು ಹಾಕಬೇಕು?',
        },
        options: {
          en: ['Your 4-digit or 6-digit UPI PIN', 'Your ATM PIN', 'Nothing at all — money arrives automatically', 'Your debit card CVV'],
          hi: ['अपना UPI पिन', 'अपना ATM पिन', 'कुछ भी नहीं — पैसे अपने आप आ जाते हैं', 'कार्ड का CVV नंबर'],
          kn: ['ನಿಮ್ಮ UPI ಪಿನ್', 'ನಿಮ್ಮ ATM ಪಿನ್', 'ಏನೂ ಇಲ್ಲ — ಹಣ ತಾನಾಗಿಯೇ ಬರುತ್ತದೆ', 'ಡೆಬಿಟ್ ಕಾರ್ಡ್ CVV'],
        },
        correctIndex: 2,
        explanation: {
          en: 'Golden rule: You NEVER enter any PIN to receive money. You only enter your UPI PIN when sending money out.',
          hi: 'सुनहरा नियम: पैसे पाने के लिए कभी पिन नहीं डालते। पिन केवल पैसे भेजते समय डाला जाता है।',
          kn: 'ಸುವರ್ಣ ನಿಯಮ: ಹಣ ಪಡೆಯಲು ಎಂದಿಗೂ ಪಿನ್ ಹಾಕುವುದಿಲ್ಲ. ಹಣ ಕಳುಹಿಸುವಾಗ ಮಾತ್ರ ಪಿನ್ ಬೇಕು.',
        },
      },
      {
        id: 'pay-q2',
        question: {
          en: 'Before typing your UPI PIN at a grocery shop, which two things should you check on screen?',
          hi: 'दुकान पर UPI पिन डालने से पहले स्क्रीन पर कौन-सी दो बातें देखनी चाहिए?',
          kn: 'ಅಂಗಡಿಯಲ್ಲಿ UPI ಪಿನ್ ಹಾಕುವ ಮೊದಲು ಪರದೆಯ ಮೇಲೆ ಯಾವ ಎರಡು ವಿಷಯಗಳನ್ನು ನೋಡಬೇಕು?',
        },
        options: {
          en: [
            'The shopkeeper’s name and the exact rupee amount',
            'Battery percentage and time',
            'Wallpaper colour and signal bars',
            'Yesterday’s weather',
          ],
          hi: [
            'दुकानदार का नाम और सही रुपये की राशि',
            'बैटरी और समय',
            'वॉलपेपर का रंग और नेटवर्क',
            'कल का मौसम',
          ],
          kn: [
            'ಅಂಗಡಿಯವರ ಹೆಸರು ಮತ್ತು ಸರಿಯಾದ ರೂಪಾಯಿ ಮೊತ್ತ',
            'ಬ್ಯಾಟರಿ ಮತ್ತು ಸಮಯ',
            'ವಾಲ್‌ಪೇಪರ್ ಬಣ್ಣ',
            'ನಿನ್ನೆಯ ಹವಾಮಾನ',
          ],
        },
        correctIndex: 0,
        explanation: {
          en: 'Checking the recipient name and exact digits (for example ₹250 vs ₹2,500) prevents mistakes and fraud.',
          hi: 'नाम और राशि के अंक ध्यान से देखने से गलती और धोखे दोनों से बचाव होता है।',
          kn: 'ಹೆಸರು ಮತ್ತು ಸರಿಯಾದ ಮೊತ್ತವನ್ನು ನೋಡುವುದರಿಂದ ತಪ್ಪುಗಳು ಮತ್ತು ವಂಚನೆ ತಪ್ಪುತ್ತದೆ.',
        },
      },
      {
        id: 'pay-q3',
        question: {
          en: 'A person buying your old table online sends a QR code and says "Scan and enter PIN to get ₹3,000". What happens if you do?',
          hi: 'ऑनलाइन खरीदार QR कोड भेजकर कहे "₹3,000 पाने के लिए स्कैन करके पिन डालें"। ऐसा करने पर क्या होगा?',
          kn: 'ಆನ್‌ಲೈನ್ ಖರೀದಿದಾರರು QR ಕೋಡ್ ಕಳುಹಿಸಿ "₹3,000 ಪಡೆಯಲು ಸ್ಕ್ಯಾನ್ ಮಾಡಿ ಪಿನ್ ಹಾಕಿ" ಎಂದರೆ, ಹಾಗೆ ಮಾಡಿದರೆ ಏನಾಗುತ್ತದೆ?',
        },
        options: {
          en: [
            '₹3,000 will be added to your account',
            '₹3,000 will be deducted FROM your account',
            'Your phone will charge faster',
            'Nothing happens',
          ],
          hi: [
            'आपके खाते में ₹3,000 जुड़ जाएँगे',
            'आपके खाते से ₹3,000 कट जाएँगे',
            'फ़ोन जल्दी चार्ज होगा',
            'कुछ नहीं होगा',
          ],
          kn: [
            'ನಿಮ್ಮ ಖಾತೆಗೆ ₹3,000 ಬರುತ್ತದೆ',
            'ನಿಮ್ಮ ಖಾತೆಯಿಂದ ₹3,000 ಕಡಿತವಾಗುತ್ತದೆ',
            'ಫೋನ್ ಬೇಗ ಚಾರ್ಜ್ ಆಗುತ್ತದೆ',
            'ಏನೂ ಆಗುವುದಿಲ್ಲ',
          ],
        },
        correctIndex: 1,
        explanation: {
          en: 'Scanning a QR code and entering your PIN always sends money OUT of your bank account.',
          hi: 'QR कोड स्कैन करके पिन डालने से पैसे हमेशा आपके खाते से बाहर जाते हैं।',
          kn: 'QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ ಪಿನ್ ಹಾಕಿದರೆ ಹಣ ಯಾವಾಗಲೂ ನಿಮ್ಮ ಖಾತೆಯಿಂದ ಹೊರಗೆ ಹೋಗುತ್ತದೆ.',
        },
      },
    ],
  },
  {
    id: 'scam-awareness-quiz',
    title: {
      en: 'Scam Awareness Quiz',
      hi: 'धोखाधड़ी जागरूकता प्रश्नोत्तरी',
      kn: 'ವಂಚನೆ ಜಾಗೃತಿ ರಸಪ್ರಶ್ನೆ',
    },
    description: {
      en: 'Test your knowledge of OTP traps, KYC threats, fake customer care, and digital arrest.',
      hi: 'OTP जाल, नकली KYC धमकी, कस्टमर केयर और डिजिटल अरेस्ट के बारे में समझ जाँचें।',
      kn: 'OTP ಜಾಲ, ನಕಲಿ KYC ಬೆದರಿಕೆ, ಕಸ್ಟಮರ್ ಕೇರ್ ಮತ್ತು ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್ ಬಗ್ಗೆ ನಿಮ್ಮ ಜ್ಞಾನ ಪರೀಕ್ಷಿಸಿ.',
    },
    badgeHint: {
      en: 'Sharpen your scam radar!',
      hi: 'अपनी सुरक्षा सूझबूझ तेज़ करें!',
      kn: 'ನಿಮ್ಮ ಸುರಕ್ಷತಾ ಜಾಗೃತಿಯನ್ನು ಹೆಚ್ಚಿಸಿ!',
    },
    questions: [
      {
        id: 'sc-q1',
        question: {
          en: 'Someone calls saying "I am from your electricity board; pay ₹10 now using this link or power cuts tonight at 9 PM." What is this?',
          hi: 'कोई कॉल करके कहता है "बिजली विभाग से बोल रहा हूँ, अभी इस लिंक से ₹10 भरें वरना रात 9 बजे बिजली कट जाएगी।" यह क्या है?',
          kn: '"ವಿದ್ಯುತ್ ಕಚೇರಿಯಿಂದ ಕರೆ ಮಾಡುತ್ತಿದ್ದೇನೆ, ಈಗಲೇ ಲಿಂಕ್ ಮೂಲಕ ₹10 ಕಟ್ಟಿ ಇಲ್ಲದಿದ್ದರೆ ರಾತ್ರಿ ಕರೆಂಟ್ ಕಟ್ ಆಗುತ್ತದೆ" ಎಂದರೆ ಏನು?',
        },
        options: {
          en: ['A common urgent-threat scam', 'An official midnight service', 'A harmless festival greeting', 'A free gift'],
          hi: ['डर और जल्दबाज़ी दिखाने वाली आम धोखाधड़ी', 'आधिकारिक सेवा', 'त्योहार का संदेश', 'मुफ्त उपहार'],
          kn: ['ಭಯ ಮತ್ತು ತುರ್ತು ತೋರಿಸುವ ಸಾಮಾನ್ಯ ವಂಚನೆ', 'ಅಧಿಕೃತ ಸೇವೆ', 'ಹಬ್ಬದ ಶುಭಾಶಯ', 'ಉಚಿತ ಉಡುಗೊರೆ'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Genuine utility boards issue written bills and official app reminders—they never threaten sudden same-night disconnection via random links.',
          hi: 'असली बिजली विभाग कभी रातों-रात लाइन काटने की धमकी देकर अनजान लिंक से ₹10 भरने को नहीं कहता।',
          kn: 'ನಿಜವಾದ ವಿದ್ಯುತ್ ಇಲಾಖೆ ರಾತ್ರಿ ಬೆಳಗಾಗುವುದರೊಳಗೆ ಸಂಪರ್ಕ ಕಡಿತಗೊಳಿಸುವ ಬೆದರಿಕೆ ಹಾಕಿ ಅಪರಿಚಿತ ಲಿಂಕ್ ಕಳುಹಿಸುವುದಿಲ್ಲ.',
        },
      },
      {
        id: 'sc-q2',
        question: {
          en: 'Where should you find your bank’s genuine customer-care phone number?',
          hi: 'आपको अपने बैंक का असली कस्टमर-केयर नंबर कहाँ से देखना चाहिए?',
          kn: 'ನಿಮ್ಮ ಬ್ಯಾಂಕ್‌ನ ನಿಜವಾದ ಕಸ್ಟಮರ್ ಕೇರ್ ಸಂಖ್ಯೆಯನ್ನು ಎಲ್ಲಿ ನೋಡಬೇಕು?',
        },
        options: {
          en: [
            'From a random SMS message',
            'On the back of your debit/credit card or inside your official bank passbook',
            'From a comment on social media',
            'From an unknown caller',
          ],
          hi: [
            'किसी अनजान SMS से',
            'अपने डेबिट/क्रेडिट कार्ड के पीछे या आधिकारिक पासबुक से',
            'सोशल मीडिया कमेंट से',
            'अनजान कॉलर से',
          ],
          kn: [
            'ಅಪರಿಚಿತ SMS ನಿಂದ',
            'ನಿಮ್ಮ ಡೆಬಿಟ್ ಕಾರ್ಡ್ ಹಿಂಭಾಗ ಅಥವಾ ಅಧಿಕೃತ ಪಾಸ್‌ಬುಕ್‌ನಿಂದ',
            'ಸೋಶಿಯಲ್ ಮೀಡಿಯಾ ಕಾಮೆಂಟ್‌ನಿಂದ',
            'ಅಪರಿಚಿತ ಕರೆ ಮಾಡಿದವರಿಂದ',
          ],
        },
        correctIndex: 1,
        explanation: {
          en: 'Scammers plant fake helpline numbers online. Always trust the back of your bank card, passbook, or official bank branch.',
          hi: 'ऑनलाइन सर्च में कई बार ठगों के नकली नंबर आते हैं। कार्ड के पीछे छपा नंबर ही सबसे विश्वसनीय है।',
          kn: 'ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ನಕಲಿ ಸಂಖ್ಯೆಗಳಿರಬಹುದು. ಕಾರ್ಡ್ ಹಿಂಭಾಗ ಮತ್ತು ಪಾಸ್‌ಬುಕ್‌ನಲ್ಲಿರುವ ಸಂಖ್ಯೆ ಮಾತ್ರ ನಂಬಿ.',
        },
      },
      {
        id: 'sc-q3',
        question: {
          en: 'What is the truth about "Digital Arrest" threats on video calls?',
          hi: 'वीडियो कॉल पर होने वाली "डिजिटल अरेस्ट" की धमकी की सच्चाई क्या है?',
          kn: 'ವೀಡಿಯೊ ಕರೆಯಲ್ಲಿ ಬರುವ "ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್" ಬೆದರಿಕೆಯ ಸತ್ಯಾಂಶವೇನು?',
        },
        options: {
          en: [
            'You must stay on video for 6 hours',
            'There is NO such thing as Digital Arrest—real police never arrest or demand money on video calls',
            'You should transfer a deposit quickly',
            'You should hide it from your family',
          ],
          hi: [
            'आपको 6 घंटे वीडियो कॉल पर रहना होगा',
            'डिजिटल अरेस्ट जैसा कुछ नहीं होता—असली पुलिस कभी वीडियो कॉल पर पैसे नहीं माँगती',
            'तुरंत जमा राशि भेज दें',
            'परिवार से छिपाकर रखें',
          ],
          kn: [
            '6 ಗಂಟೆ ವೀಡಿಯೊ ಕರೆಯಲ್ಲಿರಬೇಕು',
            '"ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್" ಎಂಬುದೇ ಇಲ್ಲ—ನಿಜವಾದ ಪೊಲೀಸರು ವೀಡಿಯೊ ಕರೆಯಲ್ಲಿ ಹಣ ಕೇಳುವುದಿಲ್ಲ',
            'ತಕ್ಷಣ ಹಣ ಕಳುಹಿಸಬೇಕು',
            'ಕುಟುಂಬದಿಂದ ಮುಚ್ಚಿಡಬೇಕು',
          ],
        },
        correctIndex: 1,
        explanation: {
          en: 'Hang up immediately and speak with your family if anyone tries this intimidation.',
          hi: 'ऐसी कोई धमकी मिले तो तुरंत फ़ोन काटें और अपने परिवार से बात करें।',
          kn: 'ಇಂತಹ ಬೆದರಿಕೆ ಬಂದರೆ ತಕ್ಷಣ ಕರೆ ಕಟ್ ಮಾಡಿ ಕುಟುಂಬದವರೊಂದಿಗೆ ಮಾತನಾಡಿ.',
        },
      },
    ],
  },
  {
    id: 'scenario-quiz',
    title: {
      en: 'Scenario-Based Safety Quiz',
      hi: 'परिस्थिति-आधारित सुरक्षा प्रश्नोत्तरी',
      kn: 'ಸನ್ನಿವೇಶ ಆಧಾರಿತ ಸುರಕ್ಷತಾ ರಸಪ್ರಶ್ನೆ',
    },
    description: {
      en: 'Real-life everyday situations involving calls, deliveries, and family requests.',
      hi: 'कॉल, डिलीवरी संदेश और परिवार से जुड़े रोज़मर्रा के परिदृश्य।',
      kn: 'ಕರೆಗಳು, ಡೆಲಿವರಿ ಸಂದೇಶಗಳು ಮತ್ತು ಕುಟುಂಬದ ವಿನಂತಿಗಳ ನಿಜ ಜೀವನದ ಸನ್ನಿವೇಶಗಳು.',
    },
    badgeHint: {
      en: 'Practice calm decision-making!',
      hi: 'शांत रहकर सही निर्णय लेने का अभ्यास!',
      kn: 'ಶಾಂತವಾಗಿ ಸರಿಯಾದ ನಿರ್ಧಾರ ತೆಗೆದುಕೊಳ್ಳುವ ಅಭ್ಯಾಸ!',
    },
    questions: [
      {
        id: 'scn-q1',
        question: {
          en: 'A delivery message says "Your parcel is stuck because of incomplete address. Pay ₹5 using this link to re-deliver." You did not order anything. What do you do?',
          hi: 'एक संदेश आता है "पता अधूरा होने से पार्सल रुका है, इस लिंक से ₹5 भरें।" आपने कुछ ऑर्डर नहीं किया था। आप क्या करेंगे?',
          kn: '"ವಿಳಾಸ ಅಪೂರ್ಣವಾಗಿದೆ, ಪಾರ್ಸೆಲ್ ಪಡೆಯಲು ಲಿಂಕ್ ಮೂಲಕ ₹5 ಕಟ್ಟಿ" ಎಂದು ಸಂದೇಶ ಬಂದಿದೆ. ನೀವು ಏನೂ ಆರ್ಡರ್ ಮಾಡಿಲ್ಲ. ನೀವೇನು ಮಾಡುತ್ತೀರಿ?',
        },
        options: {
          en: [
            'Pay ₹5 since it is a tiny amount',
            'Ignore and delete it—scammers use ₹5 forms to steal full card or UPI details',
            'Call the random sender back',
            'Share your Aadhaar card',
          ],
          hi: [
            'सिर्फ ₹5 की बात है इसलिए भर दें',
            'अनदेखा करें और हटाएँ—ठग ₹5 के बहाने कार्ड या बैंक की पूरी जानकारी चुराते हैं',
            'उस अनजान नंबर पर कॉल करें',
            'आधार कार्ड भेजें',
          ],
          kn: [
            'ಕೇವಲ ₹5 ಎಂದು ಪಾವತಿಸುವುದು',
            'ಅದನ್ನು ನಿರ್ಲಕ್ಷಿಸಿ ಅಳಿಸಿ—ವಂಚಕರು ₹5 ರ ನೆಪದಲ್ಲಿ ಕಾರ್ಡ್ ವಿವರ ಕದಿಯುತ್ತಾರೆ',
            'ಆ ಸಂಖ್ಯೆಗೆ ಮರಳಿ ಕರೆ ಮಾಡುವುದು',
            'ಆಧಾರ್ ಕಾರ್ಡ್ ಹಂಚಿಕೊಳ್ಳುವುದು',
          ],
        },
        correctIndex: 1,
        explanation: {
          en: 'Small ₹2 or ₹5 fee links are traps designed to capture your card details or UPI authorization.',
          hi: '₹2 या ₹5 के छोटे शुल्क वाले लिंक आपके कार्ड और बैंक विवरण चुराने का जाल होते हैं।',
          kn: '₹2 ಅಥವಾ ₹5 ಶುಲ್ಕದ ಲಿಂಕ್‌ಗಳು ನಿಮ್ಮ ಕಾರ್ಡ್ ವಿವರಗಳನ್ನು ಕದಿಯುವ ಬಲೆಗಳಾಗಿರುತ್ತವೆ.',
        },
      },
      {
        id: 'scn-q2',
        question: {
          en: 'You receive a call where the voice sounds slightly like your grandson asking urgently for hospital money from a new number. What is your safest step?',
          hi: 'एक नए नंबर से आवाज़ आपके पोते जैसी लगती है और अस्पताल के लिए तुरंत पैसे माँगती है। सबसे सुरक्षित कदम क्या है?',
          kn: 'ಹೊಸ ಸಂಖ್ಯೆಯಿಂದ ನಿಮ್ಮ ಮೊಮ್ಮಗನ ಧ್ವನಿಯಂತೆಯೇ ಕೇಳಿಸಿ ಆಸ್ಪತ್ರೆಗೆ ತುರ್ತು ಹಣ ಕೇಳಿದರೆ ಸುರಕ್ಷಿತ ಕ್ರಮ ಯಾವುದು?',
        },
        options: {
          en: [
            'Transfer immediately without checking',
            'Hang up and call your grandson’s saved number (or his parents) to confirm directly',
            'Read your bank OTP to the caller',
            'Download a new payment app',
          ],
          hi: [
            'बिना जाँचे तुरंत पैसे भेज दें',
            'कॉल काटकर पोते के पुराने सहेजे गए नंबर या उसके माता-पिता को कॉल करके पुष्टि करें',
            'कॉलर को अपना OTP बता दें',
            'नया पेमेंट ऐप डालें',
          ],
          kn: [
            'ಪರಿಶೀಲಿಸದೆ ತಕ್ಷಣ ಹಣ ಕಳುಹಿಸುವುದು',
            'ಕರೆ ಕಟ್ ಮಾಡಿ ಮೊಮ್ಮಗನ ಹಳೆಯ ಸಂಖ್ಯೆ ಅಥವಾ ತಂದೆ-ತಾಯಿಗೆ ಕರೆ ಮಾಡಿ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳುವುದು',
            'ಕಾಲರ್‌ಗೆ OTP ಹೇಳುವುದು',
            'ಹೊಸ ಪಾವತಿ ಆ್ಯಪ್ ಹಾಕಿಕೊಳ್ಳುವುದು',
          ],
        },
        correctIndex: 1,
        explanation: {
          en: 'AI voice cloning can imitate loved ones briefly. Calling back on a known saved number protects you completely.',
          hi: 'AI तकनीक आवाज़ की नकल कर सकती है। हमेशा पहले से सहेजे नंबर पर कॉल करके पक्का करें।',
          kn: 'AI ತಂತ್ರಜ್ಞಾನವು ಧ್ವನಿಯನ್ನು ಅನುಕರಿಸಬಲ್ಲದು. ಯಾವಾಗಲೂ ಸೇವ್ ಮಾಡಿದ ಹಳೆಯ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿ ಖಚಿತಪಡಿಸಿ.',
        },
      },
    ],
  },
  {
    id: 'final-assessment',
    title: {
      en: 'Final Digital Safety Assessment',
      hi: 'अंतिम डिजिटल सुरक्षा मूल्यांकन',
      kn: 'ಅಂತಿಮ ಡಿಜಿಟಲ್ ಸುರಕ್ಷತಾ ಪರೀಕ್ಷೆ',
    },
    description: {
      en: 'Score 4 or more out of 5 to earn your Digital Safety Champion badge!',
      hi: 'डिजिटल सुरक्षा चैंपियन बैज पाने के लिए 5 में से 4 या अधिक सही उत्तर दें!',
      kn: 'ಡಿಜಿಟಲ್ ಸುರಕ್ಷತಾ ಚಾಂಪಿಯನ್ ಬ್ಯಾಡ್ಜ್ ಪಡೆಯಲು 5 ರಲ್ಲಿ 4 ಅಥವಾ ಹೆಚ್ಚು ಸರಿ ಉತ್ತರ ನೀಡಿ!',
    },
    badgeHint: {
      en: 'Unlocks Digital Safety Champion badge!',
      hi: 'डिजिटल सुरक्षा चैंपियन बैज अनलॉक करता है!',
      kn: 'ಡಿಜಿಟಲ್ ಸುರಕ್ಷತಾ ಚಾಂಪಿಯನ್ ಬ್ಯಾಡ್ಜ್ ತೆರೆಯುತ್ತದೆ!',
    },
    questions: [
      {
        id: 'fin-1',
        question: {
          en: 'Which of these should you NEVER share with anyone on a phone call or chat?',
          hi: 'इनमें से किसे आपको फ़ोन कॉल या चैट पर कभी साझा नहीं करना चाहिए?',
          kn: 'ಫೋನ್ ಕರೆ ಅಥವಾ ಚಾಟ್‌ನಲ್ಲಿ ಇವುಗಳಲ್ಲಿ ಯಾವುದನ್ನು ಎಂದಿಗೂ ಹಂಚಿಕೊಳ್ಳಬಾರದು?',
        },
        options: {
          en: [
            'OTP, UPI PIN, ATM PIN, and Bank Password',
            'Your favourite tea recipe',
            'The time of day',
            'A flower photo you took',
          ],
          hi: [
            'OTP, UPI पिन, ATM पिन और बैंक पासवर्ड',
            'चाय बनाने की विधि',
            'दिन का समय',
            'फूल की फ़ोटो',
          ],
          kn: [
            'OTP, UPI ಪಿನ್, ATM ಪಿನ್ ಮತ್ತು ಬ್ಯಾಂಕ್ ಪಾಸ್‌ವರ್ಡ್',
            'ಟೀ ಮಾಡುವ ವಿಧಾನ',
            'ಸಮಯ',
            'ಹೂವಿನ ಫೋಟೋ',
          ],
        },
        correctIndex: 0,
        explanation: {
          en: 'OTPs, PINs, CVVs, and passwords are strictly yours alone.',
          hi: 'OTP, पिन, CVV और पासवर्ड केवल आपके अपने हैं—इन्हें किसी को न दें।',
          kn: 'OTP, ಪಿನ್, CVV ಮತ್ತು ಪಾಸ್‌ವರ್ಡ್‌ಗಳು ಕೇವಲ ನಿಮಗೆ ಮಾತ್ರ—ಯಾರಿಗೂ ಹೇಳಬೇಡಿ.',
        },
      },
      {
        id: 'fin-2',
        question: {
          en: 'What is the official 24×7 helpline number in India to report cyber financial fraud quickly?',
          hi: 'भारत में साइबर वित्तीय धोखाधड़ी की तुरंत रिपोर्ट करने के लिए आधिकारिक 24×7 हेल्पलाइन नंबर कौन-सा है?',
          kn: 'ಭಾರತದಲ್ಲಿ ಸೈಬರ್ ಹಣಕಾಸಿನ ವಂಚನೆಯನ್ನು ತಕ್ಷಣ ವರದಿ ಮಾಡಲು ಅಧಿಕೃತ 24×7 ಸಹಾಯವಾಣಿ ಸಂಖ್ಯೆ ಯಾವುದು?',
        },
        options: {
          en: ['1930', '5555', '9999', '1212'],
          hi: ['1930', '5555', '9999', '1212'],
          kn: ['1930', '5555', '9999', '1212'],
        },
        correctIndex: 0,
        explanation: {
          en: '1930 is India’s official National Cyber Crime Helpline, alongside the portal cybercrime.gov.in.',
          hi: '1930 भारत का आधिकारिक राष्ट्रीय साइबर क्राइम हेल्पलाइन नंबर है, और पोर्टल cybercrime.gov.in है।',
          kn: '1930 ಭಾರತದ ಅಧಿಕೃತ ರಾಷ್ಟ್ರೀಯ ಸೈಬರ್ ಕ್ರೈಮ್ ಸಹಾಯವಾಣಿ, ಮತ್ತು ವೆಬ್‌ಸೈಟ್ cybercrime.gov.in.',
        },
      },
      {
        id: 'fin-3',
        question: {
          en: 'If a stranger asks you to install a remote screen-sharing app to help with your bank or pension, what should you do?',
          hi: 'यदि कोई अजनबी पेंशन या बैंक मदद के लिए स्क्रीन-शेयरिंग ऐप डालने को कहे, तो आप क्या करेंगे?',
          kn: 'ಪೆನ್ಷನ್ ಅಥವಾ ಬ್ಯಾಂಕ್ ಸಹಾಯಕ್ಕಾಗಿ ಸ್ಕ್ರೀನ್-ಶೇರಿಂಗ್ ಆ್ಯಪ್ ಹಾಕಲು ಅಪರಿಚಿತರು ಹೇಳಿದರೆ ಏನು ಮಾಡಬೇಕು?',
        },
        options: {
          en: [
            'Install it and read the code',
            'Refuse immediately, do not install it, and hang up',
            'Give them your OTP instead',
            'Keep the call on speaker',
          ],
          hi: [
            'ऐप डालकर कोड बताएँ',
            'तुरंत मना करें, ऐप न डालें और कॉल काट दें',
            'OTP दे दें',
            'स्पीकर चालू रखें',
          ],
          kn: [
            'ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ ಕೋಡ್ ಹೇಳುವುದು',
            'ತಕ್ಷಣ ನಿರಾಕರಿಸಿ, ಆ್ಯಪ್ ಹಾಕಬೇಡಿ ಮತ್ತು ಕರೆ ಕಟ್ ಮಾಡಿ',
            'ಬದಲಿಗೆ OTP ಕೊಡುವುದು',
            'ಸ್ಪೀಕರ್ ಆನ್ ಮಾಡುವುದು',
          ],
        },
        correctIndex: 1,
        explanation: {
          en: 'Remote screen-sharing apps let fraudsters watch your screen and drain your bank account.',
          hi: 'स्क्रीन-शेयरिंग ऐप ठगों को आपकी पूरी स्क्रीन देखने की अनुमति देते हैं।',
          kn: 'ಸ್ಕ್ರೀನ್-ಶೇರಿಂಗ್ ಆ್ಯಪ್‌ಗಳು ವಂಚಕರಿಗೆ ನಿಮ್ಮ ಪರದೆಯನ್ನು ನೋಡಲು ಅವಕಾಶ ನೀಡುತ್ತವೆ.',
        },
      },
      {
        id: 'fin-4',
        question: {
          en: 'You receive a UPI request saying "Approve and enter PIN to get ₹2,500 bonus". What is true?',
          hi: 'आपको UPI अनुरोध मिलता है "₹2,500 बोनस पाने के लिए Approve दबाकर पिन डालें"। इसमें सच क्या है?',
          kn: '"₹2,500 ಬೋನಸ್ ಪಡೆಯಲು Approve ಒತ್ತಿ ಪಿನ್ ಹಾಕಿ" ಎಂಬ UPI ವಿನಂತಿ ಬಂದರೆ, ಸತ್ಯವೇನು?',
        },
        options: {
          en: [
            'Entering the PIN will deduct ₹2,500 from your bank account',
            'Entering the PIN doubles your pension',
            'You always enter PIN to receive money',
            'It is required by RBI',
          ],
          hi: [
            'पिन डालने से आपके खाते से ₹2,500 कट जाएँगे',
            'पिन डालने से पेंशन दोगुनी होगी',
            'पैसे पाने के लिए हमेशा पिन डालते हैं',
            'यह बैंक नियम है',
          ],
          kn: [
            'ಪಿನ್ ಹಾಕಿದರೆ ನಿಮ್ಮ ಖಾತೆಯಿಂದ ₹2,500 ಕಡಿತವಾಗುತ್ತದೆ',
            'ಪಿನ್ ಹಾಕಿದರೆ ಪೆನ್ಷನ್ ದ್ವಿಗುಣವಾಗುತ್ತದೆ',
            'ಹಣ ಪಡೆಯಲು ಯಾವಾಗಲೂ ಪಿನ್ ಹಾಕಬೇಕು',
            'ಇದು ಬ್ಯಾಂಕ್ ನಿಯಮ',
          ],
        },
        correctIndex: 0,
        explanation: {
          en: 'UPI PIN is ONLY for paying money out—never for receiving rewards, refunds, or payments.',
          hi: 'UPI पिन केवल पैसे भेजने के लिए है—पाने के लिए कभी नहीं।',
          kn: 'UPI ಪಿನ್ ಕೇವಲ ಹಣ ಕಳುಹಿಸಲು ಮಾತ್ರ—ಪಡೆಯಲು ಎಂದಿಗೂ ಅಲ್ಲ.',
        },
      },
      {
        id: 'fin-5',
        question: {
          en: 'If someone accidentally shares an OTP or loses money to fraud, what is the best next step?',
          hi: 'यदि गलती से OTP साझा हो जाए या धोखाधड़ी से पैसा कट जाए, तो सबसे अच्छा कदम क्या है?',
          kn: 'ಆಕಸ್ಮಿಕವಾಗಿ OTP ಹಂಚಿಕೊಂಡರೆ ಅಥವಾ ಹಣ ಕಳೆದುಹೋದರೆ ಉತ್ತಮ ಮುಂದಿನ ಹೆಜ್ಜೆ ಯಾವುದು?',
        },
        options: {
          en: [
            'Stay silent out of embarrassment',
            'Quickly tell a trusted family member, contact your bank’s official channel, and report on 1930 / cybercrime.gov.in',
            'Pay the scammer more money to fix it',
            'Delete all transaction records',
          ],
          hi: [
            'शर्म के कारण चुप रहें',
            'तुरंत परिवार को बताएँ, बैंक के आधिकारिक नंबर पर संपर्क करें और 1930 / cybercrime.gov.in पर रिपोर्ट करें',
            'ठग को और पैसे भेजें',
            'सभी संदेश मिटा दें',
          ],
          kn: [
            'ನಾಚಿಕೆಯಿಂದ ಸುಮ್ಮನಿರುವುದು',
            'ತಕ್ಷಣ ಕುಟುಂಬಕ್ಕೆ ತಿಳಿಸಿ, ಬ್ಯಾಂಕ್ ಸಂಪರ್ಕಿಸಿ ಮತ್ತು 1930 / cybercrime.gov.in ನಲ್ಲಿ ವರದಿ ಮಾಡುವುದು',
            'ವಂಚಕನಿಗೆ ಇನ್ನಷ್ಟು ಹಣ ಕಳುಹಿಸುವುದು',
            'ಎಲ್ಲಾ ದಾಖಲೆಗಳನ್ನು ಅಳಿಸುವುದು',
          ],
        },
        correctIndex: 1,
        explanation: {
          en: 'Fast action without embarrassment helps freeze stolen funds and protects others!',
          hi: 'बिना झिझक तुरंत कार्रवाई करने से पैसा रुकने की संभावना बढ़ती है!',
          kn: 'ಯಾವುದೇ ಮುಜುಗರವಿಲ್ಲದೆ ತಕ್ಷಣ ಕ್ರಮ ತೆಗೆದುಕೊಳ್ಳುವುದರಿಂದ ಹಣವನ್ನು ರಕ್ಷಿಸಲು ಸಾಧ್ಯವಾಗುತ್ತದೆ!',
        },
      },
    ],
  },
];
