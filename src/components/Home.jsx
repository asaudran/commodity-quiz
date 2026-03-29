import { useState } from 'react'
import questions from '../data/questions'

const levels = [
  {
    id: 'junior',
    emoji: '📚',
    title: 'Junior',
    description: 'Fondamentaux : FOB, CIF, contango, LNG, benchmark...',
  },
  {
    id: 'senior',
    emoji: '📊',
    title: 'Senior',
    description: 'Stratégies : options pricing, crack spread, rolling, hedging...',
  },
  {
    id: 'trader',
    emoji: '🎯',
    title: 'Trader',
    description: 'Avancé : Greeks, straddle, gamma scalping, vol skew, SABR...',
  },
  {
    id: 'finance',
    emoji: '🏦',
    title: 'Finance (EN)',
    description: 'Back/Middle/Front Office, Call/Put exercises, PnL, MtM, FOB/CIF, Clean Spark Spread',
  },
  {
    id: 'python',
    emoji: '🐍',
    title: 'Python Basics',
    description: 'Variables, lists, dicts, loops, functions, list comprehensions, error handling...',
  },
  {
    id: 'coding',
    emoji: '💻',
    title: 'Python Coding',
    description: '10 coding exercises: MtM, Monte Carlo, vectors, try/except, spark spread, moving averages...',
    isCoding: true,
  },
]

const countOptions = [5, 10, 20, 'all']

export default function Home({ onStart }) {
  const [selectedLevel, setSelectedLevel] = useState(null)
  const [selectedCount, setSelectedCount] = useState(10)

  const getQuestionCount = (level) => {
    return questions.filter(q => q.level === level).length
  }

  const handleStart = () => {
    if (!selectedLevel) return
    const available = questions.filter(q => q.level === selectedLevel)
    const count = selectedCount === 'all' ? available.length : Math.min(selectedCount, available.length)
    onStart({ level: selectedLevel, count })
  }

  return (
    <div className="home">
      <div className="home-title">
        <h2>Prépare ton entretien en Trading de Commodités</h2>
        <p>Gas, Oil, Power, Finance, Python QCM & Python Coding — 6 modules</p>
      </div>

      <div className="level-cards">
        {levels.map(level => (
          <div
            key={level.id}
            className={`level-card ${selectedLevel === level.id ? 'selected' : ''}`}
            onClick={() => setSelectedLevel(level.id)}
          >
            <div className="level-emoji">{level.emoji}</div>
            <h3>{level.title}</h3>
            <p>{level.description}</p>
            <div className="question-count">
              {level.isCoding ? '10 exercises' : `${getQuestionCount(level.id)} questions`}
            </div>
          </div>
        ))}
      </div>

      {selectedLevel && selectedLevel !== 'coding' && (
        <div className="count-selector">
          <h3>Nombre de questions</h3>
          <div className="count-options">
            {countOptions.map(count => (
              <button
                key={count}
                className={`count-btn ${selectedCount === count ? 'selected' : ''}`}
                onClick={() => setSelectedCount(count)}
              >
                {count === 'all' ? 'Toutes' : count}
              </button>
            ))}
          </div>
        </div>
      )}

      <button
        className="start-btn"
        disabled={!selectedLevel}
        onClick={handleStart}
      >
        {!selectedLevel
          ? 'Choisis un niveau pour commencer'
          : selectedLevel === 'coding'
            ? 'Lancer les Exercices Python'
            : `Lancer le Quiz ${selectedLevel.charAt(0).toUpperCase() + selectedLevel.slice(1)}`}
      </button>
    </div>
  )
}
