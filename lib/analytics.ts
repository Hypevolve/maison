export type AnalyticsEventParams = Record<string, string | number | boolean | null | undefined>;

export const trackEvent = (event: string, params: AnalyticsEventParams = {}) => {
  if (typeof window === 'undefined') return;
  // @ts-ignore
  if (typeof window.gtag === 'function') {
    // @ts-ignore
    window.gtag('event', event, params);
  }
};

export const trackPageview = (path: string, title?: string) => {
  if (typeof window === 'undefined') return;
  // @ts-ignore
  if (typeof window.gtag === 'function') {
    // @ts-ignore
    window.gtag('event', 'page_view', {
      page_path: path,
      page_title: title || document.title,
    });
  }
};
