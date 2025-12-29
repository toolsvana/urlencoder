import type { Metadata } from 'next';
import UrlEncoderTool from './components/UrlEncoderTool';

export const metadata: Metadata = {
  title: 'URL Encoder/Decoder — Encode and Decode URLs Online',
  description: 'Encode text for URLs or decode URL-encoded strings instantly. Handle special characters safely for web addresses.',
  keywords: 'url encoder, url decoder, encode url, decode url, url escape',
};

const featurePillars = [
  { title: 'Bidirectional conversion', description: 'Encode text for URLs or decode URL-encoded strings with one click.' },
  { title: 'Handle special characters', description: 'Safely encode spaces, symbols, and international characters for URLs.' },
  { title: 'Privacy-first', description: 'All encoding happens in your browser. Your data never leaves your device.' },
];

const seoContent = [
  {
    title: 'What is URL encoding',
    body: [
      'URL encoding converts special characters into a format safe for web addresses. URLs can only contain certain ASCII characters. Spaces, symbols, and non-ASCII characters must be encoded using percent-encoding. This ensures URLs work correctly across all browsers and servers.',
      'Web browsers automatically encode URLs when you type them. However, when building URLs programmatically or passing data in query strings, manual encoding is necessary. Without proper encoding, URLs break or behave unexpectedly.',
      'Query parameters require URL encoding. When passing data like search terms or user input in URLs, special characters must be encoded. A space becomes %20, an ampersand becomes %26. This prevents query parameters from interfering with URL structure.',
      'International characters need encoding for URL compatibility. Non-ASCII characters like Chinese, Arabic, or emoji cannot appear directly in URLs. URL encoding converts these to percent-encoded UTF-8 sequences that work universally.',
      'APIs expect URL-encoded data in certain contexts. Form submissions with application/x-www-form-urlencoded content type require URL encoding. OAuth signatures and other authentication mechanisms also use URL encoding.',
    ],
  },
  {
    title: 'How URL encoding works',
    body: [
      'URL encoding replaces unsafe characters with percent signs followed by hexadecimal values. Each character converts to its UTF-8 byte representation. For example, a space becomes %20, an exclamation mark becomes %21.',
      'Reserved characters have special meaning in URLs. Characters like ?, &, =, and # structure URLs. When these characters appear as data rather than structure, they must be encoded. A question mark in data becomes %3F.',
      'Unreserved characters do not need encoding. Letters A-Z and a-z, digits 0-9, and characters like hyphen, underscore, period, and tilde are safe. These characters can appear in URLs without encoding.',
      'Encoding happens character by character. Each unsafe character converts independently. The string "hello world" becomes "hello%20world". Multiple spaces become multiple %20 sequences.',
      'Decoding reverses the process. Each %XX sequence converts back to its original character. Decoders recognize percent signs followed by two hexadecimal digits as encoded characters. Invalid sequences may cause decoding errors.',
    ],
  },
  {
    title: 'Common URL encoding scenarios',
    body: [
      'Search functionality requires URL encoding. Search terms often contain spaces and special characters. Using a [URL Encoder] ensures search queries work correctly in URLs. This prevents broken searches and improves user experience.',
      'API integration needs proper URL encoding. When building API requests with query parameters, encoding prevents errors. User-generated content in URLs must be encoded to avoid security issues and parsing problems.',
      'Social media sharing uses encoded URLs. When sharing links with titles or descriptions in query parameters, encoding ensures the full URL works. Unencoded ampersands or equals signs break social media previews.',
      'Analytics tracking parameters require encoding. UTM parameters and custom tracking data often contain spaces and special characters. Proper encoding ensures analytics tools receive correct data.',
      'Email links with parameters need encoding. Mailto links with subject lines or body text must encode special characters. This ensures email clients correctly populate message fields.',
    ],
  },
  {
    title: 'Best practices for URL encoding',
    body: [
      'Always encode user input before adding to URLs. Never trust user data to be URL-safe. Even seemingly safe input may contain characters that break URLs. Consistent encoding prevents security vulnerabilities.',
      'Encode only the necessary parts of URLs. Do not encode the entire URL including protocol and domain. Only encode query parameter values and path segments that contain user data.',
      'Use proper encoding functions. Different contexts require different encoding. encodeURIComponent() encodes everything except unreserved characters. encodeURI() preserves URL structure characters.',
      'Test URLs with special characters. Verify encoded URLs work correctly before deploying. Test with spaces, international characters, and symbols. Ensure decoding produces the original input.',
      'Document encoding requirements in APIs. API documentation should specify which parameters need URL encoding. Clear documentation prevents integration errors and reduces support requests.',
    ],
  },
];

const faqs = [
  { question: 'What is the difference between URL encoding and Base64?', answer: 'URL encoding makes text safe for URLs by replacing special characters. Base64 converts binary data to text. They serve different purposes.' },
  { question: 'Why do spaces become %20?', answer: 'Spaces are not allowed in URLs. %20 is the hexadecimal representation of a space character in URL encoding.' },
  { question: 'Can I encode entire URLs?', answer: 'You should only encode query parameter values and path segments, not the entire URL including protocol and domain.' },
  { question: 'Is URL encoding secure?', answer: 'URL encoding is not encryption. It makes text URL-safe but does not protect sensitive data. Use HTTPS for security.' },
];

export default function Home() {
  return (
    <div className="bg-grid-slate min-h-screen">
      <header className="border-b border-white/10 bg-slate-950/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex flex-col gap-1">
            <a className="text-2xl font-semibold tracking-tight text-white" href="/">URL Encoder/Decoder</a>
            <p className="text-sm text-slate-400">Encode and decode URLs</p>
          </div>
          <nav className="flex items-center gap-4 text-sm text-slate-300">
            <a className="transition hover:text-white" href="/">Home</a>
            <a className="transition hover:text-white" href="mailto:support@lightning.studio">Support</a>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-6 py-12 sm:py-16">
        <UrlEncoderTool />
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {featurePillars.map((pillar) => (
            <div key={pillar.title} className="rounded-2xl border border-white/10 bg-slate-900/40 p-6">
              <h3 className="mb-2 text-lg font-semibold text-white">{pillar.title}</h3>
              <p className="text-sm leading-relaxed text-slate-300">{pillar.description}</p>
            </div>
          ))}
        </div>
        <div className="mt-16 space-y-12">
          <h2 className="text-3xl font-semibold text-white">In-depth guide</h2>
          {seoContent.map((section) => (
            <div key={section.title}>
              <h3 className="mb-4 text-xl font-semibold text-white">{section.title}</h3>
              <div className="space-y-4">
                {section.body.map((paragraph, idx) => {
                  const linkMatch = paragraph.match(/\[URL Encoder\]/);
                  if (linkMatch) {
                    const parts = paragraph.split('[URL Encoder]');
                    return (
                      <p key={idx} className="leading-relaxed text-slate-300">
                        {parts[0]}
                        <a href="https://toolsvana.com/tool/url-encoder" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 transition-colors underline decoration-cyan-400/30 hover:decoration-cyan-300">URL Encoder</a>
                        {parts[1]}
                      </p>
                    );
                  }
                  return <p key={idx} className="leading-relaxed text-slate-300">{paragraph}</p>;
                })}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-16">
          <h2 className="mb-8 text-3xl font-semibold text-white">Frequently asked questions</h2>
          <div className="space-y-6">
            {faqs.map((faq) => (
              <div key={faq.question} className="rounded-2xl border border-white/10 bg-slate-900/40 p-6">
                <h3 className="mb-2 text-lg font-semibold text-white">{faq.question}</h3>
                <p className="text-sm leading-relaxed text-slate-300">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
      <footer className="mt-16 border-t border-white/10 bg-slate-950/80 py-8 text-center text-sm text-slate-400">
        <p>All processing happens locally in your browser. Powered by Lightning Studio.</p>
      </footer>
    </div>
  );
}
