/** Contact for questions and pilot requests, shown in the footer, the About page and the profile. */
export const CONTACT_EMAIL = "sona.guliyeva@polito.it";

/** A mailto link with a prefilled subject and body. */
export function mailto(subject: string, body: string) {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
