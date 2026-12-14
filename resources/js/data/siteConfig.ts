import { useState, useEffect } from 'react';
import { usePage } from '@inertiajs/react';

export interface KpiMetricItem {
  tag: string;
  value: string;
  change: string;
  label: string;
  isPositive: boolean;
}

export interface CapabilityItem {
  id: string;
  title: string;
  description: string;
  tags: string[];
}

export interface AboutPhotoItem {
  id: string;
  url: string;
  title: string;
  caption: string;
  category: string;
}

export interface AboutContentConfig {
  philosophy: string;
  pillars: {
    title: string;
    description: string;
    icon: string;
  }[];
  competencies: string[];
}

export interface FooterConfig {
  communityText: string;
  copyrightText: string;
}

export interface SiteConfig {
  identity: {
    fullName: string;
    roleTitle: string;
    avatar: string;
    email: string;
    phone: string;
    location: string;
    bio: string;
    isAvailable: boolean;
    availabilityText: string;
    socials: {
      github: string;
      behance: string;
      instagram: string;
      linkedin: string;
    };
  };
  aboutPhotos: AboutPhotoItem[];
  aboutContent?: AboutContentConfig;
  footer?: FooterConfig;
  hero: {
    topBadge: string;
    headlineLead: string;
    headlineScramble: string;
    headlineTail: string;
    ctaPrimaryLabel: string;
    ctaSecondaryLabel: string;
  };
  metrics: KpiMetricItem[];
  capabilities: CapabilityItem[];
  engine: {
    preloaderEnabled: boolean;
    bloomThreshold: number;
    inertiaMass: string;
  };
  projectsVisibility: Record<string, boolean>;
  projectCategories: string[];
}

export const defaultSiteConfig: SiteConfig = {
  identity: {
    fullName: "",
    roleTitle: "",
    avatar: "",
    email: "",
    phone: "",
    location: "",
    bio: "",
    isAvailable: true,
    availabilityText: "",
    socials: {
      github: "",
      behance: "",
      instagram: "",
      linkedin: "",
    },
  },
  aboutPhotos: [],
  aboutContent: {
    philosophy: "",
    pillars: [],
    competencies: [],
  },
  footer: {
    communityText: "",
    copyrightText: "",
  },
  hero: {
    topBadge: "",
    headlineLead: "",
    headlineScramble: "",
    headlineTail: "",
    ctaPrimaryLabel: "",
    ctaSecondaryLabel: "",
  },
  metrics: [],
  capabilities: [],
  engine: {
    preloaderEnabled: true,
    bloomThreshold: 0.94,
    inertiaMass: "High (0.32)",
  },
  projectsVisibility: {},
  projectCategories: [],
};

function mergeConfig(base: SiteConfig, incoming?: Partial<SiteConfig> | null): SiteConfig {
  if (!incoming) return base;
  return {
    identity: {
      ...base.identity,
      ...(incoming.identity || {}),
      socials: {
        ...base.identity.socials,
        ...((incoming.identity && incoming.identity.socials) || {}),
      },
    },
    aboutPhotos: Array.isArray(incoming.aboutPhotos) && incoming.aboutPhotos.length > 0
      ? incoming.aboutPhotos
      : base.aboutPhotos,
    aboutContent: incoming.aboutContent ? {
      philosophy: incoming.aboutContent.philosophy || base.aboutContent?.philosophy || '',
      pillars: Array.isArray(incoming.aboutContent.pillars) ? incoming.aboutContent.pillars : (base.aboutContent?.pillars || []),
      competencies: Array.isArray(incoming.aboutContent.competencies) ? incoming.aboutContent.competencies : (base.aboutContent?.competencies || []),
    } : base.aboutContent,
    footer: incoming.footer ? {
      communityText: incoming.footer.communityText || base.footer?.communityText || '',
      copyrightText: incoming.footer.copyrightText || base.footer?.copyrightText || '',
    } : base.footer,
    hero: {
      ...base.hero,
      ...(incoming.hero || {}),
    },
    metrics: Array.isArray(incoming.metrics) && incoming.metrics.length > 0 ? incoming.metrics : base.metrics,
    capabilities: Array.isArray(incoming.capabilities) && incoming.capabilities.length > 0
      ? incoming.capabilities
      : base.capabilities,
    engine: {
      ...base.engine,
      ...(incoming.engine || {}),
    },
    projectsVisibility: {
      ...base.projectsVisibility,
      ...(incoming.projectsVisibility || {}),
    },
    projectCategories: Array.isArray(incoming.projectCategories) && incoming.projectCategories.length > 0
      ? incoming.projectCategories
      : base.projectCategories,
  };
}

function useSafePage(): any {
  try {
    return usePage();
  } catch {
    return null;
  }
}

export function useSiteConfig() {
  const page = useSafePage();
  const serverConfig: Partial<SiteConfig> | undefined = page?.props?.siteConfig;

  const [config, setConfig] = useState<SiteConfig>(() =>
    mergeConfig(defaultSiteConfig, serverConfig)
  );

  useEffect(() => {
    if (serverConfig) {
      setConfig(mergeConfig(defaultSiteConfig, serverConfig));
    }
  }, [serverConfig]);

  const saveConfig = (newConfig: SiteConfig) => {
    setConfig(newConfig);
  };

  const resetConfig = () => {
    setConfig(mergeConfig(defaultSiteConfig, serverConfig));
  };

  return { config, saveConfig, resetConfig };
}
