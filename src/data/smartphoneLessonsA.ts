import type { SmartphoneLesson } from '../types';

export const SMARTPHONE_LESSONS_A: SmartphoneLesson[] = [
  {
    id: 'lesson-home-screen',
    order: 1,
    category: 'basics',
    title: {
      en: '1. Understanding the Home Screen',
      hi: '1. होम स्क्रीन को समझना',
      kn: '1. ಹೋಮ್ ಸ್ಕ್ರೀನ್ ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವುದು',
    },
    summary: {
      en: 'Learn what the clock, battery, network bars, and app grid on your starting screen mean.',
      hi: 'अपनी शुरुआती स्क्रीन पर घड़ी, बैटरी, नेटवर्क और ऐप आइकनों का मतलब समझें।',
      kn: 'ನಿಮ್ಮ ಆರಂಭಿಕ ಪರದೆಯ ಮೇಲಿರುವ ಗಡಿಯಾರ, ಬ್ಯಾಟರಿ, ನೆಟ್‌ವರ್ಕ್ ಮತ್ತು ಆ್ಯಪ್ ಚಿಹ್ನೆಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಿ.',
    },
    whatYouWillLearn: {
      en: [
        'Where to check the time, battery percentage, and signal strength.',
        'What the main middle area of app icons is for.',
        'How the bottom Home button always brings you back safely.',
      ],
      hi: [
        'समय, बैटरी और नेटवर्क सिग्नल कहाँ देखना है।',
        'बीच वाले हिस्से में बने ऐप आइकन किस काम आते हैं।',
        'नीचे वाला होम बटन आपको हमेशा सुरक्षित वापस कैसे लाता है।',
      ],
      kn: [
        'ಸಮಯ, ಬ್ಯಾಟರಿ ಮತ್ತು ನೆಟ್‌ವರ್ಕ್ ಸಿಗ್ನಲ್ ಎಲ್ಲಿ ನೋಡಬೇಕು.',
        'ಮಧ್ಯಭಾಗದಲ್ಲಿರುವ ಆ್ಯಪ್ ಐಕಾನ್‌ಗಳ ಉಪಯೋಗವೇನು.',
        'ಕೆಳಗಿರುವ ಹೋಮ್ ಬಟನ್ ನಿಮಗೆ ಸುರಕ್ಷಿತವಾಗಿ ಹಿಂತಿರುಗಲು ಹೇಗೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ.',
      ],
    },
    simpleExplanation: {
      en: 'Your Home Screen is like the front table of your house. Everything you use daily—Phone, Messages, Camera, and Settings—sits neatly right here waiting for one gentle tap.',
      hi: 'होम स्क्रीन आपके घर की मेज़ की तरह है। आपके रोज़ के ज़रूरी काम—फ़ोन, संदेश, कैमरा और सेटिंग्स—यहीं सजे रहते हैं।',
      kn: 'ಹೋಮ್ ಸ್ಕ್ರೀನ್ ನಿಮ್ಮ ಮನೆಯ ಮೇಜಿನಂತೆ. ನೀವು ಪ್ರತಿದಿನ ಬಳಸುವ ಫೋನ್, ಸಂದೇಶ, ಕ್ಯಾಮೆರಾ ಮತ್ತು ಸೆಟ್ಟಿಂಗ್ಸ್ ಇಲ್ಲೇ ಇರುತ್ತವೆ.',
    },
    demoType: 'home-screen',
    steps: [
      {
        id: 'hs-1',
        instruction: {
          en: 'Look at the top status bar and tap the Battery & Clock area.',
          hi: 'सबसे ऊपर स्टेटस बार देखें और समय व बैटरी वाले हिस्से पर दबाएँ।',
          kn: 'ಮೇಲ್ಭಾಗದ ಸ್ಟೇಟಸ್ ಬಾರ್ ನೋಡಿ ಮತ್ತು ಸಮಯ ಹಾಗೂ ಬ್ಯಾಟರಿ ಭಾಗವನ್ನು ಒತ್ತಿರಿ.',
        },
        highlightTarget: 'status-bar',
        actionLabel: { en: 'Check Top Status Bar', hi: 'ऊपरी बार देखें', kn: 'ಮೇಲ್ಭಾಗ ನೋಡಿ' },
        whatHappensNext: {
          en: 'Great! The top bar quietly shows your time, mobile signal bars, Wi-Fi fan icon, and remaining battery.',
          hi: 'बहुत बढ़िया! ऊपर की पट्टी आपको समय, मोबाइल नेटवर्क, वाई-फ़ाई और बची हुई बैटरी दिखाती है।',
          kn: 'ಚೆನ್ನಾಗಿದೆ! ಮೇಲಿನ ಪಟ್ಟಿ ಸಮಯ, ನೆಟ್‌ವರ್ಕ್ ಸಿಗ್ನಲ್, ವೈ-ಫೈ ಮತ್ತು ಬ್ಯಾಟರಿ ತೋರಿಸುತ್ತದೆ.',
        },
      },
      {
        id: 'hs-2',
        instruction: {
          en: 'Now tap the middle App Grid area (for example, the Phone icon) to see how apps open.',
          hi: 'अब बीच वाले हिस्से में फ़ोन (Phone) आइकन दबाकर देखें कि ऐप कैसे खुलते हैं।',
          kn: 'ಈಗ ಮಧ್ಯಭಾಗದಲ್ಲಿರುವ ಫೋನ್ (Phone) ಐಕಾನ್ ಒತ್ತಿ ಆ್ಯಪ್ ಹೇಗೆ ತೆರೆಯುತ್ತದೆ ಎಂದು ನೋಡಿ.',
        },
        highlightTarget: 'app-grid',
        actionLabel: { en: 'Tap Phone Icon', hi: 'फ़ोन आइकन दबाएँ', kn: 'ಫೋನ್ ಐಕಾನ್ ಒತ್ತಿ' },
        whatHappensNext: {
          en: 'The Phone app opens right away! Nothing gets broken by looking around.',
          hi: 'फ़ोन ऐप तुरंत खुल गया! देखने भर से फ़ोन में कुछ खराब नहीं होता।',
          kn: 'ಫೋನ್ ಆ್ಯಪ್ ತಕ್ಷಣ ತೆರೆಯಿತು! ನೋಡುವುದರಿಂದ ಏನೂ ಹಾಳಾಗುವುದಿಲ್ಲ.',
        },
      },
      {
        id: 'hs-3',
        instruction: {
          en: 'Now tap the Home button at the bottom of the screen to return safely.',
          hi: 'अब वापस आने के लिए स्क्रीन के सबसे नीचे होम (Home) बटन दबाएँ।',
          kn: 'ಈಗ ಸುರಕ್ಷಿತವಾಗಿ ಹಿಂತಿರುಗಲು ಕೆಳಗಿರುವ ಹೋಮ್ (Home) ಬಟನ್ ಒತ್ತಿರಿ.',
        },
        highlightTarget: 'home-nav',
        actionLabel: { en: 'Press Home Button', hi: 'होम बटन दबाएँ', kn: 'ಹೋಮ್ ಬಟನ್ ಒತ್ತಿ' },
        whatHappensNext: {
          en: 'You are right back on the Home Screen! Remember: whenever you feel lost, tap Home.',
          hi: 'आप फिर से अपनी होम स्क्रीन पर आ गए! याद रखें, जब भी कहीं फँसा हुआ लगे, होम बटन दबाएँ।',
          kn: 'ನೀವು ಮತ್ತೆ ಹೋಮ್ ಸ್ಕ್ರೀನ್‌ಗೆ ಬಂದಿರಿ! ದಾರಿ ತಪ್ಪಿದಂತೆ ಅನಿಸಿದಾಗ ಯಾವಾಗಲೂ ಹೋಮ್ ಒತ್ತಿ.',
        },
      },
    ],
    knowledgeCheck: {
      question: {
        en: 'Where on the Home Screen do you check how much battery is left?',
        hi: 'होम स्क्रीन पर बची हुई बैटरी कहाँ दिखती है?',
        kn: 'ಹೋಮ್ ಸ್ಕ್ರೀನ್‌ನಲ್ಲಿ ಬ್ಯಾಟರಿ ಎಷ್ಟಿದೆ ಎಂದು ಎಲ್ಲಿ ನೋಡಬಹುದು?',
      },
      options: {
        en: ['At the top status bar corner', 'Inside the Camera lens', 'On the back cover'],
        hi: ['सबसे ऊपर स्टेटस बार के कोने में', 'कैमरा लेंस में', 'फ़ोन के पीछे'],
        kn: ['ಮೇಲ್ಭಾಗದ ಸ್ಟೇಟಸ್ ಬಾರ್ ಮೂಲೆಯಲ್ಲಿ', 'ಕ್ಯಾಮೆರಾ ಒಳಗೆ', 'ಫೋನ್ ಹಿಂಭಾಗದಲ್ಲಿ'],
      },
      correctIndex: 0,
      explanation: {
        en: 'The top status bar always displays your battery, time, and network signal.',
        hi: 'सबसे ऊपर वाली पट्टी पर हमेशा समय, नेटवर्क और बैटरी दिखती है।',
        kn: 'ಮೇಲ್ಭಾಗದ ಪಟ್ಟಿಯಲ್ಲಿ ಯಾವಾಗಲೂ ಬ್ಯಾಟರಿ, ಸಮಯ ಮತ್ತು ನೆಟ್‌ವರ್ಕ್ ಕಾಣಿಸುತ್ತದೆ.',
      },
    },
  },
  {
    id: 'lesson-icons-apps',
    order: 2,
    category: 'basics',
    title: {
      en: '2. Understanding Icons and Apps',
      hi: '2. आइकन और ऐप्स को समझना',
      kn: '2. ಐಕಾನ್‌ಗಳು ಮತ್ತು ಆ್ಯಪ್‌ಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವುದು',
    },
    summary: {
      en: 'Recognise common phone symbols like Phone, Messages, Camera, Gallery, and Settings.',
      hi: 'फ़ोन, संदेश, कैमरा, गैलरी और सेटिंग्स जैसे आम चिह्नों को पहचानना सीखें।',
      kn: 'ಫೋನ್, ಸಂದೇಶ, ಕ್ಯಾಮೆರಾ, ಗ್ಯಾಲರಿ ಮತ್ತು ಸೆಟ್ಟಿಂಗ್ಸ್ ಚಿಹ್ನೆಗಳನ್ನು ಗುರುತಿಸುವುದು ಹೇಗೆ ಎಂದು ಕಲಿಯಿರಿ.',
    },
    whatYouWillLearn: {
      en: [
        'What an "app" (application) means in plain words.',
        'How pictures (icons) help you recognise each app quickly.',
        'How to open and close an app gently with one tap.',
      ],
      hi: [
        'आसान भाषा में "ऐप" का मतलब क्या होता है।',
        'चित्र (आइकन) देखकर सही ऐप कैसे पहचानें।',
        'एक हल्के स्पर्श से ऐप खोलना और बंद करना।',
      ],
      kn: [
        'ಸರಳ ಮಾತಿನಲ್ಲಿ "ಆ್ಯಪ್" ಎಂದರೇನು.',
        'ಚಿತ್ರಗಳನ್ನು (ಐಕಾನ್) ನೋಡಿ ಆ್ಯಪ್‌ಗಳನ್ನು ಹೇಗೆ ಗುರುತಿಸುವುದು.',
        'ಒಂದು ಬಾರಿ ಒತ್ತಿ ಆ್ಯಪ್ ತೆರೆಯುವುದು ಮತ್ತು ಮುಚ್ಚುವುದು.',
      ],
    },
    simpleExplanation: {
      en: 'An "app" is simply a helpful tool inside your phone—like a telephone, camera, photo album, or clock. Each app has its own colourful little picture called an "icon".',
      hi: '"ऐप" आपके फ़ोन के अंदर एक छोटा उपकरण है—जैसे टेलीफ़ोन, कैमरा, फ़ोटो एल्बम या घड़ी। हर ऐप की पहचान के लिए एक छोटा चित्र होता है जिसे "आइकन" कहते हैं।',
      kn: '"ಆ್ಯಪ್" ಎಂದರೆ ಫೋನ್ ಒಳಗಿರುವ ಒಂದು ಉಪಯುಕ್ತ ಸಾಧನ—ಫೋನ್, ಕ್ಯಾಮೆರಾ, ಫೋಟೋ ಆಲ್ಬಮ್ ಅಥವಾ ಗಡಿಯಾರದಂತೆ. ಪ್ರತಿಯೊಂದು ಆ್ಯಪ್‌ಗೂ ಒಂದು ಚಿತ್ರವಿರುತ್ತದೆ, ಅದೇ "ಐಕಾನ್".',
    },
    demoType: 'icons-apps',
    steps: [
      {
        id: 'ia-1',
        instruction: {
          en: 'Tap the green Telephone icon to see what it opens.',
          hi: 'हरे टेलीफ़ोन आइकन पर दबाकर देखें क्या खुलता है।',
          kn: 'ಹಸಿರು ಟೆಲಿಫೋನ್ ಐಕಾನ್ ಒತ್ತಿ ಏನು ತೆರೆಯುತ್ತದೆ ಎಂದು ನೋಡಿ.',
        },
        highlightTarget: 'icon-phone',
        actionLabel: { en: 'Tap Phone Icon', hi: 'फ़ोन आइकन दबाएँ', kn: 'ಫೋನ್ ಐಕಾನ್ ಒತ್ತಿ' },
        whatHappensNext: {
          en: 'That green handset icon always opens Phone Calls and Contacts.',
          hi: 'हरा फ़ोन चिह्न हमेशा कॉल करने और संपर्क देखने के लिए होता है।',
          kn: 'ಹಸಿರು ಫೋನ್ ಚಿಹ್ನೆ ಯಾವಾಗಲೂ ಕರೆ ಮಾಡಲು ಮತ್ತು ಸಂಪರ್ಕ ನೋಡಲು ಇರುತ್ತದೆ.',
        },
      },
      {
        id: 'ia-2',
        instruction: {
          en: 'Now tap the Camera icon to check the lens picture.',
          hi: 'अब कैमरा चित्र वाले आइकन को दबाएँ।',
          kn: 'ಈಗ ಕ್ಯಾಮೆರಾ ಚಿತ್ರವಿರುವ ಐಕಾನ್ ಒತ್ತಿರಿ.',
        },
        highlightTarget: 'icon-camera',
        actionLabel: { en: 'Tap Camera Icon', hi: 'कैमरा दबाएँ', kn: 'ಕ್ಯಾಮೆರಾ ಒತ್ತಿ' },
        whatHappensNext: {
          en: 'The Camera icon looks like a little camera so you can spot it immediately without reading tiny letters.',
          hi: 'कैमरे का चित्र असली कैमरे जैसा दिखता है ताकि आप उसे तुरंत पहचान सकें।',
          kn: 'ಕ್ಯಾಮೆರಾ ಐಕಾನ್ ಚಿಕ್ಕ ಕ್ಯಾಮೆರಾದಂತೆ ಕಾಣುತ್ತದೆ, ಹಾಗಾಗಿ ಸುಲಭವಾಗಿ ಗುರುತಿಸಬಹುದು.',
        },
      },
      {
        id: 'ia-3',
        instruction: {
          en: 'Now tap the Gear / Cogwheel icon labeled Settings.',
          hi: 'अब पहिये (चक्र) वाले Settings आइकन को दबाएँ।',
          kn: 'ಈಗ ಚಕ್ರದ (Gear) ಆಕಾರದ Settings ಐಕಾನ್ ಒತ್ತಿರಿ.',
        },
        highlightTarget: 'icon-settings',
        actionLabel: { en: 'Tap Settings Icon', hi: 'सेटिंग्स दबाएँ', kn: 'ಸೆಟ್ಟಿಂಗ್ಸ್ ಒತ್ತಿ' },
        whatHappensNext: {
          en: 'A gear wheel always means Settings—where you adjust brightness, sound, Wi-Fi, and text size.',
          hi: 'चक्र जैसा चित्र हमेशा सेटिंग्स का होता है—जहाँ आप आवाज़, चमक और वाई-फ़ाई बदलते हैं।',
          kn: 'ಚಕ್ರದ ಚಿಹ್ನೆ ಯಾವಾಗಲೂ ಸೆಟ್ಟಿಂಗ್ಸ್‌ಗೆ ಸಂಬಂಧಿಸಿದೆ—ಅಲ್ಲಿ ಶಬ್ದ, ಬೆಳಕು ಮತ್ತು ವೈ-ಫೈ ಬದಲಾಯಿಸಬಹುದು.',
        },
      },
    ],
    knowledgeCheck: {
      question: {
        en: 'Which picture icon usually represents your phone’s Settings?',
        hi: 'फ़ोन की सेटिंग्स (Settings) का आइकन आम तौर पर कैसा दिखता है?',
        kn: 'ಫೋನ್ ಸೆಟ್ಟಿಂಗ್ಸ್ (Settings) ಐಕಾನ್ ಸಾಮಾನ್ಯವಾಗಿ ಹೇಗೆ ಕಾಣಿಸುತ್ತದೆ?',
      },
      options: {
        en: ['A gear / cogwheel symbol', 'A teacup', 'An umbrella'],
        hi: ['एक पहिये / गियर जैसा निशान', 'एक चाय का कप', 'एक छाता'],
        kn: ['ಚಕ್ರದ (Gear) ಚಿಹ್ನೆ', 'ಒಂದು ಟೀ ಕಪ್', 'ಒಂದು ಕೊಡೆ'],
      },
      correctIndex: 0,
      explanation: {
        en: 'Across nearly all phones, a gear symbol opens Settings.',
        hi: 'लगभग सभी स्मार्टफ़ोन में गियर या पहिये जैसा निशान ही सेटिंग्स खोलता है।',
        kn: 'ಬಹುತೇಕ ಎಲ್ಲಾ ಫೋನ್‌ಗಳಲ್ಲಿ ಚಕ್ರದ ಚಿಹ್ನೆ ಸೆಟ್ಟಿಂಗ್ಸ್ ತೆರೆಯುತ್ತದೆ.',
      },
    },
  },
  {
    id: 'lesson-lock-unlock',
    order: 3,
    category: 'basics',
    title: {
      en: '3. Locking and Unlocking a Smartphone',
      hi: '3. स्मार्टफ़ोन लॉक और अनलॉक करना',
      kn: '3. ಸ್ಮಾರ್ಟ್‌ಫೋನ್ ಲಾಕ್ ಮತ್ತು ಅನ್‌ಲಾಕ್ ಮಾಡುವುದು',
    },
    summary: {
      en: 'Learn why locking saves battery and prevents accidental pocket calls, and how to unlock smoothly.',
      hi: 'जानें कि स्क्रीन लॉक बैटरी कैसे बचाता है और गलती से कॉल लगने से कैसे रोकता है।',
      kn: 'ಸ್ಕ್ರೀನ್ ಲಾಕ್ ಬ್ಯಾಟರಿ ಹೇಗೆ ಉಳಿಸುತ್ತದೆ ಮತ್ತು ಅಕಸ್ಮಾತ್ ಕರೆ ಹೋಗುವುದನ್ನು ಹೇಗೆ ತಡೆಯುತ್ತದೆ ಎಂದು ಕಲಿಯಿರಿ.',
    },
    whatYouWillLearn: {
      en: [
        'How the side Power/Lock button puts the screen to sleep.',
        'How to wake the screen and enter a simple 4-digit practice PIN.',
        'Why locking prevents accidental taps in your pocket or purse.',
      ],
      hi: [
        'साइड वाले पावर बटन से स्क्रीन को लॉक कैसे करते हैं।',
        'स्क्रीन जगाकर आसान 4 अंकों का अभ्यास पिन कैसे डालते हैं।',
        'लॉक करने से जेब या बैग में गलती से बटन दबना कैसे रुकता है।',
      ],
      kn: [
        'ಬದಿಯ ಪವರ್ ಬಟನ್‌ನಿಂದ ಪರದೆ ಲಾಕ್ ಮಾಡುವುದು ಹೇಗೆ.',
        'ಪರದೆಯನ್ನು ಎಚ್ಚರಗೊಳಿಸಿ 4 ಅಂಕಿಯ ಪಿನ್ ಹಾಕುವುದು ಹೇಗೆ.',
        'ಕಿಸೆ ಅಥವಾ ಬ್ಯಾಗ್‌ನಲ್ಲಿ ಅಕಸ್ಮಾತ್ ಟಚ್ ಆಗುವುದನ್ನು ತಡೆಯುವುದು.',
      ],
    },
    simpleExplanation: {
      en: 'Locking your phone screen is just like closing a notebook when you finish reading. Nothing inside is deleted—it simply rests safely until you wake it.',
      hi: 'स्क्रीन लॉक करना पढ़ने के बाद किताब बंद करने जैसा है। अंदर कुछ भी मिटता नहीं—बस फ़ोन सुरक्षित आराम करता है।',
      kn: 'ಪರದೆ ಲಾಕ್ ಮಾಡುವುದು ಓದಿದ ನಂತರ ಪುಸ್ತಕ ಮುಚ್ಚಿದಂತೆ. ಒಳಗೆ ಏನೂ ಅಳಿಸುವುದಿಲ್ಲ—ಅದು ಸುರಕ್ಷಿತವಾಗಿರುತ್ತದೆ.',
    },
    demoType: 'lock-unlock',
    steps: [
      {
        id: 'lu-1',
        instruction: {
          en: 'Tap the side Power/Lock button to lock the practice phone screen.',
          hi: 'स्क्रीन लॉक करने के लिए किनारे वाला Power/Lock बटन दबाएँ।',
          kn: 'ಪರದೆ ಲಾಕ್ ಮಾಡಲು ಬದಿಯ Power/Lock ಬಟನ್ ಒತ್ತಿರಿ.',
        },
        highlightTarget: 'power-btn',
        actionLabel: { en: 'Press Lock Button', hi: 'लॉक बटन दबाएँ', kn: 'ಲಾಕ್ ಬಟನ್ ಒತ್ತಿ' },
        whatHappensNext: {
          en: 'The screen goes dark cleanly to save battery and prevent accidental touches.',
          hi: 'बैटरी बचाने और गलती से दबने से रोकने के लिए स्क्रीन बंद हो गई।',
          kn: 'ಬ್ಯಾಟರಿ ಉಳಿಸಲು ಮತ್ತು ಅಕಸ್ಮಾತ್ ಸ್ಪರ್ಶ ತಡೆಯಲು ಪರದೆ ಆಫ್ ಆಗಿದೆ.',
        },
      },
      {
        id: 'lu-2',
        instruction: {
          en: 'Now tap the Power/Lock button again to wake the lock screen.',
          hi: 'अब स्क्रीन जगाने के लिए फिर से Power/Lock बटन दबाएँ।',
          kn: 'ಈಗ ಪರದೆಯನ್ನು ಎಚ್ಚರಗೊಳಿಸಲು ಮತ್ತೆ Power/Lock ಬಟನ್ ಒತ್ತಿರಿ.',
        },
        highlightTarget: 'power-btn',
        actionLabel: { en: 'Wake Screen', hi: 'स्क्रीन जगाएँ', kn: 'ಪರದೆ ಎಚ್ಚರಗೊಳಿಸಿ' },
        whatHappensNext: {
          en: 'You see the Lock Screen showing the large clock and a prompt to unlock.',
          hi: 'अब आपको लॉक स्क्रीन पर बड़ी घड़ी और अनलॉक करने का विकल्प दिखता है।',
          kn: 'ಈಗ ದೊಡ್ಡ ಗಡಿಯಾರ ಮತ್ತು ಅನ್‌ಲಾಕ್ ಮಾಡುವ ಪರದೆ ಕಾಣಿಸುತ್ತದೆ.',
        },
      },
      {
        id: 'lu-3',
        instruction: {
          en: 'Tap "Unlock Demo (PIN 1234)" on the screen to open your Home Screen.',
          hi: 'होम स्क्रीन खोलने के लिए स्क्रीन पर "Unlock Demo (PIN 1234)" दबाएँ।',
          kn: 'ಹೋಮ್ ಸ್ಕ್ರೀನ್ ತೆರೆಯಲು "Unlock Demo (PIN 1234)" ಒತ್ತಿರಿ.',
        },
        highlightTarget: 'unlock-pad',
        actionLabel: { en: 'Enter Demo PIN', hi: 'डेमो पिन डालें', kn: 'ಡೆಮೊ ಪಿನ್ ಹಾಕಿ' },
        whatHappensNext: {
          en: 'Unlocked! Your apps are right back where you left them.',
          hi: 'अनलॉक हो गया! आपके सभी ऐप ठीक वहीं मौजूद हैं।',
          kn: 'ಅನ್‌ಲಾಕ್ ಆಯಿತು! ನಿಮ್ಮ ಎಲ್ಲಾ ಆ್ಯಪ್‌ಗಳು ಅಲ್ಲೇ ಇವೆ.',
        },
      },
    ],
    knowledgeCheck: {
      question: {
        en: 'Does locking your phone screen delete your photos or contacts?',
        hi: 'क्या फ़ोन स्क्रीन लॉक करने से आपकी फ़ोटो या संपर्क मिट जाते हैं?',
        kn: 'ಫೋನ್ ಪರದೆ ಲಾಕ್ ಮಾಡುವುದರಿಂದ ನಿಮ್ಮ ಫೋಟೋಗಳು ಅಥವಾ ಸಂಪರ್ಕಗಳು ಅಳಿಸಿಹೋಗುತ್ತವೆಯೇ?',
      },
      options: {
        en: ['No, everything stays completely safe inside', 'Yes, every photo is erased', 'Only contacts are erased'],
        hi: ['नहीं, सब कुछ अंदर पूरी तरह सुरक्षित रहता है', 'हाँ, सभी फ़ोटो मिट जाती हैं', 'केवल संपर्क मिटते हैं'],
        kn: ['ಇಲ್ಲ, ಎಲ್ಲವೂ ಒಳಗೆ ಸಂಪೂರ್ಣ ಸುರಕ್ಷಿತವಾಗಿರುತ್ತದೆ', 'ಹೌದು, ಎಲ್ಲಾ ಫೋಟೋ ಅಳಿಸುತ್ತದೆ', 'ಸಂಪರ್ಕಗಳು ಮಾತ್ರ ಅಳಿಸುತ್ತವೆ'],
      },
      correctIndex: 0,
      explanation: {
        en: 'Locking only puts the screen to sleep and keeps strangers from opening your phone.',
        hi: 'लॉक करने से केवल स्क्रीन बंद होती है और अनजान लोग आपका फ़ोन नहीं खोल सकते।',
        kn: 'ಲಾಕ್ ಮಾಡುವುದರಿಂದ ಕೇವಲ ಪರದೆ ವಿಶ್ರಾಂತಿ ಪಡೆಯುತ್ತದೆ ಮತ್ತು ಅಪರಿಚಿತರು ಫೋನ್ ತೆರೆಯದಂತೆ ತಡೆಯುತ್ತದೆ.',
      },
    },
  },
  {
    id: 'lesson-volume',
    order: 4,
    category: 'controls',
    title: {
      en: '4. Increasing and Decreasing Volume',
      hi: '4. आवाज़ (Volume) कम और ज़्यादा करना',
      kn: '4. ಶಬ್ದ (Volume) ಹೆಚ್ಚು ಮತ್ತು ಕಡಿಮೆ ಮಾಡುವುದು',
    },
    summary: {
      en: 'Make ringtones, calls, and videos louder or softer anytime using the side buttons.',
      hi: 'फ़ोन के किनारे लगे बटनों से रिंगटोन, कॉल और वीडियो की आवाज़ कभी भी कम या तेज़ करें।',
      kn: 'ಫೋನ್ ಬದಿಯ ಬಟನ್‌ಗಳಿಂದ ರಿಂಗ್‌ಟೋನ್, ಕರೆ ಮತ್ತು ವೀಡಿಯೊ ಶಬ್ದವನ್ನು ಬದಲಾಯಿಸಿ.',
    },
    whatYouWillLearn: {
      en: [
        'Where the Volume Up (+) and Volume Down (-) buttons sit on most phones.',
        'How to see the volume bar appear on screen.',
        'How to keep ringtones comfortably loud so you do not miss family calls.',
      ],
      hi: [
        'अधिकतर फ़ोन में Volume (+) और Volume (-) बटन कहाँ होते हैं।',
        'स्क्रीन पर आवाज़ का स्तर कैसे दिखाई देता है।',
        'रिंगटोन को सही स्तर पर कैसे रखें ताकि कॉल न छूटे।',
      ],
      kn: [
        'ಹೆಚ್ಚಿನ ಫೋನ್‌ಗಳಲ್ಲಿ Volume (+) ಮತ್ತು (-) ಬಟನ್‌ಗಳು ಎಲ್ಲಿರುತ್ತವೆ.',
        'ಪರದೆಯ ಮೇಲೆ ಶಬ್ದದ ಮಟ್ಟ ಹೇಗೆ ಕಾಣಿಸುತ್ತದೆ.',
        'ಕರೆಗಳು ತಪ್ಪಿಹೋಗದಂತೆ ರಿಂಗ್‌ಟೋನ್ ಶಬ್ದವನ್ನು ಹೇಗೆ ಇಟ್ಟುಕೊಳ್ಳುವುದು.',
      ],
    },
    simpleExplanation: {
      en: 'On the side edge of your phone there is a long button (or two small buttons). Pressing the upper half makes sound louder; pressing the lower half makes sound quieter.',
      hi: 'फ़ोन के किनारे एक लंबा बटन (या दो छोटे बटन) होता है। ऊपर वाला हिस्सा दबाने से आवाज़ बढ़ती है और नीचे वाला दबाने से कम होती है।',
      kn: 'ನಿಮ್ಮ ಫೋನ್ ಬದಿಯಲ್ಲಿರುವ ಮೇಲಿನ ಬಟನ್ ಒತ್ತಿದರೆ ಶಬ್ದ ಹೆಚ್ಚಾಗುತ್ತದೆ, ಕೆಳಗಿನ ಬಟನ್ ಒತ್ತಿದರೆ ಶಬ್ದ ಕಡಿಮೆಯಾಗುತ್ತದೆ.',
    },
    demoType: 'volume',
    steps: [
      {
        id: 'vol-1',
        instruction: {
          en: 'Tap the "Vol +" button on the right edge of the practice phone.',
          hi: 'आवाज़ बढ़ाने के लिए दाईं ओर "Vol +" बटन दबाएँ।',
          kn: 'ಶಬ್ದ ಹೆಚ್ಚಿಸಲು ಬಲಭಾಗದ "Vol +" ಬಟನ್ ಒತ್ತಿರಿ.',
        },
        highlightTarget: 'vol-up',
        actionLabel: { en: 'Increase Volume (+)', hi: 'आवाज़ बढ़ाएँ (+)', kn: 'ಶಬ್ದ ಹೆಚ್ಚಿಸಿ (+)' },
        whatHappensNext: {
          en: 'Notice the Volume bar moves up! This makes videos, voice notes, and ringtones easier to hear.',
          hi: 'देखिए आवाज़ की पट्टी ऊपर बढ़ गई! अब कॉल और वीडियो साफ़ सुनाई देंगे।',
          kn: 'ನೋಡಿ, ಶಬ್ದದ ಮಟ್ಟ ಮೇಲೇರಿದೆ! ಈಗ ಧ್ವನಿಗಳು ಸ್ಪಷ್ಟವಾಗಿ ಕೇಳಿಸುತ್ತವೆ.',
        },
      },
      {
        id: 'vol-2',
        instruction: {
          en: 'Now tap the "Vol -" button to make it softer.',
          hi: 'अब आवाज़ कम करने के लिए "Vol -" बटन दबाएँ।',
          kn: 'ಈಗ ಶಬ್ದ ಕಡಿಮೆ ಮಾಡಲು "Vol -" ಬಟನ್ ಒತ್ತಿರಿ.',
        },
        highlightTarget: 'vol-down',
        actionLabel: { en: 'Decrease Volume (-)', hi: 'आवाज़ कम करें (-)', kn: 'ಶಬ್ದ ಕಡಿಮೆ ಮಾಡಿ (-)' },
        whatHappensNext: {
          en: 'The Volume bar lowers smoothly—useful in quiet places or at night.',
          hi: 'आवाज़ की पट्टी नीचे आ गई—यह रात में या शांत जगह पर बहुत काम आता है।',
          kn: 'ಶಬ್ದದ ಮಟ್ಟ ಕಡಿಮೆಯಾಗಿದೆ—ರಾತ್ರಿ ಅಥವಾ ಶಾಂತ ಸ್ಥಳಗಳಲ್ಲಿ ಇದು ಉಪಯುಕ್ತ.',
        },
      },
    ],
    knowledgeCheck: {
      question: {
        en: 'If a family voice message sounds too quiet, what should you press?',
        hi: 'यदि परिवार का आवाज़ संदेश बहुत धीमा सुनाई दे, तो आपको क्या दबाना चाहिए?',
        kn: 'ಕುಟುಂಬದವರ ಧ್ವನಿ ಸಂದೇಶ ತುಂಬಾ ನಿಧಾನವಾಗಿ ಕೇಳಿಸುತ್ತಿದ್ದರೆ ಏನು ಒತ್ತಬೇಕು?',
      },
      options: {
        en: ['The Volume Up (+) side button', 'The Power button 5 times', 'Airplane Mode'],
        hi: ['किनारे का Volume Up (+) बटन', 'पावर बटन 5 बार', 'एयरप्लेन मोड'],
        kn: ['ಬದಿಯ Volume Up (+) ಬಟನ್', 'ಪವರ್ ಬಟನ್ 5 ಬಾರಿ', 'ಏರ್‌ಪ್ಲೇನ್ ಮೋಡ್'],
      },
      correctIndex: 0,
      explanation: {
        en: 'Pressing Volume Up (+) raises the speaker sound right away.',
        hi: 'Volume Up (+) दबाने से आवाज़ तुरंत तेज़ हो जाती है।',
        kn: 'Volume Up (+) ಒತ್ತುವುದರಿಂದ ತಕ್ಷಣ ಶಬ್ದ ಹೆಚ್ಚಾಗುತ್ತದೆ.',
      },
    },
  },
  {
    id: 'lesson-brightness',
    order: 5,
    category: 'controls',
    title: {
      en: '5. Adjusting Screen Brightness',
      hi: '5. स्क्रीन की चमक (Brightness) कम-ज़्यादा करना',
      kn: '5. ಪರದೆಯ ಬೆಳಕು (Brightness) ಹೊಂದಿಸುವುದು',
    },
    summary: {
      en: 'Make your screen brighter outdoors in sunlight and softer indoors so your eyes feel relaxed.',
      hi: 'बाहर धूप में स्क्रीन की चमक बढ़ाएँ और घर में रात को आँखों के आराम के लिए चमक कम करें।',
      kn: 'ಹೊರಗೆ ಬಿಸಿಲಿನಲ್ಲಿ ಪರದೆ ಪ್ರಕಾಶಮಾನವಾಗಿಸಿ ಮತ್ತು ಮನೆಯಲ್ಲಿ ಕಣ್ಣುಗಳಿಗೆ ಹಿತವಾಗುವಂತೆ ಬೆಳಕು ಕಡಿಮೆ ಮಾಡಿ.',
    },
    whatYouWillLearn: {
      en: [
        'Where the sun-shaped Brightness slider lives.',
        'How higher brightness helps outdoors and medium brightness saves battery indoors.',
      ],
      hi: [
        'सूरज के निशान वाला चमक (Brightness) स्लाइडर कहाँ होता है।',
        'बाहर तेज़ चमक और घर में मध्यम चमक कैसे मदद करती है।',
      ],
      kn: [
        'ಸೂರ್ಯನ ಚಿತ್ರವಿರುವ ಬೆಳಕಿನ ಸ್ಲೈಡರ್ ಎಲ್ಲಿರುತ್ತದೆ.',
        'ಹೊರಗೆ ಹೆಚ್ಚು ಬೆಳಕು ಮತ್ತು ಒಳಗೆ ಮಧ್ಯಮ ಬೆಳಕು ಹೇಗೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ.',
      ],
    },
    simpleExplanation: {
      en: 'Screen brightness is like a lamp dimmer. Turning it up lets you read clearly in bright daylight; turning it down at night keeps your eyes comfortable.',
      hi: 'स्क्रीन की चमक कमरे की रोशनी कम-ज़्यादा करने जैसी है। दिन की रोशनी में इसे बढ़ाएँ और रात को आँखों के आराम के लिए हल्का कर लें।',
      kn: 'ಪರದೆಯ ಬೆಳಕು ದೀಪವನ್ನು ಹೆಚ್ಚು ಕಡಿಮೆ ಮಾಡಿದಂತೆ. ಹಗಲಿನಲ್ಲಿ ಹೆಚ್ಚು ಮಾಡಿ ಮತ್ತು ರಾತ್ರಿ ಕಣ್ಣುಗಳಿಗೆ ಆರಾಮದಾಯಕವಾಗುವಂತೆ ಕಡಿಮೆ ಮಾಡಿ.',
    },
    demoType: 'brightness',
    steps: [
      {
        id: 'br-1',
        instruction: {
          en: 'Tap the "Brighter (Sun +)" button on the Brightness slider inside Settings.',
          hi: 'चमक बढ़ाने के लिए सूरज वाले "Brighter +" बटन को दबाएँ।',
          kn: 'ಬೆಳಕು ಹೆಚ್ಚಿಸಲು ಸೂರ್ಯನ ಚಿಹ್ನೆಯ "Brighter +" ಬಟನ್ ಒತ್ತಿರಿ.',
        },
        highlightTarget: 'brightness-up',
        actionLabel: { en: 'Increase Brightness', hi: 'चमक बढ़ाएँ', kn: 'ಬೆಳಕು ಹೆಚ್ಚಿಸಿ' },
        whatHappensNext: {
          en: 'The practice screen becomes crisp and bright—great for reading outside!',
          hi: 'स्क्रीन साफ़ और चमकदार हो गई—बाहर धूप में पढ़ने के लिए बढ़िया!',
          kn: 'ಪರದೆ ಸ್ಪಷ್ಟ ಮತ್ತು ಪ್ರಕಾಶಮಾನವಾಗಿದೆ—ಹೊರಗೆ ಓದಲು ಉತ್ತಮ!',
        },
      },
      {
        id: 'br-2',
        instruction: {
          en: 'Now tap "Softer -" to dim the light gently for evening reading.',
          hi: 'अब शाम के समय आरामदायक रोशनी के लिए "Softer -" दबाएँ।',
          kn: 'ಈಗ ಸಂಜೆ ಸಮಯದಲ್ಲಿ ಕಣ್ಣುಗಳಿಗೆ ಹಿತವಾಗಲು "Softer -" ಒತ್ತಿರಿ.',
        },
        highlightTarget: 'brightness-down',
        actionLabel: { en: 'Gentle Brightness', hi: 'हल्की चमक करें', kn: 'ಬೆಳಕು ಕಡಿಮೆ ಮಾಡಿ' },
        whatHappensNext: {
          en: 'The screen softens comfortably and also helps your battery last longer.',
          hi: 'स्क्रीन की चमक आरामदायक हो गई और इससे बैटरी भी ज़्यादा चलती है।',
          kn: 'ಪರದೆಯ ಬೆಳಕು ಮೃದುವಾಗಿದೆ ಮತ್ತು ಇದು ಬ್ಯಾಟರಿ ಉಳಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.',
        },
      },
    ],
    knowledgeCheck: {
      question: {
        en: 'When you step outside into bright afternoon sunlight and the screen looks very dark, what helps?',
        hi: 'दोपहर की तेज़ धूप में बाहर जाने पर यदि स्क्रीन बहुत काली दिखे, तो क्या मदद करेगा?',
        kn: 'ಹೊರಗೆ ಬಿಸಿಲಿನಲ್ಲಿ ಪರದೆ ಕಪ್ಪಾಗಿ ಕಂಡರೆ ಏನು ಸಹಾಯ ಮಾಡುತ್ತದೆ?',
      },
      options: {
        en: ['Increase the Brightness slider', 'Turn off Wi-Fi', 'Delete old messages'],
        hi: ['चमक (Brightness) बढ़ाना', 'वाई-फ़ाई बंद करना', 'पुराने संदेश मिटाना'],
        kn: ['ಬೆಳಕು (Brightness) ಹೆಚ್ಚಿಸುವುದು', 'ವೈ-ಫೈ ಆಫ್ ಮಾಡುವುದು', 'ಹಳೆಯ ಸಂದೇಶ ಅಳಿಸುವುದು'],
      },
      correctIndex: 0,
      explanation: {
        en: 'Sliding Brightness up makes text readable even outdoors.',
        hi: 'चमक बढ़ाने से बाहर धूप में भी अक्षर साफ़ दिखाई देते हैं।',
        kn: 'ಬೆಳಕು ಹೆಚ್ಚಿಸುವುದರಿಂದ ಹೊರಗೆ ಬಿಸಿಲಿನಲ್ಲೂ ಅಕ್ಷರಗಳು ಸ್ಪಷ್ಟವಾಗಿ ಕಾಣಿಸುತ್ತವೆ.',
      },
    },
  },
  {
    id: 'lesson-wifi',
    order: 6,
    category: 'connectivity',
    title: {
      en: '6. Connecting to Wi-Fi',
      hi: '6. वाई-फ़ाई (Wi-Fi) से जुड़ना',
      kn: '6. ವೈ-ಫೈ (Wi-Fi) ಗೆ ಸಂಪರ್ಕಿಸುವುದು',
    },
    summary: {
      en: 'Connect to your home Wi-Fi safely so you can watch videos and make WhatsApp calls without using mobile data.',
      hi: 'घर के वाई-फ़ाई से सुरक्षित जुड़ना सीखें ताकि बिना मोबाइल डेटा खर्च किए कॉल और वीडियो चलें।',
      kn: 'ಮೊಬೈಲ್ ಡೇಟಾ ಖರ್ಚಿಲ್ಲದೆ ವೀಡಿಯೊ ಮತ್ತು ವಾಟ್ಸಾಪ್ ಕರೆ ಮಾಡಲು ಮನೆಯ ವೈ-ಫೈಗೆ ಸುರಕ್ಷಿತವಾಗಿ ಸಂಪರ್ಕಿಸಿ.',
    },
    whatYouWillLearn: {
      en: [
        'How to turn the Wi-Fi switch ON.',
        'How to pick your own home Wi-Fi network (with a lock icon).',
        'Why unknown free public Wi-Fi is best avoided for banking.',
      ],
      hi: [
        'वाई-फ़ाई स्विच कैसे चालू करें।',
        'ताले के निशान वाला अपने घर का वाई-फ़ाई कैसे चुनें।',
        'बैंकिंग कामों के लिए अनजान मुफ्त वाई-फ़ाई से क्यों बचें।',
      ],
      kn: [
        'ವೈ-ಫೈ ಸ್ವಿಚ್ ಅನ್ನು ಹೇಗೆ ಆನ್ ಮಾಡುವುದು.',
        'ಬೀಗದ ಚಿಹ್ನೆಯಿರುವ ನಿಮ್ಮ ಮನೆಯ ವೈ-ಫೈ ಅನ್ನು ಹೇಗೆ ಆರಿಸುವುದು.',
        'ಬ್ಯಾಂಕಿಂಗ್ ಕೆಲಸಗಳಿಗೆ ಅಪರಿಚಿತ ಉಚಿತ ವೈ-ಫೈ ಏಕೆ ಬಳಸಬಾರದು.',
      ],
    },
    simpleExplanation: {
      en: 'Wi-Fi is the wireless internet inside your home or a relative’s house. Once connected once with its password, your phone remembers it whenever you visit.',
      hi: 'वाई-फ़ाई आपके घर में लगा बिना तार वाला इंटरनेट है। एक बार पासवर्ड डालकर जुड़ने के बाद आपका फ़ोन उसे याद रखता है।',
      kn: 'ವೈ-ಫೈ ನಿಮ್ಮ ಮನೆಯೊಳಗಿನ ವೈರ್‌ಲೆಸ್ ಇಂಟರ್ನೆಟ್ ಆಗಿದೆ. ಒಮ್ಮೆ ಪಾಸ್‌ವರ್ಡ್ ಹಾಕಿ ಸಂಪರ್ಕಿಸಿದರೆ ಫೋನ್ ಅದನ್ನು ನೆನಪಿಟ್ಟುಕೊಳ್ಳುತ್ತದೆ.',
    },
    demoType: 'wifi',
    steps: [
      {
        id: 'wf-1',
        instruction: {
          en: 'Tap the Wi-Fi toggle switch to turn Wi-Fi ON.',
          hi: 'वाई-फ़ाई चालू करने के लिए Wi-Fi स्विच को दबाएँ।',
          kn: 'ವೈ-ಫೈ ಆನ್ ಮಾಡಲು Wi-Fi ಸ್ವಿಚ್ ಒತ್ತಿರಿ.',
        },
        highlightTarget: 'wifi-toggle',
        actionLabel: { en: 'Turn Wi-Fi ON', hi: 'वाई-फ़ाई चालू करें', kn: 'ವೈ-ಫೈ ಆನ್ ಮಾಡಿ' },
        whatHappensNext: {
          en: 'Nearby wireless networks appear! Notice "Home_Fiber_Demo" has a padlock icon showing it is protected.',
          hi: 'आस-पास के नेटवर्क दिखने लगे! ध्यान दें कि "Home_Fiber_Demo" पर ताले का निशान है, यानी वह सुरक्षित है।',
          kn: 'ಹತ್ತಿರದ ನೆಟ್‌ವರ್ಕ್‌ಗಳು ಕಾಣಿಸುತ್ತವೆ! "Home_Fiber_Demo" ಮೇಲೆ ಬೀಗದ ಚಿಹ್ನೆ ಇದೆ, ಅದು ಸುರಕ್ಷಿತ.',
        },
      },
      {
        id: 'wf-2',
        instruction: {
          en: 'Tap "Home_Fiber_Demo" (not the unsecured public network) to connect.',
          hi: 'जुड़ने के लिए खुले सार्वजनिक नेटवर्क के बजाय "Home_Fiber_Demo" पर दबाएँ।',
          kn: 'ಸಂಪರ್ಕಿಸಲು ತೆರೆದ ಸಾರ್ವಜನಿಕ ನೆಟ್‌ವರ್ಕ್ ಬದಲು "Home_Fiber_Demo" ಒತ್ತಿರಿ.',
        },
        highlightTarget: 'wifi-home',
        actionLabel: { en: 'Connect to Home Wi-Fi', hi: 'होम वाई-फ़ाई चुनें', kn: 'ಹೋಮ್ ವೈ-ಫೈ ಆರಿಸಿ' },
        whatHappensNext: {
          en: 'Connected! You see the fan-shaped Wi-Fi icon in the top bar.',
          hi: 'जुड़ गया! अब ऊपर पट्टी में वाई-फ़ाई का निशान दिख रहा है।',
          kn: 'ಸಂಪರ್ಕಗೊಂಡಿದೆ! ಈಗ ಮೇಲಿನ ಪಟ್ಟಿಯಲ್ಲಿ ವೈ-ಫೈ ಚಿಹ್ನೆ ಕಾಣಿಸುತ್ತದೆ.',
        },
      },
    ],
    knowledgeCheck: {
      question: {
        en: 'Which Wi-Fi network is safest when paying bills or checking your bank?',
        hi: 'बिल भरते या बैंक देखते समय कौन-सा वाई-फ़ाई सबसे सुरक्षित होता है?',
        kn: 'ಬಿಲ್ ಪಾವತಿಸುವಾಗ ಅಥವಾ ಬ್ಯಾಂಕ್ ನೋಡುವಾಗ ಯಾವ ವೈ-ಫೈ ಹೆಚ್ಚು ಸುರಕ್ಷಿತ?',
      },
      options: {
        en: [
          'Your own password-protected Home Wi-Fi',
          'A random "Free_Open_NoPassword" signal outside',
          'Any network without a lock',
        ],
        hi: [
          'आपका अपना पासवर्ड से सुरक्षित होम वाई-फ़ाई',
          'बाहर का कोई बिना पासवर्ड वाला खुला नेटवर्क',
          'बिना ताले वाला कोई भी नेटवर्क',
        ],
        kn: [
          'ಪಾಸ್‌ವರ್ಡ್ ಇರುವ ನಿಮ್ಮ ಮನೆಯ ವೈ-ಫೈ',
          'ಹೊರಗಿನ ಪಾಸ್‌ವರ್ಡ್ ಇಲ್ಲದ ಉಚಿತ ನೆಟ್‌ವರ್ಕ್',
          'ಬೀಗವಿಲ್ಲದ ಯಾವುದೇ ನೆಟ್‌ವರ್ಕ್',
        ],
      },
      correctIndex: 0,
      explanation: {
        en: 'Password-protected home Wi-Fi keeps your private information much safer.',
        hi: 'पासवर्ड वाला घर का वाई-फ़ाई आपकी निजी जानकारी को अधिक सुरक्षित रखता है।',
        kn: 'ಪಾಸ್‌ವರ್ಡ್ ಇರುವ ಮನೆಯ ವೈ-ಫೈ ನಿಮ್ಮ ಖಾಸಗಿ ಮಾಹಿತಿಯನ್ನು ಸುರಕ್ಷಿತವಾಗಿಡುತ್ತದೆ.',
      },
    },
  },
  {
    id: 'lesson-mobile-data',
    order: 7,
    category: 'connectivity',
    title: {
      en: '7. Understanding Mobile Data',
      hi: '7. मोबाइल डेटा (Mobile Data) को समझना',
      kn: '7. ಮೊಬೈಲ್ ಡೇಟಾ (Mobile Data) ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವುದು',
    },
    summary: {
      en: 'Understand how your SIM card gives you internet outside your home when there is no Wi-Fi.',
      hi: 'जानें कि घर से बाहर वाई-फ़ाई न होने पर आपका सिम कार्ड इंटरनेट कैसे देता है।',
      kn: 'ಮನೆಯಿಂದ ಹೊರಗೆ ವೈ-ಫೈ ಇಲ್ಲದಿದ್ದಾಗ ನಿಮ್ಮ ಸಿಮ್ ಕಾರ್ಡ್ ಇಂಟರ್ನೆಟ್ ಹೇಗೆ ನೀಡುತ್ತದೆ ಎಂದು ತಿಳಿಯಿರಿ.',
    },
    whatYouWillLearn: {
      en: [
        'The difference between Home Wi-Fi and Mobile Data (4G/5G).',
        'How to turn Mobile Data ON or OFF cleanly.',
        'When Mobile Data is especially useful (travel, shops, UPI outdoors).',
      ],
      hi: [
        'होम वाई-फ़ाई और मोबाइल डेटा (4G/5G) में क्या अंतर है।',
        'मोबाइल डेटा को चालू या बंद कैसे करते हैं।',
        'बाहर यात्रा या दुकान पर मोबाइल डेटा कब काम आता है।',
      ],
      kn: [
        'ಹೋಮ್ ವೈ-ಫೈ ಮತ್ತು ಮೊಬೈಲ್ ಡೇಟಾ (4G/5G) ನಡುವಿನ ವ್ಯತ್ಯಾಸ.',
        'ಮೊಬೈಲ್ ಡೇಟಾ ಆನ್ ಅಥವಾ ಆಫ್ ಮಾಡುವುದು ಹೇಗೆ.',
        'ಹೊರಗೆ ಪ್ರಯಾಣದಲ್ಲಿ ಅಥವಾ ಅಂಗಡಿಗಳಲ್ಲಿ ಮೊಬೈಲ್ ಡೇಟಾ ಹೇಗೆ ಉಪಯುಕ್ತ.',
      ],
    },
    simpleExplanation: {
      en: 'Wi-Fi works inside your home. Mobile Data comes directly from your SIM recharge plan so you still have WhatsApp, Maps, and safe payments while walking outside or visiting a clinic.',
      hi: 'वाई-फ़ाई घर के अंदर काम करता है, जबकि मोबाइल डेटा आपके सिम कार्ड के रिचार्ज से चलता है ताकि बाहर निकलने पर भी आपका इंटरनेट चलता रहे।',
      kn: 'ವೈ-ಫೈ ಮನೆಯೊಳಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ. ಮೊಬೈಲ್ ಡೇಟಾ ನಿಮ್ಮ ಸಿಮ್ ರೀಚಾರ್ಜ್‌ನಿಂದ ಬರುತ್ತದೆ, ಆದ್ದರಿಂದ ಹೊರಗೆ ಹೋದಾಗಲೂ ಇಂಟರ್ನೆಟ್ ಸಿಗುತ್ತದೆ.',
    },
    demoType: 'mobile-data',
    steps: [
      {
        id: 'md-1',
        instruction: {
          en: 'Tap the "Mobile Data (Up/Down Arrows)" switch to turn Mobile Data ON.',
          hi: 'मोबाइल डेटा चालू करने के लिए दो तीर वाले "Mobile Data" स्विच को दबाएँ।',
          kn: 'ಮೊಬೈಲ್ ಡೇಟಾ ಆನ್ ಮಾಡಲು "Mobile Data" ಸ್ವಿಚ್ ಒತ್ತಿರಿ.',
        },
        highlightTarget: 'data-toggle',
        actionLabel: { en: 'Turn Mobile Data ON', hi: 'मोबाइल डेटा चालू करें', kn: 'ಮೊಬೈಲ್ ಡೇಟಾ ಆನ್ ಮಾಡಿ' },
        whatHappensNext: {
          en: 'Notice "4G / 5G" appears at the top! You can now browse or message even outside your home.',
          hi: 'ऊपर "4G / 5G" दिखने लगा! अब आप घर के बाहर भी आसानी से संदेश भेज सकते हैं।',
          kn: 'ಮೇಲ್ಭಾಗದಲ್ಲಿ "4G / 5G" ಕಾಣಿಸುತ್ತದೆ! ಈಗ ಮನೆಯ ಹೊರಗೂ ನೀವು ಸಂದೇಶ ಕಳುಹಿಸಬಹುದು.',
        },
      },
      {
        id: 'md-2',
        instruction: {
          en: 'Tap the switch again if you want to save your daily data limit while at home.',
          hi: 'यदि घर पर अपना डेटा बचाना हो, तो इसे फिर दबाकर बंद करके देखें।',
          kn: 'ಮನೆಯಲ್ಲಿರುವಾಗ ಡೇಟಾ ಉಳಿಸಲು ಸ್ವಿಚ್ ಅನ್ನು ಮತ್ತೊಮ್ಮೆ ಒತ್ತಿ ನೋಡಿ.',
        },
        highlightTarget: 'data-toggle',
        actionLabel: { en: 'Toggle Data Switch', hi: 'डेटा स्विच बदलें', kn: 'ಡೇಟಾ ಸ್ವಿಚ್ ಬದಲಿಸಿ' },
        whatHappensNext: {
          en: 'Easy! Notice that turning Mobile Data off does NOT stop normal phone calls or SMS.',
          hi: 'कितना आसान है! ध्यान रहे, मोबाइल डेटा बंद करने से सामान्य फ़ोन कॉल और SMS बंद नहीं होते।',
          kn: 'ತುಂಬಾ ಸುಲಭ! ಮೊಬೈಲ್ ಡೇಟಾ ಆಫ್ ಮಾಡಿದರೂ ಸಾಮಾನ್ಯ ಫೋನ್ ಕರೆಗಳು ಮತ್ತು SMS ನಿಲ್ಲುವುದಿಲ್ಲ.',
        },
      },
    ],
    knowledgeCheck: {
      question: {
        en: 'If you turn OFF Mobile Data, can your family still call you on your normal phone number?',
        hi: 'यदि आप मोबाइल डेटा बंद कर दें, तो क्या परिवार वाले आपको सामान्य फ़ोन नंबर पर कॉल कर सकते हैं?',
        kn: 'ನೀವು ಮೊಬೈಲ್ ಡೇಟಾ ಆಫ್ ಮಾಡಿದರೆ, ಕುಟುಂಬದವರು ನಿಮ್ಮ ಸಾಮಾನ್ಯ ಫೋನ್ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಬಹುದೇ?',
      },
      options: {
        en: [
          'Yes! Normal voice calls and SMS still work fine',
          'No, the phone stops ringing forever',
          'Yes, only at midnight',
        ],
        hi: [
          'हाँ! सामान्य फ़ोन कॉल और SMS बिल्कुल ठीक काम करते हैं',
          'नहीं, फ़ोन हमेशा के लिए बंद हो जाता है',
          'केवल रात को काम करता है',
        ],
        kn: [
          'ಹೌದು! ಸಾಮಾನ್ಯ ಫೋನ್ ಕರೆಗಳು ಮತ್ತು SMS ಎಂದಿನಂತೆ ಕೆಲಸ ಮಾಡುತ್ತವೆ',
          'ಇಲ್ಲ, ಫೋನ್ ರಿಂಗ್ ಆಗುವುದೇ ನಿಲ್ಲುತ್ತದೆ',
          'ಕೇವಲ ರಾತ್ರಿ ಮಾತ್ರ ಕೆಲಸ ಮಾಡುತ್ತದೆ',
        ],
      },
      correctIndex: 0,
      explanation: {
        en: 'Mobile Data is only for internet apps—regular calls work on the mobile network signal.',
        hi: 'मोबाइल डेटा केवल इंटरनेट वाले ऐप्स के लिए होता है—सामान्य कॉल मोबाइल सिग्नल से चलती हैं।',
        kn: 'ಮೊಬೈಲ್ ಡೇಟಾ ಕೇವಲ ಇಂಟರ್ನೆಟ್ ಆ್ಯಪ್‌ಗಳಿಗೆ ಮಾತ್ರ—ಸಾಮಾನ್ಯ ಕರೆಗಳು ನೆಟ್‌ವರ್ಕ್ ಸಿಗ್ನಲ್‌ನಿಂದ ನಡೆಯುತ್ತವೆ.',
      },
    },
  },
  {
    id: 'lesson-calls',
    order: 8,
    category: 'communication',
    title: {
      en: '8. Making and Receiving Calls',
      hi: '8. फ़ोन कॉल करना और उठाना',
      kn: '8. ಫೋನ್ ಕರೆ ಮಾಡುವುದು ಮತ್ತು ಸ್ವೀಕರಿಸುವುದು',
    },
    summary: {
      en: 'Answer incoming calls calmly, switch on Speaker when helpful, dial a number, and hang up properly.',
      hi: 'आने वाली कॉल आराम से उठाएँ, ज़रूरत हो तो स्पीकर चालू करें, नंबर डायल करें और सही तरीके से कॉल काटें।',
      kn: 'ಒಳಬರುವ ಕರೆಗಳನ್ನು ಶಾಂತವಾಗಿ ಸ್ವೀಕರಿಸಿ, ಬೇಕಾದರೆ ಸ್ಪೀಕರ್ ಆನ್ ಮಾಡಿ, ಸಂಖ್ಯೆ ಡಯಲ್ ಮಾಡಿ ಮತ್ತು ಕರೆ ಮುಗಿಸಿ.',
    },
    whatYouWillLearn: {
      en: [
        'Green button = Answer or Call; Red button = Decline or Hang Up.',
        'How to turn on the Speaker button if holding the phone hurts your arm.',
        'How to end a call cleanly when finished.',
      ],
      hi: [
        'हरा बटन = बात करना; लाल बटन = कॉल काटना।',
        'कान पर लगाए बिना सुनने के लिए Speaker बटन कैसे दबाएँ।',
        'बात पूरी होने पर कॉल को सही से कैसे काटें।',
      ],
      kn: [
        'ಹಸಿರು ಬಟನ್ = ಕರೆ ಸ್ವೀಕರಿಸಿ/ಮಾಡಿ; ಕೆಂಪು ಬಟನ್ = ಕರೆ ಕಟ್ ಮಾಡಿ.',
        'ಕಿವಿಗೆ ಹಿಡಿಯದೆ ಕೇಳಲು Speaker ಬಟನ್ ಬಳಸುವುದು ಹೇಗೆ.',
        'ಮಾತು ಮುಗಿದ ನಂತರ ಕರೆಯನ್ನು ಸರಿಯಾಗಿ ಮುಗಿಸುವುದು.',
      ],
    },
    simpleExplanation: {
      en: 'Remember the two friendly colours: GREEN always starts or answers a call, and RED always stops or hangs up a call.',
      hi: 'बस दो आसान रंग याद रखें: हरा (Green) रंग कॉल उठाने या लगाने के लिए है, और लाल (Red) रंग कॉल बंद करने के लिए है।',
      kn: 'ಎರಡು ಸುಲಭ ಬಣ್ಣಗಳನ್ನು ನೆನಪಿಡಿ: ಹಸಿರು ಬಣ್ಣ ಕರೆ ಸ್ವೀಕರಿಸಲು ಅಥವಾ ಮಾಡಲು, ಮತ್ತು ಕೆಂಪು ಬಣ್ಣ ಕರೆ ಕಟ್ ಮಾಡಲು.',
    },
    demoType: 'calls',
    steps: [
      {
        id: 'cl-1',
        instruction: {
          en: 'Your practice phone is ringing ("Meera — Daughter")! Tap the green Answer button.',
          hi: 'अभ्यास फ़ोन की घंटी बज रही है ("मीरा — बेटी")! हरा Answer बटन दबाएँ।',
          kn: 'ಅಭ್ಯಾಸ ಫೋನ್ ರಿಂಗ್ ಆಗುತ್ತಿದೆ ("ಮೀರಾ — ಮಗಳು")! ಹಸಿರು Answer ಬಟನ್ ಒತ್ತಿರಿ.',
        },
        highlightTarget: 'call-answer',
        actionLabel: { en: 'Answer Call (Green)', hi: 'कॉल उठाएँ (हरा)', kn: 'ಕರೆ ಸ್ವೀಕರಿಸಿ (ಹಸಿರು)' },
        whatHappensNext: {
          en: 'The call connects! You can now hear Meera clearly.',
          hi: 'कॉल जुड़ गई! अब आप मीरा से आराम से बात कर सकते हैं।',
          kn: 'ಕರೆ ಸಂಪರ್ಕಗೊಂಡಿದೆ! ಈಗ ನೀವು ಮೀರಾ ಜೊತೆ ಮಾತನಾಡಬಹುದು.',
        },
      },
      {
        id: 'cl-2',
        instruction: {
          en: 'Tap the Speaker button to listen comfortably without holding the phone to your ear.',
          hi: 'बिना कान पर लगाए सुनने के लिए Speaker बटन दबाकर देखें।',
          kn: 'ಕಿವಿಗೆ ಹಿಡಿಯದೆ ಜೋರಾಗಿ ಕೇಳಲು Speaker ಬಟನ್ ಒತ್ತಿ ನೋಡಿ.',
        },
        highlightTarget: 'call-speaker',
        actionLabel: { en: 'Turn On Speaker', hi: 'स्पीकर चालू करें', kn: 'ಸ್ಪೀಕರ್ ಆನ್ ಮಾಡಿ' },
        whatHappensNext: {
          en: 'Speaker is ON! Great for talking while sitting comfortably with tea.',
          hi: 'स्पीकर चालू हो गया! आराम से बैठकर बात करने के लिए यह बहुत बढ़िया है।',
          kn: 'ಸ್ಪೀಕರ್ ಆನ್ ಆಗಿದೆ! ಆರಾಮವಾಗಿ ಕುಳಿತು ಮಾತನಾಡಲು ಇದು ಉತ್ತಮ.',
        },
      },
      {
        id: 'cl-3',
        instruction: {
          en: 'Now tap the round Red button to end the call neatly.',
          hi: 'अब कॉल खत्म करने के लिए गोल लाल बटन दबाएँ।',
          kn: 'ಈಗ ಕರೆ ಮುಗಿಸಲು ಕೆಂಪು ಬಟನ್ ಒತ್ತಿರಿ.',
        },
        highlightTarget: 'call-end',
        actionLabel: { en: 'End Call (Red)', hi: 'कॉल काटें (लाल)', kn: 'ಕರೆ ಮುಗಿಸಿ (ಕೆಂಪು)' },
        whatHappensNext: {
          en: 'Call ended cleanly. Remember always to tap Red when done so minutes don’t keep running.',
          hi: 'कॉल सुरक्षित समाप्त हो गई। बात पूरी होने पर हमेशा लाल बटन दबाना न भूलें।',
          kn: 'ಕರೆ ಮುಗಿದಿದೆ. ಮಾತು ಮುಗಿದ ಮೇಲೆ ಕೆಂಪು ಬಟನ್ ಒತ್ತುವುದನ್ನು ಮರೆಯಬೇಡಿ.',
        },
      },
    ],
    knowledgeCheck: {
      question: {
        en: 'When you finish talking on the phone, which button ends the call?',
        hi: 'फ़ोन पर बात पूरी होने के बाद कॉल काटने के लिए कौन-सा बटन दबाते हैं?',
        kn: 'ಫೋನ್‌ನಲ್ಲಿ ಮಾತು ಮುಗಿದ ನಂತರ ಕರೆ ನಿಲ್ಲಿಸಲು ಯಾವ ಬಟನ್ ಒತ್ತಬೇಕು?',
      },
      options: {
        en: ['The Red phone button', 'The Volume Up button', 'The Camera button'],
        hi: ['लाल फ़ोन बटन', 'आवाज़ बढ़ाने वाला बटन', 'कैमरा बटन'],
        kn: ['ಕೆಂಪು ಫೋನ್ ಬಟನ್', 'ಶಬ್ದ ಹೆಚ್ಚಿಸುವ ಬಟನ್', 'ಕ್ಯಾಮೆರಾ ಬಟನ್'],
      },
      correctIndex: 0,
      explanation: {
        en: 'The Red button always ends an active call.',
        hi: 'लाल बटन दबाने से चल रही कॉल तुरंत समाप्त हो जाती है।',
        kn: 'ಕೆಂಪು ಬಟನ್ ಯಾವಾಗಲೂ ನಡೆಯುತ್ತಿರುವ ಕರೆಯನ್ನು ಮುಗಿಸುತ್ತದೆ.',
      },
    },
  },
  {
    id: 'lesson-save-contact',
    order: 9,
    category: 'communication',
    title: {
      en: '9. Saving a Contact',
      hi: '9. नया संपर्क (Contact) सहेजना',
      kn: '9. ಹೊಸ ಸಂಪರ್ಕವನ್ನು (Contact) ಉಳಿಸುವುದು',
    },
    summary: {
      en: 'Save your doctor, neighbour, and family names so their name appears whenever they call.',
      hi: 'डॉक्टर, पड़ोसी और परिवार का नंबर नाम सहित सहेजें ताकि कॉल आने पर तुरंत उनका नाम दिखे।',
      kn: 'ವೈದ್ಯರು, ನೆರೆಹೊರೆಯವರು ಮತ್ತು ಕುಟುಂಬದವರ ಸಂಖ್ಯೆಯನ್ನು ಹೆಸರಿನೊಂದಿಗೆ ಉಳಿಸಿ.',
    },
    whatYouWillLearn: {
      en: [
        'Opening the Phone app and finding Contacts.',
        'Tapping Add Contact (+), typing a name and demo number, and pressing Save.',
      ],
      hi: [
        'फ़ोन ऐप खोलकर Contacts में जाना।',
        'Add Contact (+) दबाकर नाम व नंबर लिखना और Save दबाना।',
      ],
      kn: [
        'ಫೋನ್ ಆ್ಯಪ್ ತೆರೆದು Contacts ಹುಡುಕುವುದು.',
        'Add Contact (+) ಒತ್ತಿ ಹೆಸರು, ಸಂಖ್ಯೆ ಹಾಕಿ Save ಒತ್ತುವುದು.',
      ],
    },
    simpleExplanation: {
      en: 'Saving a contact is just like writing a friend’s name and number in your paper phone diary. Once saved, you never have to remember digits—and you immediately know who is calling.',
      hi: 'संपर्क सहेजना अपनी कागज़ की फ़ोन डायरी में नाम और नंबर लिखने जैसा है। एक बार सहेजने पर आपको नंबर याद नहीं रखना पड़ता और कॉल आने पर नाम दिखता है।',
      kn: 'ಸಂಪರ್ಕ ಉಳಿಸುವುದು ನಿಮ್ಮ ಫೋನ್ ಡೈರಿಯಲ್ಲಿ ಹೆಸರು ಮತ್ತು ಸಂಖ್ಯೆ ಬರೆದಿಟ್ಟಂತೆ. ಒಮ್ಮೆ ಉಳಿಸಿದರೆ ಕರೆ ಬಂದಾಗ ತಕ್ಷಣ ಹೆಸರು ಕಾಣಿಸುತ್ತದೆ.',
    },
    demoType: 'save-contact',
    steps: [
      {
        id: 'sc-1',
        instruction: {
          en: 'Step 1: Open the Phone app on the Home Screen.',
          hi: 'कदम 1: होम स्क्रीन पर Phone ऐप खोलें।',
          kn: 'ಹಂತ 1: ಹೋಮ್ ಸ್ಕ್ರೀನ್‌ನಲ್ಲಿ Phone ಆ್ಯಪ್ ತೆರೆಯಿರಿ.',
        },
        highlightTarget: 'open-phone-app',
        actionLabel: { en: 'Open Phone App', hi: 'फ़ोन ऐप खोलें', kn: 'ಫೋನ್ ಆ್ಯಪ್ ತೆರೆಯಿರಿ' },
        whatHappensNext: {
          en: 'The Phone app opens showing recent calls and tabs at the bottom.',
          hi: 'फ़ोन ऐप खुल गया और नीचे की ओर टैब दिख रहे हैं।',
          kn: 'ಫೋನ್ ಆ್ಯಪ್ ತೆರೆದಿದೆ ಮತ್ತು ಕೆಳಗೆ ಟ್ಯಾಬ್‌ಗಳು ಕಾಣಿಸುತ್ತವೆ.',
        },
      },
      {
        id: 'sc-2',
        instruction: {
          en: 'Step 2: Tap the "Contacts" tab to view your address book.',
          hi: 'कदम 2: अपनी संपर्क सूची देखने के लिए "Contacts" दबाएँ।',
          kn: 'ಹಂತ 2: ನಿಮ್ಮ ಸಂಪರ್ಕ ಪಟ್ಟಿ ನೋಡಲು "Contacts" ಒತ್ತಿರಿ.',
        },
        highlightTarget: 'tab-contacts',
        actionLabel: { en: 'Open Contacts', hi: 'Contacts खोलें', kn: 'Contacts ತೆರೆಯಿರಿ' },
        whatHappensNext: {
          en: 'Now you see your saved contacts list and the "+ Add Contact" button.',
          hi: 'अब आपको सहेजे गए नंबर और "+ Add Contact" बटन दिखता है।',
          kn: 'ಈಗ ಉಳಿಸಿದ ಹೆಸರುಗಳು ಮತ್ತು "+ Add Contact" ಬಟನ್ ಕಾಣಿಸುತ್ತದೆ.',
        },
      },
      {
        id: 'sc-3',
        instruction: {
          en: 'Step 3: Press "+ Add Contact" to open a new entry form.',
          hi: 'कदम 3: नया नाम जोड़ने के लिए "+ Add Contact" दबाएँ।',
          kn: 'ಹಂತ 3: ಹೊಸ ಹೆಸರು ಸೇರಿಸಲು "+ Add Contact" ಒತ್ತಿರಿ.',
        },
        highlightTarget: 'btn-add-contact',
        actionLabel: { en: 'Press Add Contact', hi: 'Add Contact दबाएँ', kn: 'Add Contact ಒತ್ತಿ' },
        whatHappensNext: {
          en: 'A simple form appears with boxes for Name and Phone Number.',
          hi: 'अब नाम और फ़ोन नंबर भरने के लिए आसान फॉर्म खुल गया है।',
          kn: 'ಹೆಸರು ಮತ್ತು ಫೋನ್ ಸಂಖ್ಯೆ ತುಂಬಲು ಸರಳ ಫಾರ್ಮ್ ತೆರೆಯುತ್ತದೆ.',
        },
      },
      {
        id: 'sc-4',
        instruction: {
          en: 'Step 4 & 5: Fill in the fictional practice name ("Dr. Sharma") and demo number, then press "Save".',
          hi: 'कदम 4 व 5: काल्पनिक नाम ("डॉ. शर्मा") और डेमो नंबर भरकर "Save" दबाएँ।',
          kn: 'ಹಂತ 4 & 5: ಕಾಲ್ಪನಿಕ ಹೆಸರು ("ಡಾ. ಶರ್ಮಾ") ಮತ್ತು ಡೆಮೊ ಸಂಖ್ಯೆ ಹಾಕಿ "Save" ಒತ್ತಿರಿ.',
        },
        highlightTarget: 'btn-save-contact',
        actionLabel: { en: 'Save Contact', hi: 'संपर्क सहेजें', kn: 'ಸಂಪರ್ಕ ಉಳಿಸಿ' },
        whatHappensNext: {
          en: 'Saved! "Dr. Sharma" now appears neatly in your contacts list.',
          hi: 'सहेजा गया! अब "डॉ. शर्मा" आपकी संपर्क सूची में साफ दिखाई दे रहे हैं।',
          kn: 'ಉಳಿಸಲಾಗಿದೆ! "ಡಾ. ಶರ್ಮಾ" ಈಗ ನಿಮ್ಮ ಸಂಪರ್ಕ ಪಟ್ಟಿಯಲ್ಲಿ ಕಾಣಿಸುತ್ತಾರೆ.',
        },
      },
    ],
    knowledgeCheck: {
      question: {
        en: 'What is a big safety benefit of saving your family and doctor’s numbers in Contacts?',
        hi: 'परिवार और डॉक्टर का नंबर Contacts में सहेजने का एक बड़ा सुरक्षा लाभ क्या है?',
        kn: 'ಕುಟುಂಬದವರು ಮತ್ತು ವೈದ್ಯರ ಸಂಖ್ಯೆಯನ್ನು Contacts ನಲ್ಲಿ ಉಳಿಸುವುದರಿಂದ ಆಗುವ ದೊಡ್ಡ ಲಾಭವೇನು?',
      },
      options: {
        en: [
          'You immediately see their real name on screen when they call, helping spot unknown callers',
          'It lowers your electricity bill',
          'It makes the phone heavier',
        ],
        hi: [
          'कॉल आने पर तुरंत उनका नाम दिखता है और अनजान कॉलर अलग पहचान में आ जाते हैं',
          'बिजली का बिल कम होता है',
          'फ़ोन भारी हो जाता है',
        ],
        kn: [
          'ಅವರು ಕರೆ ಮಾಡಿದಾಗ ತಕ್ಷಣ ಅವರ ಹೆಸರು ಕಾಣಿಸುತ್ತದೆ ಮತ್ತು ಅಪರಿಚಿತರನ್ನು ಸುಲಭವಾಗಿ ಗುರುತಿಸಬಹುದು',
          'ವಿದ್ಯುತ್ ಬಿಲ್ ಕಡಿಮೆಯಾಗುತ್ತದೆ',
          'ಫೋನ್ ಭಾರವಾಗುತ್ತದೆ',
        ],
      },
      correctIndex: 0,
      explanation: {
        en: 'Saved contacts display a name; unsaved numbers show only digits, reminding you to be extra careful.',
        hi: 'सहेजे गए संपर्क पर नाम दिखता है, जबकि अनजान नंबर पर केवल अंक दिखते हैं जिससे आप सतर्क रह सकते हैं।',
        kn: 'ಉಳಿಸಿದ ಸಂಖ್ಯೆಗಳಿಗೆ ಹೆಸರು ಕಾಣಿಸುತ್ತದೆ; ಉಳಿಸದ ಸಂಖ್ಯೆಗಳಿಗೆ ಕೇವಲ ಅಂಕೆಗಳು ಕಾಣಿಸುವುದರಿಂದ ಎಚ್ಚರವಾಗಿರಬಹುದು.',
      },
    },
  },
];
