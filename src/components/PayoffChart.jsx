import { useState, useMemo } from 'react'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ReferenceLine, ResponsiveContainer
} from 'recharts'

const CONFIGS = {
  call: { label: 'Call Option', defaultStrike: 50, defaultPremium: 5 },
  put: { label: 'Put Option', defaultStrike: 50, defaultPremium: 5 },
  straddle: { label: 'Straddle (Long Call + Long Put)', defaultStrike: 50, defaultPremium: 8 },
  strangle: { label: 'Strangle', defaultStrike: 50, defaultPremium: 6 },
  collar: { label: 'Collar (Long Put + Short Call)', defaultStrike: 50, defaultPremium: 2 },
  bullSpread: { label: 'Bull Call Spread', defaultStrike: 45, defaultPremium: 5 },
}

function generateData(type, strike, premium) {
  const points = []
  const range = 40
  const step = 1

  for (let s = strike - range; s <= strike + range; s += step) {
    let netPnL = 0
    let intrinsic = 0
    let timeValue = 0

    switch (type) {
      case 'call':
        intrinsic = Math.max(0, s - strike)
        netPnL = intrinsic - premium
        timeValue = premium - Math.max(0, intrinsic - netPnL - premium)
        timeValue = Math.max(0, premium - intrinsic)
        break
      case 'put':
        intrinsic = Math.max(0, strike - s)
        netPnL = intrinsic - premium
        timeValue = Math.max(0, premium - intrinsic)
        break
      case 'straddle': {
        const callIntrinsic = Math.max(0, s - strike)
        const putIntrinsic = Math.max(0, strike - s)
        intrinsic = callIntrinsic + putIntrinsic
        netPnL = intrinsic - premium
        timeValue = Math.max(0, premium - intrinsic)
        break
      }
      case 'strangle': {
        const strikeLow = strike - 5
        const strikeHigh = strike + 5
        const callI = Math.max(0, s - strikeHigh)
        const putI = Math.max(0, strikeLow - s)
        intrinsic = callI + putI
        netPnL = intrinsic - premium
        timeValue = Math.max(0, premium - intrinsic)
        break
      }
      case 'collar': {
        const putStrike = strike - 5
        const callStrike = strike + 5
        const putPayoff = Math.max(0, putStrike - s)
        const callPayoff = -Math.max(0, s - callStrike)
        intrinsic = putPayoff + callPayoff
        netPnL = intrinsic - premium
        timeValue = Math.max(0, premium - Math.abs(intrinsic))
        break
      }
      case 'bullSpread': {
        const strikeHigh = strike + 10
        const longCall = Math.max(0, s - strike)
        const shortCall = -Math.max(0, s - strikeHigh)
        intrinsic = longCall + shortCall
        netPnL = intrinsic - premium
        timeValue = Math.max(0, premium - intrinsic)
        break
      }
      default:
        break
    }

    points.push({
      price: s,
      'Net P&L': Math.round(netPnL * 100) / 100,
      'Valeur Intrinsèque': Math.round(intrinsic * 100) / 100,
      'Valeur Temps': Math.round(timeValue * 100) / 100,
    })
  }

  return points
}

export default function PayoffChart({ type }) {
  const cfg = CONFIGS[type] || CONFIGS.call
  const [strike, setStrike] = useState(cfg.defaultStrike)
  const [premium, setPremium] = useState(cfg.defaultPremium)

  const data = useMemo(() => generateData(type, strike, premium), [type, strike, premium])

  return (
    <div className="payoff-section">
      <h4>Courbe de Payoff — {cfg.label}</h4>

      <div className="payoff-sliders">
        <div className="slider-group">
          <label>Strike Price</label>
          <input
            type="range"
            min={20}
            max={80}
            value={strike}
            onChange={e => setStrike(Number(e.target.value))}
          />
          <div className="slider-value">${strike}</div>
        </div>
        <div className="slider-group">
          <label>Premium</label>
          <input
            type="range"
            min={1}
            max={15}
            value={premium}
            onChange={e => setPremium(Number(e.target.value))}
          />
          <div className="slider-value">${premium}</div>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis
            dataKey="price"
            stroke="#64748b"
            tick={{ fontSize: 12 }}
            label={{ value: 'Prix du sous-jacent ($)', position: 'bottom', offset: -5, fill: '#94a3b8', fontSize: 12 }}
          />
          <YAxis
            stroke="#64748b"
            tick={{ fontSize: 12 }}
            label={{ value: 'P&L ($)', angle: -90, position: 'insideLeft', fill: '#94a3b8', fontSize: 12 }}
          />
          <Tooltip
            contentStyle={{
              background: '#1e293b',
              border: '1px solid #334155',
              borderRadius: '8px',
              color: '#e2e8f0',
              fontSize: '12px'
            }}
          />
          <ReferenceLine y={0} stroke="#475569" strokeWidth={2} />
          <ReferenceLine x={strike} stroke="#f59e0b" strokeDasharray="5 5" strokeWidth={1} />
          <Line
            type="monotone"
            dataKey="Net P&L"
            stroke="#f59e0b"
            strokeWidth={2.5}
            dot={false}
            activeDot={{ r: 4 }}
          />
          <Line
            type="monotone"
            dataKey="Valeur Intrinsèque"
            stroke="#10b981"
            strokeWidth={2}
            dot={false}
            strokeDasharray="5 5"
            activeDot={{ r: 4 }}
          />
          <Line
            type="monotone"
            dataKey="Valeur Temps"
            stroke="#818cf8"
            strokeWidth={2}
            dot={false}
            strokeDasharray="3 3"
            activeDot={{ r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>

      <div className="payoff-legend">
        <div className="legend-item">
          <div className="legend-dot" style={{ background: '#f59e0b' }} />
          <span>Net P&L</span>
        </div>
        <div className="legend-item">
          <div className="legend-dot" style={{ background: '#10b981' }} />
          <span>Valeur Intrinsèque</span>
        </div>
        <div className="legend-item">
          <div className="legend-dot" style={{ background: '#818cf8' }} />
          <span>Valeur Temps</span>
        </div>
      </div>
    </div>
  )
}
