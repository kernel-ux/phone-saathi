export type Language = 'en' | 'hi' | 'kn';

export type TextSize = 'normal' | 'large' | 'xlarge';

export type PageId =
  | 'home'
  | 'smartphone'
  | 'whatsapp'
  | 'payments'
  | 'scams'
  | 'scam-simulator'
  | 'phone-simulator'
  | 'quizzes'
  | 'progress'
  | 'help';

export type LocalizedText = Record<Language, string>;

export type LocalizedList = Record<Language, string[]>;

export type SmartphoneDemoType =
  | 'home-screen'
  | 'icons-apps'
  | 'lock-unlock'
  | 'volume'
  | 'brightness'
  | 'wifi'
  | 'mobile-data'
  | 'calls'
  | 'save-contact'
  | 'sms'
  | 'take-photo'
  | 'find-photos'
  | 'camera-controls'
  | 'install-apps'
  | 'update-apps'
  | 'app-permissions'
  | 'screen-lock'
  | 'phone-settings';

export interface LessonStep {
  id: string;
  instruction: LocalizedText;
  highlightTarget: string;
  whatHappensNext: LocalizedText;
  actionLabel: LocalizedText;
}

export interface KnowledgeCheck {
  question: LocalizedText;
  options: LocalizedList;
  correctIndex: number;
  explanation: LocalizedText;
}

export interface SmartphoneLesson {
  id: string;
  order: number;
  category: 'basics' | 'controls' | 'connectivity' | 'communication' | 'camera' | 'safety';
  title: LocalizedText;
  summary: LocalizedText;
  whatYouWillLearn: LocalizedList;
  simpleExplanation: LocalizedText;
  demoType: SmartphoneDemoType;
  steps: LessonStep[];
  knowledgeCheck: KnowledgeCheck;
}

export interface WhatsAppLesson {
  id: string;
  order: number;
  title: LocalizedText;
  summary: LocalizedText;
  steps: LocalizedList;
  safetyTip: LocalizedText;
  tryInSimulatorPrompt: LocalizedText;
}

export interface ScamLesson {
  id: string;
  order: number;
  category: 'calls' | 'messages' | 'payments' | 'apps';
  title: LocalizedText;
  shortTag: LocalizedText;
  whatIsIt: LocalizedText;
  howItHappens: LocalizedText;
  exampleLabel: LocalizedText;
  exampleTitle: LocalizedText;
  exampleSender: string;
  exampleMessage: LocalizedText;
  warningSigns: LocalizedList;
  neverShare: LocalizedList;
  whatToDo: LocalizedList;
  ifAlreadyAffected: LocalizedList;
}

export interface ScamSimChoice {
  id: string;
  label: LocalizedText;
  isCorrect: boolean;
  feedbackTitle: LocalizedText;
  feedbackBody: LocalizedText;
}

export interface ScamSimulation {
  id: 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G';
  code: string;
  type: 'sms' | 'call' | 'upi' | 'whatsapp' | 'qr' | 'support' | 'digital-arrest';
  title: LocalizedText;
  subtitle: LocalizedText;
  promptQuestion: LocalizedText;
  senderName: string;
  senderDetail: string;
  scenarioVisualTitle: LocalizedText;
  scenarioBody: LocalizedText;
  scenarioBadge?: LocalizedText;
  amountText?: string;
  choices: ScamSimChoice[];
  warningSigns: LocalizedList;
  realWorldLesson: LocalizedText;
}

export interface QuizQuestion {
  id: string;
  question: LocalizedText;
  options: LocalizedList;
  correctIndex: number;
  explanation: LocalizedText;
}

export interface QuizModule {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  badgeHint: LocalizedText;
  questions: QuizQuestion[];
}

export interface PhoneExercise {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  targetScreen: string;
  hint: LocalizedText;
  successMessage: LocalizedText;
}

export interface AchievementDef {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  iconName: 'award' | 'smartphone' | 'message' | 'shield' | 'star';
}

export interface ProgressState {
  completedSmartphoneLessons: string[];
  inProgressSmartphoneLessons: string[];
  completedWhatsAppLessons: string[];
  completedPaymentTopics: string[];
  completedScamLessons: string[];
  completedScamSimulations: string[];
  completedPhoneExercises: string[];
  quizScores: Record<string, { score: number; total: number; lastAttemptAt: string }>;
  recentActivity: Array<{
    id: string;
    label: string;
    page: PageId;
    itemId?: string;
    timestamp: string;
  }>;
  activeDates: string[]; // YYYY-MM-DD local dates
  lastVisitedAt: string;
}

export interface UserPreferences {
  language: Language;
  textSize: TextSize;
  highContrast: boolean;
  reducedMotion: boolean;
}
