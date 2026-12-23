import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  CONTACT_DATA,
  EDUCATION_DATA,
  EXPERIENCE_DATA,
  PROFILE,
  SKILLS_DATA,
  SkillItem,
} from '../data/portfolio';
import {
  ApiEducation,
  ApiExperience,
  ApiProfile,
  ApiSkill,
  api,
  resolveMediaUrl,
} from '../lib/api';

interface PortfolioContextValue {
  profile: ApiProfile;
  skills: ApiSkill[];
  experience: ApiExperience[];
  education: ApiEducation[];
  isBackendLive: boolean;
  refreshPortfolio: () => Promise<void>;
}

const iconKeyMapFromLocal: Record<SkillItem['iconName'], ApiSkill['iconKey']> = {
  code: 'code',
  cpu: 'cpu',
  activity: 'activity',
  radio: 'wifi',
  network: 'network',
  sparkles: 'sparkles',
  message: 'message',
  flame: 'flame',
  wrench: 'layers',
  zap: 'cable',
  link: 'wrench',
  shield: 'shield',
};

const fallbackProfile: ApiProfile = {
  fullName: PROFILE.name,
  badgeText: 'Portfolio • ECE 3rd Year',
  degreeHeadline: PROFILE.role,
  currentYearLabel: '3rd Year Student',
  tagline: PROFILE.tagline,
  rolesLine: PROFILE.rolesLine,
  aboutHeading: PROFILE.aboutHeading,
  aboutParagraphs: PROFILE.aboutParagraphs,
  heroPortraitUrl: PROFILE.portraitUrl,
  aboutPortraitUrl: PROFILE.portraitUrl,
  contact: {
    phone: CONTACT_DATA.phoneDisplay,
    email: CONTACT_DATA.email,
    linkedinLabel: CONTACT_DATA.linkedinLabel,
    linkedinUrl: CONTACT_DATA.linkedinHref,
    githubLabel: CONTACT_DATA.githubLabel,
    githubUrl: CONTACT_DATA.githubHref,
  },
};

const fallbackSkills: ApiSkill[] = SKILLS_DATA.flatMap((group) =>
  group.items.map((item, idx) => ({
    _id: `local-${group.id}-${idx}`,
    name: item.name,
    category:
      group.id === 'technical'
        ? 'Technical'
        : group.id === 'professional'
          ? 'Professional'
          : 'Additional',
    detail: item.description,
    iconKey: iconKeyMapFromLocal[item.iconName] || 'cpu',
    order: idx + 1,
  }))
);

const fallbackExperience: ApiExperience[] = EXPERIENCE_DATA.map((exp, idx) => ({
  _id: `local-exp-${idx}`,
  company: exp.company,
  position: exp.position,
  location: 'Hosur, Tamil Nadu',
  duration: exp.duration,
  highlights: exp.responsibilities,
  order: idx + 1,
}));

const fallbackEducation: ApiEducation[] = EDUCATION_DATA.map((edu, idx) => ({
  _id: `local-edu-${idx}`,
  institution: edu.institution,
  degree: edu.degree,
  status: edu.status,
  period: edu.period,
  milestones: [
    {
      year: edu.period,
      title: edu.status,
      description: edu.description,
    },
  ],
  order: idx + 1,
}));

const PortfolioContext = createContext<PortfolioContextValue>({
  profile: fallbackProfile,
  skills: fallbackSkills,
  experience: fallbackExperience,
  education: fallbackEducation,
  isBackendLive: false,
  refreshPortfolio: async () => {},
});

export const PortfolioProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [profile, setProfile] = useState<ApiProfile>(fallbackProfile);
  const [skills, setSkills] = useState<ApiSkill[]>(fallbackSkills);
  const [experience, setExperience] = useState<ApiExperience[]>(fallbackExperience);
  const [education, setEducation] = useState<ApiEducation[]>(fallbackEducation);
  const [isBackendLive, setIsBackendLive] = useState(false);

  const refreshPortfolio = useCallback(async () => {
    try {
      const [pRes, sRes, expRes, eduRes] = await Promise.all([
        api.getProfile(),
        api.getSkills(),
        api.getExperience(),
        api.getEducation(),
      ]);

      if (pRes.data) {
        setProfile({
          ...pRes.data,
          heroPortraitUrl: resolveMediaUrl(pRes.data.heroPortraitUrl),
          aboutPortraitUrl: resolveMediaUrl(pRes.data.aboutPortraitUrl),
        });
      }
      if (sRes.data && sRes.data.length > 0) setSkills(sRes.data);
      if (expRes.data && expRes.data.length > 0) setExperience(expRes.data);
      if (eduRes.data && eduRes.data.length > 0) setEducation(eduRes.data);
      setIsBackendLive(true);
    } catch {
      // Backend offline or DB not yet configured — keep existing portfolio intact
      setIsBackendLive(false);
    }
  }, []);

  useEffect(() => {
    void refreshPortfolio();
  }, [refreshPortfolio]);

  return (
    <PortfolioContext.Provider
      value={{
        profile,
        skills,
        experience,
        education,
        isBackendLive,
        refreshPortfolio,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => useContext(PortfolioContext);
