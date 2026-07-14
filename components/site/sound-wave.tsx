import { cn } from '@/lib/utils'

type SoundWaveProps = {
  bars?: number
  className?: string
  barClassName?: string
  /** When true, bars animate continuously */
  animate?: boolean
  /** Base height in px for the tallest bars */
  height?: number
}

// A deterministic set of relative heights so SSR and client match.
const PATTERN = [
  0.35, 0.55, 0.3, 0.7, 0.45, 0.85, 0.5, 1, 0.6, 0.4, 0.75, 0.35, 0.9, 0.55, 0.3, 0.65, 0.45,
  0.8, 0.5, 0.35, 0.7, 0.4, 0.95, 0.6, 0.45, 0.3, 0.75, 0.5, 0.85, 0.4, 0.6, 0.3,
]

export function SoundWave({
  bars = 32,
  className,
  barClassName,
  animate = true,
  height = 48,
}: SoundWaveProps) {
  const items = Array.from({ length: bars }, (_, i) => PATTERN[i % PATTERN.length])

  return (
    <div
      className={cn('flex items-center justify-center gap-[3px]', className)}
      aria-hidden="true"
      style={{ height }}
    >
      {items.map((h, i) => (
        <span
          key={i}
          className={cn(
            'w-[2px] rounded-full bg-primary/70',
            animate && 'wave-bar',
            barClassName,
          )}
          style={{
            height: `${Math.max(h * height, 4)}px`,
            animationDelay: `${(i % 12) * 0.09}s`,
            animationDuration: `${1 + (i % 5) * 0.16}s`,
          }}
        />
      ))}
    </div>
  )
}
