export const isInAppBrowser = () =>
  typeof navigator !== "undefined" &&
  /(Instagram|FBAN|FBAV)/i.test(navigator.userAgent);
