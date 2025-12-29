'use client';
import { useState } from 'react';

export default function UrlEncoderTool() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [mode, setMode] = useState<'encode' | 'decode'>('encode');

  const handleConvert = () => {
    if (mode === 'encode') {
      setOutput(encodeURIComponent(input));
    } else {
      try {
        setOutput(decodeURIComponent(input));
      } catch {
        setOutput('Invalid URL-encoded string');
      }
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(output);
  };

  return (
    <section className="glass-panel p-6 sm:p-10">
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-3">
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400"></span>Browser based
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">URL Encoder/Decoder</h1>
          <p className="max-w-2xl text-lg leading-relaxed text-slate-300">Encode text for URLs or decode URL-encoded strings. Handle special characters safely for web addresses.</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setMode('encode')} className={`flex-1 rounded-lg px-4 py-2 font-medium transition ${mode === 'encode' ? 'bg-cyan-500 text-white' : 'border border-white/10 bg-slate-900/40 text-slate-300 hover:bg-slate-900/60'}`}>
            Encode
          </button>
          <button onClick={() => setMode('decode')} className={`flex-1 rounded-lg px-4 py-2 font-medium transition ${mode === 'decode' ? 'bg-cyan-500 text-white' : 'border border-white/10 bg-slate-900/40 text-slate-300 hover:bg-slate-900/60'}`}>
            Decode
          </button>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              {mode === 'encode' ? 'Text to encode' : 'URL-encoded text'}
            </label>
            <textarea value={input} onChange={(e) => setInput(e.target.value)} placeholder={mode === 'encode' ? 'Enter text with special characters...' : 'Enter URL-encoded string...'} className="w-full rounded-xl border border-white/10 bg-slate-900/40 px-4 py-3 text-white placeholder-slate-500 focus:border-cyan-400/60 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 min-h-[200px]"/>
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              {mode === 'encode' ? 'URL-encoded output' : 'Decoded text'}
            </label>
            <div className="relative">
              <textarea value={output} readOnly placeholder="Result will appear here..." className="w-full rounded-xl border border-white/10 bg-slate-900/40 px-4 py-3 text-white placeholder-slate-500 min-h-[200px]"/>
              {output && (
                <button onClick={copyToClipboard} className="absolute right-2 top-2 rounded-lg border border-white/10 bg-slate-900/60 px-3 py-1 text-xs text-slate-300 transition hover:bg-slate-900/80">
                  Copy
                </button>
              )}
            </div>
          </div>
        </div>
        <button onClick={handleConvert} disabled={!input} className="w-full rounded-full bg-gradient-to-r from-cyan-500 to-fuchsia-500 px-8 py-3 font-semibold uppercase tracking-wide text-white transition hover:opacity-90 disabled:opacity-50">
          {mode === 'encode' ? 'Encode URL' : 'Decode URL'}
        </button>
      </div>
    </section>
  );
}
