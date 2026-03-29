export default function Results({ results, onRestart }) {
  const percentage = Math.round((results.score / results.total) * 100)

  const getEmoji = () => {
    if (percentage >= 90) return '🏆'
    if (percentage >= 70) return '🎯'
    if (percentage >= 50) return '📈'
    return '📚'
  }

  const getMessage = () => {
    if (percentage >= 90) return 'Excellent ! Tu es prêt pour ton entretien trading. Performance de top trader !'
    if (percentage >= 70) return 'Très bien ! Bonnes connaissances, quelques points à revoir.'
    if (percentage >= 50) return 'Pas mal ! Continue de réviser, tu es sur la bonne voie.'
    return 'Il y a du travail, mais chaque erreur est une leçon. Recommence pour progresser !'
  }

  return (
    <div className="results">
      <div className="results-emoji">{getEmoji()}</div>
      <h2>Quiz terminé !</h2>
      <div className="results-score">{results.score} / {results.total}</div>
      <div className="results-percentage">{percentage}% de bonnes réponses</div>
      <p className="results-message">{getMessage()}</p>

      <div className="results-details">
        <div className="results-detail-row">
          <span className="label">Bonnes réponses</span>
          <span className="value" style={{ color: '#10b981' }}>{results.score}</span>
        </div>
        <div className="results-detail-row">
          <span className="label">Mauvaises réponses</span>
          <span className="value" style={{ color: '#ef4444' }}>{results.total - results.score}</span>
        </div>
        <div className="results-detail-row">
          <span className="label">Total questions</span>
          <span className="value">{results.total}</span>
        </div>
        <div className="results-detail-row">
          <span className="label">Score</span>
          <span className="value" style={{ color: '#f59e0b' }}>{percentage}%</span>
        </div>
      </div>

      <button className="restart-btn" onClick={onRestart}>
        Nouveau Quiz
      </button>
    </div>
  )
}
