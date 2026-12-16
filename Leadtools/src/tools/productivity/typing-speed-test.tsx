'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Keyboard, RotateCcw, Trophy, Info } from 'lucide-react';

const PASSAGES = [
  'The best way to improve your typing speed is to practise a little every day. Keep your wrists relaxed, look at the screen instead of the keys, and aim for accuracy before speed. Small daily sessions build steady progress over time.',
  'Clear writing helps people understand an idea the first time they read it. Use short sentences, common words, and one point per paragraph. When a sentence feels long, read it out loud and cut what you do not need.',
  'A good tool does one job well and stays out of the way. It opens quickly, works on any device, and tells you plainly what it does with your data. Simple tools are easier to trust, and easier to use every day.',
];

type Status = 'idle' | 'running' | 'done';

interface TestResult {
  wpm: number;
  accuracy: number;
  correct: number;
  errors: number;
  chars: number;
  seconds: number;
}

const DURATIONS = [15, 30, 60];

export default function TypingSpeedTest() {
  const [duration, setDuration] = useState(30);
  const [status, setStatus] = useState<Status>('idle');
  const [passageIndex, setPassageIndex] = useState(0);
  const [typed, setTyped] = useState('');
  const [timeLeft, setTimeLeft] = useState(30);
  const [result, setResult] = useState<TestResult | null>(null);
  const startRef = useRef(0);
  const typedRef = useRef('');
  const durationRef = useRef(30);

  const target = PASSAGES[passageIndex];

  const finish = (text: string, seconds: number) => {
    let correct = 0;
    for (let i = 0; i < text.length; i += 1) {
      if (text[i] === target[i]) correct += 1;
    }
    const chars = text.length;
    const errors = chars - correct;
    const minutes = Math.max(seconds, 1) / 60;
    const wpm = Math.round(correct / 5 / minutes);
    const accuracy = chars > 0 ? Math.round((correct / chars) * 100) : 100;
    setResult({ wpm, accuracy, correct, errors, chars, seconds: Math.max(1, Math.round(seconds)) });
    setStatus('done');
  };

  useEffect(() => {
    if (status !== 'running') return;
    const id = setInterval(() => {
      const elapsed = (Date.now() - startRef.current) / 1000;
      const remaining = Math.max(0, durationRef.current - elapsed);
      setTimeLeft(remaining);
      if (remaining <= 0) {
        finish(typedRef.current, durationRef.current);
      }
    }, 100);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status, target]);

  const handleChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (status === 'done') return;
    const next = event.target.value.slice(0, target.length);

    if (status === 'idle' && next.length > 0) {
      startRef.current = Date.now();
      typedRef.current = '';
      setStatus('running');
    }

    typedRef.current = next;
    setTyped(next);

    if (status === 'running' && next.length >= target.length) {
      const elapsed = Math.min(durationRef.current, (Date.now() - startRef.current) / 1000);
      finish(next, elapsed);
    }
  };

  const reset = (nextDuration?: number) => {
    const value = nextDuration ?? duration;
    setDuration(value);
    durationRef.current = value;
    setTimeLeft(value);
    setStatus('idle');
    setTyped('');
    typedRef.current = '';
    setResult(null);
    setPassageIndex((prev) => (prev + 1) % PASSAGES.length);
  };

  const correctCount = typed.split('').reduce((count, ch, index) => count + (ch === target[index] ? 1 : 0), 0);
  const liveAccuracy = typed.length > 0 ? Math.round((correctCount / typed.length) * 100) : 100;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
            Time
          </span>
          {DURATIONS.map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => reset(value)}
              aria-pressed={duration === value}
              className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors ${
                duration === value
                  ? 'border-blue-500 bg-blue-50 text-blue-700 dark:border-blue-500 dark:bg-blue-950/40 dark:text-blue-300'
                  : 'border-gray-200 text-gray-600 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800'
              }`}
            >
              {value}s
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => reset()}
          className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-bold text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          New test
        </button>
      </section>

      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          ['Time left', `${Math.ceil(timeLeft)}s`],
          ['Typed', `${typed.length}/${target.length}`],
          ['Correct chars', String(correctCount)],
          ['Accuracy', `${liveAccuracy}%`],
        ].map(([label, value]) => (
          <div
            key={label}
            className="rounded-xl border border-gray-200 bg-white p-3 text-center dark:border-gray-800 dark:bg-gray-900"
          >
            <div className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              {label}
            </div>
            <div className="font-mono text-lg font-bold text-gray-900 dark:text-gray-100">{value}</div>
          </div>
        ))}
      </section>

      <section className="space-y-4 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
        <div className="flex items-center gap-2 text-sm font-bold text-gray-700 dark:text-gray-300">
          <Keyboard className="h-4 w-4 text-blue-500" />
          Type this passage
        </div>
        <p className="select-none rounded-xl bg-gray-50 p-4 font-mono text-base leading-relaxed dark:bg-gray-950">
          {target.split('').map((ch, index) => {
            const isTyped = index < typed.length;
            const isCorrect = isTyped && typed[index] === ch;
            const isWrong = isTyped && typed[index] !== ch;
            return (
              <span
                key={index}
                className={
                  isWrong
                    ? 'rounded bg-red-100 text-red-700 underline dark:bg-red-950/60 dark:text-red-300'
                    : isCorrect
                      ? 'text-emerald-700 dark:text-emerald-300'
                      : 'text-gray-500 dark:text-gray-400'
                }
              >
                {ch}
              </span>
            );
          })}
        </p>

        <textarea
          value={typed}
          onChange={handleChange}
          disabled={status === 'done'}
          rows={4}
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          aria-label="Typing input"
          placeholder="Start typing here — the timer starts on your first key press…"
          className="w-full rounded-xl border border-gray-200 bg-gray-50 p-4 font-mono text-base leading-relaxed text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 disabled:opacity-60 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-100"
        />
      </section>

      {status === 'done' && result && (
        <section className="space-y-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 dark:border-emerald-900/50 dark:bg-emerald-950/20">
          <div className="flex items-center gap-2 text-sm font-bold text-emerald-800 dark:text-emerald-300">
            <Trophy className="h-4 w-4" />
            Your result
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              ['Speed', `${result.wpm} WPM`],
              ['Accuracy', `${result.accuracy}%`],
              ['Correct chars', String(result.correct)],
              ['Errors', String(result.errors)],
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl bg-white p-3 text-center dark:bg-gray-900">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  {label}
                </div>
                <div className="font-mono text-xl font-bold text-gray-900 dark:text-gray-100">{value}</div>
              </div>
            ))}
          </div>
          <p className="text-xs text-emerald-800/80 dark:text-emerald-200/80">
            {result.chars} characters typed in {result.seconds} seconds. Press “New test” for a fresh passage.
          </p>
        </section>
      )}

      <div className="flex items-start gap-2 rounded-xl border border-blue-200 bg-blue-50 p-4 text-xs leading-relaxed text-blue-800 dark:border-blue-900 dark:bg-blue-950/30 dark:text-blue-200">
        <Info className="mt-0.5 h-4 w-4 shrink-0" />
        <p>
          WPM counts only correctly typed characters, using five characters per word. Wrong characters show in red
          as you type.
        </p>
      </div>
    </div>
  );
}
