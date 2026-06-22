"use client";

import { motion } from "framer-motion";

// Confidence bucket midpoint -> actual hit-rate, in chart-domain percent (50-100)
const points = [
  { conf: 55, correct: 54, label: "55%" },
  { conf: 65, correct: 65, label: "65%" },
  { conf: 75, correct: 71, label: "75%" },
  { conf: 85, correct: 79, label: "85%" },
  { conf: 95, correct: 86, label: "95%" },
];

// domain 50-100 on both axes, mapped into a 360x300 viewbox
const X0 = 50,
  X1 = 330;
const Y0 = 260,
  Y1 = 40; // y inverted: 260 = 50%, 40 = 100%

const scaleX = (v: number) => X0 + ((v - 50) / 50) * (X1 - X0);
const scaleY = (v: number) => Y0 + ((v - 50) / 50) * (Y1 - Y0);

const dataPath = points
  .map((p, i) => `${i === 0 ? "M" : "L"} ${scaleX(p.conf)} ${scaleY(p.correct)}`)
  .join(" ");

export function CalibrationScatter() {
  return (
    <div className="relative">
      <svg
        viewBox="0 0 360 300"
        className="w-full"
        role="img"
        aria-label="Chart comparing predicted confidence against how often the call turned out right. At low confidence the two track closely; at 95% confidence, entries were only right 86% of the time, showing a common overconfidence pattern."
      >
        {/* axes */}
        <motion.g
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <line x1={X0} y1={Y0} x2={X1} y2={Y0} className="stroke-border" strokeWidth={1} />
          <line x1={X0} y1={Y0} x2={X0} y2={Y1} className="stroke-border" strokeWidth={1} />
          {[50, 75, 100].map((t) => (
            <text
              key={`x-${t}`}
              x={scaleX(t)}
              y={Y0 + 18}
              textAnchor="middle"
              className="fill-ink-muted font-mono"
              fontSize="9"
            >
              {t}%
            </text>
          ))}
          {[50, 75, 100].map((t) => (
            <text
              key={`y-${t}`}
              x={X0 - 10}
              y={scaleY(t) + 3}
              textAnchor="end"
              className="fill-ink-muted font-mono"
              fontSize="9"
            >
              {t}%
            </text>
          ))}
          <text
            x={(X0 + X1) / 2}
            y={296}
            textAnchor="middle"
            className="fill-ink-muted font-mono"
            fontSize="9"
            letterSpacing="0.06em"
          >
            CONFIDENCE AT THE TIME
          </text>
          <text
            x={14}
            y={(Y0 + Y1) / 2}
            textAnchor="middle"
            className="fill-ink-muted font-mono"
            fontSize="9"
            letterSpacing="0.06em"
            transform={`rotate(-90, 14, ${(Y0 + Y1) / 2})`}
          >
            TURNED OUT RIGHT
          </text>
        </motion.g>

        {/* perfect calibration reference line */}
        <motion.line
          x1={scaleX(50)}
          y1={scaleY(50)}
          x2={scaleX(100)}
          y2={scaleY(100)}
          className="stroke-ink-muted"
          strokeWidth={1}
          strokeDasharray="3 4"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.6 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        />

        {/* actual calibration line */}
        <motion.path
          d={dataPath}
          fill="none"
          className="stroke-accent"
          strokeWidth={1.5}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
        />

        {/* data points */}
        {points.map((p, i) => (
          <motion.circle
            key={p.label}
            cx={scaleX(p.conf)}
            cy={scaleY(p.correct)}
            r={5}
            className="fill-accent stroke-bg-elevated"
            strokeWidth={2}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
              duration: 0.4,
              delay: 1.0 + i * 0.12,
              ease: [0.16, 1, 0.3, 1],
            }}
          />
        ))}

        {/* callout on the last, most overconfident point */}
        <motion.g
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.8 }}
        >
          <text
            x={scaleX(95) - 6}
            y={scaleY(86) - 14}
            textAnchor="end"
            className="fill-ink font-mono"
            fontSize="9.5"
          >
            95% sure, right 86% of the time
          </text>
        </motion.g>
      </svg>
    </div>
  );
}
