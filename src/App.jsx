import { useState } from 'react'
import Home from './components/Home'
import Quiz from './components/Quiz'
import Results from './components/Results'
import History from './components/History'
import CodingExercises from './components/CodingExercises'
import './App.css'

function App() {
  const [screen, setScreen] = useState('home')
  const [quizConfig, setQuizConfig] = useState(null)
  const [quizResults, setQuizResults] = useState(null)

  const startQuiz = (config) => {
    if (config.level === 'coding') {
      setScreen('coding')
      return
    }
    setQuizConfig(config)
    setScreen('quiz')
  }

  const finishQuiz = (results) => {
    const history = JSON.parse(localStorage.getItem('quizHistory') || '[]')
    const entry = {
      date: new Date().toISOString(),
      level: quizConfig.level,
      score: results.score,
      total: results.total,
      percentage: Math.round((results.score / results.total) * 100)
    }
    history.push(entry)
    localStorage.setItem('quizHistory', JSON.stringify(history))

    setQuizResults(results)
    setScreen('results')
  }

  const goHome = () => {
    setScreen('home')
    setQuizConfig(null)
    setQuizResults(null)
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1 onClick={goHome} style={{ cursor: 'pointer' }}>
          <span className="logo-icon">⚡</span> Commodity Trading Quiz
        </h1>
        <nav>
          <button
            className={`nav-btn ${screen === 'home' ? 'active' : ''}`}
            onClick={goHome}
          >
            Quiz
          </button>
          <button
            className={`nav-btn ${screen === 'history' ? 'active' : ''}`}
            onClick={() => setScreen('history')}
          >
            Historique
          </button>
        </nav>
      </header>

      <main className="app-main">
        {screen === 'home' && <Home onStart={startQuiz} />}
        {screen === 'quiz' && <Quiz config={quizConfig} onFinish={finishQuiz} onQuit={goHome} />}
        {screen === 'results' && <Results results={quizResults} onRestart={goHome} />}
        {screen === 'history' && <History />}
        {screen === 'coding' && <CodingExercises onQuit={goHome} />}
      </main>
    </div>
  )
}

export default App
