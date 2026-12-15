# Portfolio

Freelance portfolio built with React, TypeScript and Vite. The home page is a
scroll-driven film made with CSS 3D transforms, with no 3D or animation library.

## Run it

```
npm install
npm run dev
```

`npm run build` type-checks and writes the site to `dist/`, which any static host
can serve.

## Change the content

- Contact details and project links: `src/content.ts`. A contact value of `null`
  shows its placeholder.
- Images: replace the sources in `images/`, then `npm run images`.

## Two views

The film is the default. Visitors get the simple view, an ordinary scrolling
page, if their system asks for reduced motion, the device is low on memory or
processor cores, data saver is on, or a phone is held sideways. They can switch
by button, and `?view=film` or `?view=still` forces one for testing.

The film's positions and timing are in `src/film/timeline.ts`.
