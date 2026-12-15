/** Everything that is likely to change lives here. */
export const contact = {
  /** Shown as a link, and where the form points while there is no access key. */
  email: 'farhan.dev.solutions@gmail.com',
  /**
   * The Web3Forms access key that delivers the form to your inbox. It is safe
   * to publish. While it is `null` the form opens the visitor's email app instead.
   */
  formKey: 'b007ad6c-b717-4c8f-99be-a02a7449f0f1' as string | null,
}

/** Links shown with the form. A `null` url shows a placeholder. */
export const socials: { label: string; url: string | null }[] = [
  { label: 'GitHub', url: 'https://github.com/farhan-feroze' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/farhan-feroz-7a834a226/' },
  { label: 'Email', url: `mailto:${contact.email}` },
]

export const builds = ['Websites', 'Web apps', 'SaaS products', 'iOS apps', 'Android apps', 'and more']

/** The choices under "What do you need?" on the form. */
export const needs = ['Website', 'Web app', 'SaaS product', 'iOS / Android app', 'Something else']

export const projects = {
  porchlight: {
    name: 'Porchlight Apply',
    liveUrl: 'https://porchlight-apply.vercel.app' as string | null,
    codeUrl: 'https://github.com/farhan-feroze/porchlight-apply',
    image: 'img/porchlight.webp',
  },
  atelier: {
    name: 'Atelier Calce',
    liveUrl: 'https://farhan-feroze.github.io/atelier-calce/' as string | null,
    codeUrl: 'https://github.com/farhan-feroze/atelier-calce',
    image: 'img/atelier.webp',
  },
  oven: {
    name: 'Oven to Orders',
    liveUrl: 'https://ovens-to-order.netlify.app/' as string | null,
    codeUrl: 'https://github.com/farhan-feroze/oven-to-orders',
    image: 'img/oven.webp',
  },
}

export const photo = 'img/farhan.webp'
