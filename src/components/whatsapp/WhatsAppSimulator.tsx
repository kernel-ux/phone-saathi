import React, { useState } from 'react';
import {
  AlertTriangle,
  Ban,
  Camera,
  CheckCircle2,
  Flag,
  Mic,
  Pause,
  Phone,
  PhoneOff,
  Play,
  Send,
  ShieldAlert,
  Video,
  Volume2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { DemoFlowerPhoto } from '../common/Illustrations';
import { speakText, stopSpeaking } from '../../utils/speech';

interface SimChatMessage {
  id: string;
  sender: 'them' | 'me';
  text?: string;
  photoVariant?: 'flower' | 'tea';
  isVoice?: boolean;
  isSuspicious?: boolean;
  time: string;
}

interface SimContact {
  id: string;
  name: string;
  status: string;
  isSaved: boolean;
  isGroup?: boolean;
  isSuspicious?: boolean;
  avatarColor: string;
  initial: string;
  initialMessages: SimChatMessage[];
}

const INITIAL_CONTACTS: SimContact[] = [
  {
    id: 'ananya',
    name: 'Ananya (Granddaughter)',
    status: 'Saved Contact • Family',
    isSaved: true,
    avatarColor: 'bg-teal-700 text-white',
    initial: 'A',
    initialMessages: [
      {
        id: 'm1',
        sender: 'them',
        text: 'Namaste Dadi! How are you doing today?',
        time: '9:30 AM',
      },
      {
        id: 'm2',
        sender: 'them',
        isVoice: true,
        time: '9:31 AM',
      },
    ],
  },
  {
    id: 'ramesh',
    name: 'Ramesh (Neighbour)',
    status: 'Saved Contact • Neighbour',
    isSaved: true,
    avatarColor: 'bg-amber-700 text-white',
    initial: 'R',
    initialMessages: [
      {
        id: 'm3',
        sender: 'them',
        text: 'Good morning! Are we going for the evening park walk at 5:30 PM?',
        time: '8:45 AM',
      },
    ],
  },
  {
    id: 'walk-group',
    name: 'Morning Walk Group',
    status: 'Group • 8 Saved Neighbours',
    isSaved: true,
    isGroup: true,
    avatarColor: 'bg-emerald-700 text-white',
    initial: 'M',
    initialMessages: [
      {
        id: 'm4',
        sender: 'them',
        text: 'Sharma ji: Lovely cool breeze in the park today!',
        time: '7:10 AM',
      },
    ],
  },
  {
    id: 'unknown-scam',
    name: '+91 98000 00112 (Unknown)',
    status: 'UNSAVED NUMBER • Be Careful',
    isSaved: false,
    isSuspicious: true,
    avatarColor: 'bg-red-700 text-white',
    initial: '?',
    initialMessages: [
      {
        id: 'm5',
        sender: 'them',
        text: 'CONGRATULATIONS! Your mobile number WON ₹25,00,000 Lucky Prize! Send ₹4,500 processing fee & click [fictional-prize-demo — disabled non-link] today!',
        isSuspicious: true,
        time: '10:02 AM',
      },
    ],
  },
];

export const WhatsAppSimulator: React.FC = () => {
  const { preferences, ui } = useApp();
  const [selectedId, setSelectedId] = useState<string>('ananya');
  const [messagesByChat, setMessagesByChat] = useState<Record<string, SimChatMessage[]>>(() => {
    const init: Record<string, SimChatMessage[]> = {};
    for (const c of INITIAL_CONTACTS) init[c.id] = c.initialMessages;
    return init;
  });
  const [draft, setDraft] = useState('');
  const [blockedIds, setBlockedIds] = useState<string[]>([]);
  const [reportedIds, setReportedIds] = useState<string[]>([]);
  const [showClues, setShowClues] = useState(false);
  const [voicePlaying, setVoicePlaying] = useState(false);
  const [activeCall, setActiveCall] = useState<{ mode: 'voice' | 'video'; name: string } | null>(
    null
  );
  const [callMuted, setCallMuted] = useState(false);

  const selectedContact = INITIAL_CONTACTS.find((c) => c.id === selectedId) ?? INITIAL_CONTACTS[0];
  const messages = messagesByChat[selectedContact.id] ?? [];
  const isBlocked = blockedIds.includes(selectedContact.id);
  const isReported = reportedIds.includes(selectedContact.id);

  const sendMessage = (textToSend?: string) => {
    const content = (textToSend ?? draft).trim();
    if (!content || isBlocked) return;
    const msg: SimChatMessage = {
      id: `me-${Date.now()}`,
      sender: 'me',
      text: content,
      time: 'Just now',
    };
    setMessagesByChat((prev) => ({
      ...prev,
      [selectedContact.id]: [...(prev[selectedContact.id] ?? []), msg],
    }));
    if (!textToSend) setDraft('');
  };

  const sendPracticePhoto = () => {
    if (isBlocked) return;
    const msg: SimChatMessage = {
      id: `photo-${Date.now()}`,
      sender: 'me',
      photoVariant: 'flower',
      text: 'Garden Rose (Practice Photo)',
      time: 'Just now',
    };
    setMessagesByChat((prev) => ({
      ...prev,
      [selectedContact.id]: [...(prev[selectedContact.id] ?? []), msg],
    }));
  };

  const toggleVoiceNote = () => {
    if (voicePlaying) {
      stopSpeaking();
      setVoicePlaying(false);
      return;
    }
    setVoicePlaying(true);
    const res = speakText(
      'Namaste Dadi! Can we do a video call at 6 PM today?',
      preferences.language,
      () => setVoicePlaying(true),
      () => setVoicePlaying(false),
      () => setVoicePlaying(false)
    );
    if (!res.started) {
      // Keep visual transcript visible even if browser TTS is unavailable
      setTimeout(() => setVoicePlaying(false), 2500);
    }
  };

  return (
    <div className="space-y-4">
      {/* Persistent Simulation Warning Banner */}
      <div
        role="note"
        className="flex flex-wrap items-center gap-3 rounded-2xl border-2 border-[var(--ps-accent)] bg-[var(--ps-surface-amber)] p-4"
      >
        <ShieldAlert className="h-6 w-6 shrink-0 text-[var(--ps-accent)]" aria-hidden="true" />
        <p className="text-base font-bold text-[var(--ps-text)]">{ui.whatsapp.simBanner}</p>
      </div>

      {/* Main Two-Column Simulated WhatsApp Layout */}
      <div className="ps-card overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left Chat List */}
          <div className="min-w-0 border-b border-[var(--ps-border)] bg-[var(--ps-bg)] md:col-span-4 md:border-b-0 md:border-r">
            <div className="border-b border-[var(--ps-border)] bg-[#075E54] px-4 py-3 text-white">
              <p className="text-base font-bold">WhatsApp Practice Chats</p>
              <p className="text-xs text-emerald-100">Safe Learning Simulation</p>
            </div>

            <ul className="divide-y divide-[var(--ps-border)]" aria-label="Practice chat contacts">
              {INITIAL_CONTACTS.map((c) => {
                const active = c.id === selectedContact.id;
                return (
                  <li key={c.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedId(c.id);
                        setShowClues(false);
                      }}
                      className={`flex min-h-[68px] w-full items-center gap-3 px-4 py-3 text-left transition-colors ${
                        active
                          ? 'bg-[var(--ps-surface-teal)]'
                          : 'bg-[var(--ps-surface)] hover:bg-[var(--ps-surface-alt)]'
                      }`}
                    >
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-lg font-bold ${c.avatarColor}`}
                        aria-hidden="true"
                      >
                        {c.initial}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-base font-bold text-[var(--ps-text)]">
                          {c.name}
                        </span>
                        <span
                          className={`block truncate text-xs font-bold ${
                            c.isSuspicious ? 'text-[var(--ps-danger)]' : 'text-[var(--ps-text-muted)]'
                          }`}
                        >
                          {c.status}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Right Conversation Pane */}
          <div className="relative flex min-h-[460px] min-w-0 flex-col justify-between bg-[#EFEAE2] md:col-span-8">
            {/* Simulated Call Overlay */}
            {activeCall && (
              <div
                role="dialog"
                aria-label={ui.whatsapp.callActiveTitle}
                className="absolute inset-0 z-20 flex flex-col items-center justify-between bg-slate-900 p-6 text-center text-white"
              >
                <div className="mt-4 space-y-2">
                  <span className="inline-block rounded-full bg-teal-700 px-3 py-1 text-xs font-bold">
                    {ui.whatsapp.callActiveTitle}
                  </span>
                  <h3 className="text-2xl font-bold">{activeCall.name}</h3>
                  <p className="text-sm text-emerald-300">
                    {activeCall.mode === 'video'
                      ? 'Simulated Video Call Connected (Camera Safe Demo)'
                      : 'Simulated Voice Call Connected'}
                  </p>
                </div>

                {activeCall.mode === 'video' && (
                  <div className="my-4 flex h-40 w-full max-w-xs items-center justify-center rounded-2xl border-2 border-teal-500 bg-slate-800 p-4 text-sm text-slate-200">
                    Friendly waving family video preview (fictional practice view)
                  </div>
                )}

                <div className="flex flex-wrap justify-center gap-4 pb-4">
                  <button
                    type="button"
                    onClick={() => setCallMuted((m) => !m)}
                    className="min-h-[48px] rounded-full bg-slate-700 px-5 py-2.5 text-sm font-bold text-white"
                  >
                    {callMuted ? 'Unmute Mic' : 'Mute Mic'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCall(null);
                      setCallMuted(false);
                    }}
                    className="min-h-[48px] inline-flex items-center gap-2 rounded-full bg-red-600 px-6 py-2.5 text-base font-bold text-white"
                  >
                    <PhoneOff className="h-5 w-5" aria-hidden="true" />
                    <span>{ui.whatsapp.endCallBtn}</span>
                  </button>
                </div>
              </div>
            )}

            {/* Chat Top Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 bg-[#075E54] px-4 py-3 text-white">
              <div>
                <h3 className="text-lg font-bold leading-snug">{selectedContact.name}</h3>
                <p className="text-xs text-emerald-100">{selectedContact.status}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {selectedContact.isSaved && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveCall({ mode: 'voice', name: selectedContact.name })
                      }
                      className="min-h-[44px] inline-flex items-center gap-1.5 rounded-lg bg-white/15 px-3 py-1.5 text-sm font-bold text-white hover:bg-white/25"
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      <span>{ui.whatsapp.voiceCallBtn}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveCall({ mode: 'video', name: selectedContact.name })
                      }
                      className="min-h-[44px] inline-flex items-center gap-1.5 rounded-lg bg-white/15 px-3 py-1.5 text-sm font-bold text-white hover:bg-white/25"
                    >
                      <Video className="h-4 w-4" aria-hidden="true" />
                      <span>{ui.whatsapp.videoCallBtn}</span>
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Unknown Sender Warning & Action Strip */}
            {!selectedContact.isSaved && (
              <div className="border-b-2 border-red-300 bg-red-50 p-3.5 text-slate-900">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="flex items-center gap-2 text-sm font-bold text-red-900">
                    <AlertTriangle className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span>Unsaved unknown number! Never trust prize claims or urgent links.</span>
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setShowClues((s) => !s)}
                      className="min-h-[42px] rounded-lg border-2 border-amber-700 bg-amber-100 px-3 py-1 text-xs font-bold text-slate-950"
                    >
                      {showClues ? 'Hide Warning Signs' : 'Inspect Warning Signs'}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setBlockedIds((b) =>
                          b.includes(selectedContact.id) ? b : [...b, selectedContact.id]
                        )
                      }
                      className="min-h-[42px] inline-flex items-center gap-1 rounded-lg bg-red-700 px-3 py-1 text-xs font-bold text-white"
                    >
                      <Ban className="h-4 w-4" aria-hidden="true" />
                      <span>{ui.whatsapp.blockBtn}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setReportedIds((r) =>
                          r.includes(selectedContact.id) ? r : [...r, selectedContact.id]
                        );
                        setBlockedIds((b) =>
                          b.includes(selectedContact.id) ? b : [...b, selectedContact.id]
                        );
                      }}
                      className="min-h-[42px] inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1 text-xs font-bold text-white"
                    >
                      <Flag className="h-4 w-4" aria-hidden="true" />
                      <span>{ui.whatsapp.reportBtn}</span>
                    </button>
                  </div>
                </div>

                {showClues && (
                  <ul className="mt-2.5 list-disc space-y-1 pl-5 text-sm text-red-950">
                    <li>Sender is NOT in your saved Contacts (+91 98000 00112).</li>
                    <li>Promises ₹25,00,000 prize from a lucky draw you never entered.</li>
                    <li>Asks you to pay a ₹4,500 "processing fee" and click a suspicious link.</li>
                  </ul>
                )}
              </div>
            )}

            {/* Chat Messages Stream */}
            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl border p-3.5 shadow-sm ${
                      msg.sender === 'me'
                        ? 'border-emerald-300 bg-[#D9FDD3] text-slate-950'
                        : msg.isSuspicious
                          ? 'border-red-400 bg-white text-slate-950'
                          : 'border-slate-200 bg-white text-slate-950'
                    }`}
                  >
                    {msg.photoVariant && (
                      <div className="mb-2 h-36 w-full max-w-[208px] overflow-hidden rounded-xl border border-slate-300">
                        <DemoFlowerPhoto variant={msg.photoVariant} label={msg.text} />
                      </div>
                    )}

                    {msg.isVoice ? (
                      <div className="space-y-2">
                        <button
                          type="button"
                          onClick={toggleVoiceNote}
                          className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-teal-700 px-3.5 py-2 text-sm font-bold text-white"
                        >
                          {voicePlaying ? (
                            <Pause className="h-4 w-4" aria-hidden="true" />
                          ) : (
                            <Play className="h-4 w-4" aria-hidden="true" />
                          )}
                          <Volume2 className="h-4 w-4" aria-hidden="true" />
                          <span>{ui.whatsapp.playVoiceMsg} (0:06)</span>
                        </button>
                        <p className="rounded-lg bg-slate-100 px-2.5 py-1.5 text-sm text-slate-800">
                          {ui.whatsapp.voiceMsgTranscript}
                        </p>
                      </div>
                    ) : (
                      <p className="text-base leading-relaxed">{msg.text}</p>
                    )}

                    <span className="mt-1 block text-right text-xs text-slate-600">{msg.time}</span>
                  </div>
                </div>
              ))}

              {isBlocked && (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-xl border-2 border-green-600 bg-green-50 p-3.5 text-sm font-bold text-green-950"
                >
                  <CheckCircle2 className="mr-1.5 inline h-5 w-5 text-green-700" aria-hidden="true" />
                  {isReported ? ui.whatsapp.reportedNotice : ui.whatsapp.blockedNotice}
                </div>
              )}
            </div>

            {/* Bottom Input & Quick Practice Actions */}
            <div className="space-y-2.5 border-t border-slate-300 bg-[#F0F2F5] p-3">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={isBlocked}
                  onClick={sendPracticePhoto}
                  className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl border border-slate-400 bg-white px-3 py-1.5 text-sm font-bold text-slate-900 disabled:opacity-50"
                >
                  <Camera className="h-4 w-4 text-teal-700" aria-hidden="true" />
                  <span>{ui.whatsapp.sendPhotoBtn}</span>
                </button>
                <button
                  type="button"
                  disabled={isBlocked}
                  onClick={() => sendMessage('Namaste! Everything is fine here.')}
                  className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl border border-slate-400 bg-white px-3 py-1.5 text-sm font-bold text-slate-900 disabled:opacity-50"
                >
                  <Mic className="h-4 w-4 text-teal-700" aria-hidden="true" />
                  <span>Quick Reply: &ldquo;Namaste!&rdquo;</span>
                </button>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendMessage();
                }}
                className="flex flex-wrap gap-2 sm:flex-nowrap"
              >
                <label htmlFor="wa-sim-input" className="sr-only">
                  {ui.whatsapp.typePlaceholder}
                </label>
                <input
                  id="wa-sim-input"
                  type="text"
                  disabled={isBlocked}
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder={ui.whatsapp.typePlaceholder}
                  className="min-h-[48px] min-w-0 flex-1 basis-44 rounded-xl border-2 border-slate-400 bg-white px-3.5 text-base text-slate-950 disabled:opacity-50"
                />
                <button
                  type="submit"
                  disabled={isBlocked || !draft.trim()}
                  className="min-h-[48px] shrink-0 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#075E54] px-4 sm:px-5 text-base font-bold text-white disabled:opacity-50"
                >
                  <Send className="h-5 w-5" aria-hidden="true" />
                  <span>{ui.whatsapp.sendBtn}</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
