/*
 * Receives enquiries from the AMTC website and emails them to AMTC.
 *
 * This runs inside AMTC's own Google account. Its only permission is to send email:
 * it cannot read the inbox. It stores nothing and logs nothing.
 */
const RECIPIENT = 'africamedicaltourism@gmail.com';
const MAX_PER_HOUR = 20;

/* Must match enquiryRoles in src/data/content.js on the website. */
const ROLES = ['Patient or family member', 'Hospital or clinic', 'Hotel', 'Travel business'];

const LIMITS = { name: 100, email: 254, message: 3000 };
const MAX_REQUEST = 20000;

function doPost(event) {
  try {
    const enquiry = readEnquiry(event);
    if (!enquiry) return reply(false, 'invalid');
    if (!underHourlyLimit()) return reply(false, 'busy');

    MailApp.sendEmail({
      to: RECIPIENT,
      replyTo: enquiry.email,
      name: 'AMTC website',
      /* No personal details here, because subjects show on locked phones. */
      subject: 'New website enquiry: ' + enquiry.role,
      /* Plain text, so nothing a visitor types can run or display as a web page. */
      body: [
        'Name: ' + enquiry.name,
        'Email: ' + enquiry.email,
        'I am a: ' + enquiry.role,
        '',
        'How can we help?',
        enquiry.message,
        '',
        '---',
        'Sent from the enquiry form on the AMTC website. Reply to this email to answer the visitor.',
        'The email address has not been checked, so be careful with links and requests for money.',
      ].join('\n'),
    });
    return reply(true);
  } catch (error) {
    return reply(false, 'failed');
  }
}

/* Never trust the browser: everything is checked again here. Returns null if anything is wrong. */
function readEnquiry(event) {
  const text = event && event.postData && event.postData.contents;
  if (!text || text.length > MAX_REQUEST) return null;

  let data;
  try {
    data = JSON.parse(text);
  } catch (error) {
    return null;
  }
  if (!data || typeof data !== 'object') return null;
  /* A field people cannot see. Only bots fill it in. */
  if (data.website) return null;

  const name = oneLine(data.name);
  const email = oneLine(data.email);
  const message = clean(data.message);
  if (!name || name.length > LIMITS.name) return null;
  if (email.length > LIMITS.email || !/^[^\s@<>(),;:"\\[\]]+@[^\s@<>(),;:"\\[\]]+\.[^\s@<>(),;:"\\[\]]{2,}$/.test(email)) return null;
  if (ROLES.indexOf(data.role) === -1) return null;
  if (!message || message.length > LIMITS.message) return null;
  return { name: name, email: email, role: data.role, message: message };
}

/* Removes hidden control and text-direction characters, and keeps line breaks. */
function clean(value) {
  if (typeof value !== 'string') return '';
  return value
    .replace(/\r\n?/g, '\n')
    .replace(/[\u0000-\u0009\u000B-\u001F\u007F-\u009F\u200B\u200E\u200F\u2028-\u202E\u2066-\u2069\uFEFF]/g, ' ')
    .trim();
}

function oneLine(value) {
  return clean(value).replace(/\s+/g, ' ');
}

/* Stops a flood of messages from filling the inbox. */
function underHourlyLimit() {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const cache = CacheService.getScriptCache();
    const key = 'sent-' + Math.floor(Date.now() / 3600000);
    const sent = Number(cache.get(key)) || 0;
    if (sent >= MAX_PER_HOUR) return false;
    cache.put(key, String(sent + 1), 3700);
    return true;
  } finally {
    lock.releaseLock();
  }
}

function reply(ok, reason) {
  return ContentService.createTextOutput(JSON.stringify({ ok: ok, reason: reason })).setMimeType(ContentService.MimeType.JSON);
}
