import './index.css'
const NavBar = props => {
  const {navItems} = props
  const {score, topScore} = navItems
  return (
    <div className="nav">
      <div className="logo">
        <img
          src="https://assets.ccbp.in/frontend/react-js/game-logo-img.png"
          alt="emoji logo"
        />
        <h1>Emoji Game</h1>
      </div>
      <div className="scores">
        <p className="scoreText">Score: {score}</p>
        <p className="top">Top Score: {topScore}</p>
      </div>
    </div>
  )
}
export default NavBar
