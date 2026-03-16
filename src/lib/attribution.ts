export interface AttributionData {
  source: string;
  medium: string;
  campaign: string;
  term: string;
  content: string;
  gclid: string;
  fbclid: string;
  msclkid: string;
  referrer: string;
  referrerDomain: string;
  referrerType: string;
  searchEngine: string;
  socialPlatform: string;
  isPaid: boolean;
  attributionMethod: string;
}

const SEARCH_ENGINES = {
  'google.com': 'google',
  'google.co.uk': 'google',
  'google.ca': 'google',
  'google.com.au': 'google',
  'bing.com': 'bing',
  'yahoo.com': 'yahoo',
  'duckduckgo.com': 'duckduckgo',
  'baidu.com': 'baidu',
  'yandex.com': 'yandex',
  'yandex.ru': 'yandex',
  'aol.com': 'aol',
  'ask.com': 'ask',
  'ecosia.org': 'ecosia',
};

const SOCIAL_PLATFORMS = {
  'facebook.com': 'facebook',
  'linkedin.com': 'linkedin',
  'twitter.com': 'twitter',
  'x.com': 'twitter',
  'instagram.com': 'instagram',
  'tiktok.com': 'tiktok',
  'pinterest.com': 'pinterest',
  'reddit.com': 'reddit',
  'youtube.com': 'youtube',
  'snapchat.com': 'snapchat',
  'whatsapp.com': 'whatsapp',
};

const EMAIL_CLIENTS = {
  'mail.google.com': 'gmail',
  'outlook.live.com': 'outlook',
  'outlook.office.com': 'outlook',
  'mail.yahoo.com': 'yahoo-mail',
};

function extractDomain(url: string): string {
  try {
    const urlObj = new URL(url);
    return urlObj.hostname.replace('www.', '');
  } catch {
    return '';
  }
}

function detectSearchEngine(referrer: string): string {
  const domain = extractDomain(referrer);
  for (const [searchDomain, engineName] of Object.entries(SEARCH_ENGINES)) {
    if (domain.includes(searchDomain)) {
      return engineName;
    }
  }
  return '';
}

function detectSocialPlatform(referrer: string): string {
  const domain = extractDomain(referrer);
  for (const [socialDomain, platformName] of Object.entries(SOCIAL_PLATFORMS)) {
    if (domain.includes(socialDomain)) {
      return platformName;
    }
  }
  return '';
}

function detectEmailClient(referrer: string): string {
  const domain = extractDomain(referrer);
  for (const [emailDomain, clientName] of Object.entries(EMAIL_CLIENTS)) {
    if (domain.includes(emailDomain)) {
      return clientName;
    }
  }
  return '';
}

function isInternalReferrer(referrer: string): boolean {
  if (!referrer) return false;
  const domain = extractDomain(referrer);
  const currentDomain = window.location.hostname;
  return domain === currentDomain || domain.includes('localhost') || domain.includes('127.0.0.1');
}

function extractUTMParams(url: string): {
  source: string;
  medium: string;
  campaign: string;
  term: string;
  content: string;
} {
  const urlParams = new URLSearchParams(new URL(url).search);
  return {
    source: urlParams.get('utm_source') || '',
    medium: urlParams.get('utm_medium') || '',
    campaign: urlParams.get('utm_campaign') || '',
    term: urlParams.get('utm_term') || '',
    content: urlParams.get('utm_content') || '',
  };
}

function extractAdClickIDs(url: string): {
  gclid: string;
  fbclid: string;
  msclkid: string;
} {
  const urlParams = new URLSearchParams(new URL(url).search);
  return {
    gclid: urlParams.get('gclid') || '',
    fbclid: urlParams.get('fbclid') || '',
    msclkid: urlParams.get('msclkid') || '',
  };
}

function detectFromAdIDs(
  gclid: string,
  fbclid: string,
  msclkid: string
): { source: string; medium: string; method: string } | null {
  if (gclid) {
    return { source: 'google', medium: 'cpc', method: 'gclid' };
  }
  if (fbclid) {
    return { source: 'facebook', medium: 'cpc', method: 'fbclid' };
  }
  if (msclkid) {
    return { source: 'bing', medium: 'cpc', method: 'msclkid' };
  }
  return null;
}

function detectFromReferrer(referrer: string): {
  source: string;
  medium: string;
  referrerType: string;
  searchEngine: string;
  socialPlatform: string;
  method: string;
} {
  if (!referrer || isInternalReferrer(referrer)) {
    return {
      source: 'direct',
      medium: 'none',
      referrerType: 'direct',
      searchEngine: '',
      socialPlatform: '',
      method: 'direct_fallback',
    };
  }

  const searchEngine = detectSearchEngine(referrer);
  if (searchEngine) {
    return {
      source: searchEngine,
      medium: 'organic',
      referrerType: 'search',
      searchEngine,
      socialPlatform: '',
      method: 'search_engine',
    };
  }

  const socialPlatform = detectSocialPlatform(referrer);
  if (socialPlatform) {
    return {
      source: socialPlatform,
      medium: 'social',
      referrerType: 'social',
      searchEngine: '',
      socialPlatform,
      method: 'social_platform',
    };
  }

  const emailClient = detectEmailClient(referrer);
  if (emailClient) {
    return {
      source: emailClient,
      medium: 'email',
      referrerType: 'email',
      searchEngine: '',
      socialPlatform: '',
      method: 'email_client',
    };
  }

  const domain = extractDomain(referrer);
  return {
    source: domain,
    medium: 'referral',
    referrerType: 'referral',
    searchEngine: '',
    socialPlatform: '',
    method: 'referral',
  };
}

export function detectAttribution(currentUrl: string, referrer: string): AttributionData {
  const utm = extractUTMParams(currentUrl);
  const adIds = extractAdClickIDs(currentUrl);

  const referrerDomain = extractDomain(referrer);

  if (utm.source || utm.medium) {
    const isPaid = utm.medium === 'cpc' || utm.medium === 'ppc' || utm.medium === 'paid';
    return {
      source: utm.source || 'unknown',
      medium: utm.medium || 'unknown',
      campaign: utm.campaign,
      term: utm.term,
      content: utm.content,
      gclid: adIds.gclid,
      fbclid: adIds.fbclid,
      msclkid: adIds.msclkid,
      referrer,
      referrerDomain,
      referrerType: 'utm',
      searchEngine: '',
      socialPlatform: '',
      isPaid,
      attributionMethod: 'utm_parameters',
    };
  }

  const adAttribution = detectFromAdIDs(adIds.gclid, adIds.fbclid, adIds.msclkid);
  if (adAttribution) {
    return {
      source: adAttribution.source,
      medium: adAttribution.medium,
      campaign: '',
      term: '',
      content: '',
      gclid: adIds.gclid,
      fbclid: adIds.fbclid,
      msclkid: adIds.msclkid,
      referrer,
      referrerDomain,
      referrerType: 'paid_ad',
      searchEngine: adAttribution.source === 'google' ? 'google' : '',
      socialPlatform: adAttribution.source === 'facebook' ? 'facebook' : '',
      isPaid: true,
      attributionMethod: adAttribution.method,
    };
  }

  const referrerAttribution = detectFromReferrer(referrer);
  const isPaid = referrerAttribution.medium === 'cpc' || referrerAttribution.medium === 'ppc';

  return {
    source: referrerAttribution.source,
    medium: referrerAttribution.medium,
    campaign: '',
    term: '',
    content: '',
    gclid: adIds.gclid,
    fbclid: adIds.fbclid,
    msclkid: adIds.msclkid,
    referrer,
    referrerDomain,
    referrerType: referrerAttribution.referrerType,
    searchEngine: referrerAttribution.searchEngine,
    socialPlatform: referrerAttribution.socialPlatform,
    isPaid,
    attributionMethod: referrerAttribution.method,
  };
}

export function validateAttribution(attribution: AttributionData): {
  isValid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  if (attribution.source === 'direct' && attribution.medium === 'organic') {
    errors.push('Invalid combination: direct/organic');
  }

  if (!attribution.source && attribution.medium) {
    errors.push('Medium exists without source');
  }

  if (attribution.source && !attribution.medium) {
    errors.push('Source exists without medium');
  }

  if (attribution.isPaid && !['cpc', 'ppc', 'paid'].includes(attribution.medium)) {
    errors.push('Marked as paid but medium is not cpc/ppc/paid');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}
