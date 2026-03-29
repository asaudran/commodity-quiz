import { useState, useMemo } from 'react'
import questions from '../data/questions'
import PayoffChart from './PayoffChart'

function shuffleArray(arr) {
  const shuffled = [...arr]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

export default function Quiz({ config, onFinish, onQuit }) {
  const quizQuestions = useMemo(() => {
    const filtered = questions.filter(q => q.level === config.level)
    const shuffled = shuffleArray(filtered)
    return shuffled.slice(0, config.count)
  }, [config])

  const [currentIndex, setCurrentIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [showExplanation, setShowExplanation] = useState(false)

  const current = quizQuestions[currentIndex]
  const isLast = currentIndex === quizQuestions.length - 1
  const progress = ((currentIndex + (showExplanation ? 1 : 0)) / quizQuestions.length) * 100

  const handleAnswer = (choiceIndex) => {
    if (selectedAnswer !== null) return
    setSelectedAnswer(choiceIndex)
    setShowExplanation(true)
    if (choiceIndex === current.correct) {
      setScore(s => s + 1)
    }
  }

  const handleNext = () => {
    if (isLast) {
      const finalScore = selectedAnswer === current.correct ? score : score
      onFinish({ score: finalScore, total: quizQuestions.length })
    } else {
      setCurrentIndex(i => i + 1)
      setSelectedAnswer(null)
      setShowExplanation(false)
    }
  }

  const getChoiceClass = (index) => {
    if (selectedAnswer === null) return ''
    if (index === current.correct) return 'correct'
    if (index === selectedAnswer && selectedAnswer !== current.correct) return 'incorrect'
    return 'dimmed'
  }

  const letters = ['A', 'B', 'C', 'D']

  return (
    <div className="quiz">
      <div className="quiz-header">
        <div className="quiz-progress">
          <div className="progress-text">
            <span>Question {currentIndex + 1} / {quizQuestions.length}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>
        <div className="quiz-score">
          <div className="score-badge">
            Score : <span className="score-value">{score}</span> / {currentIndex + (showExplanation ? 1 : 0)}
          </div>
          <button className="quit-btn" onClick={onQuit}>Quitter</button>
        </div>
      </div>

      <div className="question-card">
        <div className="question-meta">
          <span className="badge badge-level">{config.level}</span>
          <span className="badge badge-category">{current.category}</span>
        </div>

        <p className="question-text">{current.question}</p>

        <div className="choices">
          {current.choices.map((choice, idx) => (
            <button
              key={idx}
              className={`choice-btn ${getChoiceClass(idx)}`}
              onClick={() => handleAnswer(idx)}
              disabled={selectedAnswer !== null}
            >
              <span className="choice-letter">{letters[idx]}</span>
              <span>{choice}</span>
            </button>
          ))}
        </div>

        {showExplanation && (
          <>
            <div className="explanation">
              <h4>
                {selectedAnswer === current.correct
                  ? (config.level === 'finance' || config.level === 'python' ? '✓ Correct!' : '✓ Bonne réponse !')
                  : (config.level === 'finance' || config.level === 'python' ? '✗ Wrong answer' : '✗ Mauvaise réponse')}
              </h4>
              <p>{current.explanation}</p>
            </div>

            {current.hasPayoff && (
              <PayoffChart type={current.payoffType} />
            )}

            <button className="next-btn" onClick={handleNext}>
              {isLast ? 'Voir les résultats' : 'Question suivante →'}
            </button>
          </>
        )}
      </div>
    </div>
  )
}
