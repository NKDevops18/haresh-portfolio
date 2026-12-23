import React, { useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Briefcase,
  CheckCircle2,
  GraduationCap,
  Image as ImageIcon,
  Loader2,
  Lock,
  LogOut,
  Mail,
  MailOpen,
  Plus,
  Save,
  Shield,
  Sparkles,
  Trash2,
  Upload,
  User,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import {
  ApiAdminUser,
  ApiContactMessage,
  ApiEducation,
  ApiExperience,
  ApiProfile,
  ApiSkill,
  api,
  resolveMediaUrl,
} from '../lib/api';

type TabKey =
  | 'profile'
  | 'portraits'
  | 'skills'
  | 'experience'
  | 'education'
  | 'messages'
  | 'security';

interface AdminDashboardProps {
  onBackToPortfolio: () => void;
}

const inputCls =
  'w-full rounded-xl border border-[#D4AF37]/25 bg-[#071A35]/80 px-4 py-2.5 text-sm text-[#F5F5F2] placeholder-[#B8C2D1]/45 outline-none transition-colors focus:border-[#F2D58A]';
const labelCls =
  'mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D4AF37]';
const primaryBtn =
  'inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F2D58A] to-[#C89B28] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#071A35] transition-all hover:shadow-[0_0_24px_rgba(212,175,55,0.35)] disabled:opacity-60';
const secondaryBtn =
  'inline-flex items-center justify-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#0B2345]/70 px-4 py-2 text-xs font-medium text-[#F5F5F2] transition-colors hover:border-[#F2D58A] hover:text-[#F2D58A]';

const SKILL_ICONS: ApiSkill['iconKey'][] = [
  'code',
  'cpu',
  'activity',
  'wifi',
  'network',
  'sparkles',
  'message',
  'flame',
  'layers',
  'cable',
  'wrench',
  'shield',
];

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  onBackToPortfolio,
}) => {
  const { refreshPortfolio } = usePortfolio();

  const [checkingAuth, setCheckingAuth] = useState(true);
  const [admin, setAdmin] = useState<ApiAdminUser | null>(null);
  const [activeTab, setActiveTab] = useState<TabKey>('profile');
  const [toast, setToast] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  // Login form
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  // Data state
  const [profileForm, setProfileForm] = useState<ApiProfile | null>(null);
  const [skills, setSkills] = useState<ApiSkill[]>([]);
  const [experiences, setExperiences] = useState<ApiExperience[]>([]);
  const [educations, setEducations] = useState<ApiEducation[]>([]);
  const [messages, setMessages] = useState<ApiContactMessage[]>([]);
  const [busy, setBusy] = useState(false);

  // Skill draft
  const [skillDraft, setSkillDraft] = useState<Omit<ApiSkill, '_id'>>({
    name: '',
    category: 'Technical',
    detail: '',
    iconKey: 'cpu',
    order: 0,
  });
  const [editingSkillId, setEditingSkillId] = useState<string | null>(null);

  // Experience draft
  const [expDraft, setExpDraft] = useState({
    company: '',
    position: '',
    location: '',
    duration: '',
    highlightsText: '',
    order: 1,
  });
  const [editingExpId, setEditingExpId] = useState<string | null>(null);

  // Education draft
  const [eduDraft, setEduDraft] = useState({
    institution: '',
    degree: '',
    status: '',
    period: '',
    description: '',
    order: 1,
  });
  const [editingEduId, setEditingEduId] = useState<string | null>(null);

  // Password change
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');

  const notify = (type: 'success' | 'error', text: string) => {
    setToast({ type, text });
    window.setTimeout(() => {
      setToast((prev) => (prev?.text === text ? null : prev));
    }, 4500);
  };

  const loadDashboardData = useCallback(async () => {
    try {
      const [pRes, sRes, expRes, eduRes, msgRes] = await Promise.all([
        api.getProfile(),
        api.getSkills(),
        api.getExperience(),
        api.getEducation(),
        api.getMessages(),
      ]);
      if (pRes.data) setProfileForm(pRes.data);
      if (sRes.data) setSkills(sRes.data);
      if (expRes.data) setExperiences(expRes.data);
      if (eduRes.data) setEducations(eduRes.data);
      if (msgRes.data) setMessages(msgRes.data);
    } catch (err) {
      notify(
        'error',
        err instanceof Error ? err.message : 'Failed to load dashboard data.'
      );
    }
  }, []);

  useEffect(() => {
    const verify = async () => {
      try {
        const res = await api.me();
        if (res.data?.admin) {
          setAdmin(res.data.admin);
          await loadDashboardData();
        }
      } catch {
        setAdmin(null);
      } finally {
        setCheckingAuth(false);
      }
    };
    void verify();
  }, [loadDashboardData]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoggingIn(true);
    setToast(null);
    try {
      const res = await api.login(loginEmail.trim(), loginPassword);
      if (res.data?.admin) {
        setAdmin(res.data.admin);
        setLoginPassword('');
        await loadDashboardData();
        notify('success', 'Signed in securely.');
      }
    } catch (err) {
      notify(
        'error',
        err instanceof Error ? err.message : 'Invalid login credentials.'
      );
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    try {
      await api.logout();
    } finally {
      setAdmin(null);
      setProfileForm(null);
      notify('success', 'Signed out cleanly.');
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profileForm) return;
    setBusy(true);
    try {
      const res = await api.updateProfile({
        fullName: profileForm.fullName,
        badgeText: profileForm.badgeText,
        degreeHeadline: profileForm.degreeHeadline,
        currentYearLabel: profileForm.currentYearLabel,
        tagline: profileForm.tagline,
        rolesLine: profileForm.rolesLine,
        aboutHeading: profileForm.aboutHeading,
        aboutParagraphs: profileForm.aboutParagraphs.filter((p) => p.trim()),
        contact: profileForm.contact,
      });
      if (res.data) setProfileForm(res.data);
      await refreshPortfolio();
      notify('success', 'Profile & contact details updated.');
    } catch (err) {
      notify(
        'error',
        err instanceof Error ? err.message : 'Failed to update profile.'
      );
    } finally {
      setBusy(false);
    }
  };

  const handleUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    target: 'hero' | 'about'
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    try {
      const res = await api.uploadPortrait(file, target);
      if (res.data?.profile) setProfileForm(res.data.profile);
      await refreshPortfolio();
      notify(
        'success',
        `${target === 'hero' ? 'Hero' : 'About'} portrait uploaded & optimized.`
      );
    } catch (err) {
      notify(
        'error',
        err instanceof Error ? err.message : 'Portrait upload failed.'
      );
    } finally {
      setBusy(false);
      e.target.value = '';
    }
  };

  const handleSaveSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      if (editingSkillId) {
        await api.updateSkill(editingSkillId, skillDraft);
        notify('success', 'Skill updated.');
      } else {
        await api.createSkill(skillDraft);
        notify('success', 'Skill added.');
      }
      setSkillDraft({
        name: '',
        category: 'Technical',
        detail: '',
        iconKey: 'cpu',
        order: skills.length + 1,
      });
      setEditingSkillId(null);
      await loadDashboardData();
      await refreshPortfolio();
    } catch (err) {
      notify(
        'error',
        err instanceof Error ? err.message : 'Unable to save skill.'
      );
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteSkill = async (id: string) => {
    if (!window.confirm('Delete this skill?')) return;
    setBusy(true);
    try {
      await api.deleteSkill(id);
      await loadDashboardData();
      await refreshPortfolio();
      notify('success', 'Skill deleted.');
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Delete failed.');
    } finally {
      setBusy(false);
    }
  };

  const handleSaveExperience = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const payload = {
      company: expDraft.company.trim(),
      position: expDraft.position.trim(),
      location: expDraft.location.trim(),
      duration: expDraft.duration.trim(),
      highlights: expDraft.highlightsText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean),
      order: Number(expDraft.order) || 1,
    };
    try {
      if (editingExpId) {
        await api.updateExperience(editingExpId, payload);
        notify('success', 'Experience updated.');
      } else {
        await api.createExperience(payload);
        notify('success', 'Experience added.');
      }
      setExpDraft({
        company: '',
        position: '',
        location: '',
        duration: '',
        highlightsText: '',
        order: experiences.length + 1,
      });
      setEditingExpId(null);
      await loadDashboardData();
      await refreshPortfolio();
    } catch (err) {
      notify(
        'error',
        err instanceof Error ? err.message : 'Unable to save experience.'
      );
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteExperience = async (id: string) => {
    if (!window.confirm('Delete this experience entry?')) return;
    setBusy(true);
    try {
      await api.deleteExperience(id);
      await loadDashboardData();
      await refreshPortfolio();
      notify('success', 'Experience removed.');
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Delete failed.');
    } finally {
      setBusy(false);
    }
  };

  const handleSaveEducation = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const payload = {
      institution: eduDraft.institution.trim(),
      degree: eduDraft.degree.trim(),
      status: eduDraft.status.trim(),
      period: eduDraft.period.trim(),
      milestones: eduDraft.description.trim()
        ? [
            {
              year: eduDraft.period.trim(),
              title: eduDraft.status.trim(),
              description: eduDraft.description.trim(),
            },
          ]
        : [],
      order: Number(eduDraft.order) || 1,
    };
    try {
      if (editingEduId) {
        await api.updateEducation(editingEduId, payload);
        notify('success', 'Education updated.');
      } else {
        await api.createEducation(payload);
        notify('success', 'Education added.');
      }
      setEduDraft({
        institution: '',
        degree: '',
        status: '',
        period: '',
        description: '',
        order: educations.length + 1,
      });
      setEditingEduId(null);
      await loadDashboardData();
      await refreshPortfolio();
    } catch (err) {
      notify(
        'error',
        err instanceof Error ? err.message : 'Unable to save education.'
      );
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteEducation = async (id: string) => {
    if (!window.confirm('Delete this education entry?')) return;
    setBusy(true);
    try {
      await api.deleteEducation(id);
      await loadDashboardData();
      await refreshPortfolio();
      notify('success', 'Education removed.');
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Delete failed.');
    } finally {
      setBusy(false);
    }
  };

  const handleToggleRead = async (msg: ApiContactMessage) => {
    try {
      await api.toggleMessageRead(msg._id, !msg.isRead);
      await loadDashboardData();
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Update failed.');
    }
  };

  const handleDeleteMessage = async (id: string) => {
    if (!window.confirm('Delete this contact message permanently?')) return;
    try {
      await api.deleteMessage(id);
      await loadDashboardData();
      notify('success', 'Message deleted.');
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Delete failed.');
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      await api.changePassword(currentPassword, newPassword);
      setCurrentPassword('');
      setNewPassword('');
      notify('success', 'Password changed successfully.');
    } catch (err) {
      notify(
        'error',
        err instanceof Error ? err.message : 'Password change failed.'
      );
    } finally {
      setBusy(false);
    }
  };

  const unreadCount = messages.filter((m) => !m.isRead).length;

  if (checkingAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#071A35] text-[#F2D58A]">
        <Loader2 size={28} className="animate-spin" />
      </div>
    );
  }

  // LOGIN SCREEN (No public registration)
  if (!admin) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#071A35] px-5 py-12">
        <div className="glass-panel w-full max-w-md rounded-2xl p-8 sm:p-10">
          <div className="mb-7 flex flex-col items-center text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[#D4AF37]/45 bg-[#0B2345] text-[#F2D58A]">
              <Lock size={22} />
            </div>
            <h1 className="font-display text-2xl font-medium tracking-[0.14em] text-gold-gradient">
              ADMIN PORTAL
            </h1>
            <p className="mt-2 text-xs text-[#B8C2D1]">
              Secure sign-in for portfolio owner management.
            </p>
          </div>

          {toast && (
            <div
              className={`mb-5 flex items-center gap-2.5 rounded-xl border px-4 py-3 text-xs ${
                toast.type === 'success'
                  ? 'border-emerald-400/35 bg-emerald-950/40 text-emerald-200'
                  : 'border-rose-400/35 bg-rose-950/40 text-rose-200'
              }`}
            >
              {toast.type === 'success' ? (
                <CheckCircle2 size={15} />
              ) : (
                <AlertCircle size={15} />
              )}
              <span>{toast.text}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="admin-email" className={labelCls}>
                Email Address
              </label>
              <input
                id="admin-email"
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="hareshharesh2007@gmail.com"
                className={inputCls}
                autoComplete="username"
              />
            </div>
            <div>
              <label htmlFor="admin-password" className={labelCls}>
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="••••••••••••"
                className={inputCls}
                autoComplete="current-password"
              />
            </div>
            <button
              type="submit"
              disabled={loggingIn}
              className={`${primaryBtn} mt-2 w-full`}
            >
              {loggingIn ? (
                <>
                  <Loader2 size={14} className="animate-spin" />
                  Signing In...
                </>
              ) : (
                'Sign In Securely'
              )}
            </button>
          </form>

          <button
            type="button"
            onClick={onBackToPortfolio}
            className="mt-6 flex w-full items-center justify-center gap-2 text-xs text-[#B8C2D1] transition-colors hover:text-[#F2D58A]"
          >
            <ArrowLeft size={14} />
            Back to Portfolio
          </button>
        </div>
      </div>
    );
  }

  // AUTHENTICATED DASHBOARD
  const tabs: { id: TabKey; label: string; icon: React.ReactNode; badge?: number }[] = [
    { id: 'profile', label: 'Profile', icon: <User size={15} /> },
    { id: 'portraits', label: 'Portraits', icon: <ImageIcon size={15} /> },
    { id: 'skills', label: 'Skills', icon: <Sparkles size={15} /> },
    { id: 'experience', label: 'Experience', icon: <Briefcase size={15} /> },
    { id: 'education', label: 'Education', icon: <GraduationCap size={15} /> },
    { id: 'messages', label: 'Messages', icon: <Mail size={15} />, badge: unreadCount },
    { id: 'security', label: 'Security', icon: <Shield size={15} /> },
  ];

  return (
    <div className="min-h-screen bg-[#071A35] text-[#F5F5F2]">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#D4AF37]/25 bg-[#041022]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#0B2345] font-display text-sm font-semibold text-[#F2D58A]">
              HJ
            </span>
            <div>
              <h1 className="font-display text-sm font-medium tracking-[0.2em] text-[#F2D58A] sm:text-base">
                PORTFOLIO STUDIO
              </h1>
              <p className="text-[11px] text-[#B8C2D1]">{admin.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button type="button" onClick={onBackToPortfolio} className={secondaryBtn}>
              <ArrowLeft size={13} />
              <span className="hidden sm:inline">View Site</span>
            </button>
            <button type="button" onClick={handleLogout} className={secondaryBtn}>
              <LogOut size={13} />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        {/* Global Notification Toast */}
        {toast && (
          <div
            role="status"
            className={`mb-6 flex items-center gap-3 rounded-xl border px-4 py-3 text-sm ${
              toast.type === 'success'
                ? 'border-emerald-400/35 bg-emerald-950/45 text-emerald-200'
                : 'border-rose-400/35 bg-rose-950/45 text-rose-200'
            }`}
          >
            {toast.type === 'success' ? (
              <CheckCircle2 size={17} />
            ) : (
              <AlertCircle size={17} />
            )}
            <span>{toast.text}</span>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="mb-8 flex flex-wrap gap-2">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-all ${
                  active
                    ? 'bg-gradient-to-r from-[#D4AF37] via-[#F2D58A] to-[#C89B28] text-[#071A35]'
                    : 'border border-[#D4AF37]/25 bg-[#0B2345]/55 text-[#B8C2D1] hover:border-[#F2D58A] hover:text-[#F2D58A]'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
                {typeof tab.badge === 'number' && tab.badge > 0 && (
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                      active
                        ? 'bg-[#071A35] text-[#F2D58A]'
                        : 'bg-[#D4AF37] text-[#071A35]'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* PROFILE & CONTACT TAB */}
        {activeTab === 'profile' && profileForm && (
          <form
            onSubmit={handleSaveProfile}
            className="glass-panel space-y-6 rounded-2xl p-6 sm:p-8"
          >
            <h2 className="font-display text-xl text-[#F2D58A]">
              Personal Info, About Me &amp; Contact
            </h2>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className={labelCls}>Full Name</label>
                <input
                  className={inputCls}
                  value={profileForm.fullName}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, fullName: e.target.value })
                  }
                />
              </div>
              <div>
                <label className={labelCls}>Tagline</label>
                <input
                  className={inputCls}
                  value={profileForm.tagline}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, tagline: e.target.value })
                  }
                />
              </div>
              <div>
                <label className={labelCls}>Role / Degree Headline</label>
                <input
                  className={inputCls}
                  value={profileForm.degreeHeadline}
                  onChange={(e) =>
                    setProfileForm({
                      ...profileForm,
                      degreeHeadline: e.target.value,
                    })
                  }
                />
              </div>
              <div>
                <label className={labelCls}>Creative Roles Line</label>
                <input
                  className={inputCls}
                  value={profileForm.rolesLine}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, rolesLine: e.target.value })
                  }
                />
              </div>
            </div>

            <div>
              <label className={labelCls}>About Heading</label>
              <input
                className={inputCls}
                value={profileForm.aboutHeading}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, aboutHeading: e.target.value })
                }
              />
            </div>

            <div>
              <label className={labelCls}>
                About Me Paragraphs (one paragraph per line)
              </label>
              <textarea
                rows={6}
                className={inputCls}
                value={profileForm.aboutParagraphs.join('\n\n')}
                onChange={(e) =>
                  setProfileForm({
                    ...profileForm,
                    aboutParagraphs: e.target.value
                      .split(/\n{2,}/)
                      .map((p) => p.trim()),
                  })
                }
              />
            </div>

            <div className="gold-divider" />
            <h3 className="font-display text-lg text-[#F2D58A]">
              Contact Information
            </h3>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className={labelCls}>Phone</label>
                <input
                  className={inputCls}
                  value={profileForm.contact.phone}
                  onChange={(e) =>
                    setProfileForm({
                      ...profileForm,
                      contact: { ...profileForm.contact, phone: e.target.value },
                    })
                  }
                />
              </div>
              <div>
                <label className={labelCls}>Email</label>
                <input
                  className={inputCls}
                  value={profileForm.contact.email}
                  onChange={(e) =>
                    setProfileForm({
                      ...profileForm,
                      contact: { ...profileForm.contact, email: e.target.value },
                    })
                  }
                />
              </div>
              <div>
                <label className={labelCls}>LinkedIn Label</label>
                <input
                  className={inputCls}
                  value={profileForm.contact.linkedinLabel}
                  onChange={(e) =>
                    setProfileForm({
                      ...profileForm,
                      contact: {
                        ...profileForm.contact,
                        linkedinLabel: e.target.value,
                      },
                    })
                  }
                />
              </div>
              <div>
                <label className={labelCls}>LinkedIn URL</label>
                <input
                  className={inputCls}
                  value={profileForm.contact.linkedinUrl}
                  onChange={(e) =>
                    setProfileForm({
                      ...profileForm,
                      contact: {
                        ...profileForm.contact,
                        linkedinUrl: e.target.value,
                      },
                    })
                  }
                />
              </div>
              <div>
                <label className={labelCls}>GitHub Label</label>
                <input
                  className={inputCls}
                  value={profileForm.contact.githubLabel}
                  onChange={(e) =>
                    setProfileForm({
                      ...profileForm,
                      contact: {
                        ...profileForm.contact,
                        githubLabel: e.target.value,
                      },
                    })
                  }
                />
              </div>
              <div>
                <label className={labelCls}>GitHub URL</label>
                <input
                  className={inputCls}
                  value={profileForm.contact.githubUrl}
                  onChange={(e) =>
                    setProfileForm({
                      ...profileForm,
                      contact: {
                        ...profileForm.contact,
                        githubUrl: e.target.value,
                      },
                    })
                  }
                />
              </div>
            </div>

            <button type="submit" disabled={busy} className={primaryBtn}>
              <Save size={14} />
              {busy ? 'Saving...' : 'Save Profile Changes'}
            </button>
          </form>
        )}

        {/* PORTRAITS UPLOAD TAB */}
        {activeTab === 'portraits' && profileForm && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {(['hero', 'about'] as const).map((target) => {
              const url =
                target === 'hero'
                  ? resolveMediaUrl(profileForm.heroPortraitUrl)
                  : resolveMediaUrl(profileForm.aboutPortraitUrl);
              return (
                <div key={target} className="glass-panel rounded-2xl p-6">
                  <h2 className="font-display text-lg text-[#F2D58A]">
                    {target === 'hero' ? 'Hero Portrait' : 'About Portrait'}
                  </h2>
                  <p className="mt-1 text-xs text-[#B8C2D1]">
                    Accepts JPG, PNG, or WebP (max 5 MB). Automatically validated
                    and optimized.
                  </p>
                  <div className="my-5 aspect-[3/4] max-h-96 overflow-hidden rounded-xl border border-[#D4AF37]/25 bg-[#041022]">
                    <img
                      src={url}
                      alt={`${target} portrait preview`}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <label className={`${primaryBtn} w-full cursor-pointer`}>
                    <Upload size={14} />
                    {busy ? 'Uploading...' : `Upload New ${target} Photo`}
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={(e) => handleUpload(e, target)}
                      className="hidden"
                      disabled={busy}
                    />
                  </label>
                </div>
              );
            })}
          </div>
        )}

        {/* SKILLS CRUD TAB */}
        {activeTab === 'skills' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <form
              onSubmit={handleSaveSkill}
              className="glass-panel h-fit space-y-4 rounded-2xl p-6 lg:col-span-4"
            >
              <h2 className="font-display text-lg text-[#F2D58A]">
                {editingSkillId ? 'Edit Skill' : 'Add New Skill'}
              </h2>
              <div>
                <label className={labelCls}>Skill Name</label>
                <input
                  required
                  className={inputCls}
                  value={skillDraft.name}
                  onChange={(e) =>
                    setSkillDraft({ ...skillDraft, name: e.target.value })
                  }
                />
              </div>
              <div>
                <label className={labelCls}>Category</label>
                <select
                  className={inputCls}
                  value={skillDraft.category}
                  onChange={(e) =>
                    setSkillDraft({
                      ...skillDraft,
                      category: e.target.value as ApiSkill['category'],
                    })
                  }
                >
                  <option value="Technical">Technical</option>
                  <option value="Professional">Professional</option>
                  <option value="Additional">Additional</option>
                </select>
              </div>
              <div>
                <label className={labelCls}>Icon</label>
                <select
                  className={inputCls}
                  value={skillDraft.iconKey}
                  onChange={(e) =>
                    setSkillDraft({
                      ...skillDraft,
                      iconKey: e.target.value as ApiSkill['iconKey'],
                    })
                  }
                >
                  {SKILL_ICONS.map((k) => (
                    <option key={k} value={k}>
                      {k}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelCls}>Description</label>
                <textarea
                  required
                  rows={3}
                  className={inputCls}
                  value={skillDraft.detail}
                  onChange={(e) =>
                    setSkillDraft({ ...skillDraft, detail: e.target.value })
                  }
                />
              </div>
              <div>
                <label className={labelCls}>Display Order</label>
                <input
                  type="number"
                  className={inputCls}
                  value={skillDraft.order}
                  onChange={(e) =>
                    setSkillDraft({
                      ...skillDraft,
                      order: Number(e.target.value) || 0,
                    })
                  }
                />
              </div>
              <div className="flex gap-2">
                <button type="submit" disabled={busy} className={primaryBtn}>
                  <Plus size={14} />
                  {editingSkillId ? 'Update' : 'Add Skill'}
                </button>
                {editingSkillId && (
                  <button
                    type="button"
                    className={secondaryBtn}
                    onClick={() => {
                      setEditingSkillId(null);
                      setSkillDraft({
                        name: '',
                        category: 'Technical',
                        detail: '',
                        iconKey: 'cpu',
                        order: 0,
                      });
                    }}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>

            <div className="space-y-3 lg:col-span-8">
              {skills.map((skill) => (
                <div
                  key={skill._id}
                  className="glass-panel flex flex-col justify-between gap-4 rounded-xl p-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="flex items-center gap-2.5">
                      <h3 className="font-semibold text-[#F5F5F2]">
                        {skill.name}
                      </h3>
                      <span className="rounded-full border border-[#D4AF37]/30 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-[#F2D58A]">
                        {skill.category}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#B8C2D1]">{skill.detail}</p>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <button
                      type="button"
                      className={secondaryBtn}
                      onClick={() => {
                        setEditingSkillId(skill._id);
                        setSkillDraft({
                          name: skill.name,
                          category: skill.category,
                          detail: skill.detail,
                          iconKey: skill.iconKey,
                          order: skill.order,
                        });
                      }}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteSkill(skill._id)}
                      className="rounded-full border border-rose-400/35 p-2 text-rose-300 transition-colors hover:bg-rose-950/60"
                      aria-label={`Delete ${skill.name}`}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* EXPERIENCE CRUD TAB */}
        {activeTab === 'experience' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <form
              onSubmit={handleSaveExperience}
              className="glass-panel h-fit space-y-4 rounded-2xl p-6 lg:col-span-5"
            >
              <h2 className="font-display text-lg text-[#F2D58A]">
                {editingExpId ? 'Edit Experience' : 'Add Experience'}
              </h2>
              <div>
                <label className={labelCls}>Company</label>
                <input
                  required
                  className={inputCls}
                  value={expDraft.company}
                  onChange={(e) =>
                    setExpDraft({ ...expDraft, company: e.target.value })
                  }
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>Position</label>
                  <input
                    required
                    className={inputCls}
                    value={expDraft.position}
                    onChange={(e) =>
                      setExpDraft({ ...expDraft, position: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>Duration</label>
                  <input
                    required
                    className={inputCls}
                    value={expDraft.duration}
                    onChange={(e) =>
                      setExpDraft({ ...expDraft, duration: e.target.value })
                    }
                  />
                </div>
              </div>
              <div>
                <label className={labelCls}>Location</label>
                <input
                  className={inputCls}
                  value={expDraft.location}
                  onChange={(e) =>
                    setExpDraft({ ...expDraft, location: e.target.value })
                  }
                />
              </div>
              <div>
                <label className={labelCls}>
                  Responsibilities (one per line)
                </label>
                <textarea
                  rows={6}
                  className={inputCls}
                  value={expDraft.highlightsText}
                  onChange={(e) =>
                    setExpDraft({ ...expDraft, highlightsText: e.target.value })
                  }
                />
              </div>
              <div className="flex gap-2">
                <button type="submit" disabled={busy} className={primaryBtn}>
                  <Save size={14} />
                  {editingExpId ? 'Update' : 'Add'}
                </button>
                {editingExpId && (
                  <button
                    type="button"
                    className={secondaryBtn}
                    onClick={() => {
                      setEditingExpId(null);
                      setExpDraft({
                        company: '',
                        position: '',
                        location: '',
                        duration: '',
                        highlightsText: '',
                        order: 1,
                      });
                    }}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>

            <div className="space-y-4 lg:col-span-7">
              {experiences.map((exp) => (
                <div key={exp._id} className="glass-panel rounded-2xl p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-lg text-[#F5F5F2]">
                        {exp.company}
                      </h3>
                      <p className="text-sm text-[#F2D58A]">
                        {exp.position} • {exp.duration}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        className={secondaryBtn}
                        onClick={() => {
                          setEditingExpId(exp._id);
                          setExpDraft({
                            company: exp.company,
                            position: exp.position,
                            location: exp.location || '',
                            duration: exp.duration,
                            highlightsText: exp.highlights.join('\n'),
                            order: exp.order,
                          });
                        }}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteExperience(exp._id)}
                        className="rounded-full border border-rose-400/35 p-2 text-rose-300 hover:bg-rose-950/60"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                  <ul className="mt-4 list-disc space-y-1.5 pl-5 text-xs text-[#B8C2D1]">
                    {exp.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* EDUCATION CRUD TAB */}
        {activeTab === 'education' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <form
              onSubmit={handleSaveEducation}
              className="glass-panel h-fit space-y-4 rounded-2xl p-6 lg:col-span-5"
            >
              <h2 className="font-display text-lg text-[#F2D58A]">
                {editingEduId ? 'Edit Education' : 'Add Education'}
              </h2>
              <div>
                <label className={labelCls}>Institution</label>
                <input
                  required
                  className={inputCls}
                  value={eduDraft.institution}
                  onChange={(e) =>
                    setEduDraft({ ...eduDraft, institution: e.target.value })
                  }
                />
              </div>
              <div>
                <label className={labelCls}>Degree</label>
                <input
                  required
                  className={inputCls}
                  value={eduDraft.degree}
                  onChange={(e) =>
                    setEduDraft({ ...eduDraft, degree: e.target.value })
                  }
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>Status</label>
                  <input
                    required
                    className={inputCls}
                    value={eduDraft.status}
                    onChange={(e) =>
                      setEduDraft({ ...eduDraft, status: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>Period</label>
                  <input
                    required
                    className={inputCls}
                    value={eduDraft.period}
                    onChange={(e) =>
                      setEduDraft({ ...eduDraft, period: e.target.value })
                    }
                  />
                </div>
              </div>
              <div>
                <label className={labelCls}>Summary Description</label>
                <textarea
                  rows={4}
                  className={inputCls}
                  value={eduDraft.description}
                  onChange={(e) =>
                    setEduDraft({ ...eduDraft, description: e.target.value })
                  }
                />
              </div>
              <div className="flex gap-2">
                <button type="submit" disabled={busy} className={primaryBtn}>
                  <Save size={14} />
                  {editingEduId ? 'Update' : 'Add'}
                </button>
                {editingEduId && (
                  <button
                    type="button"
                    className={secondaryBtn}
                    onClick={() => {
                      setEditingEduId(null);
                      setEduDraft({
                        institution: '',
                        degree: '',
                        status: '',
                        period: '',
                        description: '',
                        order: 1,
                      });
                    }}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>

            <div className="space-y-4 lg:col-span-7">
              {educations.map((edu) => (
                <div key={edu._id} className="glass-panel rounded-2xl p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-lg text-[#F5F5F2]">
                        {edu.institution}
                      </h3>
                      <p className="text-sm text-[#F2D58A]">{edu.degree}</p>
                      <p className="mt-1 text-xs text-[#B8C2D1]">
                        {edu.status} • {edu.period}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        className={secondaryBtn}
                        onClick={() => {
                          setEditingEduId(edu._id);
                          setEduDraft({
                            institution: edu.institution,
                            degree: edu.degree,
                            status: edu.status,
                            period: edu.period,
                            description: edu.milestones?.[0]?.description || '',
                            order: edu.order,
                          });
                        }}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteEducation(edu._id)}
                        className="rounded-full border border-rose-400/35 p-2 text-rose-300 hover:bg-rose-950/60"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* MESSAGES INBOX TAB */}
        {activeTab === 'messages' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl text-[#F2D58A]">
                Contact Submissions ({messages.length})
              </h2>
              <span className="text-xs text-[#B8C2D1]">
                {unreadCount} unread
              </span>
            </div>

            {messages.length === 0 ? (
              <div className="glass-panel rounded-2xl p-10 text-center text-sm text-[#B8C2D1]">
                No contact form submissions yet.
              </div>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg._id}
                  className={`glass-panel rounded-2xl p-6 transition-colors ${
                    !msg.isRead ? 'border-[#F2D58A]/55' : ''
                  }`}
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="text-base font-semibold text-[#F5F5F2]">
                          {msg.subject}
                        </h3>
                        {!msg.isRead && (
                          <span className="rounded-full bg-[#D4AF37] px-2 py-0.5 text-[10px] font-bold uppercase text-[#071A35]">
                            New
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs text-[#F2D58A]">
                        {msg.name} &lt;{msg.email}&gt;
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#B8C2D1]/70">
                        {new Date(msg.createdAt).toLocaleString()}
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => handleToggleRead(msg)}
                        className={secondaryBtn}
                      >
                        {msg.isRead ? <Mail size={13} /> : <MailOpen size={13} />}
                        {msg.isRead ? 'Mark Unread' : 'Mark Read'}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteMessage(msg._id)}
                        className="rounded-full border border-rose-400/35 p-2 text-rose-300 hover:bg-rose-950/60"
                        aria-label="Delete message"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                  <p className="mt-4 whitespace-pre-wrap rounded-xl border border-[#D4AF37]/15 bg-[#071A35]/60 p-4 text-sm leading-relaxed text-[#F5F5F2]/90">
                    {msg.message}
                  </p>
                </div>
              ))
            )}
          </div>
        )}

        {/* SECURITY TAB */}
        {activeTab === 'security' && (
          <form
            onSubmit={handleChangePassword}
            className="glass-panel max-w-lg space-y-5 rounded-2xl p-6 sm:p-8"
          >
            <h2 className="font-display text-xl text-[#F2D58A]">
              Change Admin Password
            </h2>
            <p className="text-xs text-[#B8C2D1]">
              Passwords are hashed with bcrypt (12 salt rounds). Minimum 10
              characters recommended.
            </p>
            <div>
              <label className={labelCls}>Current Password</label>
              <input
                type="password"
                required
                className={inputCls}
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
              />
            </div>
            <div>
              <label className={labelCls}>New Password</label>
              <input
                type="password"
                required
                minLength={8}
                className={inputCls}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
            </div>
            <button type="submit" disabled={busy} className={primaryBtn}>
              <Shield size={14} />
              Update Password
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
