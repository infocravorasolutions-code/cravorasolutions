import emailjs from '@emailjs/browser';

// These IDs will be provided by the user in the .env file
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_id_placeholder';
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_id_placeholder';
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'public_key_placeholder';

export const mailService = {
  /**
   * Initializes EmailJS with the public key.
   */
  init: () => {
    if (PUBLIC_KEY !== 'public_key_placeholder') {
      emailjs.init(PUBLIC_KEY);
    }
  },

  /**
   * Sends a requirement inquiry. Existing pages call this with an email only.
   * A second argument is optional so fuller forms can include extra fields
   * without changing the required signature.
   */
  sendInquiry: async (
    email: string,
    details?: { name?: string; phone?: string; company?: string; project?: string }
  ) => {
    const extra = [
      details?.name && `Name: ${details.name}`,
      details?.phone && `Phone: ${details.phone}`,
      details?.company && `Company: ${details.company}`,
      details?.project && `Project: ${details.project}`,
    ].filter(Boolean);

    const templateParams = {
      user_email: email,
      admin_email: 'info@cravorasolutions.com',
      reply_to: email || 'info@cravorasolutions.com',
      message: extra.length
        ? extra.join('\n')
        : 'A new user has expressed interest in our services. Please follow up regarding their requirements.',
    };

    try {
      const response = await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);
      return response;
    } catch (error) {
      console.error('EmailJS Error:', error);
      throw error;
    }
  },
};
