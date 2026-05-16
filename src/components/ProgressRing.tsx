import { type CSSProperties } from 'react';
import { motion } from 'framer-motion';

export type ProgressRingStatus = 'ok' | 'warning' | 'exceeded';

export interface ProgressRingProps {
  progress: number;
  status: ProgressRingStatus;
  label: string;
}

const STATUS_COLORS: Record<ProgressRingStatus, string> = {
  ok: '#059669',
  warning: '#EA580C',
  exceeded: '#DC2626',
};

const VIEWBOX_SIZE = 120;
const STROKE_WIDTH = 8;
const RADIUS = 52;
const CENTER = VIEWBOX_SIZE / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const styles: Record<string, CSSProperties> = {
  wrapper: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    width: '100%',
    maxWidth: '180px',
    margin: '0 auto',
  },
  svg: {
    display: 'block',
    width: '100%',
    height: 'auto',
    aspectRatio: '1 / 1',
    overflow: 'visible',
  },
  label: {
    marginTop: '0.5rem',
    fontSize: '0.875rem',
    fontWeight: 600,
    color: '#6b7280',
    textAlign: 'center',
    fontFamily: 'Nunito, system-ui, sans-serif',
    lineHeight: 1.3,
  },
};

export function ProgressRing({ progress, status, label }: ProgressRingProps) {
  const color = STATUS_COLORS[status];
  const clampedProgress = Math.min(Math.max(progress, 0), 100);
  const displayPercent = Math.round(progress);
  const strokeOffset = CIRCUMFERENCE * (1 - clampedProgress / 100);

  return (
    <div style={styles.wrapper}>
      <svg
        viewBox="0 0 120 120"
        style={styles.svg}
        role="img"
        aria-label={`${label}: ${displayPercent}%`}
      >
        <circle
          cx={CENTER}
          cy={CENTER}
          r={RADIUS}
          fill="none"
          stroke="#E5E7EB"
          strokeWidth={STROKE_WIDTH}
        />
        <motion.circle
          cx={CENTER}
          cy={CENTER}
          r={RADIUS}
          fill="none"
          stroke={color}
          strokeWidth={STROKE_WIDTH}
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          transform={`rotate(-90 ${CENTER} ${CENTER})`}
          initial={{ strokeDashoffset: CIRCUMFERENCE }}
          animate={{ strokeDashoffset: strokeOffset }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
        <text
          x={CENTER}
          y={CENTER}
          textAnchor="middle"
          dominantBaseline="central"
          fill="#1e1b4b"
          fontSize="22"
          fontWeight="700"
          fontFamily="Nunito, system-ui, sans-serif"
        >
          {displayPercent}%
        </text>
      </svg>
      <p style={styles.label}>{label}</p>
    </div>
  );
}
