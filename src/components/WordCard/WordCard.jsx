import { useState } from 'react'

function WordCard({ word, onNext, onPrev }) {
  const [isFlipped, setIsFlipped] = useState(false)

  const speakWord = () => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(word.english)
      utterance.lang = 'en-US'
      utterance.rate = 0.8
      speechSynthesis.speak(utterance)
    }
  }

  const handleCardClick = () => {
    setIsFlipped(!isFlipped)
    speakWord()
  }

  return (
    <div style={containerStyle}>
      <button onClick={onPrev} style={sideButtonStyle}>
        ◀️
      </button>
      
      <div style={cardWrapperStyle}>
        <div
          style={{
            ...cardStyle,
            backgroundColor: isFlipped ? '#FFE66D' : '#FFFFFF'
          }}
          onClick={handleCardClick}
        >
          <div style={emojiStyle}>{word.emoji}</div>
          <div style={textContainerStyle}>
            <h2 style={englishStyle}>{word.english}</h2>
            {isFlipped && <p style={chineseStyle}>{word.chinese}</p>}
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation()
              speakWord()
            }}
            style={speakButtonStyle}
          >
            🔊
          </button>
        </div>
        <p style={hintStyle}>💡 点击卡片查看中文和发音</p>
      </div>

      <button onClick={onNext} style={sideButtonStyle}>
        ➡️
      </button>
    </div>
  )
}

const containerStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '1.5rem',
  padding: '1rem'
}

const sideButtonStyle = {
  fontSize: '2rem',
  backgroundColor: '#FF6B6B',
  color: '#fff',
  border: 'none',
  borderRadius: '50%',
  width: '60px',
  height: '60px',
  cursor: 'pointer',
  boxShadow: '0 4px 15px rgba(255, 107, 107, 0.4)',
  transition: 'all 0.3s ease',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0
}

const cardWrapperStyle = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '1rem'
}

const cardStyle = {
  width: '320px',
  minHeight: '380px',
  borderRadius: '30px',
  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '1.5rem',
  padding: '2.5rem',
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  border: '4px solid #4ECDC4'
}

const emojiStyle = {
  fontSize: '7rem'
}

const textContainerStyle = {
  textAlign: 'center'
}

const englishStyle = {
  fontSize: '2.8rem',
  color: '#2C3E50',
  margin: '0 0 0.5rem 0',
  fontWeight: 'bold'
}

const chineseStyle = {
  fontSize: '2.3rem',
  color: '#E74C3C',
  margin: 0,
  fontWeight: 'bold'
}

const speakButtonStyle = {
  fontSize: '2.2rem',
  background: 'none',
  border: 'none',
  cursor: 'pointer',
  padding: '0.8rem',
  borderRadius: '50%',
  backgroundColor: '#4ECDC4',
  transition: 'all 0.3s ease'
}

const hintStyle = {
  color: '#7F8C8D',
  fontSize: '1rem',
  fontStyle: 'italic',
  margin: 0
}

export default WordCard
