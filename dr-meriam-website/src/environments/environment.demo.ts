/**
 * Portfolio demo build (`ng build --configuration demo`).
 * No credentials here on purpose: appointment requests, WhatsApp and phone
 * actions are simulated in the browser and clearly labelled as such.
 */
export const environment = {
  production: true,
  demo: true,
  siteUrl: '',
  emailjs: {
    publicKey: '',
    serviceId: '',
    templateId: '',
  },
};
