import React, { useEffect, useState } from 'react';
import {
  BatteryCharging,
  Camera,
  CheckCircle2,
  Lock,
  MessageSquare,
  Phone,
  PhoneCall,
  PhoneOff,
  RefreshCw,
  Settings,
  ShieldCheck,
  Sun,
  Unlock,
  Volume2,
  Wifi,
  Image as ImageIcon,
  Zap,
} from 'lucide-react';
import type { SmartphoneDemoType } from '../../types';
import { DemoFlowerPhoto } from '../common/Illustrations';

interface LessonPhoneDemoProps {
  demoType: SmartphoneDemoType;
  activeTarget: string;
  currentStepIndex: number;
  onTargetActivated: (target: string) => void;
}

export const LessonPhoneDemo: React.FC<LessonPhoneDemoProps> = ({
  demoType,
  activeTarget,
  currentStepIndex,
  onTargetActivated,
}) => {
  const [volume, setVolume] = useState(60);
  const [brightness, setBrightness] = useState(70);
  const [locked, setLocked] = useState(demoType === 'lock-unlock' && currentStepIndex < 2);
  const [wifiOn, setWifiOn] = useState(false);
  const [wifiName, setWifiName] = useState<string | null>(null);
  const [dataOn, setDataOn] = useState(false);
  const [callState, setCallState] = useState<'ringing' | 'active' | 'ended'>('ringing');
  const [speakerOn, setSpeakerOn] = useState(false);
  const [contactStage, setContactStage] = useState<'home' | 'phone' | 'contacts' | 'form' | 'saved'>('home');
  const [contactName, setContactName] = useState('Dr. Sharma');
  const [contactNum, setContactNum] = useState('90000 00123 (Demo)');
  const [smsSent, setSmsSent] = useState(false);
  const [smsOpen, setSmsOpen] = useState(false);
  const [photoTaken, setPhotoTaken] = useState(false);
  const [galleryFull, setGalleryFull] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [frontCam, setFrontCam] = useState(false);
  const [flashOn, setFlashOn] = useState(false);
  const [appChecked, setAppChecked] = useState(false);
  const [appInstalled, setAppInstalled] = useState(false);
  const [appUpdated, setAppUpdated] = useState(false);
  const [permDenied, setPermDenied] = useState(false);
  const [pinEnabled, setPinEnabled] = useState(false);
  const [largePhoneText, setLargePhoneText] = useState(false);
  const [batteryView, setBatteryView] = useState(false);
  const [homeSubScreen, setHomeSubScreen] = useState<'home' | 'phone' | 'camera' | 'settings'>('home');

  // Reset internal demo state when switching lessons
  useEffect(() => {
    setVolume(60);
    setBrightness(70);
    setLocked(false);
    setWifiOn(false);
    setWifiName(null);
    setDataOn(false);
    setCallState('ringing');
    setSpeakerOn(false);
    setContactStage('home');
    setSmsSent(false);
    setSmsOpen(false);
    setPhotoTaken(false);
    setGalleryFull(false);
    setGalleryOpen(false);
    setFrontCam(false);
    setFlashOn(false);
    setAppChecked(false);
    setAppInstalled(false);
    setAppUpdated(false);
    setPermDenied(false);
    setPinEnabled(false);
    setLargePhoneText(false);
    setBatteryView(false);
    setHomeSubScreen('home');
  }, [demoType]);

  const hi = (target: string) =>
    activeTarget === target ? 'ps-sim-highlight ring-2 ring-amber-500' : '';

  const handleAction = (target: string, effect?: () => void) => {
    if (effect) effect();
    onTargetActivated(target);
  };

  const brightnessOpacity = Math.max(0.5, brightness / 100);

  return (
    <div className="flex w-full flex-col items-center">
      {/* Side frame with hardware buttons (stacks cleanly below on narrow 320px screens) */}
      <div className="relative flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row sm:gap-0">
        <div
          className="w-full max-w-[290px] sm:w-[310px] sm:max-w-none rounded-[2.2rem] border-4 border-slate-800 bg-slate-900 p-3 shadow-xl"
          aria-label="Practice smartphone frame"
        >
          {/* Screen area */}
          <div
            className="flex min-h-[430px] flex-col justify-between overflow-hidden rounded-[1.6rem] bg-white text-slate-900 transition-opacity"
            style={{ opacity: brightnessOpacity }}
          >
            {/* Status Bar */}
            <button
              type="button"
              onClick={() => handleAction('status-bar')}
              className={`flex w-full items-center justify-between border-b border-slate-200 bg-slate-100 px-3.5 py-2 text-xs font-bold text-slate-800 ${hi('status-bar')}`}
            >
              <span>10:15 AM</span>
              <span className="flex items-center gap-2">
                {wifiName && <Wifi className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />}
                {dataOn && <span className="rounded bg-teal-700 px-1 text-[10px] text-white">4G</span>}
                <span className="inline-flex items-center gap-0.5">
                  <BatteryCharging className="h-4 w-4 text-green-700" aria-hidden="true" />
                  85%
                </span>
              </span>
            </button>

            {/* Main Screen Content by DemoType */}
            <div className="flex-1 p-3.5">
              {/* 1. HOME SCREEN & 2. ICONS APPS */}
              {(demoType === 'home-screen' || demoType === 'icons-apps') && (
                <div className="space-y-3">
                  <div className="rounded-xl bg-teal-50 p-2.5 text-center text-xs font-bold text-teal-900">
                    {homeSubScreen === 'home' && 'Practice Home Screen'}
                    {homeSubScreen === 'phone' && 'Opened: Phone & Contacts'}
                    {homeSubScreen === 'camera' && 'Opened: Camera App'}
                    {homeSubScreen === 'settings' && 'Opened: Phone Settings'}
                  </div>

                  {homeSubScreen === 'home' ? (
                    <div
                      className={`grid grid-cols-2 gap-2.5 rounded-xl p-1 ${hi('app-grid')}`}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          handleAction(
                            demoType === 'home-screen' ? 'app-grid' : 'icon-phone',
                            () => setHomeSubScreen('phone')
                          )
                        }
                        className={`flex min-h-[76px] flex-col items-center justify-center gap-1 rounded-xl border-2 border-green-300 bg-green-50 p-2 text-xs font-bold text-green-950 ${hi('icon-phone')}`}
                      >
                        <Phone className="h-6 w-6 text-green-700" aria-hidden="true" />
                        <span>Phone</span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          handleAction('icon-camera', () => setHomeSubScreen('camera'))
                        }
                        className={`flex min-h-[76px] flex-col items-center justify-center gap-1 rounded-xl border-2 border-amber-300 bg-amber-50 p-2 text-xs font-bold text-amber-950 ${hi('icon-camera')}`}
                      >
                        <Camera className="h-6 w-6 text-amber-700" aria-hidden="true" />
                        <span>Camera</span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          handleAction('icon-settings', () => setHomeSubScreen('settings'))
                        }
                        className={`flex min-h-[76px] flex-col items-center justify-center gap-1 rounded-xl border-2 border-slate-300 bg-slate-100 p-2 text-xs font-bold text-slate-900 ${hi('icon-settings')}`}
                      >
                        <Settings className="h-6 w-6 text-slate-700" aria-hidden="true" />
                        <span>Settings</span>
                      </button>

                      <div className="flex min-h-[76px] flex-col items-center justify-center gap-1 rounded-xl border-2 border-sky-200 bg-sky-50 p-2 text-xs font-bold text-sky-950">
                        <MessageSquare className="h-6 w-6 text-sky-700" aria-hidden="true" />
                        <span>Messages</span>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-center">
                      <p className="text-sm font-bold text-slate-800">
                        You opened {homeSubScreen.toUpperCase()}!
                      </p>
                      <button
                        type="button"
                        onClick={() => setHomeSubScreen('home')}
                        className="rounded-lg border border-slate-400 bg-white px-3 py-1.5 text-xs font-bold"
                      >
                        Show Icons Again
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* 3. LOCK & UNLOCK */}
              {demoType === 'lock-unlock' && (
                <div className="flex h-full flex-col items-center justify-center space-y-4 py-6 text-center">
                  {locked ? (
                    <div className="w-full space-y-3 rounded-2xl bg-slate-900 p-5 text-white">
                      <Lock className="mx-auto h-9 w-9 text-amber-300" aria-hidden="true" />
                      <div className="text-2xl font-bold">10:15 AM</div>
                      <p className="text-xs text-slate-200">
                        {currentStepIndex === 1
                          ? 'Screen is asleep. Tap Wake / Lock on the side.'
                          : 'Screen Awake — Enter Demo PIN'}
                      </p>
                      <button
                        type="button"
                        onClick={() => handleAction('unlock-pad', () => setLocked(false))}
                        className={`min-h-[44px] w-full rounded-xl bg-teal-600 px-3 py-2 text-xs font-bold text-white ${hi('unlock-pad')}`}
                      >
                        Unlock Demo (PIN 1234)
                      </button>
                    </div>
                  ) : (
                    <div className="w-full space-y-2 rounded-2xl border-2 border-teal-200 bg-teal-50 p-4">
                      <Unlock className="mx-auto h-8 w-8 text-teal-800" aria-hidden="true" />
                      <p className="text-sm font-bold text-teal-950">Home Screen Unlocked</p>
                      <p className="text-xs text-slate-700">
                        Use the side Lock button on the right to lock or wake the screen.
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* 4. VOLUME */}
              {demoType === 'volume' && (
                <div className="space-y-4 py-4">
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center">
                    <Volume2 className="mx-auto h-9 w-9 text-teal-700" aria-hidden="true" />
                    <p className="mt-2 text-sm font-bold">Ringtone & Media Volume: {volume}%</p>
                    <div className="mt-3 h-4 w-full overflow-hidden rounded-full bg-slate-200">
                      <div
                        className="h-full bg-teal-700 transition-all"
                        style={{ width: `${volume}%` }}
                      />
                    </div>
                    <p className="mt-3 text-xs text-slate-600">
                      Tap Vol + or Vol - on the right frame of this phone!
                    </p>
                  </div>
                </div>
              )}

              {/* 5. BRIGHTNESS */}
              {demoType === 'brightness' && (
                <div className="space-y-4 py-4">
                  <div className="rounded-xl border border-slate-200 bg-amber-50 p-4 text-center">
                    <Sun className="mx-auto h-9 w-9 text-amber-600" aria-hidden="true" />
                    <p className="mt-2 text-sm font-bold">Screen Brightness: {brightness}%</p>
                    <div className="mt-3 h-4 w-full overflow-hidden rounded-full bg-slate-200">
                      <div
                        className="h-full bg-amber-500 transition-all"
                        style={{ width: `${brightness}%` }}
                      />
                    </div>
                    <div className="mt-4 flex gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          handleAction('brightness-down', () =>
                            setBrightness((b) => Math.max(40, b - 20))
                          )
                        }
                        className={`min-h-[44px] flex-1 rounded-xl border-2 border-slate-400 bg-white text-xs font-bold ${hi('brightness-down')}`}
                      >
                        Softer -
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          handleAction('brightness-up', () =>
                            setBrightness((b) => Math.min(100, b + 20))
                          )
                        }
                        className={`min-h-[44px] flex-1 rounded-xl border-2 border-amber-600 bg-amber-500 text-xs font-bold text-white ${hi('brightness-up')}`}
                      >
                        Brighter +
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* 6. WIFI */}
              {demoType === 'wifi' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-3">
                    <span className="flex items-center gap-2 text-sm font-bold">
                      <Wifi className="h-5 w-5 text-teal-700" aria-hidden="true" />
                      Wi-Fi
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        handleAction('wifi-toggle', () => setWifiOn((w) => !w))
                      }
                      className={`min-h-[40px] rounded-full px-4 text-xs font-bold ${
                        wifiOn ? 'bg-teal-700 text-white' : 'bg-slate-300 text-slate-900'
                      } ${hi('wifi-toggle')}`}
                    >
                      {wifiOn ? 'ON' : 'OFF'}
                    </button>
                  </div>

                  {wifiOn && (
                    <div className="space-y-2">
                      <button
                        type="button"
                        onClick={() =>
                          handleAction('wifi-home', () => setWifiName('Home_Fiber_Demo'))
                        }
                        className={`flex min-h-[46px] w-full items-center justify-between rounded-xl border-2 p-2.5 text-left text-xs font-bold ${
                          wifiName === 'Home_Fiber_Demo'
                            ? 'border-green-600 bg-green-50'
                            : 'border-slate-300 bg-white'
                        } ${hi('wifi-home')}`}
                      >
                        <span className="flex items-center gap-1.5">
                          <Lock className="h-4 w-4 text-teal-700" aria-hidden="true" />
                          Home_Fiber_Demo
                        </span>
                        <span className="text-teal-800">
                          {wifiName === 'Home_Fiber_Demo' ? 'Connected' : 'Tap'}
                        </span>
                      </button>

                      <div className="flex items-center justify-between rounded-xl border border-red-200 bg-red-50 p-2.5 text-xs text-red-900">
                        <span>Free_Open_NoPassword</span>
                        <span className="font-bold">Unsecured</span>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* 7. MOBILE DATA */}
              {demoType === 'mobile-data' && (
                <div className="space-y-4 py-3">
                  <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-3">
                    <span className="text-sm font-bold">Mobile Data (4G/5G)</span>
                    <button
                      type="button"
                      onClick={() =>
                        handleAction('data-toggle', () => setDataOn((d) => !d))
                      }
                      className={`min-h-[42px] rounded-full px-4 text-xs font-bold ${
                        dataOn ? 'bg-teal-700 text-white' : 'bg-slate-300 text-slate-900'
                      } ${hi('data-toggle')}`}
                    >
                      {dataOn ? 'ON (4G)' : 'OFF'}
                    </button>
                  </div>
                  <p className="rounded-xl bg-teal-50 p-3 text-xs text-slate-800">
                    {dataOn
                      ? 'Mobile Data is ON — internet works outdoors too.'
                      : 'Mobile Data is OFF — normal calls & SMS still work!'}
                  </p>
                </div>
              )}

              {/* 8. CALLS */}
              {demoType === 'calls' && (
                <div className="space-y-3 py-2 text-center">
                  <div className="rounded-2xl bg-slate-900 p-4 text-white">
                    <p className="text-xs text-teal-300">
                      {callState === 'ringing' && 'Incoming Practice Call'}
                      {callState === 'active' && 'Call Connected — 00:12'}
                      {callState === 'ended' && 'Call Ended Cleanly'}
                    </p>
                    <p className="mt-1 text-lg font-bold">Meera (Daughter)</p>
                    <p className="text-xs text-slate-300">+91 90000 00105 (Fictional)</p>

                    <div className="mt-5 flex flex-wrap justify-center gap-2.5">
                      {callState === 'ringing' && (
                        <button
                          type="button"
                          onClick={() =>
                            handleAction('call-answer', () => setCallState('active'))
                          }
                          className={`flex min-h-[46px] items-center gap-1.5 rounded-full bg-green-600 px-4 text-xs font-bold text-white ${hi('call-answer')}`}
                        >
                          <PhoneCall className="h-4 w-4" aria-hidden="true" />
                          Answer
                        </button>
                      )}

                      {callState === 'active' && (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              handleAction('call-speaker', () => setSpeakerOn((s) => !s))
                            }
                            className={`min-h-[44px] rounded-full px-3.5 text-xs font-bold ${
                              speakerOn ? 'bg-amber-500 text-slate-950' : 'bg-slate-700 text-white'
                            } ${hi('call-speaker')}`}
                          >
                            Speaker: {speakerOn ? 'ON' : 'OFF'}
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              handleAction('call-end', () => setCallState('ended'))
                            }
                            className={`flex min-h-[44px] items-center gap-1 rounded-full bg-red-600 px-4 text-xs font-bold text-white ${hi('call-end')}`}
                          >
                            <PhoneOff className="h-4 w-4" aria-hidden="true" />
                            End
                          </button>
                        </>
                      )}

                      {callState === 'ended' && (
                        <button
                          type="button"
                          onClick={() => {
                            setCallState('ringing');
                            setSpeakerOn(false);
                          }}
                          className="rounded-full bg-slate-700 px-4 py-2 text-xs font-bold text-white"
                        >
                          Ring Again
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* 9. SAVE CONTACT */}
              {demoType === 'save-contact' && (
                <div className="space-y-3">
                  {contactStage === 'home' && (
                    <div className="space-y-3 text-center">
                      <p className="text-xs font-bold text-slate-700">Tap the green Phone app:</p>
                      <button
                        type="button"
                        onClick={() =>
                          handleAction('open-phone-app', () => setContactStage('phone'))
                        }
                        className={`mx-auto flex min-h-[76px] w-28 flex-col items-center justify-center gap-1 rounded-xl border-2 border-green-400 bg-green-50 p-3 text-xs font-bold text-green-950 ${hi('open-phone-app')}`}
                      >
                        <Phone className="h-6 w-6 text-green-700" aria-hidden="true" />
                        Phone App
                      </button>
                    </div>
                  )}

                  {contactStage === 'phone' && (
                    <div className="space-y-3">
                      <p className="text-xs font-bold text-slate-700">Phone App — Recent Calls</p>
                      <div className="rounded-xl bg-slate-50 p-3 text-xs">
                        Missed Call: +91 90000 00123
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          handleAction('tab-contacts', () => setContactStage('contacts'))
                        }
                        className={`min-h-[44px] w-full rounded-xl border-2 border-teal-700 bg-teal-50 text-xs font-bold text-teal-950 ${hi('tab-contacts')}`}
                      >
                        Open Contacts Tab
                      </button>
                    </div>
                  )}

                  {contactStage === 'contacts' && (
                    <div className="space-y-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          handleAction('btn-add-contact', () => setContactStage('form'))
                        }
                        className={`min-h-[44px] w-full rounded-xl bg-teal-700 px-3 text-xs font-bold text-white ${hi('btn-add-contact')}`}
                      >
                        + Add Contact
                      </button>
                      <div className="rounded-lg border border-slate-200 p-2 text-xs">
                        Ananya (Granddaughter)
                      </div>
                      <div className="rounded-lg border border-slate-200 p-2 text-xs">
                        Meera (Daughter)
                      </div>
                    </div>
                  )}

                  {contactStage === 'form' && (
                    <div className="space-y-2">
                      <label className="block text-xs font-bold">
                        Name (Demo)
                        <input
                          type="text"
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          className="mt-1 w-full rounded-lg border border-slate-400 px-2.5 py-1.5 text-xs"
                        />
                      </label>
                      <label className="block text-xs font-bold">
                        Phone Number (Fictional)
                        <input
                          type="text"
                          value={contactNum}
                          onChange={(e) => setContactNum(e.target.value)}
                          className="mt-1 w-full rounded-lg border border-slate-400 px-2.5 py-1.5 text-xs"
                        />
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          handleAction('btn-save-contact', () => setContactStage('saved'))
                        }
                        className={`min-h-[44px] w-full rounded-xl bg-green-700 text-xs font-bold text-white ${hi('btn-save-contact')}`}
                      >
                        Save Contact
                      </button>
                    </div>
                  )}

                  {contactStage === 'saved' && (
                    <div className="space-y-2 rounded-xl border border-green-400 bg-green-50 p-3 text-center">
                      <CheckCircle2 className="mx-auto h-7 w-7 text-green-700" aria-hidden="true" />
                      <p className="text-xs font-bold text-green-950">
                        Saved: {contactName}
                      </p>
                      <p className="text-[11px] text-green-900">{contactNum}</p>
                    </div>
                  )}
                </div>
              )}

              {/* 10. SMS */}
              {demoType === 'sms' && (
                <div className="space-y-3">
                  {!smsOpen ? (
                    <button
                      type="button"
                      onClick={() => handleAction('open-sms', () => setSmsOpen(true))}
                      className={`flex min-h-[70px] w-full items-center gap-3 rounded-xl border-2 border-sky-300 bg-sky-50 p-3 text-left text-xs font-bold ${hi('open-sms')}`}
                    >
                      <MessageSquare className="h-6 w-6 text-sky-700" aria-hidden="true" />
                      <span>Open Messages Inbox (1 New)</span>
                    </button>
                  ) : (
                    <div className="space-y-2.5">
                      <div className="rounded-lg bg-slate-100 p-2.5 text-xs">
                        <strong>Meera:</strong> Did you reach home safely?
                      </div>
                      {smsSent && (
                        <div className="ml-6 rounded-lg bg-teal-700 p-2.5 text-xs text-white">
                          Yes beta, reached safely!
                        </div>
                      )}
                      <button
                        type="button"
                        onClick={() =>
                          handleAction('send-sms-reply', () => setSmsSent(true))
                        }
                        className={`min-h-[44px] w-full rounded-xl bg-teal-700 text-xs font-bold text-white ${hi('send-sms-reply')}`}
                      >
                        Send Practice Reply
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* 11. TAKE PHOTO & 13. CAMERA CONTROLS */}
              {(demoType === 'take-photo' || demoType === 'camera-controls') && (
                <div className="space-y-2.5 text-center">
                  <div className="relative h-40 overflow-hidden rounded-xl border-2 border-slate-300 bg-slate-100">
                    {frontCam ? (
                      <div className="flex h-full flex-col items-center justify-center bg-amber-50 p-3 text-xs font-bold text-amber-950">
                        <span className="text-base">Selfie Camera Active</span>
                        <span className="mt-1 text-[11px]">Ready for video calls & family selfies</span>
                      </div>
                    ) : (
                      <DemoFlowerPhoto label="Practice camera viewfinder flower" />
                    )}
                    {flashOn && (
                      <span className="absolute right-2 top-2 rounded-full bg-amber-400 px-2 py-0.5 text-[10px] font-bold text-black">
                        Flash ON
                      </span>
                    )}
                  </div>

                  {demoType === 'take-photo' ? (
                    <div className="space-y-2">
                      <button
                        type="button"
                        onClick={() =>
                          handleAction('camera-shutter', () => setPhotoTaken(true))
                        }
                        aria-label="Take practice photo"
                        className={`mx-auto flex h-14 w-14 items-center justify-center rounded-full border-4 border-teal-700 bg-white shadow ${hi('camera-shutter')}`}
                      >
                        <span className="h-9 w-9 rounded-full bg-teal-700" />
                      </button>
                      {photoTaken && (
                        <p className="text-xs font-bold text-green-800">
                          Click! Saved to Gallery!
                        </p>
                      )}
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          handleAction('camera-flip', () => setFrontCam((f) => !f))
                        }
                        className={`flex min-h-[44px] flex-1 items-center justify-center gap-1 rounded-xl border-2 border-slate-300 bg-white text-xs font-bold ${hi('camera-flip')}`}
                      >
                        <RefreshCw className="h-4 w-4" aria-hidden="true" />
                        Switch Camera
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          handleAction('camera-flash', () => setFlashOn((f) => !f))
                        }
                        className={`flex min-h-[44px] flex-1 items-center justify-center gap-1 rounded-xl border-2 border-amber-400 bg-amber-50 text-xs font-bold ${hi('camera-flash')}`}
                      >
                        <Zap className="h-4 w-4" aria-hidden="true" />
                        Flash
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* 12. FIND PHOTOS */}
              {demoType === 'find-photos' && (
                <div className="space-y-3">
                  {!galleryOpen ? (
                    <button
                      type="button"
                      onClick={() =>
                        handleAction('open-gallery', () => setGalleryOpen(true))
                      }
                      className={`flex min-h-[76px] w-full items-center justify-center gap-2 rounded-xl border-2 border-purple-300 bg-purple-50 text-xs font-bold text-purple-950 ${hi('open-gallery')}`}
                    >
                      <ImageIcon className="h-6 w-6 text-purple-700" aria-hidden="true" />
                      Open Gallery / Photos
                    </button>
                  ) : galleryFull ? (
                    <div className="space-y-2">
                      <div className="h-36 overflow-hidden rounded-xl border border-slate-300">
                        <DemoFlowerPhoto label="Enlarged garden rose photo" />
                      </div>
                      <button
                        type="button"
                        onClick={() => setGalleryFull(false)}
                        className="w-full rounded-lg border border-slate-300 py-1.5 text-xs font-bold"
                      >
                        Back to All Photos
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          handleAction('gallery-photo-1', () => setGalleryFull(true))
                        }
                        className={`h-24 overflow-hidden rounded-xl border-2 border-slate-300 ${hi('gallery-photo-1')}`}
                      >
                        <DemoFlowerPhoto label="Garden rose thumbnail" />
                      </button>
                      <div className="h-24 overflow-hidden rounded-xl border border-slate-200">
                        <DemoFlowerPhoto variant="tea" label="Tea cup thumbnail" />
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* 14. INSTALL APPS */}
              {demoType === 'install-apps' && (
                <div className="space-y-2.5">
                  <div className="rounded-xl bg-teal-50 p-2 text-center text-xs font-bold text-teal-900">
                    Official Practice Play Store
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      handleAction('inspect-app-badge', () => setAppChecked(true))
                    }
                    className={`w-full rounded-xl border-2 border-slate-200 p-3 text-left ${hi('inspect-app-badge')}`}
                  >
                    <p className="text-xs font-bold">Radio Bhajan Demo</p>
                    <p className="mt-0.5 flex items-center gap-1 text-[11px] font-bold text-green-800">
                      <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      Verified Official Publisher • 4.7★
                    </p>
                  </button>
                  {appChecked && (
                    <button
                      type="button"
                      onClick={() =>
                        handleAction('btn-install-safe', () => setAppInstalled(true))
                      }
                      className={`min-h-[44px] w-full rounded-xl text-xs font-bold text-white ${
                        appInstalled ? 'bg-green-700' : 'bg-teal-700'
                      } ${hi('btn-install-safe')}`}
                    >
                      {appInstalled ? 'Installed Safely!' : 'Install Safely'}
                    </button>
                  )}
                </div>
              )}

              {/* 15. UPDATE APPS */}
              {demoType === 'update-apps' && (
                <div className="space-y-3">
                  <div className="rounded-xl bg-slate-100 p-2 text-xs font-bold">
                    App Updates Available
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-slate-200 p-3">
                    <div>
                      <p className="text-xs font-bold">WhatsApp Demo</p>
                      <p className="text-[11px] text-slate-600">Safety Update</p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        handleAction('btn-update-app', () => setAppUpdated(true))
                      }
                      className={`min-h-[40px] rounded-lg px-3 text-xs font-bold text-white ${
                        appUpdated ? 'bg-green-700' : 'bg-teal-700'
                      } ${hi('btn-update-app')}`}
                    >
                      {appUpdated ? 'Updated ✓' : 'Update'}
                    </button>
                  </div>
                </div>
              )}

              {/* 16. APP PERMISSIONS */}
              {demoType === 'app-permissions' && (
                <div className="space-y-3 rounded-xl border-2 border-amber-300 bg-amber-50 p-3 text-center">
                  <p className="text-xs font-bold text-slate-900">
                    Allow &ldquo;BrightTorch Demo&rdquo; to read your Contacts?
                  </p>
                  <p className="text-[11px] text-slate-700">
                    (Wait: Why would a flashlight need your contacts?)
                  </p>
                  <div className="flex gap-2">
                    <div className="flex min-h-[40px] flex-1 items-center justify-center rounded-lg border border-slate-300 bg-white text-xs text-slate-500">
                      Allow
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        handleAction('perm-deny', () => setPermDenied(true))
                      }
                      className={`min-h-[40px] flex-1 rounded-lg text-xs font-bold text-white ${
                        permDenied ? 'bg-green-700' : 'bg-red-700'
                      } ${hi('perm-deny')}`}
                    >
                      {permDenied ? 'Denied Safely ✓' : "Don't Allow"}
                    </button>
                  </div>
                </div>
              )}

              {/* 17. SCREEN LOCK */}
              {demoType === 'screen-lock' && (
                <div className="space-y-3">
                  <div className="rounded-xl bg-slate-100 p-2.5 text-xs font-bold">
                    Security Settings
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      handleAction('choose-pin-lock', () => setPinEnabled(true))
                    }
                    className={`min-h-[48px] w-full rounded-xl border-2 p-3 text-xs font-bold ${
                      pinEnabled
                        ? 'border-green-600 bg-green-50 text-green-950'
                        : 'border-teal-600 bg-teal-50 text-teal-950'
                    } ${hi('choose-pin-lock')}`}
                  >
                    {pinEnabled ? '4-Digit PIN Lock Active ✓' : 'Choose PIN Lock'}
                  </button>
                </div>
              )}

              {/* 18. PHONE SETTINGS */}
              {demoType === 'phone-settings' && (
                <div className="space-y-2.5">
                  <div className="rounded-xl bg-slate-100 p-2 text-xs font-bold">Settings</div>
                  <button
                    type="button"
                    onClick={() =>
                      handleAction('settings-text-size', () => setLargePhoneText(true))
                    }
                    className={`min-h-[44px] w-full rounded-xl border-2 border-slate-300 bg-white p-2.5 text-left font-bold ${
                      largePhoneText ? 'text-base text-teal-900' : 'text-xs'
                    } ${hi('settings-text-size')}`}
                  >
                    Display → {largePhoneText ? 'Large Text Active ✓' : 'Larger Text'}
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      handleAction('settings-battery', () => setBatteryView(true))
                    }
                    className={`min-h-[44px] w-full rounded-xl border-2 border-slate-300 bg-white p-2.5 text-left text-xs font-bold ${hi('settings-battery')}`}
                  >
                    Battery Info {batteryView ? '— 85% (Good)' : ''}
                  </button>
                </div>
              )}
            </div>

            {/* Bottom Home Nav */}
            <div className="flex justify-center border-t border-slate-200 bg-slate-100 py-2">
              <button
                type="button"
                onClick={() =>
                  handleAction('home-nav', () => setHomeSubScreen('home'))
                }
                aria-label="Practice phone Home button"
                className={`min-h-[36px] rounded-full border-2 border-slate-500 bg-white px-5 text-xs font-bold text-slate-900 ${hi('home-nav')}`}
              >
                Home
              </button>
            </div>
          </div>
        </div>

        {/* Right Hardware Side Buttons (Power/Lock & Volume) */}
        <div className="flex flex-row gap-2 sm:ml-1.5 sm:flex-col">
          <button
            type="button"
            onClick={() =>
              handleAction('vol-up', () => setVolume((v) => Math.min(100, v + 15)))
            }
            className={`min-h-[44px] rounded-lg sm:rounded-l-none sm:rounded-r-lg border-2 border-slate-700 bg-slate-800 px-3 sm:px-2 text-xs font-bold text-white ${hi('vol-up')}`}
            title="Volume Up"
          >
            Vol +
          </button>
          <button
            type="button"
            onClick={() =>
              handleAction('vol-down', () => setVolume((v) => Math.max(10, v - 15)))
            }
            className={`min-h-[44px] rounded-lg sm:rounded-l-none sm:rounded-r-lg border-2 border-slate-700 bg-slate-800 px-3 sm:px-2 text-xs font-bold text-white ${hi('vol-down')}`}
            title="Volume Down"
          >
            Vol -
          </button>
          <button
            type="button"
            onClick={() =>
              handleAction('power-btn', () => setLocked((l) => !l))
            }
            className={`sm:mt-3 min-h-[44px] rounded-lg sm:rounded-l-none sm:rounded-r-lg border-2 border-amber-600 bg-slate-800 px-3 sm:px-2 text-xs font-bold text-amber-200 ${hi('power-btn')}`}
            title="Lock / Power"
          >
            Lock
          </button>
        </div>
      </div>
    </div>
  );
};
