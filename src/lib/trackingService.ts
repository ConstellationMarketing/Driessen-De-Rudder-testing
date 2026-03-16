import { detectAttribution, validateAttribution, AttributionData } from './attribution';
import {
  generateVisitorId,
  getOrCreateSessionId,
  getSessionStart,
  detectDeviceType,
  detectBrowser,
  detectOS,
  getScreenResolution,
  getViewportSize,
  getTimezone,
} from './visitor';
import {
  getFirstTouch,
  insertFirstTouch,
  insertSession,
  getSessionCount,
  FirstTouchAttribution,
  SessionTracking,
} from './supabase';

export interface TrackingData {
  visitor_id: string;
  session_id: string;
  session_start: string;
  session_count: number;
  is_returning_visitor: boolean;

  first_utm_source: string;
  first_utm_medium: string;
  first_utm_campaign: string;
  first_utm_term: string;
  first_utm_content: string;
  first_gclid: string;
  first_fbclid: string;
  first_msclkid: string;
  first_referrer: string;
  first_referrer_domain: string;
  first_referrer_type: string;
  first_search_engine: string;
  first_social_platform: string;
  first_landing_page: string;
  first_visit_date: string;
  first_device_type: string;
  first_browser: string;
  first_os: string;

  current_utm_source: string;
  current_utm_medium: string;
  current_utm_campaign: string;
  current_utm_term: string;
  current_utm_content: string;
  current_gclid: string;
  current_fbclid: string;
  current_msclkid: string;
  current_referrer: string;
  current_referrer_domain: string;
  current_referrer_type: string;
  current_search_engine: string;
  current_social_platform: string;
  current_page_url: string;

  traffic_source_category: string;
  is_paid_traffic: boolean;

  device_type: string;
  browser: string;
  os: string;
  screen_resolution: string;
  viewport_size: string;
  timezone: string;
  user_agent: string;
  timestamp: string;

  lead_source: string;
  lead_medium: string;
  lead_campaign: string;
  lead_keyword: string;
  lead_content: string;
  landing_url: string;
}

class TrackingService {
  private visitorId: string = '';
  private sessionId: string = '';
  private debugMode: boolean = false;
  private initialized: boolean = false;

  constructor() {
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      this.debugMode = urlParams.get('debug') === 'true' || urlParams.get('tracking_debug') === '1';
    }
  }

  private log(...args: unknown[]): void {
    if (this.debugMode) {
      console.log('[Tracking Service]', ...args);
    }
  }

  private logTable(data: Record<string, unknown>): void {
    if (this.debugMode) {
      console.table(data);
    }
  }

  async initialize(): Promise<void> {
    if (this.initialized) {
      this.log('Already initialized');
      return;
    }

    this.log('Initializing tracking service...');

    try {
      this.visitorId = generateVisitorId();
      this.sessionId = getOrCreateSessionId();

      this.log('Visitor ID:', this.visitorId);
      this.log('Session ID:', this.sessionId);

      const currentUrl = window.location.href;
      const referrer = document.referrer;

      this.log('Current URL:', currentUrl);
      this.log('Referrer:', referrer || '(none)');

      const attribution = detectAttribution(currentUrl, referrer);
      const validation = validateAttribution(attribution);

      if (!validation.isValid) {
        console.warn('Attribution validation errors:', validation.errors);
      }

      this.log('Detected Attribution:');
      this.logTable({
        Source: attribution.source,
        Medium: attribution.medium,
        Method: attribution.attributionMethod,
        'Is Paid': attribution.isPaid,
      });

      const existingFirstTouch = await getFirstTouch(this.visitorId);

      if (!existingFirstTouch) {
        this.log('New visitor - storing first touch attribution');

        const firstTouchData: FirstTouchAttribution = {
          visitor_id: this.visitorId,
          utm_source: attribution.source,
          utm_medium: attribution.medium,
          utm_campaign: attribution.campaign,
          utm_term: attribution.term,
          utm_content: attribution.content,
          gclid: attribution.gclid,
          fbclid: attribution.fbclid,
          msclkid: attribution.msclkid,
          referrer: attribution.referrer,
          referrer_domain: attribution.referrerDomain,
          referrer_type: attribution.referrerType,
          search_engine: attribution.searchEngine,
          social_platform: attribution.socialPlatform,
          landing_page: currentUrl,
          first_visit_timestamp: new Date().toISOString(),
          device_type: detectDeviceType(),
          browser: detectBrowser(),
          os: detectOS(),
          screen_resolution: getScreenResolution(),
          user_agent: navigator.userAgent,
        };

        const result = await insertFirstTouch(firstTouchData);
        if (!result.success) {
          console.error('Failed to store first touch:', result.error);
          this.storeInLocalStorage('first_touch_fallback', firstTouchData);
        } else {
          this.log('First touch stored successfully');
        }
      } else {
        this.log('Returning visitor - first touch already exists');
      }

      const sessionCount = await getSessionCount(this.visitorId);
      const newSessionCount = sessionCount + 1;

      this.log('Session count:', newSessionCount);

      const sessionData: SessionTracking = {
        visitor_id: this.visitorId,
        session_id: this.sessionId,
        session_start: getSessionStart(),
        session_count: newSessionCount,
        last_page_url: currentUrl,
        pages_viewed: 1,
      };

      const sessionResult = await insertSession(sessionData);
      if (!sessionResult.success) {
        console.error('Failed to store session:', sessionResult.error);
      }

      this.storeCurrentSession(attribution);

      this.initialized = true;
      this.log('Tracking service initialized successfully');
    } catch (error) {
      console.error('Error initializing tracking service:', error);
      this.initialized = false;
    }
  }

  private storeCurrentSession(attribution: AttributionData): void {
    const sessionData = {
      attribution,
      url: window.location.href,
      timestamp: new Date().toISOString(),
    };

    sessionStorage.setItem('current_session_attribution', JSON.stringify(sessionData));
  }

  private storeInLocalStorage(key: string, data: unknown): void {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
      console.error('Error storing in localStorage:', error);
    }
  }

  async getTrackingData(): Promise<TrackingData> {
    if (!this.initialized) {
      await this.initialize();
    }

    const currentUrl = window.location.href;
    const referrer = document.referrer;
    const currentAttribution = detectAttribution(currentUrl, referrer);

    const firstTouch = await getFirstTouch(this.visitorId);
    const sessionCount = await getSessionCount(this.visitorId);

    const fallbackFirstTouch = firstTouch || this.getLocalStorageFallback('first_touch_fallback');

    const trackingData: TrackingData = {
      visitor_id: this.visitorId,
      session_id: this.sessionId,
      session_start: getSessionStart(),
      session_count: sessionCount,
      is_returning_visitor: sessionCount > 1,

      first_utm_source: fallbackFirstTouch?.utm_source || '',
      first_utm_medium: fallbackFirstTouch?.utm_medium || '',
      first_utm_campaign: fallbackFirstTouch?.utm_campaign || '',
      first_utm_term: fallbackFirstTouch?.utm_term || '',
      first_utm_content: fallbackFirstTouch?.utm_content || '',
      first_gclid: fallbackFirstTouch?.gclid || '',
      first_fbclid: fallbackFirstTouch?.fbclid || '',
      first_msclkid: fallbackFirstTouch?.msclkid || '',
      first_referrer: fallbackFirstTouch?.referrer || '',
      first_referrer_domain: fallbackFirstTouch?.referrer_domain || '',
      first_referrer_type: fallbackFirstTouch?.referrer_type || '',
      first_search_engine: fallbackFirstTouch?.search_engine || '',
      first_social_platform: fallbackFirstTouch?.social_platform || '',
      first_landing_page: fallbackFirstTouch?.landing_page || '',
      first_visit_date: fallbackFirstTouch?.first_visit_timestamp || '',
      first_device_type: fallbackFirstTouch?.device_type || '',
      first_browser: fallbackFirstTouch?.browser || '',
      first_os: fallbackFirstTouch?.os || '',

      current_utm_source: currentAttribution.source,
      current_utm_medium: currentAttribution.medium,
      current_utm_campaign: currentAttribution.campaign,
      current_utm_term: currentAttribution.term,
      current_utm_content: currentAttribution.content,
      current_gclid: currentAttribution.gclid,
      current_fbclid: currentAttribution.fbclid,
      current_msclkid: currentAttribution.msclkid,
      current_referrer: currentAttribution.referrer,
      current_referrer_domain: currentAttribution.referrerDomain,
      current_referrer_type: currentAttribution.referrerType,
      current_search_engine: currentAttribution.searchEngine,
      current_social_platform: currentAttribution.socialPlatform,
      current_page_url: currentUrl,

      traffic_source_category: currentAttribution.referrerType,
      is_paid_traffic: currentAttribution.isPaid,

      device_type: detectDeviceType(),
      browser: detectBrowser(),
      os: detectOS(),
      screen_resolution: getScreenResolution(),
      viewport_size: getViewportSize(),
      timezone: getTimezone(),
      user_agent: navigator.userAgent,
      timestamp: new Date().toISOString(),

      lead_source: currentAttribution.source,
      lead_medium: currentAttribution.medium,
      lead_campaign: currentAttribution.campaign,
      lead_keyword: currentAttribution.term,
      lead_content: currentAttribution.content,
      landing_url: fallbackFirstTouch?.landing_page || currentUrl,
    };

    this.log('Complete Tracking Data:');
    this.logTable({
      'Visitor ID': trackingData.visitor_id,
      'Session Count': trackingData.session_count,
      'Is Returning': trackingData.is_returning_visitor,
      'First Source': trackingData.first_utm_source,
      'First Medium': trackingData.first_utm_medium,
      'Current Source': trackingData.current_utm_source,
      'Current Medium': trackingData.current_utm_medium,
      'Is Paid': trackingData.is_paid_traffic,
    });

    return trackingData;
  }

  private getLocalStorageFallback(key: string): FirstTouchAttribution | null {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  }
}

export const trackingService = new TrackingService();
