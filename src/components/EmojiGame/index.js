import {Component} from 'react'
import './index.css'
import EmojiCard from '../EmojiCard'
import NavBar from '../NavBar'
import WinOrLoseCard from '../WinOrLoseCard'

class EmojiGame extends Component {
  state = {
    score: 0,
    topScore: 0,
    result: 'Lose',
    emojiClickedListId: [],
    lost: false,
    shuffledList: this.props.emojisList,
    isMobile: false,
  }
  componentDidMount() {
    const isMobileDevice = /Mobi|Android/i.test(navigator.userAgent)
    this.setState({isMobile: isMobileDevice})
  }

  shuffledEmojisList = () => {
    const {emojisList} = this.props
    return emojisList.sort(() => Math.random() - 0.5)
  }

  clicked = id => {
    this.setState(prev => {
      if (prev.emojiClickedListId.includes(id)) {
        const newTopScore =
          prev.topScore > prev.score ? prev.topScore : prev.score
        return {
          lost: true,
          result: 'Lose',
          topScore: newTopScore,
        }
      }
      if (prev.emojiClickedListId.length === 11) {
        const newTopScore = prev.topScore > 12 ? prev.topScore : 12
        return {
          lost: true,
          result: 'Won',
          topScore: newTopScore,
          score: 12,
        }
      }
      return {
        emojiClickedListId: [...prev.emojiClickedListId, id],
        score: prev.score + 1,
        shuffledList: this.shuffledEmojisList(),
      }
    })
  }

  resetGame = () => {
    this.setState({
      lost: false,
      score: 0,
      result: 'Lose',
      emojiClickedListId: [],
      shuffledList: this.shuffledEmojisList(),
    })
  }

  render() {
    const {emojisList} = this.props
    const {lost, shuffledList, isMobile} = this.state
    if (isMobile) {
      return (
        <div className="mobile-block">
          <h1>Please play from a laptop or desktop 💻</h1>
        </div>
      )
    }
    return (
      <div className="mainContainer">
        <NavBar navItems={this.state} />
        {lost ? (
          <div className="WinOrLoseCardContainer">
            <WinOrLoseCard bestScore={this.state} resetGame={this.resetGame} />
          </div>
        ) : (
          <div className="emojeesContainer">
            <ul className="emojees">
              {shuffledList.map(item => (
                <li key={item.id} className="listItem">
                  <EmojiCard item={item} clicked={this.clicked} />
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    )
  }
}
export default EmojiGame
