import React, {useEffect, useState} from 'react';
import {AlertCircle, CheckCircle2, Loader2, Lock, X} from 'lucide-react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {useStore} from '../context/StoreContext';
import {CATEGORIES} from '../data/catalogue';
import type {CustomerEnquiry, StoreConfig} from '../types/store';

export function OwnerSettingsDrawer() {
  const {
    isOwnerPanelOpen,
    closeOwnerPanel,
    storeConfig,
    updateStoreConfigState,
    showToast,
  } = useStore();
  const shouldReduceMotion = useReducedMotion();

  const [ownerStatus, setOwnerStatus] = useState<{
    isConfigured: boolean;
    mode: 'env' | 'claimed';
  } | null>(null);
  // Bearer token kept strictly in React memory (never persisted to localStorage)
  const [ownerToken, setOwnerToken] = useState<string>('');
  const [passcodeInput, setPasscodeInput] = useState('');
  const [confirmPasscodeInput, setConfirmPasscodeInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [authBusy, setAuthBusy] = useState(false);

  const [announcementMessage, setAnnouncementMessage] = useState(
    storeConfig.announcementMessage
  );
  const [businessHours, setBusinessHours] = useState(storeConfig.businessHours);
  const [hoursVerified, setHoursVerified] = useState(storeConfig.hoursVerified);
  const [hoursNote, setHoursNote] = useState(storeConfig.hoursNote);
  const [whatsappConfirmed, setWhatsappConfirmed] = useState(
    storeConfig.whatsappConfirmed
  );
  const [googleReviewsUrl, setGoogleReviewsUrl] = useState(
    storeConfig.googleReviewsUrl
  );
  const [instagramUrl, setInstagramUrl] = useState(storeConfig.instagramUrl);
  const [enabledCategories, setEnabledCategories] = useState<string[]>(
    storeConfig.enabledCategories
  );
  const [saveBusy, setSaveBusy] = useState(false);
  const [saveError, setSaveError] = useState('');
  const [enquiries, setEnquiries] = useState<CustomerEnquiry[]>([]);
  const [activeTab, setActiveTab] = useState<'settings' | 'enquiries'>('settings');

  useEffect(() => {
    setAnnouncementMessage(storeConfig.announcementMessage);
    setBusinessHours(storeConfig.businessHours);
    setHoursVerified(storeConfig.hoursVerified);
    setHoursNote(storeConfig.hoursNote);
    setWhatsappConfirmed(storeConfig.whatsappConfirmed);
    setGoogleReviewsUrl(storeConfig.googleReviewsUrl);
    setInstagramUrl(storeConfig.instagramUrl);
    setEnabledCategories(storeConfig.enabledCategories);
  }, [storeConfig]);

  useEffect(() => {
    if (!isOwnerPanelOpen) return;
    fetch('/api/owner/status')
      .then((res) => res.json())
      .then((data) => setOwnerStatus(data))
      .catch(() => setOwnerStatus({isConfigured: true, mode: 'claimed'}));
  }, [isOwnerPanelOpen]);

  useEffect(() => {
    if (!isOwnerPanelOpen || !ownerToken) return;
    fetch('/api/enquiries', {
      headers: {Authorization: `Bearer ${ownerToken}`},
    })
      .then((res) => (res.ok ? res.json() : {enquiries: []}))
      .then((data) => {
        if (Array.isArray(data.enquiries)) {
          setEnquiries(data.enquiries);
        }
      })
      .catch(() => {});
  }, [isOwnerPanelOpen, ownerToken, activeTab]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOwnerPanelOpen) closeOwnerPanel();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOwnerPanelOpen, closeOwnerPanel]);

  const handleSetupPasscode = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (passcodeInput.trim().length < 6) {
      setAuthError('Please choose at least 6 characters.');
      return;
    }
    if (passcodeInput.trim() !== confirmPasscodeInput.trim()) {
      setAuthError('Passcodes do not match.');
      return;
    }
    setAuthBusy(true);
    try {
      const res = await fetch('/api/owner/setup', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({passcode: passcodeInput.trim()}),
      });
      const data = (await res.json()) as {token?: string; error?: string};
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Could not set owner passcode.');
        return;
      }
      setOwnerToken(data.token);
      setPasscodeInput('');
      setConfirmPasscodeInput('');
      showToast('Owner store access configured.', 'success');
    } catch {
      setAuthError('Network error while setting up passcode.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (!passcodeInput.trim()) {
      setAuthError('Please enter your owner passcode.');
      return;
    }
    setAuthBusy(true);
    try {
      const res = await fetch('/api/owner/login', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({passcode: passcodeInput.trim()}),
      });
      const data = (await res.json()) as {token?: string; error?: string};
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Invalid owner passcode.');
        return;
      }
      setOwnerToken(data.token);
      setPasscodeInput('');
      showToast('Signed in to Store Manager.', 'success');
    } catch {
      setAuthError('Network error during sign in.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleToggleCategory = (slug: string) => {
    setEnabledCategories((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
  };

  const handleSaveConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaveError('');
    if (enabledCategories.length === 0) {
      setSaveError('Keep at least one jewellery collection enabled.');
      return;
    }
    setSaveBusy(true);
    try {
      const res = await fetch('/api/store-config', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${ownerToken}`,
        },
        body: JSON.stringify({
          announcementMessage,
          businessHours,
          hoursVerified,
          hoursNote,
          whatsappConfirmed,
          googleReviewsUrl,
          instagramUrl,
          enabledCategories,
        }),
      });
      const data = (await res.json()) as StoreConfig & {error?: string};
      if (!res.ok) {
        if (res.status === 401) {
          setOwnerToken('');
        }
        setSaveError(data.error || 'Failed to update store configuration.');
        return;
      }
      updateStoreConfigState(data);
      showToast('Store hours & settings saved.', 'success');
    } catch {
      setSaveError('Network error while saving settings.');
    } finally {
      setSaveBusy(false);
    }
  };

  return (
    <AnimatePresence>
      {isOwnerPanelOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Owner Store Settings"
        >
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            onClick={closeOwnerPanel}
            className="fixed inset-0 bg-[#191214]/45 backdrop-blur-xs"
          />

          <motion.aside
            initial={shouldReduceMotion ? {opacity: 0} : {x: '100%'}}
            animate={{x: 0, opacity: 1}}
            exit={shouldReduceMotion ? {opacity: 0} : {x: '100%'}}
            transition={{duration: 0.35, ease: [0.22, 1, 0.36, 1]}}
            className="relative z-10 flex h-full w-full max-w-[480px] flex-col bg-[#FAF6EF] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#DCD4C9] px-6 py-5">
              <div>
                <h2 className="font-display text-2xl font-medium text-[#292522]">
                  Owner Store Settings
                </h2>
                <p className="text-xs text-[#706963]">
                  Verify hours, announcement strip, collections, and enquiries
                </p>
              </div>
              <button
                type="button"
                onClick={closeOwnerPanel}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[#292522] hover:bg-[#F1E9DD]"
                aria-label="Close owner settings"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              {!ownerToken ? (
                <div className="rounded-[16px] border border-[#DCD4C9] bg-white p-6">
                  <div className="flex items-center gap-3 text-[#64243B]">
                    <Lock className="h-5 w-5" />
                    <h3 className="font-display text-2xl font-medium text-[#292522]">
                      {ownerStatus && !ownerStatus.isConfigured
                        ? 'Set Owner Passcode'
                        : 'Owner Sign In'}
                    </h3>
                  </div>

                  <p className="mt-2 text-xs leading-relaxed text-[#706963]">
                    {ownerStatus && !ownerStatus.isConfigured
                      ? 'Create an owner passcode to verify business hours, edit the announcement banner, configure categories, and view enquiries.'
                      : 'Enter your store owner passcode to edit business hours, announcement text, and active collections.'}
                  </p>

                  {authError && (
                    <div className="mt-4 flex items-start gap-2 rounded-lg border border-[#B33A3A]/35 bg-[#B33A3A]/8 p-3 text-xs text-[#B33A3A]">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{authError}</span>
                    </div>
                  )}

                  {ownerStatus && !ownerStatus.isConfigured ? (
                    <form onSubmit={handleSetupPasscode} className="mt-5 space-y-4">
                      <div>
                        <label
                          htmlFor="setup-passcode"
                          className="mb-1.5 block text-xs font-semibold text-[#292522]"
                        >
                          Choose Owner Passcode (min 6 characters)
                        </label>
                        <input
                          id="setup-passcode"
                          type="password"
                          required
                          value={passcodeInput}
                          onChange={(e) => setPasscodeInput(e.target.value)}
                          className="w-full rounded-[8px] border border-[#DCD4C9] bg-white px-4 py-3 text-sm focus:border-[#64243B] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="setup-passcode-confirm"
                          className="mb-1.5 block text-xs font-semibold text-[#292522]"
                        >
                          Confirm Passcode
                        </label>
                        <input
                          id="setup-passcode-confirm"
                          type="password"
                          required
                          value={confirmPasscodeInput}
                          onChange={(e) => setConfirmPasscodeInput(e.target.value)}
                          className="w-full rounded-[8px] border border-[#DCD4C9] bg-white px-4 py-3 text-sm focus:border-[#64243B] focus:outline-none"
                        />
                      </div>
                      <button
                        type="submit"
                        disabled={authBusy}
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#64243B] px-6 text-xs font-semibold text-white hover:bg-[#351421] disabled:opacity-70"
                      >
                        {authBusy && <Loader2 className="h-4 w-4 animate-spin" />}
                        <span>Claim Store Manager Access</span>
                      </button>
                    </form>
                  ) : (
                    <form onSubmit={handleLogin} className="mt-5 space-y-4">
                      <div>
                        <label
                          htmlFor="login-passcode"
                          className="mb-1.5 block text-xs font-semibold text-[#292522]"
                        >
                          Owner Passcode
                        </label>
                        <input
                          id="login-passcode"
                          type="password"
                          required
                          value={passcodeInput}
                          onChange={(e) => setPasscodeInput(e.target.value)}
                          className="w-full rounded-[8px] border border-[#DCD4C9] bg-white px-4 py-3 text-sm focus:border-[#64243B] focus:outline-none"
                        />
                      </div>
                      <button
                        type="submit"
                        disabled={authBusy}
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#64243B] px-6 text-xs font-semibold text-white hover:bg-[#351421] disabled:opacity-70"
                      >
                        {authBusy && <Loader2 className="h-4 w-4 animate-spin" />}
                        <span>Unlock Store Settings</span>
                      </button>
                    </form>
                  )}
                </div>
              ) : (
                <div>
                  <div className="mb-6 flex gap-2 rounded-lg bg-[#F1E9DD] p-1">
                    <button
                      type="button"
                      onClick={() => setActiveTab('settings')}
                      className={`flex-1 rounded-md py-2 text-xs font-semibold transition-colors ${
                        activeTab === 'settings'
                          ? 'bg-white text-[#64243B] shadow-xs'
                          : 'text-[#706963] hover:text-[#292522]'
                      }`}
                    >
                      Store Configuration
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('enquiries')}
                      className={`flex-1 rounded-md py-2 text-xs font-semibold transition-colors ${
                        activeTab === 'enquiries'
                          ? 'bg-white text-[#64243B] shadow-xs'
                          : 'text-[#706963] hover:text-[#292522]'
                      }`}
                    >
                      Enquiries ({enquiries.length})
                    </button>
                  </div>

                  {activeTab === 'settings' ? (
                    <form onSubmit={handleSaveConfig} className="space-y-5">
                      {saveError && (
                        <div className="flex items-start gap-2 rounded-lg border border-[#B33A3A]/35 bg-[#B33A3A]/8 p-3 text-xs text-[#B33A3A]">
                          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                          <span>{saveError}</span>
                        </div>
                      )}

                      <div>
                        <label
                          htmlFor="cfg-announcement"
                          className="mb-1.5 block text-xs font-semibold text-[#292522]"
                        >
                          Announcement Strip Message
                        </label>
                        <input
                          id="cfg-announcement"
                          type="text"
                          value={announcementMessage}
                          onChange={(e) => setAnnouncementMessage(e.target.value)}
                          className="w-full rounded-[8px] border border-[#DCD4C9] bg-white px-4 py-2.5 text-sm focus:border-[#64243B] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="cfg-hours"
                          className="mb-1.5 block text-xs font-semibold text-[#292522]"
                        >
                          Business Hours
                        </label>
                        <input
                          id="cfg-hours"
                          type="text"
                          value={businessHours}
                          onChange={(e) => setBusinessHours(e.target.value)}
                          className="tabular-nums w-full rounded-[8px] border border-[#DCD4C9] bg-white px-4 py-2.5 text-sm focus:border-[#64243B] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="cfg-hours-note"
                          className="mb-1.5 block text-xs font-semibold text-[#292522]"
                        >
                          Hours Note
                        </label>
                        <input
                          id="cfg-hours-note"
                          type="text"
                          value={hoursNote}
                          onChange={(e) => setHoursNote(e.target.value)}
                          className="w-full rounded-[8px] border border-[#DCD4C9] bg-white px-4 py-2.5 text-sm focus:border-[#64243B] focus:outline-none"
                        />
                      </div>

                      <div className="space-y-3 rounded-[12px] border border-[#DCD4C9] bg-white p-4">
                        <label className="flex cursor-pointer items-center justify-between gap-3">
                          <span className="text-xs font-medium text-[#292522]">
                            Mark Store Hours as Verified
                          </span>
                          <input
                            type="checkbox"
                            checked={hoursVerified}
                            onChange={(e) => setHoursVerified(e.target.checked)}
                            className="h-4 w-4 accent-[#64243B]"
                          />
                        </label>

                        <label className="flex cursor-pointer items-center justify-between gap-3">
                          <span className="text-xs font-medium text-[#292522]">
                            Confirm WhatsApp Enquiries on +91 95185 67930
                          </span>
                          <input
                            type="checkbox"
                            checked={whatsappConfirmed}
                            onChange={(e) => setWhatsappConfirmed(e.target.checked)}
                            className="h-4 w-4 accent-[#64243B]"
                          />
                        </label>
                      </div>

                      <div>
                        <p className="mb-2 text-xs font-semibold text-[#292522]">
                          Published Catalogue Categories
                        </p>
                        <div className="grid grid-cols-2 gap-2">
                          {CATEGORIES.map((cat) => (
                            <label
                              key={cat.slug}
                              className="flex cursor-pointer items-center gap-2 rounded-lg border border-[#DCD4C9] bg-white px-3 py-2 text-xs text-[#292522]"
                            >
                              <input
                                type="checkbox"
                                checked={enabledCategories.includes(cat.slug)}
                                onChange={() => handleToggleCategory(cat.slug)}
                                className="h-4 w-4 accent-[#64243B]"
                              />
                              <span className="truncate">{cat.shortTitle}</span>
                            </label>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="cfg-reviews-url"
                          className="mb-1.5 block text-xs font-semibold text-[#292522]"
                        >
                          Verified Google Reviews URL (Optional)
                        </label>
                        <input
                          id="cfg-reviews-url"
                          type="url"
                          value={googleReviewsUrl}
                          onChange={(e) => setGoogleReviewsUrl(e.target.value)}
                          placeholder="https://g.page/..."
                          className="w-full rounded-[8px] border border-[#DCD4C9] bg-white px-4 py-2.5 text-sm focus:border-[#64243B] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="cfg-instagram-url"
                          className="mb-1.5 block text-xs font-semibold text-[#292522]"
                        >
                          Verified Instagram URL (Optional)
                        </label>
                        <input
                          id="cfg-instagram-url"
                          type="url"
                          value={instagramUrl}
                          onChange={(e) => setInstagramUrl(e.target.value)}
                          placeholder="https://instagram.com/..."
                          className="w-full rounded-[8px] border border-[#DCD4C9] bg-white px-4 py-2.5 text-sm focus:border-[#64243B] focus:outline-none"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={saveBusy}
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#64243B] px-6 text-xs font-semibold text-white transition-colors hover:bg-[#351421] disabled:opacity-70"
                      >
                        {saveBusy ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <CheckCircle2 className="h-4 w-4" />
                        )}
                        <span>{saveBusy ? 'Saving...' : 'Save & Publish Store Settings'}</span>
                      </button>
                    </form>
                  ) : (
                    <div className="space-y-3">
                      {enquiries.length === 0 ? (
                        <div className="rounded-[12px] border border-[#DCD4C9] bg-white p-6 text-center text-sm text-[#706963]">
                          No customer enquiries submitted yet.
                        </div>
                      ) : (
                        enquiries.map((enq) => (
                          <div
                            key={enq.id}
                            className="rounded-[12px] border border-[#DCD4C9] bg-white p-4"
                          >
                            <div className="flex items-center justify-between gap-2 text-xs">
                              <span className="font-semibold text-[#64243B]">
                                {enq.enquiryType}
                              </span>
                              <span className="tabular-nums text-[#706963]">{enq.id}</span>
                            </div>
                            <p className="mt-1 font-display text-xl font-medium text-[#292522]">
                              {enq.name}
                            </p>
                            <p className="tabular-nums text-xs text-[#706963]">
                              {enq.phone}
                              {enq.email ? ` · ${enq.email}` : ''}
                            </p>
                            {enq.productName && (
                              <p className="mt-1.5 text-xs font-medium text-[#8D6C37]">
                                Design: {enq.productName}
                              </p>
                            )}
                            <p className="mt-2 text-xs leading-relaxed text-[#292522]">
                              {enq.message}
                            </p>
                          </div>
                        ))
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
