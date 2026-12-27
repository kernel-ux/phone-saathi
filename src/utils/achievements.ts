import type { AchievementDef, ProgressState } from '../types';

export const ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'first-lesson',
    title: {
      en: 'First Lesson Completed',
      hi: 'पहला पाठ पूरा हुआ',
      kn: 'ಮೊದಲ ಪಾಠ ಪೂರ್ಣಗೊಂಡಿದೆ',
    },
    description: {
      en: 'You took your very first step in Phone Saathi. Every small step counts!',
      hi: 'आपने फ़ोन साथी में अपना पहला कदम बढ़ाया। हर छोटा कदम मायने रखता है!',
      kn: 'ಫೋನ್ ಸಾಥಿಯಲ್ಲಿ ನಿಮ್ಮ ಮೊದಲ ಹೆಜ್ಜೆ ಇಟ್ಟಿದ್ದೀರಿ. ಪ್ರತಿಯೊಂದು ಸಣ್ಣ ಹೆಜ್ಜೆಯೂ ಮುಖ್ಯ!',
    },
    iconName: 'award',
  },
  {
    id: 'smartphone-explorer',
    title: {
      en: 'Smartphone Explorer',
      hi: 'स्मार्टफ़ोन खोजकर्ता',
      kn: 'ಸ್ಮಾರ್ಟ್‌ಫೋನ್ ಅನ್ವೇಷಕ',
    },
    description: {
      en: 'Completed 5 or more smartphone basics lessons and tried practicing on the phone.',
      hi: 'स्मार्टफ़ोन की बुनियादी बातों के 5 या अधिक पाठ पूरे किए।',
      kn: '5 ಅಥವಾ ಹೆಚ್ಚು ಸ್ಮಾರ್ಟ್‌ಫೋನ್ ಮೂಲ ಪಾಠಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸಿದ್ದೀರಿ.',
    },
    iconName: 'smartphone',
  },
  {
    id: 'whatsapp-learner',
    title: {
      en: 'WhatsApp Learner',
      hi: 'व्हाट्सऐप शिक्षार्थी',
      kn: 'ವಾಟ್ಸಾಪ್ ಕಲಿಕಾರ್ಥಿ',
    },
    description: {
      en: 'Completed 4 or more WhatsApp lessons to stay safely connected with family.',
      hi: 'परिवार से सुरक्षित जुड़ने के लिए 4 या अधिक व्हाट्सऐप पाठ पूरे किए।',
      kn: 'ಕುಟುಂಬದೊಂದಿಗೆ ಸುರಕ್ಷಿತವಾಗಿ ಸಂಪರ್ಕದಲ್ಲಿರಲು 4 ಅಥವಾ ಹೆಚ್ಚು ವಾಟ್ಸಾಪ್ ಪಾಠಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸಿದ್ದೀರಿ.',
    },
    iconName: 'message',
  },
  {
    id: 'scam-spotter',
    title: {
      en: 'Scam Spotter',
      hi: 'धोखाधड़ी पहचानकर्ता',
      kn: 'ವಂಚನೆ ಗುರುತಿಸುವವರು',
    },
    description: {
      en: 'Completed 3 or more scam-awareness simulations or 5 scam safety lessons.',
      hi: '3 या अधिक धोखाधड़ी सिमुलेशन या 5 सुरक्षा पाठ पूरे किए।',
      kn: '3 ಅಥವಾ ಹೆಚ್ಚು ವಂಚನೆ ಅಭ್ಯಾಸಗಳು ಅಥವಾ 5 ಸುರಕ್ಷತಾ ಪಾಠಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸಿದ್ದೀರಿ.',
    },
    iconName: 'shield',
  },
  {
    id: 'digital-safety-champion',
    title: {
      en: 'Digital Safety Champion',
      hi: 'डिजिटल सुरक्षा चैंपियन',
      kn: 'ಡಿಜಿಟಲ್ ಸುರಕ್ಷತಾ ಚಾಂಪಿಯನ್',
    },
    description: {
      en: 'Completed the Final Digital Safety Assessment and mastered safe habits!',
      hi: 'अंतिम डिजिटल सुरक्षा मूल्यांकन पूरा किया और सुरक्षित आदतें सीखीं!',
      kn: 'ಅಂತಿಮ ಡಿಜಿಟಲ್ ಸುರಕ್ಷತಾ ಪರೀಕ್ಷೆಯನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ ಸುರಕ್ಷಿತ ಅಭ್ಯಾಸಗಳನ್ನು ಕಲಿತಿದ್ದೀರಿ!',
    },
    iconName: 'star',
  },
];

export function getUnlockedAchievements(progress: ProgressState): string[] {
  const unlocked: string[] = [];

  const totalCompleted =
    progress.completedSmartphoneLessons.length +
    progress.completedWhatsAppLessons.length +
    progress.completedPaymentTopics.length +
    progress.completedScamLessons.length +
    progress.completedScamSimulations.length +
    progress.completedPhoneExercises.length +
    Object.keys(progress.quizScores).length;

  if (totalCompleted >= 1) {
    unlocked.push('first-lesson');
  }

  if (progress.completedSmartphoneLessons.length >= 5) {
    unlocked.push('smartphone-explorer');
  }

  if (progress.completedWhatsAppLessons.length >= 4) {
    unlocked.push('whatsapp-learner');
  }

  if (
    progress.completedScamSimulations.length >= 3 ||
    progress.completedScamLessons.length >= 5
  ) {
    unlocked.push('scam-spotter');
  }

  if (progress.quizScores['final-assessment'] && progress.quizScores['final-assessment'].score >= 4) {
    unlocked.push('digital-safety-champion');
  }

  return unlocked;
}
