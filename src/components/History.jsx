import { useState, useEffect } from 'react'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Area, AreaChart
} from 'recharts'

export default function History() {
  const [history, setHistory] = useState([])

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('quizHistory') || '[]')
    setHistory(stored)
  }, [])

  const clearHistory = () => {
    if (window.confirm('Effacer tout l\'historique ?')) {
      localStorage.removeItem('quizHistory')
      setHistory([])
    }
  }

  const chartData = history.map((entry, idx) => ({
    session: `#${idx + 1}`,
    score: entry.percentage,
    level: entry.level
  }))

  const formatDate = (iso) => {
    const d = new Date(iso)
    return d.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const levelLabel = (level) => {
    const map = { junior: '📚 Junior', senior: '📊 Senior', trader: '🎯 Trader' }
    return map[level] || level
  }

  if (history.length === 0) {
    return (
      <div className="history">
        <h2>Historique des scores</h2>
        <div className="empty-state">
          <div className="empty-icon">📊</div>
          <p>Aucun quiz terminé pour le moment.</p>
          <p>Lance un quiz pour voir tes scores ici !</p>
        </div>
      </div>
    )
  }

  return (
    <div className="history">
      <h2>Historique des scores</h2>

      <div className="history-chart">
        <h3>Courbe de progression</h3>
        <ResponsiveContainer width="100%" height={250}>
          <AreaChart data={chartData} margin={{ top: 5, right: 20, bottom: 5, left: 10 }}>
            <defs>
              <linearGradient id="scoreGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="session" stroke="#64748b" tick={{ fontSize: 12 }} />
            <YAxis domain={[0, 100]} stroke="#64748b" tick={{ fontSize: 12 }} unit="%" />
            <Tooltip
              contentStyle={{
                background: '#1e293b',
                border: '1px solid #334155',
                borderRadius: '8px',
                color: '#e2e8f0',
                fontSize: '12px'
              }}
              formatter={(value) => [`${value}%`, 'Score']}
            />
            <Area
              type="monotone"
              dataKey="score"
              stroke="#f59e0b"
              strokeWidth={2.5}
              fill="url(#scoreGradient)"
              dot={{ r: 4, fill: '#f59e0b' }}
              activeDot={{ r: 6 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="history-table">
        <h3>Détail des sessions</h3>
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Date</th>
              <th>Niveau</th>
              <th>Score</th>
              <th>%</th>
            </tr>
          </thead>
          <tbody>
            {[...history].reverse().map((entry, idx) => (
              <tr key={idx}>
                <td>{history.length - idx}</td>
                <td>{formatDate(entry.date)}</td>
                <td>{levelLabel(entry.level)}</td>
                <td>{entry.score} / {entry.total}</td>
                <td style={{
                  color: entry.percentage >= 70 ? '#10b981' : entry.percentage >= 50 ? '#f59e0b' : '#ef4444',
                  fontWeight: 600
                }}>
                  {entry.percentage}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button className="clear-history-btn" onClick={clearHistory}>
        Effacer l'historique
      </button>
    </div>
  )
}
