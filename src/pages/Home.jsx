import { useState } from 'react'
import { categories, wordsData } from '../data/words'
import WordCard from '../components/WordCard/WordCard'

function Home() {
  const [flashcardCategory, setFlashcardCategory] = useState('animals')
  const [gameCategory, setGameCategory] = useState('animals')
  const [currentWordIndex, setCurrentWordIndex] = useState(0)

  const flashcardWords = wordsData.filter(w => w.category === flashcardCategory)
  const currentWord = flashcardWords[currentWordIndex]

  const handleNextCard = () => {
    setCurrentWordIndex((prev) => (prev + 1) % flashcardWords.length)
  }

  const handlePrevCard = () => {
    setCurrentWordIndex((prev) => (prev - 1 + flashcardWords.length) % flashcardWords.length)
  }

  const filteredWords = wordsData.filter(w => w.category === gameCategory)

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>欢迎来到英语学习乐园! 🎉</h1>
      <p style={subtitleStyle}>选择分类开始学习吧!</p>

      {/* 单词卡片模块 */}
      <div style={sectionStyle}>
        <h2 style={sectionTitleStyle}>📚 单词卡片</h2>
        <div style={categoryContainerStyle}>
          {categories.slice(1).map(cat => (
            <button
              key={cat.id}
              onClick={() => {
                setFlashcardCategory(cat.id)
                setCurrentWordIndex(0)
              }}
              style={{
                ...categoryButtonStyle,
                ...(flashcardCategory === cat.id ? categoryButtonActiveStyle : {})
              }}
            >
              {cat.emoji} {cat.name}
            </button>
          ))}
        </div>
        {flashcardWords.length > 0 && (
          <div style={flashcardWrapperStyle}>
            <WordCard
              word={currentWord}
              onNext={handleNextCard}
              onPrev={handlePrevCard}
            />
          </div>
        )}
      </div>

      {/* 互动游戏模块 */}
      <div style={sectionStyle}>
        <h2 style={sectionTitleStyle}>🎮 互动游戏</h2>
        <div style={categoryContainerStyle}>
          {categories.slice(1).map(cat => (
            <button
              key={cat.id}
              onClick={() => setGameCategory(cat.id)}
              style={{
                ...categoryButtonStyle,
                ...(gameCategory === cat.id ? categoryButtonActiveStyle : {})
              }}
            >
              {cat.emoji} {cat.name}
            </button>
          ))}
        </div>
        <div style={gamePreviewStyle}>
          <div style={gameInfoCardStyle}>
            <div style={gameEmojiStyle}>
              {categories.find(c => c.id === gameCategory)?.emoji}
            </div>
            <h3 style={gameTitleStyle}>
              {categories.find(c => c.id === gameCategory)?.name}配对游戏
            </h3>
            <p style={gameDescStyle}>
              共 {filteredWords.length} 个单词，60秒限时挑战！
            </p>
            <div style={gameTagsStyle}>
              <span style={gameTagStyle}>🎯 配对</span>
              <span style={gameTagStyle}>⏱️ 60秒</span>
              <span style={gameTagStyle}>⭐ {filteredWords.length}题</span>
            </div>
          </div>
          <Link to={`/games?category=${gameCategory}`} style={playButtonStyle}>
            开始游戏 ▶️
          </Link>
        </div>
      </div>

      <div style={tipsContainerStyle}>
        <h3 style={tipsTitleStyle}>💡 学习小贴士</h3>
        <ul style={tipsListStyle}>
          <li style={tipsItemStyle}>每天学习10分钟,坚持最重要!</li>
          <li style={tipsItemStyle}>跟着发音练习,大声读出来!</li>
          <li style={tipsItemStyle}>多复习,巩固学过的单词!</li>
        </ul>
      </div>
    </div>
  )
}

const Link = ({ to, children, style }) => {
  const handleClick = (e) => {
    e.preventDefault()
    window.location.href = to
  }
  return (
    <a href={to} onClick={handleClick} style={style}>
      {children}
    </a>
  )
}

const containerStyle = {
  minHeight: '100vh',
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  padding: '2rem'
}

const titleStyle = {
  color: '#fff',
  textAlign: 'center',
  fontSize: '2.5rem',
  marginBottom: '0.5rem',
  textShadow: '2px 2px 4px rgba(0, 0, 0, 0.2)',
  fontWeight: 'bold',
  marginTop: 0
}

const subtitleStyle = {
  color: '#fff',
  textAlign: 'center',
  fontSize: '1.3rem',
  marginBottom: '2rem',
  opacity: 0.95
}

const sectionStyle = {
  backgroundColor: 'rgba(255, 255, 255, 0.95)',
  borderRadius: '25px',
  padding: '2rem',
  marginBottom: '2rem',
  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.15)',
  maxWidth: '1000px',
  margin: '0 auto 2rem'
}

const sectionTitleStyle = {
  color: '#2C3E50',
  fontSize: '1.8rem',
  marginBottom: '1.5rem',
  marginTop: 0,
  textAlign: 'center'
}

const categoryContainerStyle = {
  display: 'flex',
  justifyContent: 'center',
  gap: '1rem',
  marginBottom: '2rem',
  flexWrap: 'wrap'
}

const categoryButtonStyle = {
  padding: '0.7rem 1.3rem',
  fontSize: '1rem',
  borderRadius: '50px',
  border: 'none',
  backgroundColor: '#F0F0F0',
  color: '#2C3E50',
  cursor: 'pointer',
  fontWeight: 'bold',
  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
  transition: 'all 0.3s ease'
}

const categoryButtonActiveStyle = {
  backgroundColor: '#FFE66D',
  transform: 'scale(1.05)',
  boxShadow: '0 4px 15px rgba(255, 230, 109, 0.5)'
}

const flashcardWrapperStyle = {
  display: 'flex',
  justifyContent: 'center'
}

const gamePreviewStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '3rem',
  flexWrap: 'wrap'
}

const gameInfoCardStyle = {
  textAlign: 'center',
  padding: '1.5rem'
}

const gameEmojiStyle = {
  fontSize: '4rem',
  marginBottom: '0.5rem'
}

const gameTitleStyle = {
  color: '#2C3E50',
  fontSize: '1.5rem',
  marginBottom: '0.5rem',
  margin: 0
}

const gameDescStyle = {
  color: '#7F8C8D',
  fontSize: '1rem',
  marginBottom: '1rem'
}

const gameTagsStyle = {
  display: 'flex',
  gap: '0.5rem',
  justifyContent: 'center',
  flexWrap: 'wrap'
}

const gameTagStyle = {
  backgroundColor: '#4ECDC4',
  color: '#fff',
  padding: '0.4rem 0.8rem',
  borderRadius: '15px',
  fontSize: '0.85rem',
  fontWeight: 'bold'
}

const playButtonStyle = {
  display: 'inline-block',
  padding: '1rem 2.5rem',
  fontSize: '1.3rem',
  backgroundColor: '#FF6B6B',
  color: '#fff',
  textDecoration: 'none',
  borderRadius: '50px',
  fontWeight: 'bold',
  boxShadow: '0 4px 15px rgba(255, 107, 107, 0.4)',
  transition: 'all 0.3s ease'
}

const tipsContainerStyle = {
  maxWidth: '700px',
  margin: '0 auto',
  backgroundColor: 'rgba(255, 255, 255, 0.95)',
  borderRadius: '20px',
  padding: '2rem',
  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.15)'
}

const tipsTitleStyle = {
  color: '#FF6B6B',
  fontSize: '1.5rem',
  marginBottom: '1rem',
  marginTop: 0,
  textAlign: 'center'
}

const tipsListStyle = {
  listStyle: 'none',
  padding: 0,
  margin: 0
}

const tipsItemStyle = {
  color: '#2C3E50',
  fontSize: '1.1rem',
  marginBottom: '0.8rem',
  padding: '0.5rem',
  backgroundColor: '#F7F9FC',
  borderRadius: '10px'
}

export default Home
