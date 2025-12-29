# URL Encoder/Decoder

A browser-based tool that encodes text for URLs or decodes URL-encoded strings. Built with Next.js and runs entirely in your browser.

🔗 **Live Demo:** [URL Encoder](https://toolsvana.com/tool/url-encoder)

## What it does

This tool converts text to URL-safe format by encoding special characters, or decodes URL-encoded strings back to readable text.

## Key features

- Encode text for URLs
- Decode URL-encoded strings
- Handle special characters
- Copy results instantly
- Works offline
- No data sent to servers

## How to use

1. Choose Encode or Decode mode
2. Enter your text or URL-encoded string
3. Click convert button
4. Copy the result

## Technical details

Built with Next.js 16, TypeScript, and Tailwind CSS. Uses browser's native encodeURIComponent() and decodeURIComponent() functions.

## Running locally

```bash
npm install
npm run dev
```

## Building

```bash
npm run build
```

Output directory: `out`
