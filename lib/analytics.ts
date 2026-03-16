export type AnalyticsEventParams = Record<string, string | number | boolean | null | undefined>;

type TrackingWindow = Window & {
  gtag?: (...args: unknown[]) => void;
  fbq?: (...args: unknown[]) => void;
};

export const trackEvent = (event: string, params: AnalyticsEventParams = {}) => {
  if (typeof window === 'undefined') return;
  const trackingWindow = window as TrackingWindow;

  if (typeof trackingWindow.gtag === 'function') {
    trackingWindow.gtag('event', event, params);
  }

  if (typeof trackingWindow.fbq === 'function') {
    trackingWindow.fbq('trackCustom', event, params);
  }
};

export const trackPageview = (path: string, title?: string) => {
  if (typeof window === 'undefined') return;
  const trackingWindow = window as TrackingWindow;

  if (typeof trackingWindow.gtag === 'function') {
    trackingWindow.gtag('event', 'page_view', {
      page_path: path,
      page_title: title || document.title,
    });
  }

  if (typeof trackingWindow.fbq === 'function') {
    trackingWindow.fbq('track', 'PageView');
  }
};
