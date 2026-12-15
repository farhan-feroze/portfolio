/**
 * Everything that is likely to change lives here.
 * Leave a contact value as `null` to show its placeholder.
 */
export const contact = {
  email: null as string | null,
  /** WhatsApp (https://wa.me/<number>) or a booking page. */
  chatUrl: null as string | null,
  github: 'https://github.com/farhan-feroze',
}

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
    liveUrl: null as string | null,
    codeUrl: 'https://github.com/farhan-feroze/oven-to-orders',
    image: 'img/oven.webp',
  },
}

export const photo = 'img/farhan.webp'
