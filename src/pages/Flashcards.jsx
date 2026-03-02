import { useState } from 'react'
import { Link } from 'react-router-dom'
import { categories, wordsData } from '../data/words'
import WordCard from '../components/WordCard/WordCard'

function Flashcards() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [currentIndex, setCurrentIndex] = useState(0)

  const filteredWords = selectedCategory === 'all' 
    ? wordsData 
    : wordsData.filter(word => word.category === selectedCategory)

  const currentWord = filteredWords[currentIndex]

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % filteredWords.length)
  }

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + filteredWords.length) % filteredWords.length)
  }

  return (
    <div style={containerStyle}>
      <div style={contentWrapperStyle}>
        <div style={backButtonContainer}>
          <Link to="/" style={backButtonStyle}>
            ⬅️ 返回首页
          </Link>
        </div>

        <h1 style={titleStyle}>📚 单词卡片</h1>
        <p style={subtitleStyle}>选择分类,开始学习!</p>

        <div style={categoryContainerStyle}>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => {
                setSelectedCategory(cat.id)
                setCurrentIndex(0)
              }}
              style={{
                ...categoryButtonStyle,
                ...(selectedCategory === cat.id ? categoryButtonActiveStyle : {})
              }}
            >
              {cat.emoji} {cat.name}
            </button>
          ))}
        </div>

        {filteredWords.length > 0 && (
          <>
            <div style={progressStyle}>
              <span style={progressTextStyle}>
                {currentIndex + 1} / {filteredWords.length}
              </span>
            </div>

            <WordCard
              word={currentWord}
              onNext={handleNext}
              onPrev={handlePrev}
            />
          </>
        )}

        {filteredWords.length === 0 && (
          <div style={emptyStateStyle}>
            <div style={emptyEmojiStyle}>📭</div>
            <p style={emptyTextStyle}>这个分类还没有单词哦!</p>
          </div>
        )}
      </div>
    </div>
  )
}

const containerStyle = {
  minHeight: '100vh',
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  padding: '2rem'
}

const contentWrapperStyle = {
  maxWidth: '1200px',
  margin: '0 auto'
}

const backButtonContainer = {
  marginBottom: '2rem'
}

const backButtonStyle = {
  display: 'inline-block',
  padding: '0.8rem 1.5rem',
  backgroundColor: 'rgba(255, 255, 255, 0.9)',
  color: '#667eea',
  textDecoration: 'none',
  borderRadius: '50px',
  fontSize: '1.1rem',
  fontWeight: 'bold',
  boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)',
  transition: 'all 0.3s ease'
}

const titleStyle = {
  color: '#fff',
  textAlign: 'center',
  fontSize: '2.5rem',
  marginBottom: '1rem',
  textShadow: '2px 2px 4px rgba(0, 0, 0, 0.2)',
  margin: 0
}

const subtitleStyle = {
  color: '#fff',
  textAlign: 'center',
  fontSize: '1.3rem',
  marginBottom: '2.5rem',
  opacity: 0.95
}

const categoryContainerStyle = {
  display: 'flex',
  justifyContent: 'center',
  gap: '1rem',
  marginBottom: '2rem',
  flexWrap: 'wrap'
}

const categoryButtonStyle = {
  padding: '0.8rem 1.5rem',
  fontSize: '1.1rem',
  borderRadius: '50px',
  border: 'none',
  backgroundColor: 'rgba(255, 255, 255, 0.9)',
  color: '#2C3E50',
  cursor: 'pointer',
  fontWeight: 'bold',
  boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)',
  transition: 'all 0.3s ease'
}

const categoryButtonActiveStyle = {
  backgroundColor: '#FFE66D',
  transform: 'scale(1.05)',
  boxShadow: '0 6px 20px rgba(255, 230, 109, 0.5)'
}

const progressStyle = {
  textAlign: 'center',
  marginBottom: '2rem'
}

const progressTextStyle = {
  color: '#fff',
  fontSize: '1.2rem',
  backgroundColor: 'rgba(255, 255, 255, 0.2)',
  padding: '0.5rem 1.5rem',
  borderRadius: '50px',
  fontWeight: 'bold'
}

const emptyStateStyle = {
  textAlign: 'center',
  padding: '3rem',
  backgroundColor: 'rgba(255, 255, 255, 0.95)',
  borderRadius: '20px',
  maxWidth: '500px',
  margin: '0 auto'
}

const emptyEmojiStyle = {
  fontSize: '6rem',
  marginBottom: '1rem'
}

const emptyTextStyle = {
  color: '#7F8C8D',
  fontSize: '1.3rem'
}

export default Flashcards