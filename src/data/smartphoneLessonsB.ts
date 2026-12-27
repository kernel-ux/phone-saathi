import type { SmartphoneLesson } from '../types';

export const SMARTPHONE_LESSONS_B: SmartphoneLesson[] = [
  {
    id: 'lesson-sms',
    order: 10,
    category: 'communication',
    title: {
      en: '10. Sending and Receiving SMS Messages',
      hi: '10. SMS संदेश पढ़ना और भेजना',
      kn: '10. SMS ಸಂದೇಶಗಳನ್ನು ಓದುವುದು ಮತ್ತು ಕಳುಹಿಸುವುದು',
    },
    summary: {
      en: 'Read bank alerts, delivery updates, and send simple text messages safely.',
      hi: 'बैंक अलर्ट, डिलीवरी संदेश पढ़ना और साधारण टेक्स्ट संदेश सुरक्षित रूप से भेजना सीखें।',
      kn: 'ಬ್ಯಾಂಕ್ ಎಚ್ಚರಿಕೆಗಳು, ಡೆಲಿವರಿ ಸಂದೇಶಗಳನ್ನು ಓದುವುದು ಮತ್ತು ಸರಳ SMS ಕಳುಹಿಸುವುದು ಕಲಿಯಿರಿ.',
    },
    whatYouWillLearn: {
      en: [
        'Opening the Messages app without needing internet.',
        'Reading messages carefully and spotting fake urgent links.',
        'Sending a brief reply to a known family contact.',
      ],
      hi: [
        'बिना इंटरनेट के Messages ऐप खोलना।',
        'संदेश ध्यान से पढ़ना और नकली जल्दबाज़ी वाले लिंक से बचना।',
        'परिवार के सदस्य को छोटा जवाब भेजना।',
      ],
      kn: [
        'ಇಂಟರ್ನೆಟ್ ಇಲ್ಲದೆಯೇ Messages ಆ್ಯಪ್ ತೆರೆಯುವುದು.',
        'ಸಂದೇಶಗಳನ್ನು ಎಚ್ಚರಿಕೆಯಿಂದ ಓದಿ ನಕಲಿ ಲಿಂಕ್‌ಗಳಿಂದ ದೂರವಿರುವುದು.',
        'ಕುಟುಂಬದವರಿಗೆ ಚಿಕ್ಕ ಉತ್ತರ ಕಳುಹಿಸುವುದು.',
      ],
    },
    simpleExplanation: {
      en: 'SMS stands for Short Message Service—plain text notes sent through your SIM network even without Wi-Fi. Real banks send helpful alerts here, and scammers also try sending fake SMS traps here.',
      hi: 'SMS बिना वाई-फ़ाई या डेटा के सीधे सिम नेटवर्क से आने वाले छोटे संदेश हैं। बैंक के असली संदेश यहीं आते हैं, इसलिए अनजान लिंक से सावधान रहना ज़रूरी है।',
      kn: 'SMS ಎಂದರೆ ಇಂಟರ್ನೆಟ್ ಇಲ್ಲದೆಯೇ ಸಿಮ್ ಮೂಲಕ ಬರುವ ಚಿಕ್ಕ ಪಠ್ಯ ಸಂದೇಶಗಳು. ಬ್ಯಾಂಕ್ ಸಂದೇಶಗಳು ಇಲ್ಲೇ ಬರುತ್ತವೆ, ಹಾಗಾಗಿ ಅಪರಿಚಿತ ಲಿಂಕ್‌ಗಳಿಂದ ಜಾಗರೂಕರಾಗಿರಿ.',
    },
    demoType: 'sms',
    steps: [
      {
        id: 'sms-1',
        instruction: {
          en: 'Tap the blue Messages bubble to view your SMS inbox.',
          hi: 'अपना SMS इनबॉक्स देखने के लिए नीले Messages आइकन को दबाएँ।',
          kn: 'ನಿಮ್ಮ SMS ಪಟ್ಟಿ ನೋಡಲು ನೀಲಿ Messages ಐಕಾನ್ ಒತ್ತಿರಿ.',
        },
        highlightTarget: 'open-sms',
        actionLabel: { en: 'Open Messages', hi: 'संदेश खोलें', kn: 'ಸಂದೇಶ ತೆರೆಯಿರಿ' },
        whatHappensNext: {
          en: 'Your SMS conversations appear, with newest messages right at the top.',
          hi: 'आपके SMS दिखने लगे—सबसे नया संदेश सबसे ऊपर होता है।',
          kn: 'ನಿಮ್ಮ SMS ಸಂದೇಶಗಳು ಕಾಣಿಸುತ್ತವೆ—ಹೊಸ ಸಂದೇಶ ಮೇಲ್ಭಾಗದಲ್ಲಿರುತ್ತದೆ.',
        },
      },
      {
        id: 'sms-2',
        instruction: {
          en: 'Open the chat with "Meera (Daughter)" and tap "Send Practice Reply".',
          hi: '"मीरा (बेटी)" का संदेश खोलें और "अभ्यास उत्तर भेजें" दबाएँ।',
          kn: '"ಮೀರಾ (ಮಗಳು)" ಸಂದೇಶ ತೆರೆದು "Send Practice Reply" ಒತ್ತಿರಿ.',
        },
        highlightTarget: 'send-sms-reply',
        actionLabel: { en: 'Send SMS Reply', hi: 'उत्तर भेजें', kn: 'ಉತ್ತರ ಕಳುಹಿಸಿ' },
        whatHappensNext: {
          en: 'Sent! Sending an SMS to family is quick and works even in low-internet areas.',
          hi: 'संदेश भेज दिया गया! कम इंटरनेट वाली जगह में भी SMS काम करता है।',
          kn: 'ಕಳುಹಿಸಲಾಗಿದೆ! ಕಡಿಮೆ ಇಂಟರ್ನೆಟ್ ಇರುವ ಜಾಗದಲ್ಲೂ SMS ಕೆಲಸ ಮಾಡುತ್ತದೆ.',
        },
      },
    ],
    knowledgeCheck: {
      question: {
        en: 'An SMS from a strange mobile number threatens "Bank blocked in 1 hour, click link". What should you do?',
        hi: 'किसी अनजान नंबर से SMS आए कि "1 घंटे में बैंक बंद होगा, लिंक दबाएँ"। आपको क्या करना चाहिए?',
        kn: 'ಅಪರಿಚಿತ ಸಂಖ್ಯೆಯಿಂದ "1 ಗಂಟೆಯಲ್ಲಿ ಬ್ಯಾಂಕ್ ಬ್ಲಾಕ್ ಆಗುತ್ತದೆ, ಲಿಂಕ್ ಒತ್ತಿ" ಎಂದು SMS ಬಂದರೆ ಏನು ಮಾಡಬೇಕು?',
      },
      options: {
        en: [
          'Do NOT click the link; ignore or delete it and check with your bank directly if needed',
          'Click fast and type your PIN',
          'Forward it to everyone',
        ],
        hi: [
          'लिंक पर क्लिक न करें; इसे अनदेखा करें और ज़रूरत हो तो सीधे बैंक से पूछें',
          'जल्दी लिंक दबाकर पिन डाल दें',
          'सबको आगे भेजें',
        ],
        kn: [
          'ಲಿಂಕ್ ಒತ್ತಬೇಡಿ; ಅದನ್ನು ನಿರ್ಲಕ್ಷಿಸಿ ಮತ್ತು ಬೇಕಿದ್ದರೆ ನೇರವಾಗಿ ಬ್ಯಾಂಕ್ ಸಂಪರ್ಕಿಸಿ',
          'ಬೇಗ ಲಿಂಕ್ ಒತ್ತಿ ಪಿನ್ ಹಾಕಿ',
          'ಎಲ್ಲರಿಗೂ ಫಾರ್ವರ್ಡ್ ಮಾಡಿ',
        ],
      },
      correctIndex: 0,
      explanation: {
        en: 'Never tap links in urgent, threatening SMS messages.',
        hi: 'डराने वाले जल्दबाज़ी के SMS में दिए गए लिंक पर कभी क्लिक न करें।',
        kn: 'ಭಯ ಹುಟ್ಟಿಸುವ ತುರ್ತು SMS ಲಿಂಕ್‌ಗಳನ್ನು ಎಂದಿಗೂ ಒತ್ತಬೇಡಿ.',
      },
    },
  },
  {
    id: 'lesson-take-photo',
    order: 11,
    category: 'camera',
    title: {
      en: '11. Taking Photographs',
      hi: '11. फ़ोटो खींचना सीखें',
      kn: '11. ಫೋಟೋ ತೆಗೆಯುವುದು ಹೇಗೆ',
    },
    summary: {
      en: 'Hold your phone steady, look at the screen preview, and press the big round shutter button.',
      hi: 'फ़ोन को स्थिर पकड़ें, स्क्रीन पर दृश्य देखें और बड़ा गोल शटर बटन दबाएँ।',
      kn: 'ಫೋನ್ ಅನ್ನು ಸ್ಥಿರವಾಗಿ ಹಿಡಿದು, ಪರದೆಯ ಮೇಲೆ ನೋಡಿ ದೊಡ್ಡ ವೃತ್ತಾಕಾರದ ಶಟರ್ ಬಟನ್ ಒತ್ತಿ.',
    },
    whatYouWillLearn: {
      en: [
        'Opening Camera cleanly with one tap.',
        'Holding the phone with both hands so photos stay crisp, not blurry.',
        'Pressing the large white Shutter circle to capture.',
      ],
      hi: [
        'एक बार दबाकर कैमरा खोलना।',
        'दोनों हाथों से फ़ोन स्थिर पकड़ना ताकि फ़ोटो धुँधली न आए।',
        'सफेद गोल शटर बटन दबाकर फ़ोटो खींचना।',
      ],
      kn: [
        'ಒಂದೇ ಸ್ಪರ್ಶದಿಂದ ಕ್ಯಾಮೆರಾ ತೆರೆಯುವುದು.',
        'ಫೋಟೋ ಸ್ಪಷ್ಟವಾಗಿರಲು ಎರಡೂ ಕೈಗಳಿಂದ ಫೋನ್ ಸ್ಥಿರವಾಗಿ ಹಿಡಿಯುವುದು.',
        'ದೊಡ್ಡ ಬಿಳಿ ಶಟರ್ ಬಟನ್ ಒತ್ತಿ ಫೋಟೋ ತೆಗೆಯುವುದು.',
      ],
    },
    simpleExplanation: {
      en: 'Your smartphone camera works right on the screen. Whatever you see inside the screen frame gets saved when you tap the big round circle at the bottom.',
      hi: 'फ़ोन के कैमरे में जो कुछ स्क्रीन पर दिखता है, नीचे बड़ा गोल बटन दबाते ही उसकी फ़ोटो सहेज ली जाती है।',
      kn: 'ಕ್ಯಾಮೆರಾ ತೆರೆದಾಗ ಪರದೆಯ ಮೇಲೆ ಕಾಣುವ ದೃಶ್ಯವು ಕೆಳಗಿನ ದೊಡ್ಡ ವೃತ್ತದ ಬಟನ್ ಒತ್ತಿದ ತಕ್ಷಣ ಫೋಟೋ ಆಗಿ ಉಳಿಯುತ್ತದೆ.',
    },
    demoType: 'take-photo',
    steps: [
      {
        id: 'tp-1',
        instruction: {
          en: 'Open Camera, hold steady, and tap the big round white Shutter button.',
          hi: 'कैमरा खोलें, फ़ोन स्थिर रखें और नीचे बड़ा गोल सफेद शटर बटन दबाएँ।',
          kn: 'ಕ್ಯಾಮೆರಾ ತೆರೆದು, ಫೋನ್ ಸ್ಥಿರವಾಗಿ ಹಿಡಿದು ಕೆಳಗಿನ ದೊಡ್ಡ ಬಿಳಿ ಶಟರ್ ಬಟನ್ ಒತ್ತಿರಿ.',
        },
        highlightTarget: 'camera-shutter',
        actionLabel: { en: 'Take Practice Photo', hi: 'फ़ोटो खींचें', kn: 'ಫೋಟೋ ತೆಗೆಯಿರಿ' },
        whatHappensNext: {
          en: 'Click! Your lovely garden flower photo is captured and tucked safely into your Gallery.',
          hi: 'क्लिक! बगीचे के फूल की सुंदर फ़ोटो खिंच गई और गैलरी में सहेजी गई।',
          kn: 'ಕ್ಲಿಕ್! ಹೂವಿನ ಸುಂದರ ಫೋಟೋ ತೆಗೆಯಲಾಗಿದೆ ಮತ್ತು ಗ್ಯಾಲರಿಯಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ.',
        },
      },
    ],
    knowledgeCheck: {
      question: {
        en: 'What helps keep your photographs clear instead of blurry?',
        hi: 'फ़ोटो धुँधली न आए और साफ़ दिखे, इसके लिए क्या मदद करता है?',
        kn: 'ಫೋಟೋ ಮಸುಕಾಗದೆ ಸ್ಪಷ್ಟವಾಗಿ ಬರಲು ಏನು ಸಹಾಯ ಮಾಡುತ್ತದೆ?',
      },
      options: {
        en: [
          'Hold the phone gently with both hands and keep still for a moment when tapping',
          'Shake the phone while tapping',
          'Cover the camera lens with your finger',
        ],
        hi: [
          'दोनों हाथों से आराम से पकड़ें और बटन दबाते समय एक पल स्थिर रहें',
          'बटन दबाते समय फ़ोन हिलाएँ',
          'उँगली से लेंस ढक लें',
        ],
        kn: [
          'ಎರಡೂ ಕೈಗಳಿಂದ ನಿಧಾನವಾಗಿ ಹಿಡಿದು ಒತ್ತುವಾಗ ಒಂದು ಕ್ಷಣ ಅಲುಗಾಡದೆ ಇರುವುದು',
          'ಫೋನ್ ಅಲ್ಲಾಡಿಸುವುದು',
          'ಬೆರಳಿನಿಂದ ಲೆನ್ಸ್ ಮುಚ್ಚುವುದು',
        ],
      },
      correctIndex: 0,
      explanation: {
        en: 'Holding steady for one second with good light gives sharp, happy memories.',
        hi: 'अच्छी रोशनी में एक सेकंड स्थिर रहकर क्लिक करने से बिल्कुल साफ़ फ़ोटो आती है।',
        kn: 'ಒಳ್ಳೆಯ ಬೆಳಕಿನಲ್ಲಿ ಒಂದು ಸೆಕೆಂಡ್ ಸ್ಥಿರವಾಗಿ ಹಿಡಿದರೆ ಸ್ಪಷ್ಟವಾದ ಫೋಟೋ ಬರುತ್ತದೆ.',
      },
    },
  },
  {
    id: 'lesson-find-photos',
    order: 12,
    category: 'camera',
    title: {
      en: '12. Finding Saved Photographs',
      hi: '12. सहेजी गई फ़ोटो ढूँढना',
      kn: '12. ಉಳಿಸಿದ ಫೋಟೋಗಳನ್ನು ಹುಡುಕುವುದು',
    },
    summary: {
      en: 'Open your Gallery or Photos app anytime to look at family pictures and photos you just snapped.',
      hi: 'कभी भी अपनी गैलरी या फ़ोटो ऐप खोलकर परिवार की तस्वीरें और अपनी खींची फ़ोटो देखें।',
      kn: 'ಯಾವಾಗ ಬೇಕಾದರೂ ಗ್ಯಾಲರಿ ಅಥವಾ ಫೋಟೋಸ್ ಆ್ಯಪ್ ತೆರೆದು ಕುಟುಂಬದ ಚಿತ್ರಗಳನ್ನು ನೋಡಿ.',
    },
    whatYouWillLearn: {
      en: [
        'Recognising the colourful Gallery / Photos icon.',
        'Tapping a small thumbnail photo to open it full-screen.',
      ],
      hi: [
        'रंगीन गैलरी / फ़ोटो आइकन को पहचानना।',
        'छोटी तस्वीर (थंबनेल) दबाकर उसे बड़ी स्क्रीन पर देखना।',
      ],
      kn: [
        'ಬಣ್ಣದ ಗ್ಯಾಲರಿ / ಫೋಟೋಸ್ ಐಕಾನ್ ಗುರುತಿಸುವುದು.',
        'ಚಿಕ್ಕ ಚಿತ್ರವನ್ನು ಒತ್ತಿ ಪೂರ್ಣ ಪರದೆಯಲ್ಲಿ ದೊಡ್ಡದಾಗಿ ನೋಡುವುದು.',
      ],
    },
    simpleExplanation: {
      en: 'Your Gallery (sometimes called "Photos") is your digital photo album. Pictures appear in neat little squares, newest first.',
      hi: 'गैलरी (या "Photos") आपका डिजिटल फ़ोटो एल्बम है। इसमें आपकी सभी तस्वीरें छोटे चौकोर खानों में सजी रहती हैं।',
      kn: 'ಗ್ಯಾಲರಿ (ಅಥವಾ "Photos") ನಿಮ್ಮ ಡಿಜಿಟಲ್ ಫೋಟೋ ಆಲ್ಬಮ್ ಆಗಿದೆ. ಇಲ್ಲಿ ಚಿತ್ರಗಳು ಚಿಕ್ಕ ಚೌಕಗಳಲ್ಲಿ ಜೋಡಿಸಲ್ಪಟ್ಟಿರುತ್ತವೆ.',
    },
    demoType: 'find-photos',
    steps: [
      {
        id: 'fp-1',
        instruction: {
          en: 'Tap the "Gallery" icon on the practice phone.',
          hi: 'अभ्यास फ़ोन पर "Gallery" आइकन दबाएँ।',
          kn: 'ಅಭ್ಯಾಸ ಫೋನ್‌ನಲ್ಲಿ "Gallery" ಐಕಾನ್ ಒತ್ತಿರಿ.',
        },
        highlightTarget: 'open-gallery',
        actionLabel: { en: 'Open Gallery', hi: 'गैलरी खोलें', kn: 'ಗ್ಯಾಲರಿ ತೆರೆಯಿರಿ' },
        whatHappensNext: {
          en: 'Your saved photo grid opens! You can see all your pictures arranged neatly.',
          hi: 'आपका फ़ोटो एल्बम खुल गया! आपकी सभी तस्वीरें यहाँ दिख रही हैं।',
          kn: 'ನಿಮ್ಮ ಫೋಟೋ ಆಲ್ಬಮ್ ತೆರೆದಿದೆ! ನಿಮ್ಮ ಎಲ್ಲಾ ಚಿತ್ರಗಳು ಇಲ್ಲಿವೆ.',
        },
      },
      {
        id: 'fp-2',
        instruction: {
          en: 'Tap any photograph square to enlarge it cleanly.',
          hi: 'बड़ा देखने के लिए किसी भी फ़ोटो पर दबाएँ।',
          kn: 'ದೊಡ್ಡದಾಗಿ ನೋಡಲು ಯಾವುದೇ ಫೋಟೋವನ್ನು ಒತ್ತಿರಿ.',
        },
        highlightTarget: 'gallery-photo-1',
        actionLabel: { en: 'Open Photo Full Size', hi: 'फ़ोटो बड़ा करें', kn: 'ಫೋಟೋ ದೊಡ್ಡದು ಮಾಡಿ' },
        whatHappensNext: {
          en: 'Beautiful! You can inspect the photo clearly and tap Back whenever you want to see others.',
          hi: 'बहुत सुंदर! अब आप फ़ोटो आराम से देख सकते हैं और Back दबाकर दूसरी फ़ोटो चुन सकते हैं।',
          kn: 'ಸುಂದರವಾಗಿದೆ! ಈಗ ನೀವು ಫೋಟೋವನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ನೋಡಬಹುದು ಮತ್ತು Back ಒತ್ತಿ ಇತರ ಚಿತ್ರಗಳನ್ನು ನೋಡಬಹುದು.',
        },
      },
    ],
    knowledgeCheck: {
      question: {
        en: 'If you took a picture 10 minutes ago and want to show it to a guest, which app do you open?',
        hi: 'अगर आपने 10 मिनट पहले फ़ोटो ली और किसी मेहमान को दिखानी है, तो आप कौन-सा ऐप खोलेंगे?',
        kn: 'ನೀವು 10 ನಿಮಿಷಗಳ ಹಿಂದೆ ತೆಗೆದ ಫೋಟೋವನ್ನು ಅತಿಥಿಗಳಿಗೆ ತೋರಿಸಲು ಯಾವ ಆ್ಯಪ್ ತೆರೆಯಬೇಕು?',
      },
      options: {
        en: ['Gallery / Photos', 'Clock', 'Play Store'],
        hi: ['गैलरी / फ़ोटो (Gallery / Photos)', 'घड़ी', 'प्ले स्टोर'],
        kn: ['ಗ್ಯಾಲರಿ / ಫೋಟೋಸ್', 'ಗಡಿಯಾರ', 'ಪ್ಲೇ ಸ್ಟೋರ್'],
      },
      correctIndex: 0,
      explanation: {
        en: 'Gallery or Photos stores all pictures taken by your camera as well as saved WhatsApp images.',
        hi: 'गैलरी या फ़ोटो ऐप में आपकी खींची हुई और व्हाट्सऐप पर आई सभी तस्वीरें रहती हैं।',
        kn: 'ಗ್ಯಾಲರಿ ಅಥವಾ ಫೋಟೋಸ್‌ನಲ್ಲಿ ನಿಮ್ಮ ಕ್ಯಾಮೆರಾ ಮತ್ತು ವಾಟ್ಸಾಪ್ ಚಿತ್ರಗಳು ಇರುತ್ತವೆ.',
      },
    },
  },
  {
    id: 'lesson-camera-controls',
    order: 13,
    category: 'camera',
    title: {
      en: '13. Using the Camera (Front vs Back & Flash)',
      hi: '13. कैमरे के विकल्प (आगे-पीछे का कैमरा और फ़्लैश)',
      kn: '13. ಕ್ಯಾಮೆರಾ ಬಳಕೆ (ಮುಂದಿನ/ಹಿಂದಿನ ಕ್ಯಾಮೆರಾ ಮತ್ತು ಫ್ಲ್ಯಾಶ್)',
    },
    summary: {
      en: 'Switch between the rear camera (for scenery) and selfie camera (for grandchildren), and toggle flash.',
      hi: 'सामने के दृश्य के लिए पीछे वाला कैमरा और सेल्फ़ी के लिए आगे वाला कैमरा बदलना सीखें।',
      kn: 'ಹೊರಗಿನ ದೃಶ್ಯಕ್ಕೆ ಹಿಂದಿನ ಕ್ಯಾಮೆರಾ ಮತ್ತು ಸೆಲ್ಫಿಗೆ ಮುಂದಿನ ಕ್ಯಾಮೆರಾ ಬದಲಿಸುವುದನ್ನು ಕಲಿಯಿರಿ.',
    },
    whatYouWillLearn: {
      en: [
        'What the circular Flip Camera arrows icon does.',
        'When to turn Flash ON in a dim room.',
      ],
      hi: [
        'गोल घूमते तीर (Flip Camera) बटन का काम।',
        'कम रोशनी में फ़्लैश कब चालू करें।',
      ],
      kn: [
        'ಕ್ಯಾಮೆರಾ ತಿರುಗಿಸುವ ಬಟನ್ (Flip) ಏನು ಮಾಡುತ್ತದೆ.',
        'ಕಡಿಮೆ ಬೆಳಕಿನಲ್ಲಿ ಫ್ಲ್ಯಾಶ್ ಯಾವಾಗ ಆನ್ ಮಾಡಬೇಕು.',
      ],
    },
    simpleExplanation: {
      en: 'Every phone has two cameras: one on the back facing outward, and a small one above the screen facing you (great for selfies and video calls).',
      hi: 'हर स्मार्टफ़ोन में दो कैमरे होते हैं: एक पीछे की तरफ़ बाहर के लिए, और एक स्क्रीन के ऊपर आपकी तरफ़ (सेल्फ़ी और वीडियो कॉल के लिए)।',
      kn: 'ಪ್ರತಿಯೊಂದು ಫೋನ್‌ನಲ್ಲಿ ಎರಡು ಕ್ಯಾಮೆರಾಗಳಿರುತ್ತವೆ: ಒಂದು ಹಿಂದೆ (ದೃಶ್ಯಗಳಿಗೆ) ಮತ್ತು ಒಂದು ಪರದೆಯ ಮೇಲೆ ನಿಮ್ಮ ಮುಖಕ್ಕೆ (ಸೆಲ್ಫಿ/ವೀಡಿಯೊ ಕರೆಗೆ).',
    },
    demoType: 'camera-controls',
    steps: [
      {
        id: 'cc-1',
        instruction: {
          en: 'Tap the "Switch Camera" circular-arrows button to flip between Back and Front selfie view.',
          hi: 'पीछे और आगे के कैमरे के बीच बदलने के लिए "Switch Camera" बटन दबाएँ।',
          kn: 'ಹಿಂದಿನ ಮತ್ತು ಮುಂದಿನ ಕ್ಯಾಮೆರಾ ಬದಲಾಯಿಸಲು "Switch Camera" ಒತ್ತಿರಿ.',
        },
        highlightTarget: 'camera-flip',
        actionLabel: { en: 'Flip Camera View', hi: 'कैमरा बदलें', kn: 'ಕ್ಯಾಮೆರಾ ಬದಲಿಸಿ' },
        whatHappensNext: {
          en: 'It switched to Selfie View! Tap again anytime to point back outward.',
          hi: 'अब आगे वाला सेल्फ़ी कैमरा खुल गया! वापस पीछे वाले पर जाने के लिए फिर दबाएँ।',
          kn: 'ಈಗ ಸೆಲ್ಫಿ ಕ್ಯಾಮೆರಾ ಬಂದಿದೆ! ಮತ್ತೆ ಒತ್ತಿದರೆ ಹಿಂದಿನ ಕ್ಯಾಮೆರಾ ಬರುತ್ತದೆ.',
        },
      },
      {
        id: 'cc-2',
        instruction: {
          en: 'Tap the lightning-bolt Flash button to turn Flash ON for dark rooms.',
          hi: 'कम रोशनी वाले कमरे के लिए बिजली के निशान वाला Flash बटन दबाएँ।',
          kn: 'ಕತ್ತಲೆ ಕೋಣೆಗೆ ಮಿಂಚಿನ ಚಿಹ್ನೆಯ Flash ಬಟನ್ ಒತ್ತಿರಿ.',
        },
        highlightTarget: 'camera-flash',
        actionLabel: { en: 'Toggle Flash', hi: 'फ़्लैश बदलें', kn: 'ಫ್ಲ್ಯಾಶ್ ಬದಲಿಸಿ' },
        whatHappensNext: {
          en: 'Flash is now ON! When you snap a photo in a dark room, a quick bright light helps illuminate the subject.',
          hi: 'फ़्लैश चालू हो गया! अंधेरे कमरे में फ़ोटो लेते समय यह हल्की रोशनी कर देगा।',
          kn: 'ಫ್ಲ್ಯಾಶ್ ಆನ್ ಆಗಿದೆ! ಕತ್ತಲೆಯಲ್ಲಿ ಫೋಟೋ ತೆಗೆಯುವಾಗ ಇದು ಬೆಳಕು ನೀಡುತ್ತದೆ.',
        },
      },
    ],
    knowledgeCheck: {
      question: {
        en: 'Which button lets you switch to the front camera to take a selfie with your grandchild?',
        hi: 'अपने पोते-पोती के साथ सेल्फ़ी लेने के लिए आगे वाला कैमरा किस बटन से खुलता है?',
        kn: 'ಮೊಮ್ಮಕ್ಕಳೊಂದಿಗೆ ಸೆಲ್ಫಿ ತೆಗೆಯಲು ಮುಂದಿನ ಕ್ಯಾಮೆರಾಕ್ಕೆ ಬದಲಾಯಿಸಲು ಯಾವ ಬಟನ್ ಒತ್ತಬೇಕು?',
      },
      options: {
        en: ['The Switch / Flip Camera circular arrows button', 'The Brightness button', 'The Mute button'],
        hi: ['गोल तीरों वाला Flip / Switch Camera बटन', 'चमक का बटन', 'म्यूट बटन'],
        kn: ['ವೃತ್ತಾಕಾರದ ಬಾಣಗಳ Switch / Flip Camera ಬಟನ್', 'ಬೆಳಕಿನ ಬಟನ್', 'ಮ್ಯೂಟ್ ಬಟನ್'],
      },
      correctIndex: 0,
      explanation: {
        en: 'The Flip Camera icon swaps smoothly between the rear camera and the front selfie camera.',
        hi: 'Flip Camera बटन पीछे और आगे के कैमरे के बीच आसानी से बदलता है।',
        kn: 'Flip Camera ಬಟನ್ ಹಿಂದಿನ ಮತ್ತು ಮುಂದಿನ ಕ್ಯಾಮೆರಾಗಳ ನಡುವೆ ಬದಲಾಯಿಸುತ್ತದೆ.',
      },
    },
  },
  {
    id: 'lesson-install-apps',
    order: 14,
    category: 'safety',
    title: {
      en: '14. Installing Apps Safely',
      hi: '14. सुरक्षित तरीके से नए ऐप डालना',
      kn: '14. ಆ್ಯಪ್‌ಗಳನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡುವುದು',
    },
    summary: {
      en: 'Only download apps from your phone’s official app store, and never from WhatsApp or SMS links.',
      hi: 'नए ऐप केवल फ़ोन के आधिकारिक ऐप स्टोर से ही डाउनलोड करें—SMS या व्हाट्सऐप लिंक से कभी नहीं।',
      kn: 'ಕೇವಲ ಅಧಿಕೃತ ಆ್ಯಪ್ ಸ್ಟೋರ್‌ನಿಂದ ಮಾತ್ರ ಆ್ಯಪ್‌ಗಳನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ—SMS ಅಥವಾ ವಾಟ್ಸಾಪ್ ಲಿಂಕ್‌ಗಳಿಂದ ಎಂದಿಗೂ ಬೇಡ.',
    },
    whatYouWillLearn: {
      en: [
        'Why Google Play Store / Apple App Store are safer than random files.',
        'How to check the app developer name and ratings before tapping Install.',
        'Why ".apk" files sent by strangers are dangerous.',
      ],
      hi: [
        'गूगल प्ले स्टोर / ऐप स्टोर अनजान फ़ाइलों से सुरक्षित क्यों हैं।',
        'Install दबाने से पहले ऐप बनाने वाले का नाम और रेटिंग देखना।',
        'अजनबियों द्वारा भेजी गई ".apk" फ़ाइल खतरनाक क्यों होती है।',
      ],
      kn: [
        'ಗೂಗಲ್ ಪ್ಲೇ ಸ್ಟೋರ್ / ಆ್ಯಪ್ ಸ್ಟೋರ್ ಏಕೆ ಸುರಕ್ಷಿತವಾಗಿದೆ.',
        'Install ಒತ್ತುವ ಮೊದಲು ಡೆವಲಪರ್ ಹೆಸರು ಮತ್ತು ರೇಟಿಂಗ್ ನೋಡುವುದು ಹೇಗೆ.',
        'ಅಪರಿಚಿತರು ಕಳುಹಿಸುವ ".apk" ಫೈಲ್‌ಗಳು ಏಕೆ ಅಪಾಯಕಾರಿ.',
      ],
    },
    simpleExplanation: {
      en: 'Installing apps from your phone’s official App Store is like buying medicines from a licensed pharmacy instead of taking an unlabeled packet from a stranger on the street.',
      hi: 'आधिकारिक ऐप स्टोर से ऐप लेना लाइसेंस वाली दुकान से दवा लेने जैसा है—सड़क पर किसी अजनबी से बिना लेबल की पुड़िया लेने जैसा नहीं।',
      kn: 'ಅಧಿಕೃತ ಆ್ಯಪ್ ಸ್ಟೋರ್‌ನಿಂದ ಆ್ಯಪ್ ಹಾಕಿಕೊಳ್ಳುವುದು ಪರವಾನಗಿ ಪಡೆದ ಅಂಗಡಿಯಿಂದ ಔಷಧಿ ತಂದಂತೆ—ಅಪರಿಚಿತರಿಂದ ಪ್ಯಾಕೆಟ್ ಪಡೆದಂತೆ ಅಲ್ಲ.',
    },
    demoType: 'install-apps',
    steps: [
      {
        id: 'iaa-1',
        instruction: {
          en: 'Inspect the two app cards on the Practice Store: check the Official Verified Developer badge.',
          hi: 'अभ्यास स्टोर पर दोनों ऐप देखें और "Verified Official Developer" बैज जाँचें।',
          kn: 'ಅಭ್ಯಾಸ ಸ್ಟೋರ್‌ನಲ್ಲಿ ಎರಡು ಆ್ಯಪ್‌ಗಳನ್ನು ನೋಡಿ ಮತ್ತು "Verified Official Developer" ಬ್ಯಾಡ್ಜ್ ಪರಿಶೀಲಿಸಿ.',
        },
        highlightTarget: 'inspect-app-badge',
        actionLabel: { en: 'Check App Details', hi: 'ऐप विवरण जाँचें', kn: 'ಆ್ಯಪ್ ವಿವರ ಪರಿಶೀಲಿಸಿ' },
        whatHappensNext: {
          en: 'You checked that the Radio Bhajan Demo app is made by an official verified publisher with thousands of real reviews!',
          hi: 'आपने जाँचा कि इस ऐप का प्रकाशक सत्यापित है और इसकी समीक्षाएँ अच्छी हैं!',
          kn: 'ಈ ಆ್ಯಪ್ ಪ್ರಮಾಣೀಕೃತ ಪ್ರಕಾಶಕರಿಂದ ಬಂದಿದೆ ಮತ್ತು ಒಳ್ಳೆಯ ವಿಮರ್ಶೆಗಳನ್ನು ಹೊಂದಿದೆ ಎಂದು ಪರಿಶೀಲಿಸಿದಿರಿ!',
        },
      },
      {
        id: 'iaa-2',
        instruction: {
          en: 'Now tap "Install Safely" on the verified app.',
          hi: 'अब सत्यापित ऐप पर "सुरक्षित Install करें" दबाएँ।',
          kn: 'ಈಗ ಪ್ರಮಾಣೀಕೃತ ಆ್ಯಪ್ ಮೇಲೆ "Install Safely" ಒತ್ತಿರಿ.',
        },
        highlightTarget: 'btn-install-safe',
        actionLabel: { en: 'Install Verified App', hi: 'सत्यापित ऐप डालें', kn: 'ಸುರಕ್ಷಿತ ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ' },
        whatHappensNext: {
          en: 'Installed cleanly! Notice we avoided any unverified look-alike app.',
          hi: 'सुरक्षित रूप से इंस्टॉल हो गया! हमने नकली मिलते-जुलते ऐप को छोड़ दिया।',
          kn: 'ಸುರಕ್ಷಿತವಾಗಿ ಇನ್‌ಸ್ಟಾಲ್ ಆಗಿದೆ! ನಕಲಿ ಆ್ಯಪ್‌ಗಳಿಂದ ದೂರವಿದ್ದೀರಿ.',
        },
      },
    ],
    knowledgeCheck: {
      question: {
        en: 'Where should you install new apps from on an Android smartphone?',
        hi: 'एंड्रॉइड स्मार्टफ़ोन पर नए ऐप हमेशा कहाँ से डालने चाहिए?',
        kn: 'ಆಂಡ್ರಾಯ್ಡ್ ಸ್ಮಾರ್ಟ್‌ಫೋನ್‌ನಲ್ಲಿ ಹೊಸ ಆ್ಯಪ್‌ಗಳನ್ನು ಎಲ್ಲಿಂದ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಬೇಕು?',
      },
      options: {
        en: [
          'The official Google Play Store (and checking the developer name)',
          'An ".apk" attachment sent on WhatsApp by a stranger',
          'A pop-up ad claiming your phone has a virus',
        ],
        hi: [
          'आधिकारिक Google Play Store से (और निर्माता का नाम जाँचकर)',
          'व्हाट्सऐप पर अजनबी द्वारा भेजी ".apk" फ़ाइल से',
          'किसी पॉप-अप विज्ञापन से',
        ],
        kn: [
          'ಅಧಿಕೃತ Google Play Store ನಿಂದ (ಡೆವಲಪರ್ ಹೆಸರು ನೋಡಿ)',
          'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಅಪರಿಚಿತರು ಕಳುಹಿಸಿದ ".apk" ಫೈಲ್‌ನಿಂದ',
          'ವೈರಸ್ ಎಚ್ಚರಿಕೆಯ ಜಾಹೀರಾತಿನಿಂದ',
        ],
      },
      correctIndex: 0,
      explanation: {
        en: 'Official app stores check apps for safety; never install random ".apk" files from chats or SMS.',
        hi: 'आधिकारिक ऐप स्टोर ऐप्स की सुरक्षा जाँच करते हैं; चैट से आई ".apk" फ़ाइल कभी न डालें।',
        kn: 'ಅಧಿಕೃತ ಸ್ಟೋರ್‌ಗಳು ಆ್ಯಪ್‌ಗಳನ್ನು ಪರಿಶೀಲಿಸುತ್ತವೆ; ಚಾಟ್‌ನಿಂದ ಬರುವ ".apk" ಫೈಲ್ ಹಾಕಬೇಡಿ.',
      },
    },
  },
  {
    id: 'lesson-update-apps',
    order: 15,
    category: 'safety',
    title: {
      en: '15. Updating Applications',
      hi: '15. ऐप्स को अपडेट (Update) रखना',
      kn: '15. ಆ್ಯಪ್‌ಗಳನ್ನು ಅಪ್‌ಡೇಟ್ (Update) ಮಾಡುವುದು',
    },
    summary: {
      en: 'Keep your apps fresh through the official App Store so bugs get fixed and security stays strong.',
      hi: 'आधिकारिक ऐप स्टोर से अपने ऐप्स को अपडेट रखें ताकि सुरक्षा मजबूत रहे और ऐप ठीक से चलें।',
      kn: 'ಸುರಕ್ಷತೆ ಬಲವಾಗಿರಲು ಅಧಿಕೃತ ಆ್ಯಪ್ ಸ್ಟೋರ್ ಮೂಲಕ ನಿಮ್ಮ ಆ್ಯಪ್‌ಗಳನ್ನು ಅಪ್‌ಡೇಟ್ ಮಾಡಿ.',
    },
    whatYouWillLearn: {
      en: [
        'Why updates improve safety and fix glitches.',
        'How to tap Update safely inside the App Store.',
      ],
      hi: [
        'अपडेट करने से सुरक्षा और गति कैसे बेहतर होती है।',
        'ऐप स्टोर में Update बटन सुरक्षित तरीके से कैसे दबाएँ।',
      ],
      kn: [
        'ಅಪ್‌ಡೇಟ್ ಮಾಡುವುದರಿಂದ ಸುರಕ್ಷತೆ ಹೇಗೆ ಹೆಚ್ಚುತ್ತದೆ.',
        'ಆ್ಯಪ್ ಸ್ಟೋರ್ ಒಳಗೆ ಸುರಕ್ಷಿತವಾಗಿ Update ಒತ್ತುವುದು ಹೇಗೆ.',
      ],
    },
    simpleExplanation: {
      en: 'Updating an app is like servicing your scooter or oiling a door hinge—it keeps everything working smoothly and fixes safety weaknesses.',
      hi: 'ऐप अपडेट करना अपनी गाड़ी की सर्विसिंग कराने जैसा है—इससे पुरानी खामियाँ ठीक होती हैं और सुरक्षा बढ़ती है।',
      kn: 'ಆ್ಯಪ್ ಅಪ್‌ಡೇಟ್ ಮಾಡುವುದು ವಾಹನ ಸರ್ವಿಸ್ ಮಾಡಿಸಿದಂತೆ—ಇದು ಸಣ್ಣ ದೋಷಗಳನ್ನು ಸರಿಪಡಿಸಿ ಸುರಕ್ಷತೆ ಹೆಚ್ಚಿಸುತ್ತದೆ.',
    },
    demoType: 'update-apps',
    steps: [
      {
        id: 'ua-1',
        instruction: {
          en: 'Look at the pending updates list inside the Practice Play Store and tap "Update" beside WhatsApp Demo.',
          hi: 'अभ्यास स्टोर में लंबित अपडेट सूची देखें और WhatsApp Demo के पास "Update" दबाएँ।',
          kn: 'ಅಭ್ಯಾಸ ಸ್ಟೋರ್‌ನಲ್ಲಿ ಬಾಕಿ ಇರುವ ಅಪ್‌ಡೇಟ್ ಪಟ್ಟಿಯನ್ನು ನೋಡಿ WhatsApp Demo ಪಕ್ಕದ "Update" ಒತ್ತಿರಿ.',
        },
        highlightTarget: 'btn-update-app',
        actionLabel: { en: 'Update App Safely', hi: 'ऐप अपडेट करें', kn: 'ಆ್ಯಪ್ ಅಪ್‌ಡೇಟ್ ಮಾಡಿ' },
        whatHappensNext: {
          en: 'Updated! Your photos and chats stay completely intact—only the app safety shield gets newer.',
          hi: 'अपडेट हो गया! आपकी सभी फ़ोटो और चैट बिल्कुल सुरक्षित रहते हैं—केवल ऐप नया और सुरक्षित हो जाता है।',
          kn: 'ಅಪ್‌ಡೇಟ್ ಆಗಿದೆ! ನಿಮ್ಮ ಫೋಟೋಗಳು ಮತ್ತು ಚಾಟ್‌ಗಳು ಸುರಕ್ಷಿತವಾಗಿರುತ್ತವೆ—ಕೇವಲ ಆ್ಯಪ್ ಹೊಸದಾಗುತ್ತದೆ.',
        },
      },
    ],
    knowledgeCheck: {
      question: {
        en: 'Will updating an app from the official App Store delete your old WhatsApp chats?',
        hi: 'क्या आधिकारिक ऐप स्टोर से ऐप अपडेट करने पर आपकी पुरानी चैट मिट जाती हैं?',
        kn: 'ಅಧಿಕೃತ ಸ್ಟೋರ್‌ನಿಂದ ಆ್ಯಪ್ ಅಪ್‌ಡೇಟ್ ಮಾಡಿದರೆ ನಿಮ್ಮ ಹಳೆಯ ಚಾಟ್‌ಗಳು ಅಳಿಸುತ್ತವೆಯೇ?',
      },
      options: {
        en: [
          'No, your chats and data stay safe while the app gets security fixes',
          'Yes, everything disappears every update',
          'Yes, it wipes your SIM card',
        ],
        hi: [
          'नहीं, आपकी चैट सुरक्षित रहती हैं और ऐप में नए सुरक्षा सुधार जुड़ते हैं',
          'हाँ, हर अपडेट में सब मिट जाता है',
          'हाँ, सिम कार्ड खाली हो जाता है',
        ],
        kn: [
          'ಇಲ್ಲ, ನಿಮ್ಮ ಚಾಟ್‌ಗಳು ಸುರಕ್ಷಿತವಾಗಿರುತ್ತವೆ ಮತ್ತು ಆ್ಯಪ್‌ಗೆ ಹೊಸ ಸುರಕ್ಷತೆ ಸಿಗುತ್ತದೆ',
          'ಹೌದು, ಪ್ರತಿ ಅಪ್‌ಡೇಟ್‌ನಲ್ಲಿ ಎಲ್ಲವೂ ಹೋಗುತ್ತದೆ',
          'ಹೌದು, ಸಿಮ್ ಕಾರ್ಡ್ ಖಾಲಿಯಾಗುತ್ತದೆ',
        ],
      },
      correctIndex: 0,
      explanation: {
        en: 'Official updates preserve your chats and photos while strengthening security.',
        hi: 'आधिकारिक अपडेट आपकी पुरानी जानकारी को सुरक्षित रखते हुए सुरक्षा बढ़ाते हैं।',
        kn: 'ಅಧಿಕೃತ ಅಪ್‌ಡೇಟ್‌ಗಳು ನಿಮ್ಮ ಹಳೆಯ ಮಾಹಿತಿಯನ್ನು ಕಾಪಾಡುತ್ತವೆ ಮತ್ತು ಸುರಕ್ಷತೆ ಹೆಚ್ಚಿಸುತ್ತವೆ.',
      },
    },
  },
  {
    id: 'lesson-app-permissions',
    order: 16,
    category: 'safety',
    title: {
      en: '16. Understanding App Permissions',
      hi: '16. ऐप अनुमतियों (Permissions) को समझना',
      kn: '16. ಆ್ಯಪ್ ಅನುಮತಿಗಳನ್ನು (Permissions) ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವುದು',
    },
    summary: {
      en: 'Learn to say "Allow" only when an app truly needs something, and "Don’t allow" when it asks for too much.',
      hi: 'सीखें कि किसी ऐप को केवल ज़रूरी होने पर ही अनुमति (Allow) दें, और अनावश्यक होने पर मना (Deny) करें।',
      kn: 'ಆ್ಯಪ್‌ಗೆ ನಿಜವಾಗಿಯೂ ಅಗತ್ಯವಿರುವಾಗ ಮಾತ್ರ "Allow" ಮಾಡಿ, ಅನಗತ್ಯವಾಗಿದ್ದಾಗ "Don’t allow" ಎಂದು ನಿರಾಕರಿಸಿ.',
    },
    whatYouWillLearn: {
      en: [
        'Why Camera needs camera access, while a Torch/Flashlight does NOT need your Contacts.',
        'How to choose "While using the app" or "Don’t allow".',
      ],
      hi: [
        'कैमरे को कैमरा अनुमति की ज़रूरत क्यों है, पर टॉर्च को आपके संपर्कों की ज़रूरत क्यों नहीं।',
        '"केवल ऐप चलाते समय" या "अनुमति न दें (Don’t allow)" कैसे चुनें।',
      ],
      kn: [
        'ಕ್ಯಾಮೆರಾಗೆ ಕ್ಯಾಮೆರಾ ಅನುಮತಿ ಏಕೆ ಬೇಕು, ಆದರೆ ಟಾರ್ಚ್‌ಗೆ ನಿಮ್ಮ ಸಂಪರ್ಕಗಳು ಏಕೆ ಬೇಕಾಗಿಲ್ಲ.',
        '"While using the app" ಅಥವಾ "Don’t allow" ಆಯ್ಕೆ ಮಾಡುವುದು ಹೇಗೆ.',
      ],
    },
    simpleExplanation: {
      en: 'An App Permission is a polite door-knock asking "May I see your Contacts or Microphone?" Always ask yourself: "Does this app actually need this to do its job?"',
      hi: 'ऐप अनुमति घर का दरवाज़ा खटखटाकर पूछने जैसा है: "क्या मैं आपके संपर्क या माइक देख सकता हूँ?" हमेशा सोचें कि क्या उस ऐप को सच में इसकी ज़रूरत है।',
      kn: 'ಆ್ಯಪ್ ಅನುಮತಿ ಎಂದರೆ "ನಾನು ನಿಮ್ಮ ಸಂಪರ್ಕ ಅಥವಾ ಮೈಕ್ ಬಳಸಬಹುದೇ?" ಎಂದು ಕೇಳಿದಂತೆ. ಆ ಆ್ಯಪ್‌ಗೆ ಅದು ನಿಜವಾಗಿಯೂ ಬೇಕೇ ಎಂದು ಯೋಚಿಸಿ.',
    },
    demoType: 'app-permissions',
    steps: [
      {
        id: 'ap-1',
        instruction: {
          en: 'A demo Flashlight app asks: "Allow BrightTorch to access your Contacts?" Tap "Don’t Allow".',
          hi: 'एक टॉर्च ऐप पूछ रहा है: "क्या BrightTorch आपके संपर्क देख सकता है?" "अनुमति न दें (Don’t Allow)" दबाएँ।',
          kn: 'ಒಂದು ಟಾರ್ಚ್ ಆ್ಯಪ್ ಕೇಳುತ್ತಿದೆ: "BrightTorch ಗೆ ನಿಮ್ಮ ಸಂಪರ್ಕಗಳನ್ನು ನೋಡಲು ಅನುಮತಿಸುವುದೇ?" "Don’t Allow" ಒತ್ತಿರಿ.',
        },
        highlightTarget: 'perm-deny',
        actionLabel: { en: 'Choose Don’t Allow', hi: 'अनुमति न दें चुनें', kn: 'Don’t Allow ಒತ್ತಿ' },
        whatHappensNext: {
          en: 'Smart! A flashlight only uses the rear bulb—it has no business reading your phone book.',
          hi: 'बहुत समझदारी! टॉर्च का काम सिर्फ रोशनी देना है—उसे आपके फ़ोन नंबर जानने की कोई ज़रूरत नहीं।',
          kn: 'ಬುದ್ಧಿವಂತ ನಿರ್ಧಾರ! ಟಾರ್ಚ್‌ಗೆ ಬೆಳಕು ನೀಡುವುದಷ್ಟೇ ಕೆಲಸ—ನಿಮ್ಮ ಫೋನ್ ನಂಬರ್‌ಗಳು ಬೇಕಾಗಿಲ್ಲ.',
        },
      },
    ],
    knowledgeCheck: {
      question: {
        en: 'When you open the Camera app for the first time, it asks for Camera permission. Should you allow it?',
        hi: 'पहली बार Camera ऐप खोलने पर जब वह कैमरे की अनुमति माँगे, तो क्या आपको अनुमति देनी चाहिए?',
        kn: 'ಮೊದಲ ಬಾರಿ ಕ್ಯಾಮೆರಾ ಆ್ಯಪ್ ತೆರೆದಾಗ ಅದು ಕ್ಯಾಮೆರಾ ಅನುಮತಿ ಕೇಳಿದರೆ ಅನುಮತಿಸಬೇಕೇ?',
      },
      options: {
        en: [
          'Yes ("While using the app") because a camera needs the camera lens to take photos',
          'Never allow any app to use the camera',
          'Give it your bank PIN instead',
        ],
        hi: [
          'हाँ ("केवल ऐप उपयोग करते समय"), क्योंकि फ़ोटो खींचने के लिए कैमरे को लेंस की ज़रूरत होती है',
          'कभी अनुमति न दें',
          'बैंक पिन दे दें',
        ],
        kn: [
          'ಹೌದು ("While using the app"), ಏಕೆಂದರೆ ಫೋಟೋ ತೆಗೆಯಲು ಕ್ಯಾಮೆರಾಗೆ ಲೆನ್ಸ್ ಬೇಕು',
          'ಎಂದಿಗೂ ಅನುಮತಿ ನೀಡಬೇಡಿ',
          'ಬ್ಯಾಂಕ್ ಪಿನ್ ಕೊಡಿ',
        ],
      },
      correctIndex: 0,
      explanation: {
        en: 'Allow permissions that match what the app clearly does ("While using the app"), and deny extra unrelated ones.',
        hi: 'ऐप के मुख्य काम से जुड़ी अनुमति ("While using the app") दें, और बेकार की अनुमतियाँ बंद रखें।',
        kn: 'ಆ್ಯಪ್‌ನ ಕೆಲಸಕ್ಕೆ ತಕ್ಕ ಅನುಮತಿಯನ್ನು ("While using the app") ಮಾತ್ರ ನೀಡಿ, ಅನಗತ್ಯ ಅನುಮತಿಗಳನ್ನು ನಿರಾಕರಿಸಿ.',
      },
    },
  },
  {
    id: 'lesson-screen-lock',
    order: 17,
    category: 'safety',
    title: {
      en: '17. Setting Up a Screen Lock',
      hi: '17. स्क्रीन लॉक (PIN / पैटर्न) सेट करना',
      kn: '17. ಸ್ಕ್ರೀನ್ ಲಾಕ್ (PIN) ಸೆಟ್ ಮಾಡುವುದು',
    },
    summary: {
      en: 'Protect your messages, photos, and banking apps in case your phone is ever misplaced.',
      hi: 'यदि फ़ोन कहीं छूट जाए या गुम हो जाए, तो आपके संदेश, फ़ोटो और बैंक ऐप सुरक्षित रहें—इसके लिए लॉक लगाएँ।',
      kn: 'ನಿಮ್ಮ ಫೋನ್ ಎಲ್ಲಾದರೂ ಮರೆತು ಹೋದರೆ ಸಂದೇಶ, ಫೋಟೋ ಮತ್ತು ಬ್ಯಾಂಕ್ ಆ್ಯಪ್ ರಕ್ಷಿಸಲು ಸ್ಕ್ರೀನ್ ಲಾಕ್ ಹಾಕಿ.',
    },
    whatYouWillLearn: {
      en: [
        'Choosing a memorable 4-digit or 6-digit PIN (avoiding 1234 or birth year).',
        'Writing your phone unlock PIN safely in a private paper diary at home.',
      ],
      hi: [
        'याद रखने लायक 4 या 6 अंकों का पिन चुनना (1234 या जन्म वर्ष से बचें)।',
        'अपना लॉक पिन घर पर एक निजी डायरी में सुरक्षित लिखकर रखना।',
      ],
      kn: [
        'ನೆನಪಿಡುವಂತಹ 4 ಅಥವಾ 6 ಅಂಕಿಯ ಪಿನ್ ಆರಿಸುವುದು (1234 ಅಥವಾ ಹುಟ್ಟಿದ ವರ್ಷ ಬೇಡ).',
        'ನಿಮ್ಮ ಫೋನ್ ಲಾಕ್ ಪಿನ್ ಅನ್ನು ಮನೆಯ ಖಾಸಗಿ ಡೈರಿಯಲ್ಲಿ ಬರೆದಿಡುವುದು.',
      ],
    },
    simpleExplanation: {
      en: 'A Screen Lock is the front-door lock on your phone. Pick a PIN you can easily remember (not your birth year or 0000), and keep it noted safely at home so you never get locked out.',
      hi: 'स्क्रीन लॉक आपके फ़ोन के मुख्य दरवाज़े का ताला है। ऐसा पिन चुनें जो आपको याद रहे (0000 या 1234 नहीं) और घर की डायरी में लिख लें।',
      kn: 'ಸ್ಕ್ರೀನ್ ಲಾಕ್ ನಿಮ್ಮ ಫೋನ್‌ನ ಮುಖ್ಯ ಬಾಗಿಲಿನ ಬೀಗವಿದ್ದಂತೆ. ಸುಲಭವಾಗಿ ನೆನಪಿಡುವ ಪಿನ್ ಆರಿಸಿ (0000 ಅಥವಾ 1234 ಅಲ್ಲ) ಮತ್ತು ಮನೆಯಲ್ಲಿ ಬರೆದಿಡಿ.',
    },
    demoType: 'screen-lock',
    steps: [
      {
        id: 'sl-1',
        instruction: {
          en: 'Open Security Settings on the practice phone and tap "Choose PIN Lock".',
          hi: 'अभ्यास फ़ोन में सुरक्षा सेटिंग्स खोलें और "Choose PIN Lock" दबाएँ।',
          kn: 'ಅಭ್ಯಾಸ ಫೋನ್‌ನಲ್ಲಿ ಸೆಕ್ಯುರಿಟಿ ಸೆಟ್ಟಿಂಗ್ಸ್ ತೆರೆದು "Choose PIN Lock" ಒತ್ತಿರಿ.',
        },
        highlightTarget: 'choose-pin-lock',
        actionLabel: { en: 'Enable Practice PIN Lock', hi: 'पिन लॉक चालू करें', kn: 'ಪಿನ್ ಲಾಕ್ ಆನ್ ಮಾಡಿ' },
        whatHappensNext: {
          en: 'Screen Lock enabled! Now strangers cannot open your apps if you leave your phone on a table.',
          hi: 'स्क्रीन लॉक चालू हो गया! अब मेज़ पर रखे होने पर भी कोई अनजान व्यक्ति आपका फ़ोन नहीं खोल सकेगा।',
          kn: 'ಸ್ಕ್ರೀನ್ ಲಾಕ್ ಆನ್ ಆಗಿದೆ! ಈಗ ಫೋನ್ ಮೇಜಿನ ಮೇಲಿದ್ದರೂ ಅಪರಿಚಿತರು ತೆರೆಯಲು ಸಾಧ್ಯವಿಲ್ಲ.',
        },
      },
    ],
    knowledgeCheck: {
      question: {
        en: 'Which of these is the safest choice for your phone’s unlock PIN?',
        hi: 'फ़ोन के अनलॉक पिन के लिए इनमें से कौन-सा विकल्प सबसे सुरक्षित है?',
        kn: 'ನಿಮ್ಮ ಫೋನ್ ಅನ್‌ಲಾಕ್ ಪಿನ್‌ಗಾಗಿ ಇವುಗಳಲ್ಲಿ ಯಾವುದು ಹೆಚ್ಚು ಸುರಕ್ಷಿತ?',
      },
      options: {
        en: [
          'A private 4-6 digit number not shared with strangers, noted safely in your home diary',
          '1234 or 0000',
          'No lock at all',
        ],
        hi: [
          'एक निजी 4-6 अंकों का नंबर जो घर की डायरी में सुरक्षित लिखा हो',
          '1234 या 0000',
          'कोई लॉक न लगाना',
        ],
        kn: [
          'ಅಪರಿಚಿತರಿಗೆ ತಿಳಿಯದ ಖಾಸಗಿ 4-6 ಅಂಕಿಯ ಸಂಖ್ಯೆ (ಮನೆಯ ಡೈರಿಯಲ್ಲಿ ಬರೆದಿಟ್ಟಿದ್ದು)',
          '1234 ಅಥವಾ 0000',
          'ಯಾವುದೇ ಲಾಕ್ ಹಾಕದಿರುವುದು',
        ],
      },
      correctIndex: 0,
      explanation: {
        en: 'Easy guesses like 1234 or 0000 are unsafe, while a personal number written in your home notebook keeps you protected and worry-free.',
        hi: '1234 या 0000 आसानी से खुल जाते हैं। एक व्यक्तिगत पिन चुनना सबसे अच्छा है।',
        kn: '1234 ಅಥವಾ 0000 ಸುಲಭವಾಗಿ ಊಹಿಸಬಹುದು. ನಿಮ್ಮದೇ ಆದ ಖಾಸಗಿ ಸಂಖ್ಯೆ ಸುರಕ್ಷಿತ.',
      },
    },
  },
  {
    id: 'lesson-phone-settings',
    order: 18,
    category: 'controls',
    title: {
      en: '18. Understanding Basic Phone Settings',
      hi: '18. फ़ोन की बुनियादी सेटिंग्स समझना',
      kn: '18. ಫೋನ್‌ನ ಮೂಲ ಸೆಟ್ಟಿಂಗ್ಸ್ ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವುದು',
    },
    summary: {
      en: 'Navigate the Settings menu comfortably to enlarge font size, check battery, and adjust sound.',
      hi: 'सेटिंग्स मेन्यू में अक्षर बड़े करना, बैटरी देखना और रिंगटोन आवाज़ बदलना सीखें।',
      kn: 'ಅಕ್ಷರ ಗಾತ್ರ ಹೆಚ್ಚಿಸಲು, ಬ್ಯಾಟರಿ ನೋಡಲು ಮತ್ತು ಶಬ್ದ ಬದಲಾಯಿಸಲು ಸೆಟ್ಟಿಂಗ್ಸ್ ಮೆನು ಬಳಸಿ.',
    },
    whatYouWillLearn: {
      en: [
        'Finding Display (Font Size & Brightness), Sound, Connections (Wi-Fi), and Battery inside Settings.',
        'Seeing how making text larger on your real phone makes every app easier to read.',
      ],
      hi: [
        'सेटिंग्स में Display (फ़ॉन्ट आकार व चमक), Sound, Wi-Fi और Battery ढूँढना।',
        'फ़ोन के अक्षर बड़े करने से हर ऐप पढ़ना कितना आसान हो जाता है।',
      ],
      kn: [
        'ಸೆಟ್ಟಿಂಗ್ಸ್‌ನಲ್ಲಿ Display (ಅಕ್ಷರ ಗಾತ್ರ & ಬೆಳಕು), Sound, Wi-Fi ಮತ್ತು Battery ಹುಡುಕುವುದು.',
        'ಫೋನ್‌ನಲ್ಲಿ ಅಕ್ಷರ ದೊಡ್ಡದು ಮಾಡುವುದರಿಂದ ಓದುವುದು ಹೇಗೆ ಸುಲಭವಾಗುತ್ತದೆ.',
      ],
    },
    simpleExplanation: {
      en: 'Settings is the control room of your smartphone. You don’t need to understand every technical word—just four friendly rows: Display, Sound, Network/Wi-Fi, and Security.',
      hi: 'सेटिंग्स आपके स्मार्टफ़ोन का नियंत्रण कक्ष है। आपको हर कठिन शब्द जानने की ज़रूरत नहीं—बस चार आसान हिस्से जानें: Display, Sound, Wi-Fi और Security।',
      kn: 'ಸೆಟ್ಟಿಂಗ್ಸ್ ನಿಮ್ಮ ಫೋನ್‌ನ ನಿಯಂತ್ರಣ ಕೊಠಡಿ. ಕೇವಲ ನಾಲ್ಕು ಮುಖ್ಯ ಭಾಗಗಳನ್ನು ತಿಳಿದರೆ ಸಾಕು: Display, Sound, Wi-Fi ಮತ್ತು Security.',
    },
    demoType: 'phone-settings',
    steps: [
      {
        id: 'ps-1',
        instruction: {
          en: 'Open Settings and tap "Display -> Larger Text" to preview easy-to-read big letters.',
          hi: 'सेटिंग्स खोलें और बड़े अक्षर देखने के लिए "Display -> Larger Text" दबाएँ।',
          kn: 'ಸೆಟ್ಟಿಂಗ್ಸ್ ತೆರೆದು ದೊಡ್ಡ ಅಕ್ಷರಗಳಿಗಾಗಿ "Display -> Larger Text" ಒತ್ತಿರಿ.',
        },
        highlightTarget: 'settings-text-size',
        actionLabel: { en: 'Switch to Large Phone Text', hi: 'फ़ोन के अक्षर बड़े करें', kn: 'ದೊಡ್ಡ ಅಕ್ಷರ ಆನ್ ಮಾಡಿ' },
        whatHappensNext: {
          en: 'Look how clear and comfortable the sample text looks now!',
          hi: 'देखिए अब नमूना अक्षर कितने बड़े और आरामदायक दिख रहे हैं!',
          kn: 'ನೋಡಿ ಈಗ ಪರದೆಯ ಮೇಲಿನ ಅಕ್ಷರಗಳು ಎಷ್ಟು ಸ್ಪಷ್ಟ ಮತ್ತು ಸುಲಭವಾಗಿ ಕಾಣಿಸುತ್ತವೆ!',
        },
      },
      {
        id: 'ps-2',
        instruction: {
          en: 'Tap "Battery Info" in Settings to see how to check battery health.',
          hi: 'बैटरी की स्थिति देखने के लिए सेटिंग्स में "Battery Info" दबाएँ।',
          kn: 'ಬ್ಯಾಟರಿ ವಿವರ ನೋಡಲು ಸೆಟ್ಟಿಂಗ್ಸ್‌ನಲ್ಲಿ "Battery Info" ಒತ್ತಿರಿ.',
        },
        highlightTarget: 'settings-battery',
        actionLabel: { en: 'Check Battery Info', hi: 'बैटरी जाँचें', kn: 'ಬ್ಯಾಟರಿ ಪರಿಶೀಲಿಸಿ' },
        whatHappensNext: {
          en: 'It shows remaining percentage and estimated hours left. Remember to charge before it drops below 20%.',
          hi: 'यह बची हुई बैटरी और समय दिखाता है। 20% से कम होने से पहले चार्ज पर लगाना अच्छा रहता है।',
          kn: 'ಇದು ಬಾಕಿ ಇರುವ ಬ್ಯಾಟರಿ ಶೇಕಡಾವಾರು ತೋರಿಸುತ್ತದೆ. 20% ಕ್ಕಿಂತ ಕಡಿಮೆಯಾಗುವ ಮೊದಲು ಚಾರ್ಜ್ ಮಾಡಿ.',
        },
      },
    ],
    knowledgeCheck: {
      question: {
        en: 'If letters inside all apps on your phone look too small to read comfortably, where do you go to make them larger?',
        hi: 'यदि आपके फ़ोन के सभी ऐप में अक्षर बहुत छोटे दिखें, तो उन्हें बड़ा करने के लिए कहाँ जाएँगे?',
        kn: 'ನಿಮ್ಮ ಫೋನ್‌ನ ಎಲ್ಲಾ ಆ್ಯಪ್‌ಗಳಲ್ಲಿ ಅಕ್ಷರಗಳು ಚಿಕ್ಕದಾಗಿ ಕಂಡರೆ ಅವುಗಳನ್ನು ದೊಡ್ಡದು ಮಾಡಲು ಎಲ್ಲಿಗೆ ಹೋಗಬೇಕು?',
      },
      options: {
        en: ['Settings -> Display -> Font / Text Size', 'Camera -> Flash', 'Contacts -> Delete'],
        hi: ['Settings -> Display -> अक्षर का आकार (Font Size)', 'Camera -> Flash', 'Contacts -> Delete'],
        kn: ['Settings -> Display -> Font Size', 'Camera -> Flash', 'Contacts -> Delete'],
      },
      correctIndex: 0,
      explanation: {
        en: 'Display settings let you enlarge font size across your whole phone in one step.',
        hi: 'Display सेटिंग्स में एक बार अक्षर बड़े करने से पूरे फ़ोन में पढ़ना आसान हो जाता है।',
        kn: 'Display ಸೆಟ್ಟಿಂಗ್ಸ್‌ನಲ್ಲಿ ಅಕ್ಷರ ಗಾತ್ರ ಹೆಚ್ಚಿಸಿದರೆ ಇಡೀ ಫೋನ್‌ನಲ್ಲಿ ಓದುವುದು ಸುಲಭವಾಗುತ್ತದೆ.',
      },
    },
  },
];
