import './index.css'

const WinOrLoseCard = props => {
  const {bestScore, resetGame} = props
  const {score, result} = bestScore

  const resetHandler = () => {
    resetGame()
  }

  return (
    <div className="winCard">
      <div className="winDetails">
        <h1 className="head">You {result}</h1>

        {result === 'Won' ? (
          <>
            <p className="bestScore">Best Score</p>
            <p className="score">12/12</p>
          </>
        ) : (
          <>
            <p className="bestScore">Score</p>
            <p className="score">{score}/12</p>
          </>
        )}

        <button className="button" onClick={resetHandler}>
          Play Again
        </button>
      </div>

      <div className="photo">
        <img
          src={
            result === 'Won'
              ? 'https://assets.ccbp.in/frontend/react-js/won-game-img.png'
              : 'https://assets.ccbp.in/frontend/react-js/lose-game-img.png'
          }
          alt="win or lose"
        />
      </div>
    </div>
  )
}

export default WinOrLoseCard
