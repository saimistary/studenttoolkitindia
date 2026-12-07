import { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { ToolLayout } from '@/components/common/ToolLayout';

type TimerMode = 'focus' | 'shortBreak' | 'longBreak';

function playGentleChime() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(587.33, ctx.currentTime);
    osc.frequency.setValueAtTime(880, ctx.currentTime + 0.18);
    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.65);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.65);
  } catch {
    // Ignore audio context restriction
  }
}

export function PomodoroTimerPage() {
  const [focusMins, setFocusMins] = useState(25);
  const [shortBreakMins, setShortBreakMins] = useState(5);
  const [longBreakMins, setLongBreakMins] = useState(15);
  const [mode, setMode] = useState<TimerMode>('focus');
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [completedSessions, setCompletedSessions] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [taskLabel, setTaskLabel] = useState('');
  const soundRef = useRef(soundEnabled);
  soundRef.current = soundEnabled;

  const getDurationForMode = (targetMode: TimerMode) => {
    if (targetMode === 'focus') return focusMins * 60;
    if (targetMode === 'shortBreak') return shortBreakMins * 60;
    return longBreakMins * 60;
  };

  useEffect(() => {
    if (!running) return;
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          if (soundRef.current) playGentleChime();
          if (mode === 'focus') {
            setCompletedSessions((c) => c + 1);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [running, mode]);

  const switchMode = (nextMode: TimerMode) => {
    setRunning(false);
    setMode(nextMode);
    setSecondsLeft(getDurationForMode(nextMode));
  };

  const resetTimer = () => {
    setRunning(false);
    setSecondsLeft(getDurationForMode(mode));
  };

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const totalDuration = Math.max(1, getDurationForMode(mode));
  const progress = Math.round(((totalDuration - secondsLeft) / totalDuration) * 100);

  return (
    <ToolLayout toolId="pomodoro-timer">
      <div className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {(
              [
                ['focus', 'Focus'],
                ['shortBreak', 'Short Break'],
                ['longBreak', 'Long Break'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => switchMode(key)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  mode === key
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setSoundEnabled((s) => !s)}
            aria-label={soundEnabled ? 'Mute completion chime' : 'Enable chime'}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600"
          >
            {soundEnabled ? (
              <Volume2 className="h-4 w-4 text-blue-600" />
            ) : (
              <VolumeX className="h-4 w-4" />
            )}
            {soundEnabled ? 'Chime On' : 'Muted'}
          </button>
        </div>

        <div className="my-8 text-center">
          <div
            data-testid="pomodoro-display"
            className="font-mono text-6xl font-extrabold tracking-tight tabular-nums text-slate-900 sm:text-7xl"
          >
            {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
          </div>
          <div className="mx-auto mt-5 h-2 max-w-md overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-blue-600 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="mt-3 text-xs font-medium text-slate-500">
            Completed Focus Sessions Today: <strong>{completedSessions}</strong>
          </p>
        </div>

        <div className="mb-6">
          <input
            type="text"
            value={taskLabel}
            onChange={(e) => setTaskLabel(e.target.value)}
            placeholder="What are you studying in this session? (optional)"
            aria-label="Current study task"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-center text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
          />
        </div>

        <div className="flex justify-center gap-3">
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            {running ? (
              <>
                <Pause className="h-4 w-4" />
                Pause
              </>
            ) : (
              <>
                <Play className="h-4 w-4" />
                Start Timer
              </>
            )}
          </button>
          <button
            type="button"
            onClick={resetTimer}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="h-4 w-4" />
            Reset
          </button>
        </div>

        <div className="mt-8 grid grid-cols-3 gap-3 border-t border-slate-100 pt-6">
          <div>
            <label
              htmlFor="pomo-focus"
              className="mb-1 block text-[11px] font-semibold text-slate-500"
            >
              Focus (min)
            </label>
            <input
              id="pomo-focus"
              type="number"
              min="1"
              max="120"
              value={focusMins}
              onChange={(e) => {
                const v = Math.max(1, Number(e.target.value) || 25);
                setFocusMins(v);
                if (mode === 'focus' && !running) setSecondsLeft(v * 60);
              }}
              className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 font-mono text-sm"
            />
          </div>
          <div>
            <label
              htmlFor="pomo-short"
              className="mb-1 block text-[11px] font-semibold text-slate-500"
            >
              Short Break (min)
            </label>
            <input
              id="pomo-short"
              type="number"
              min="1"
              max="60"
              value={shortBreakMins}
              onChange={(e) => {
                const v = Math.max(1, Number(e.target.value) || 5);
                setShortBreakMins(v);
                if (mode === 'shortBreak' && !running) setSecondsLeft(v * 60);
              }}
              className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 font-mono text-sm"
            />
          </div>
          <div>
            <label
              htmlFor="pomo-long"
              className="mb-1 block text-[11px] font-semibold text-slate-500"
            >
              Long Break (min)
            </label>
            <input
              id="pomo-long"
              type="number"
              min="1"
              max="60"
              value={longBreakMins}
              onChange={(e) => {
                const v = Math.max(1, Number(e.target.value) || 15);
                setLongBreakMins(v);
                if (mode === 'longBreak' && !running) setSecondsLeft(v * 60);
              }}
              className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 font-mono text-sm"
            />
          </div>
        </div>
      </div>
    </ToolLayout>
  );
}
