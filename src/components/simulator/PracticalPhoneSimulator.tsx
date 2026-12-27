import React, { useState } from 'react';
import {
  ArrowLeft,
  BatteryCharging,
  Camera,
  CheckCircle2,
  HelpCircle,
  Home,
  Image as ImageIcon,
  Lock,
  MessageCircle,
  MessageSquare,
  Phone,
  Plus,
  Settings,
  ShieldAlert,
  ShieldCheck,
  Unlock,
  Volume2,
  Wifi,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { PHONE_EXERCISES } from '../../data/phoneExercises';
import { tText } from '../../i18n';
import { PageBanner } from '../common/PageBanner';
import { DemoFlowerPhoto } from '../common/Illustrations';

type PhoneScreen =
  | 'home'
  | 'phone'
  | 'messages'
  | 'whatsapp'
  | 'camera'
  | 'gallery'
  | 'settings'
  | 'wifi'
  | 'permissions';

interface SimContact {
  id: string;
  name: string;
  number: string;
}

interface GalleryItem {
  id: string;
  title: string;
  variant: 'flower' | 'tea' | 'temple';
}

export const PracticalPhoneSimulator: React.FC = () => {
  const { preferences, progress, markPhoneExerciseCompleted, ui } = useApp();
  const lang = preferences.language;

  const [screenHistory, setScreenHistory] = useState<PhoneScreen[]>(['home']);
  const currentScreen = screenHistory[screenHistory.length - 1];

  const [isLocked, setIsLocked] = useState(false);
  const [volume, setVolume] = useState(65);
  const [brightness, setBrightness] = useState(85);
  const [wifiOn, setWifiOn] = useState(false);
  const [connectedWifi, setConnectedWifi] = useState<string | null>(null);

  const [contacts, setContacts] = useState<SimContact[]>([
    { id: 'c1', name: 'Meera (Daughter)', number: '+91 90000 00105 (Demo)' },
    { id: 'c2', name: 'Ananya (Granddaughter)', number: '+91 90000 00108 (Demo)' },
  ]);
  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [contactSavedBanner, setContactSavedBanner] = useState(false);

  const [photos, setPhotos] = useState<GalleryItem[]>([
    { id: 'p1', title: 'Garden Rose', variant: 'flower' },
    { id: 'p2', title: 'Evening Chai', variant: 'tea' },
    { id: 'p3', title: 'Morning Temple', variant: 'temple' },
  ]);
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryItem | null>(null);
  const [cameraSnapNotice, setCameraSnapNotice] = useState(false);
  const [frontCamera, setFrontCamera] = useState(false);

  const [smsFlagged, setSmsFlagged] = useState(false);
  const [torchContactsAllowed, setTorchContactsAllowed] = useState(true);
  const [waMessages, setWaMessages] = useState([
    { id: 'w1', from: 'Ananya', text: 'Namaste Dadi! Practice chatting safely here.' },
  ]);
  const [waDraft, setWaDraft] = useState('');

  const [visibleHints, setVisibleHints] = useState<Record<string, boolean>>({});
  const [activeHintScreen, setActiveHintScreen] = useState<string | null>(null);

  const goToScreen = (next: PhoneScreen) => {
    setScreenHistory((prev) => (prev[prev.length - 1] === next ? prev : [...prev, next]));
    setSelectedPhoto(null);
  };

  const goBackPhone = () => {
    setSelectedPhoto(null);
    setScreenHistory((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev));
  };

  const goHomePhone = () => {
    setSelectedPhoto(null);
    setScreenHistory(['home']);
  };

  const completeExercise = (exId: string) => {
    const found = PHONE_EXERCISES.find((e) => e.id === exId);
    if (found) {
      markPhoneExerciseCompleted(exId, tText(found.title, lang));
    }
  };

  const handleSaveContact = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = newName.trim() || 'Dr. Nair';
    const cleanNum = newPhone.trim() || '+91 90000 00199 (Demo)';
    setContacts((prev) => [
      ...prev,
      { id: `c-${Date.now()}`, name: cleanName, number: cleanNum },
    ]);
    setNewName('');
    setNewPhone('');
    setContactSavedBanner(true);
    completeExercise('ex-save-contact');
  };

  const handleVolumeChange = (newVol: number) => {
    setVolume(Math.max(10, Math.min(100, newVol)));
    completeExercise('ex-adjust-volume');
  };

  const handleTakePhoto = () => {
    const added: GalleryItem = {
      id: `snap-${Date.now()}`,
      title: frontCamera ? 'Selfie Practice' : 'New Flower Photo',
      variant: frontCamera ? 'tea' : 'flower',
    };
    setPhotos((prev) => [added, ...prev]);
    setCameraSnapNotice(true);
    setTimeout(() => setCameraSnapNotice(false), 2000);
  };

  const handleOpenPhoto = (item: GalleryItem) => {
    setSelectedPhoto(item);
    completeExercise('ex-find-photos');
  };

  const handleToggleTorchPerm = () => {
    const next = !torchContactsAllowed;
    setTorchContactsAllowed(next);
    if (!next) {
      completeExercise('ex-check-permission');
    }
  };

  const handleFlagSms = () => {
    setSmsFlagged(true);
    completeExercise('ex-spot-sms');
  };

  const handleConnectHomeWifi = () => {
    setConnectedWifi('Home_Fiber_Demo');
    completeExercise('ex-connect-wifi');
  };

  const screenApps: Array<{
    id: PhoneScreen;
    label: string;
    color: string;
    icon: React.ReactNode;
  }> = [
    {
      id: 'phone',
      label: ui.phoneSim.apps.phone,
      color: 'border-green-300 bg-green-50 text-green-950',
      icon: <Phone className="h-6 w-6 text-green-700" aria-hidden="true" />,
    },
    {
      id: 'messages',
      label: ui.phoneSim.apps.messages,
      color: 'border-sky-300 bg-sky-50 text-sky-950',
      icon: <MessageSquare className="h-6 w-6 text-sky-700" aria-hidden="true" />,
    },
    {
      id: 'whatsapp',
      label: ui.phoneSim.apps.whatsapp,
      color: 'border-emerald-300 bg-emerald-50 text-emerald-950',
      icon: <MessageCircle className="h-6 w-6 text-emerald-700" aria-hidden="true" />,
    },
    {
      id: 'camera',
      label: ui.phoneSim.apps.camera,
      color: 'border-amber-300 bg-amber-50 text-amber-950',
      icon: <Camera className="h-6 w-6 text-amber-700" aria-hidden="true" />,
    },
    {
      id: 'gallery',
      label: ui.phoneSim.apps.gallery,
      color: 'border-purple-300 bg-purple-50 text-purple-950',
      icon: <ImageIcon className="h-6 w-6 text-purple-700" aria-hidden="true" />,
    },
    {
      id: 'settings',
      label: ui.phoneSim.apps.settings,
      color: 'border-slate-300 bg-slate-100 text-slate-900',
      icon: <Settings className="h-6 w-6 text-slate-700" aria-hidden="true" />,
    },
    {
      id: 'wifi',
      label: ui.phoneSim.apps.wifi,
      color: 'border-teal-300 bg-teal-50 text-teal-950',
      icon: <Wifi className="h-6 w-6 text-teal-700" aria-hidden="true" />,
    },
    {
      id: 'permissions',
      label: ui.phoneSim.apps.permissions,
      color: 'border-orange-300 bg-orange-50 text-orange-950',
      icon: <ShieldCheck className="h-6 w-6 text-orange-700" aria-hidden="true" />,
    },
  ];

  const hiApp = (appId: PhoneScreen) =>
    activeHintScreen === appId ? 'ps-sim-highlight' : '';

  return (
    <div className="space-y-6">
      <PageBanner
        title={ui.phoneSim.pageTitle}
        subtitle={ui.phoneSim.pageSubtitle}
        speakContent={`${ui.phoneSim.pageTitle}. ${ui.phoneSim.pageSubtitle}`}
      />

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        {/* Interactive Simplified Smartphone */}
        <div className="flex min-w-0 flex-col items-center lg:col-span-6">
          <div className="mb-3 rounded-full bg-[var(--ps-surface-amber)] px-4 py-1 text-sm font-bold text-[var(--ps-accent)]">
            {ui.phoneSim.simLabel}
          </div>

          <div className="flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row sm:gap-0">
            <div
              className="w-full max-w-[310px] sm:w-[340px] sm:max-w-none rounded-[2.3rem] border-4 border-slate-800 bg-slate-900 p-3 shadow-2xl"
              aria-label="Interactive practice smartphone"
            >
              <div
                className="flex min-h-[500px] flex-col justify-between overflow-hidden rounded-[1.7rem] bg-white text-slate-950 transition-opacity"
                style={{ opacity: Math.max(0.5, brightness / 100) }}
              >
                {/* Status Bar */}
                <div className="flex items-center justify-between border-b border-slate-200 bg-slate-100 px-3.5 py-2 text-xs font-bold text-slate-800">
                  <span>10:30 AM</span>
                  <span className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1">
                      <Volume2 className="h-3.5 w-3.5 text-slate-700" aria-hidden="true" />
                      {volume}%
                    </span>
                    {connectedWifi && (
                      <Wifi className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
                    )}
                    <span className="inline-flex items-center gap-0.5">
                      <BatteryCharging className="h-4 w-4 text-green-700" aria-hidden="true" />
                      88%
                    </span>
                  </span>
                </div>

                {/* Main Screen Body */}
                <div className="flex-1 overflow-y-auto p-3.5">
                  {isLocked ? (
                    <div className="flex h-full flex-col items-center justify-center space-y-4 rounded-2xl bg-slate-900 p-6 text-center text-white">
                      <Lock className="h-10 w-10 text-amber-300" aria-hidden="true" />
                      <div className="text-3xl font-bold">10:30 AM</div>
                      <p className="text-xs text-slate-200">{ui.phoneSim.lockScreenMsg}</p>
                      <button
                        type="button"
                        onClick={() => setIsLocked(false)}
                        className="min-h-[48px] inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2 text-sm font-bold text-white"
                      >
                        <Unlock className="h-4 w-4" aria-hidden="true" />
                        <span>{ui.phoneSim.unlockBtn}</span>
                      </button>
                    </div>
                  ) : currentScreen === 'home' ? (
                    <div className="grid grid-cols-2 gap-2.5">
                      {screenApps.map((app) => (
                        <button
                          key={app.id}
                          type="button"
                          onClick={() => goToScreen(app.id)}
                          className={`flex min-h-[82px] flex-col items-center justify-center gap-1.5 rounded-2xl border-2 p-2.5 text-center text-xs font-bold transition-transform active:scale-95 ${app.color} ${hiApp(app.id)}`}
                        >
                          {app.icon}
                          <span>{app.label}</span>
                        </button>
                      ))}
                    </div>
                  ) : currentScreen === 'phone' ? (
                    <div className="space-y-3">
                      <h3 className="text-base font-bold text-slate-900">
                        {ui.phoneSim.apps.phone}
                      </h3>

                      <form onSubmit={handleSaveContact} className="space-y-2 rounded-xl border border-slate-300 bg-slate-50 p-3">
                        <p className="flex items-center gap-1 text-xs font-bold text-teal-900">
                          <Plus className="h-4 w-4" aria-hidden="true" />
                          Save New Contact (Practice)
                        </p>
                        <label className="block text-xs font-bold">
                          Name
                          <input
                            type="text"
                            value={newName}
                            onChange={(e) => setNewName(e.target.value)}
                            placeholder="e.g. Dr. Nair"
                            className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-400 bg-white px-2.5 text-xs"
                          />
                        </label>
                        <label className="block text-xs font-bold">
                          Demo Phone Number
                          <input
                            type="text"
                            value={newPhone}
                            onChange={(e) => setNewPhone(e.target.value)}
                            placeholder="e.g. +91 90000 00199"
                            className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-400 bg-white px-2.5 text-xs"
                          />
                        </label>
                        <button
                          type="submit"
                          className="min-h-[44px] w-full rounded-xl bg-green-700 text-xs font-bold text-white"
                        >
                          Save Contact
                        </button>
                      </form>

                      {contactSavedBanner && (
                        <p className="rounded-lg bg-green-100 p-2 text-xs font-bold text-green-900">
                          Contact saved!
                        </p>
                      )}

                      <ul className="space-y-1.5">
                        {contacts.map((c) => (
                          <li
                            key={c.id}
                            className="rounded-lg border border-slate-200 bg-white p-2.5 text-xs"
                          >
                            <div className="font-bold text-slate-900">{c.name}</div>
                            <div className="text-slate-600">{c.number}</div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : currentScreen === 'messages' ? (
                    <div className="space-y-3">
                      <h3 className="text-base font-bold text-slate-900">
                        {ui.phoneSim.apps.messages}
                      </h3>

                      <div className="rounded-xl border border-green-300 bg-green-50 p-3 text-xs">
                        <p className="font-bold text-green-950">Meera (Saved Contact)</p>
                        <p className="mt-1 text-slate-800">
                          &ldquo;Good morning Amma! Call me after breakfast.&rdquo;
                        </p>
                      </div>

                      <div className="space-y-2 rounded-xl border-2 border-red-400 bg-red-50 p-3 text-xs">
                        <p className="font-bold text-red-900">VM-990122 (Unknown)</p>
                        <p className="text-slate-900">
                          &ldquo;URGENT: You won ₹10 Lakh! Tap [fictional-prize-demo — disabled non-link] & pay ₹500 fee in 1 hr!&rdquo;
                        </p>
                        <button
                          type="button"
                          onClick={handleFlagSms}
                          className={`min-h-[42px] w-full rounded-lg font-bold text-white ${
                            smsFlagged ? 'bg-green-700' : 'bg-red-700'
                          }`}
                        >
                          {smsFlagged ? 'Marked as Suspicious ✓' : 'Mark as Suspicious'}
                        </button>
                      </div>
                    </div>
                  ) : currentScreen === 'whatsapp' ? (
                    <div className="space-y-3">
                      <div className="rounded-lg bg-[#075E54] p-2.5 text-xs font-bold text-white">
                        WhatsApp Practice Demo — Ananya
                      </div>
                      <div className="space-y-2 rounded-xl bg-[#EFEAE2] p-3">
                        {waMessages.map((m) => (
                          <div
                            key={m.id}
                            className={`rounded-lg p-2 text-xs ${
                              m.from === 'You' ? 'ml-6 bg-[#D9FDD3]' : 'mr-6 bg-white'
                            }`}
                          >
                            <strong>{m.from}:</strong> {m.text}
                          </div>
                        ))}
                      </div>
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          if (!waDraft.trim()) return;
                          setWaMessages((prev) => [
                            ...prev,
                            { id: `w-${Date.now()}`, from: 'You', text: waDraft.trim() },
                          ]);
                          setWaDraft('');
                        }}
                        className="flex gap-1.5"
                      >
                        <input
                          type="text"
                          value={waDraft}
                          onChange={(e) => setWaDraft(e.target.value)}
                          placeholder="Type message..."
                          aria-label="WhatsApp practice input"
                          className="min-h-[40px] min-w-0 flex-1 rounded-lg border border-slate-400 px-2 text-xs"
                        />
                        <button
                          type="submit"
                          className="min-h-[40px] rounded-lg bg-[#075E54] px-3 text-xs font-bold text-white"
                        >
                          Send
                        </button>
                      </form>
                    </div>
                  ) : currentScreen === 'camera' ? (
                    <div className="space-y-3 text-center">
                      <h3 className="text-base font-bold">{ui.phoneSim.apps.camera}</h3>
                      <div className="h-44 overflow-hidden rounded-xl border-2 border-slate-300">
                        {frontCamera ? (
                          <DemoFlowerPhoto variant="tea" label="Front camera preview" />
                        ) : (
                          <DemoFlowerPhoto variant="flower" label="Rear camera flower viewfinder" />
                        )}
                      </div>
                      <div className="flex items-center justify-center gap-3">
                        <button
                          type="button"
                          onClick={() => setFrontCamera((f) => !f)}
                          className="min-h-[42px] rounded-xl border border-slate-400 bg-slate-100 px-3 text-xs font-bold"
                        >
                          {frontCamera ? 'Use Rear' : 'Selfie View'}
                        </button>
                        <button
                          type="button"
                          onClick={handleTakePhoto}
                          className="min-h-[48px] rounded-full bg-teal-700 px-5 text-xs font-bold text-white"
                        >
                          Take Photo
                        </button>
                      </div>
                      {cameraSnapNotice && (
                        <p className="text-xs font-bold text-green-800">Saved to Gallery!</p>
                      )}
                    </div>
                  ) : currentScreen === 'gallery' ? (
                    <div className="space-y-3">
                      <h3 className="text-base font-bold">{ui.phoneSim.apps.gallery}</h3>
                      {selectedPhoto ? (
                        <div className="space-y-2">
                          <div className="h-44 overflow-hidden rounded-xl border border-slate-300">
                            <DemoFlowerPhoto
                              variant={selectedPhoto.variant}
                              label={selectedPhoto.title}
                            />
                          </div>
                          <p className="text-center text-xs font-bold">{selectedPhoto.title}</p>
                          <button
                            type="button"
                            onClick={() => setSelectedPhoto(null)}
                            className="min-h-[40px] w-full rounded-lg border border-slate-400 text-xs font-bold"
                          >
                            Back to Gallery Grid
                          </button>
                        </div>
                      ) : (
                        <div className="grid grid-cols-2 gap-2">
                          {photos.map((p) => (
                            <button
                              key={p.id}
                              type="button"
                              onClick={() => handleOpenPhoto(p)}
                              className="overflow-hidden rounded-xl border-2 border-slate-300 bg-slate-50 text-left"
                            >
                              <div className="h-24">
                                <DemoFlowerPhoto variant={p.variant} label={p.title} />
                              </div>
                              <span className="block p-1.5 text-[11px] font-bold">{p.title}</span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : currentScreen === 'settings' ? (
                    <div className="space-y-4">
                      <h3 className="text-base font-bold">{ui.phoneSim.apps.settings}</h3>
                      <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                        <label htmlFor="sim-vol-range" className="block text-xs font-bold">
                          {ui.phoneSim.phoneVolumeLabel}: {volume}%
                        </label>
                        <input
                          id="sim-vol-range"
                          type="range"
                          min={10}
                          max={100}
                          step={5}
                          value={volume}
                          onChange={(e) => handleVolumeChange(Number(e.target.value))}
                          className="mt-2 w-full"
                        />
                      </div>

                      <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                        <label htmlFor="sim-bright-range" className="block text-xs font-bold">
                          {ui.phoneSim.phoneBrightnessLabel}: {brightness}%
                        </label>
                        <input
                          id="sim-bright-range"
                          type="range"
                          min={50}
                          max={100}
                          step={5}
                          value={brightness}
                          onChange={(e) => setBrightness(Number(e.target.value))}
                          className="mt-2 w-full"
                        />
                      </div>
                    </div>
                  ) : currentScreen === 'wifi' ? (
                    <div className="space-y-3">
                      <h3 className="text-base font-bold">{ui.phoneSim.apps.wifi}</h3>
                      <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-3">
                        <span className="text-xs font-bold">Wi-Fi</span>
                        <button
                          type="button"
                          onClick={() => setWifiOn((w) => !w)}
                          className={`min-h-[40px] rounded-full px-4 text-xs font-bold ${
                            wifiOn ? 'bg-teal-700 text-white' : 'bg-slate-300 text-slate-900'
                          }`}
                        >
                          {wifiOn ? 'ON' : 'OFF'}
                        </button>
                      </div>
                      {wifiOn && (
                        <div className="space-y-2">
                          <button
                            type="button"
                            onClick={handleConnectHomeWifi}
                            className={`flex min-h-[46px] w-full items-center justify-between rounded-xl border-2 p-2.5 text-xs font-bold ${
                              connectedWifi === 'Home_Fiber_Demo'
                                ? 'border-green-600 bg-green-50'
                                : 'border-slate-300 bg-white'
                            }`}
                          >
                            <span className="flex items-center gap-1.5">
                              <Lock className="h-4 w-4 text-teal-700" aria-hidden="true" />
                              Home_Fiber_Demo
                            </span>
                            <span>
                              {connectedWifi === 'Home_Fiber_Demo' ? 'Connected ✓' : 'Connect'}
                            </span>
                          </button>
                          <div className="rounded-xl border border-red-200 bg-red-50 p-2.5 text-xs text-red-950">
                            Park_Free_Public (Unsecured — Avoid for banking)
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    /* App Permissions */
                    <div className="space-y-3">
                      <h3 className="text-base font-bold">{ui.phoneSim.apps.permissions}</h3>
                      <div className="rounded-xl border border-green-300 bg-green-50 p-3 text-xs">
                        <p className="font-bold">Camera App</p>
                        <p className="mt-1">Camera Lens: Allowed (Normal & needed)</p>
                      </div>
                      <div className="space-y-2 rounded-xl border-2 border-amber-400 bg-amber-50 p-3 text-xs">
                        <p className="font-bold text-slate-950">BrightTorch Demo (Flashlight)</p>
                        <p className="text-slate-800">
                          Asking for: <strong>Contacts & Microphone</strong>
                        </p>
                        <button
                          type="button"
                          onClick={handleToggleTorchPerm}
                          className={`min-h-[42px] w-full rounded-lg font-bold text-white ${
                            torchContactsAllowed ? 'bg-red-700' : 'bg-green-700'
                          }`}
                        >
                          {torchContactsAllowed
                            ? 'Contacts Access: ON (Tap to Deny)'
                            : 'Contacts Access: OFF (Safely Denied ✓)'}
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Bottom Phone Navigation Bar */}
                <div className="grid grid-cols-2 gap-2 border-t border-slate-200 bg-slate-100 px-4 py-2">
                  <button
                    type="button"
                    onClick={goBackPhone}
                    className="min-h-[40px] inline-flex items-center justify-center gap-1 rounded-xl border border-slate-400 bg-white text-xs font-bold text-slate-900"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    <span>{ui.phoneSim.backBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={goHomePhone}
                    className="min-h-[40px] inline-flex items-center justify-center gap-1 rounded-xl border border-slate-400 bg-white text-xs font-bold text-slate-900"
                  >
                    <Home className="h-4 w-4" aria-hidden="true" />
                    <span>{ui.phoneSim.homeBtn}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Hardware Side Controls */}
            <div className="flex flex-row gap-2 sm:ml-1.5 sm:flex-col">
              <button
                type="button"
                onClick={() => handleVolumeChange(volume + 10)}
                className="min-h-[44px] rounded-lg sm:rounded-l-none sm:rounded-r-lg border-2 border-slate-700 bg-slate-800 px-3 sm:px-2.5 text-xs font-bold text-white"
              >
                Vol +
              </button>
              <button
                type="button"
                onClick={() => handleVolumeChange(volume - 10)}
                className="min-h-[44px] rounded-lg sm:rounded-l-none sm:rounded-r-lg border-2 border-slate-700 bg-slate-800 px-3 sm:px-2.5 text-xs font-bold text-white"
              >
                Vol -
              </button>
              <button
                type="button"
                onClick={() => setIsLocked((l) => !l)}
                className="sm:mt-3 min-h-[44px] rounded-lg sm:rounded-l-none sm:rounded-r-lg border-2 border-amber-500 bg-slate-800 px-3 sm:px-2.5 text-xs font-bold text-amber-200"
              >
                Lock
              </button>
            </div>
          </div>
        </div>

        {/* Guided Practice Tasks Panel */}
        <section aria-labelledby="guided-tasks-heading" className="min-w-0 space-y-4 lg:col-span-6">
          <h2 id="guided-tasks-heading" className="text-2xl font-bold text-[var(--ps-text)]">
            {ui.phoneSim.guidedTitle}
          </h2>

          <div className="space-y-3.5">
            {PHONE_EXERCISES.map((ex) => {
              const done = progress.completedPhoneExercises.includes(ex.id);
              const showHint = Boolean(visibleHints[ex.id]);
              return (
                <article
                  key={ex.id}
                  className={`ps-card p-5 ${
                    done ? 'border-2 border-[var(--ps-success)] bg-[var(--ps-surface-green)]' : ''
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h3 className="text-lg font-bold text-[var(--ps-text)]">
                      {tText(ex.title, lang)}
                    </h3>
                    {done && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-bold text-[var(--ps-success)]">
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        Done
                      </span>
                    )}
                  </div>

                  <p className="mt-1.5 text-base text-[var(--ps-text-muted)]">
                    {tText(ex.description, lang)}
                  </p>

                  {done ? (
                    <p className="mt-2 text-sm font-bold text-[var(--ps-success)]">
                      {tText(ex.successMessage, lang)}
                    </p>
                  ) : (
                    <div className="mt-3 flex flex-wrap gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          setVisibleHints((prev) => ({ ...prev, [ex.id]: !prev[ex.id] }));
                          setActiveHintScreen(ex.targetScreen);
                        }}
                        className="ps-btn-secondary"
                      >
                        <HelpCircle className="h-5 w-5 shrink-0 text-[var(--ps-accent)]" aria-hidden="true" />
                        <span>{ui.phoneSim.needHintBtn}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setIsLocked(false);
                          goToScreen(ex.targetScreen as PhoneScreen);
                        }}
                        className="ps-btn-primary"
                      >
                        <span>Open Screen</span>
                      </button>
                    </div>
                  )}

                  {showHint && !done && (
                    <div
                      aria-live="polite"
                      className="mt-3 flex items-start gap-2 rounded-xl border border-[var(--ps-accent)] bg-[var(--ps-surface-amber)] p-3 text-sm font-bold text-[var(--ps-text)]"
                    >
                      <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[var(--ps-accent)]" aria-hidden="true" />
                      <span>
                        {ui.phoneSim.hintPrefix} {tText(ex.hint, lang)}
                      </span>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
