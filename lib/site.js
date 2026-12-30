export const SITE_URL = 'https://www.pindropsilence.in'
export const SITE_NAME = 'Pin Drop Silence'
export const AUTHOR_NAME = 'Dr. Amrita Vohra'
export const SITE_DESCRIPTION =
  'Insightful blogs and thoughts by Dr. Amrita Vohra on education, life, relationships and personal growth.'
export const DEFAULT_OG_IMAGE = `${SITE_URL}/default-image.png`
// A safety net only: publishing, editing and deleting refresh the site at once, a comment refreshes its post (app/actions.js).
// Every expiry costs a function run per page, so keep this long.
export const REVALIDATE_SECONDS = 86400

// Emails allowed to see Create / Edit links (client UI only; Firestore rules are the real gate)
export const ALLOWED_EDITOR_EMAILS = ['amlervishal@gmail.com', 'dramritavohra@gmail.com']
export const isAllowedToEdit = (email) => ALLOWED_EDITOR_EMAILS.includes(email)
