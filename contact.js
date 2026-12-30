// ---------- Things you will want to edit ----------

// The store's public contact details. Anything left as '' is not shown on the page.
// This file is public, so use the store's details, not personal ones.
const CONTACT = {
  email: '',
  phone: '',    // with country code, starting with +
  whatsapp: '', // with country code, starting with +
  hours: '',
};

// The web address your form service gives you. While this is '', no message can be sent.
// It must accept JSON. It is public, so never put a password or secret key here.
const FORM_URL = '';

// ---------- Contact details ----------

const $ = id => document.getElementById(id);
const digits = text => text.replace(/\D/g, '');

const details = [
  ['Email', CONTACT.email, `mailto:${CONTACT.email}`],
  ['Phone', CONTACT.phone, `tel:+${digits(CONTACT.phone)}`],
  ['WhatsApp', CONTACT.whatsapp, `https://wa.me/${digits(CONTACT.whatsapp)}`],
  ['Opening hours', CONTACT.hours],
].filter(([, value]) => value);

for (const [label, value, link] of details) {
  const term = document.createElement('dt');
  const detail = document.createElement('dd');
  term.textContent = label;
  if (link) {
    const a = document.createElement('a');
    a.href = link;
    a.textContent = value;
    detail.append(a);
  } else {
    detail.textContent = value;
  }
  $('details').append(term, detail);
}
$('details').hidden = !details.length;
$('no-details').hidden = details.length > 0;

// ---------- Message form ----------

const form = $('contact-form');
const fields = [$('name'), $('email'), $('message')];
const EMPTY = { name: 'Enter your name.', email: 'Enter your email address.', message: 'Write your message.' };

function problem(field) {
  const value = field.value.trim();
  if (!value) return EMPTY[field.id];
  if (field.id === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Enter a full email address, like name@example.com.';
  return '';
}

function check(field) {
  const text = problem(field);
  $(`${field.id}-error`).textContent = text;
  field.setAttribute('aria-invalid', Boolean(text));
  return !text;
}

function showStatus(text, kind) {
  $('status').textContent = text;
  $('status').className = `status ${kind}`;
  $('status').focus();
}

form.noValidate = true; // our own messages replace the browser's
$('send').disabled = false;
$('not-connected').hidden = Boolean(FORM_URL);

// Once a field has been marked wrong, update it while the person fixes it.
form.addEventListener('input', e => {
  if (e.target.getAttribute('aria-invalid') === 'true') check(e.target);
});

form.addEventListener('submit', async e => {
  e.preventDefault();
  if ($('send').disabled) return;
  $('status').textContent = '';
  $('status').className = 'status';

  const wrong = fields.filter(field => !check(field));
  if (wrong.length) return wrong[0].focus();
  if (!FORM_URL) return showStatus("Your message was not sent, because this form isn't connected yet.", 'bad');

  $('send').disabled = true;
  $('send').textContent = 'Sending…';
  try {
    const response = await fetch(FORM_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(Object.fromEntries(fields.map(field => [field.id, field.value.trim()]))),
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) throw new Error(`The form service answered ${response.status}`);
    form.reset();
    showStatus('Thank you. Your message has been sent.', 'good');
  } catch (error) {
    console.error(error);
    showStatus("We couldn't confirm that your message was sent. Your text is still here, so please check your connection and try again.", 'bad');
  } finally {
    $('send').disabled = false;
    $('send').textContent = 'Send message';
  }
});
