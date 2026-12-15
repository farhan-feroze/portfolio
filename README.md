# Portfolio

Freelance portfolio built with React, TypeScript and Vite. The home page is a
pixel-art tower in the rain: one floor for each project, drawn on a small canvas
with no game, 3D or animation library.

## Run it

```
npm install
npm run dev
```

`npm run build` type-checks and writes the site to `dist/`, which any static host
can serve.

## Change the content

- Text choices, social links and project links: `src/content.ts`. A link of `null`
  shows its placeholder.
- Lead form: put your access key from [web3forms.com](https://web3forms.com) in
  `contact.formKey` in the same file. The key is safe to publish; your email
  address stays with Web3Forms. Until it is set, the form opens the visitor's
  email app with the note filled in, addressed to `contact.email`.
- Images: replace the sources in `images/`, then `npm run images`.

## Two views

The tower is the default. Visitors get the simple view, an ordinary scrolling
page, if their system asks for reduced motion, the device is low on memory or
processor cores, data saver is on, or a phone is held sideways. They can switch
by button, and `?view=tower` or `?view=still` forces one for testing.

## The tower

`src/tower/` holds it. `Tower.tsx` is the markup, `startTower.ts` runs the frame
loop, `layout.ts` has the floors and tappable spots, and `intro.ts` is the opening
camera: a small hand-written 3D projection that lands on the flat scene.
