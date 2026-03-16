export function generateVisitorId(): string {
  const existingId = localStorage.getItem('visitor_id');
  if (existingId) {
    return existingId;
  }

  const fingerprint = generateFingerprint();
  const randomPart = Math.random().toString(36).substring(2, 15);
  const timestamp = Date.now().toString(36);
  const visitorId = `${fingerprint}-${timestamp}-${randomPart}`;

  localStorage.setItem('visitor_id', visitorId);
  return visitorId;
}

function generateFingerprint(): string {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  const txt = 'fingerprint';

  if (ctx) {
    ctx.textBaseline = 'top';
    ctx.font = '14px Arial';
    ctx.fillText(txt, 2, 2);
  }

  const screen = `${window.screen.width}x${window.screen.height}x${window.screen.colorDepth}`;
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const language = navigator.language;
  const platform = navigator.platform;

  const fingerprintString = `${screen}-${timezone}-${language}-${platform}`;

  return simpleHash(fingerprintString);
}

function simpleHash(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash;
  }
  return Math.abs(hash).toString(36);
}

export function generateSessionId(): string {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 15);
  return `session_${timestamp}_${random}`;
}

export function getOrCreateSessionId(): string {
  const existingSessionId = sessionStorage.getItem('session_id');
  if (existingSessionId) {
    return existingSessionId;
  }

  const sessionId = generateSessionId();
  sessionStorage.setItem('session_id', sessionId);
  return sessionId;
}

export function getSessionStart(): string {
  const existingStart = sessionStorage.getItem('session_start');
  if (existingStart) {
    return existingStart;
  }

  const now = new Date().toISOString();
  sessionStorage.setItem('session_start', now);
  return now;
}

export function detectDeviceType(): string {
  const ua = navigator.userAgent;

  if (/(tablet|ipad|playbook|silk)|(android(?!.*mobi))/i.test(ua)) {
    return 'tablet';
  }

  if (/Mobile|Android|iP(hone|od)|IEMobile|BlackBerry|Kindle|Silk-Accelerated|(hpw|web)OS|Opera M(obi|ini)/.test(ua)) {
    return 'mobile';
  }

  return 'desktop';
}

export function detectBrowser(): string {
  const ua = navigator.userAgent;

  if (ua.includes('Chrome') && !ua.includes('Edg')) {
    const match = ua.match(/Chrome\/(\d+)/);
    return match ? `Chrome ${match[1]}` : 'Chrome';
  }

  if (ua.includes('Safari') && !ua.includes('Chrome')) {
    const match = ua.match(/Version\/(\d+)/);
    return match ? `Safari ${match[1]}` : 'Safari';
  }

  if (ua.includes('Firefox')) {
    const match = ua.match(/Firefox\/(\d+)/);
    return match ? `Firefox ${match[1]}` : 'Firefox';
  }

  if (ua.includes('Edg')) {
    const match = ua.match(/Edg\/(\d+)/);
    return match ? `Edge ${match[1]}` : 'Edge';
  }

  if (ua.includes('MSIE') || ua.includes('Trident')) {
    return 'Internet Explorer';
  }

  return 'Unknown';
}

export function detectOS(): string {
  const ua = navigator.userAgent;

  if (ua.includes('Windows NT 10.0')) return 'Windows 10';
  if (ua.includes('Windows NT 6.3')) return 'Windows 8.1';
  if (ua.includes('Windows NT 6.2')) return 'Windows 8';
  if (ua.includes('Windows NT 6.1')) return 'Windows 7';
  if (ua.includes('Windows')) return 'Windows';

  if (ua.includes('Mac OS X')) {
    const match = ua.match(/Mac OS X (\d+[._]\d+)/);
    return match ? `macOS ${match[1].replace('_', '.')}` : 'macOS';
  }

  if (ua.includes('Android')) {
    const match = ua.match(/Android (\d+(\.\d+)?)/);
    return match ? `Android ${match[1]}` : 'Android';
  }

  if (ua.includes('iPhone') || ua.includes('iPad')) {
    const match = ua.match(/OS (\d+_\d+)/);
    return match ? `iOS ${match[1].replace('_', '.')}` : 'iOS';
  }

  if (ua.includes('Linux')) return 'Linux';

  return 'Unknown';
}

export function getScreenResolution(): string {
  return `${window.screen.width}x${window.screen.height}`;
}

export function getViewportSize(): string {
  return `${window.innerWidth}x${window.innerHeight}`;
}

export function getTimezone(): string {
  return Intl.DateTimeFormat().resolvedOptions().timeZone;
}
