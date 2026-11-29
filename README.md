# Password Generator

A password generator built with React, TypeScript, Tailwind CSS and shadcn/ui.

## Features

- Length from 4 to 255 (slider or number input)
- Uppercase, lowercase, digits and symbols
- Editable symbol list, and an option to exclude look-alike characters
- At least one character from every selected type
- Copy and regenerate buttons
- Strength meter with estimated entropy
- Light and dark themes
- Settings are remembered in the browser

## Security

- Randomness comes from `crypto.getRandomValues`, with rejection sampling to avoid modulo bias.
- Passwords are generated in the browser. The app does not send or store them.
- A copied password stays on the clipboard until something replaces it.

## Getting started

Requires Node.js 22.12 or newer.

```bash
npm install
npm run dev      # start the dev server
npm test         # run unit tests
npm run build    # type-check and build for production
```

The copy button needs HTTPS or `localhost`.
