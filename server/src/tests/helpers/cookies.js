export const extractCookieValue = (setCookieHeaders = [], cookieName) => {
  const rawCookie = setCookieHeaders.find((cookie) => cookie.startsWith(`${cookieName}=`));
  if (!rawCookie) return null;
  return rawCookie.split(';')[0].split('=').slice(1).join('=');
};
