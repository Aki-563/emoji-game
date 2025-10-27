import './index.css'

const EmojiCard = props => {
  const {item, clicked} = props
  const {emojiName, emojiUrl, id} = item
  const handleClick = () => {
    clicked(id)
  }
  return (
    <button className="emojiContainer" onClick={handleClick}>
      <img src={emojiUrl} alt={emojiName} className="img" />
    </button>
  )
}
export default EmojiCard
