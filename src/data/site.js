// ─────────────────────────────────────────────────────────────
// SITE CONFIGURATION
// Edit values here to update social links, email, CV, and the
// contact form service. No component changes needed.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Aishat Ize Muhammed',
  brand: 'Ayoosh-Tech',
  monogram: 'AT',
  title: 'Software Developer',
  location: 'Kano, Nigeria',
  status: 'Open to meaningful opportunities',

  // Your public email. Leave '' to hide the email link.
  email: 'izeaishat@gmail.com',

  // CV file inside /public. Add the PDF at this path.
  cvPath: '/cv/Aishat_Ize_Muhammed_Software_Developer_Resume.docx.pdf',

  socials: [
    { label: 'GitHub', href: 'https://github.com/Ayoosh-Tech' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ayoosh-tech' },
    { label: 'X', href: 'https://x.com/Ayoosh_Tech' },
  ],

  // EmailJS configuration (https://www.emailjs.com).
  // The contact form stays "not configured" until all three are filled in.
  emailjs: {
    serviceId: 'service_pvvw2eo',
    templateId: 'template_fhnl8oe',
    publicKey: 'oJb2PiGtZ4OM-z3F-',
  },
};

export const isEmailConfigured = () =>
  Boolean(site.emailjs.serviceId && site.emailjs.templateId && site.emailjs.publicKey);

export const currentYear = new Date().getFullYear();
