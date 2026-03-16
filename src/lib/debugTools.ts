import { AttributionData, validateAttribution } from './attribution';
import { TrackingData } from './trackingService';

export function logAttributionSummary(attribution: AttributionData): void {
  console.group('%c📊 Attribution Summary', 'color: #2196F3; font-weight: bold; font-size: 14px;');

  console.log('%cDetected Source:', 'font-weight: bold;', attribution.source);
  console.log('%cDetected Medium:', 'font-weight: bold;', attribution.medium);
  console.log('%cAttribution Method:', 'font-weight: bold;', attribution.attributionMethod);

  if (attribution.campaign) {
    console.log('%cCampaign:', 'font-weight: bold;', attribution.campaign);
  }

  if (attribution.isPaid) {
    console.log('%c💰 Paid Traffic Detected', 'color: #FF9800; font-weight: bold;');
  }

  if (attribution.searchEngine) {
    console.log('%c🔍 Search Engine:', 'font-weight: bold;', attribution.searchEngine);
  }

  if (attribution.socialPlatform) {
    console.log('%c📱 Social Platform:', 'font-weight: bold;', attribution.socialPlatform);
  }

  const validation = validateAttribution(attribution);
  if (!validation.isValid) {
    console.warn('%c⚠️ Validation Errors:', 'color: #F44336; font-weight: bold;', validation.errors);
  } else {
    console.log('%c✅ Attribution Valid', 'color: #4CAF50; font-weight: bold;');
  }

  console.groupEnd();
}

export function logTrackingData(tracking: TrackingData): void {
  console.group('%c🎯 Complete Tracking Data', 'color: #9C27B0; font-weight: bold; font-size: 14px;');

  console.log('%cVisitor Information', 'font-weight: bold; text-decoration: underline;');
  console.table({
    'Visitor ID': tracking.visitor_id,
    'Session ID': tracking.session_id,
    'Session Count': tracking.session_count,
    'Returning Visitor': tracking.is_returning_visitor ? 'Yes' : 'No',
  });

  console.log('%cFirst Touch Attribution', 'font-weight: bold; text-decoration: underline;');
  console.table({
    'Source': tracking.first_utm_source || '(none)',
    'Medium': tracking.first_utm_medium || '(none)',
    'Campaign': tracking.first_utm_campaign || '(none)',
    'Landing Page': tracking.first_landing_page || '(none)',
    'First Visit': tracking.first_visit_date || '(none)',
  });

  console.log('%cCurrent Session Attribution', 'font-weight: bold; text-decoration: underline;');
  console.table({
    'Source': tracking.current_utm_source || '(none)',
    'Medium': tracking.current_utm_medium || '(none)',
    'Campaign': tracking.current_utm_campaign || '(none)',
    'Referrer': tracking.current_referrer || '(none)',
    'Current Page': tracking.current_page_url,
  });

  console.log('%cTechnical Details', 'font-weight: bold; text-decoration: underline;');
  console.table({
    'Device Type': tracking.device_type,
    'Browser': tracking.browser,
    'OS': tracking.os,
    'Screen Resolution': tracking.screen_resolution,
    'Timezone': tracking.timezone,
  });

  console.groupEnd();
}

export function logFormSubmissionData(data: Record<string, unknown>): void {
  console.group('%c📤 Form Submission Data', 'color: #00BCD4; font-weight: bold; font-size: 14px;');

  const visibleFields = {
    name: data.name,
    email: data.email,
    phone: data.phone,
  };

  console.log('%cVisible Form Fields:', 'font-weight: bold;');
  console.table(visibleFields);

  const trackingFields = {
    visitor_id: data.visitor_id,
    session_count: data.session_count,
    first_source: data.first_utm_source,
    first_medium: data.first_utm_medium,
    current_source: data.current_utm_source,
    current_medium: data.current_utm_medium,
    is_paid: data.is_paid_traffic,
  };

  console.log('%cTracking Fields:', 'font-weight: bold;');
  console.table(trackingFields);

  console.log('%cComplete Payload:', 'font-weight: bold;');
  console.log(data);

  console.groupEnd();
}

export function generateTestURLs(): void {
  const baseUrl = window.location.origin + window.location.pathname;

  console.group('%c🧪 Test URLs for Attribution Testing', 'color: #673AB7; font-weight: bold; font-size: 14px;');

  const testScenarios = [
    {
      name: 'Direct Traffic',
      url: baseUrl,
      expected: 'source: direct, medium: none',
    },
    {
      name: 'Google Organic Search',
      url: `${baseUrl}?referrer=https://www.google.com/search?q=federal+defense+attorney`,
      expected: 'source: google, medium: organic',
    },
    {
      name: 'Google Ads (CPC)',
      url: `${baseUrl}?gclid=abc123`,
      expected: 'source: google, medium: cpc',
    },
    {
      name: 'Facebook Ads',
      url: `${baseUrl}?fbclid=xyz789`,
      expected: 'source: facebook, medium: cpc',
    },
    {
      name: 'UTM Campaign - Email',
      url: `${baseUrl}?utm_source=newsletter&utm_medium=email&utm_campaign=summer2025`,
      expected: 'source: newsletter, medium: email',
    },
    {
      name: 'UTM Campaign - Social',
      url: `${baseUrl}?utm_source=linkedin&utm_medium=social&utm_campaign=brand_awareness`,
      expected: 'source: linkedin, medium: social',
    },
    {
      name: 'Social Referral - LinkedIn',
      url: `${baseUrl}?referrer=https://www.linkedin.com/feed`,
      expected: 'source: linkedin, medium: social',
    },
    {
      name: 'Website Referral',
      url: `${baseUrl}?referrer=https://example.com/blog/article`,
      expected: 'source: example.com, medium: referral',
    },
  ];

  testScenarios.forEach((scenario, index) => {
    console.log(`%c${index + 1}. ${scenario.name}`, 'font-weight: bold;');
    console.log(`   URL: ${scenario.url}`);
    console.log(`   Expected: ${scenario.expected}`);
    console.log('');
  });

  console.log('%cTo test, copy a URL and open in a new incognito window', 'color: #FF5722; font-style: italic;');
  console.groupEnd();
}

export function exportTrackingData(tracking: TrackingData): string {
  const exportData = {
    timestamp: new Date().toISOString(),
    visitor: {
      visitor_id: tracking.visitor_id,
      session_id: tracking.session_id,
      session_count: tracking.session_count,
      is_returning: tracking.is_returning_visitor,
    },
    first_touch: {
      source: tracking.first_utm_source,
      medium: tracking.first_utm_medium,
      campaign: tracking.first_utm_campaign,
      term: tracking.first_utm_term,
      content: tracking.first_utm_content,
      gclid: tracking.first_gclid,
      fbclid: tracking.first_fbclid,
      msclkid: tracking.first_msclkid,
      referrer: tracking.first_referrer,
      referrer_domain: tracking.first_referrer_domain,
      landing_page: tracking.first_landing_page,
      visit_date: tracking.first_visit_date,
    },
    current_session: {
      source: tracking.current_utm_source,
      medium: tracking.current_utm_medium,
      campaign: tracking.current_utm_campaign,
      term: tracking.current_utm_term,
      content: tracking.current_utm_content,
      gclid: tracking.current_gclid,
      fbclid: tracking.current_fbclid,
      msclkid: tracking.current_msclkid,
      referrer: tracking.current_referrer,
      page_url: tracking.current_page_url,
    },
    technical: {
      device_type: tracking.device_type,
      browser: tracking.browser,
      os: tracking.os,
      screen_resolution: tracking.screen_resolution,
      timezone: tracking.timezone,
    },
    whatconverts: {
      lead_source: tracking.lead_source,
      lead_medium: tracking.lead_medium,
      lead_campaign: tracking.lead_campaign,
      lead_keyword: tracking.lead_keyword,
      lead_content: tracking.lead_content,
      landing_url: tracking.landing_url,
    },
  };

  const jsonString = JSON.stringify(exportData, null, 2);
  console.log('%c📋 Tracking Data Export (JSON)', 'color: #009688; font-weight: bold;');
  console.log(jsonString);

  return jsonString;
}

export function validateFormData(data: Record<string, unknown>): {
  isValid: boolean;
  errors: string[];
  warnings: string[];
} {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!data.visitor_id) {
    errors.push('Missing visitor_id');
  }

  if (!data.session_id) {
    errors.push('Missing session_id');
  }

  const source = data.current_utm_source as string;
  const medium = data.current_utm_medium as string;

  if (source === 'direct' && medium === 'organic') {
    errors.push('Invalid combination: direct/organic');
  }

  if (!source && medium) {
    errors.push('Medium exists without source');
  }

  if (source && !medium) {
    errors.push('Source exists without medium');
  }

  if (!data.first_utm_source && data.session_count === 1) {
    warnings.push('New visitor but first touch source is empty');
  }

  if (data.is_paid_traffic && !['cpc', 'ppc', 'paid'].includes(medium)) {
    warnings.push('Marked as paid but medium is not cpc/ppc/paid');
  }

  console.group('%c🔍 Form Data Validation', 'color: #F44336; font-weight: bold;');

  if (errors.length > 0) {
    console.error('%c❌ Validation Errors:', 'font-weight: bold;', errors);
  }

  if (warnings.length > 0) {
    console.warn('%c⚠️ Warnings:', 'font-weight: bold;', warnings);
  }

  if (errors.length === 0 && warnings.length === 0) {
    console.log('%c✅ All validation checks passed', 'color: #4CAF50; font-weight: bold;');
  }

  console.groupEnd();

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
  };
}

if (typeof window !== 'undefined') {
  (window as { trackingDebug?: Record<string, unknown> }).trackingDebug = {
    generateTestURLs,
    exportTrackingData: () => console.log('Use exportTrackingData(tracking) with tracking data'),
    validateFormData: () => console.log('Use validateFormData(data) with form data'),
  };

  const urlParams = new URLSearchParams(window.location.search);
  const debugMode = urlParams.get('debug') === 'true' || urlParams.get('tracking_debug') === '1';

  if (debugMode) {
    console.log('%c🛠️ Debug Tools Available', 'color: #FF9800; font-weight: bold; font-size: 16px;');
    console.log('Call window.trackingDebug.generateTestURLs() to see test URLs');
    console.log('Add ?debug=true to URL to enable verbose logging');
  }
}
