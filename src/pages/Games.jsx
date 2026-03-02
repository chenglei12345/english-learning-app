import { useState } from 'react'
import { Link } from 'react-router-dom'
import { categories } from '../data/words'
import GameBoard from '../components/GameBoard/GameBoard'

function Games() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [gameStarted, setGameStarted] = useState(false)
  const [finalScore, setFinalScore] = useState(0)
  const [showResults, setShowResults] = useState(false)

  const handleGameOver = (score) => {
    setFinalScore(score)
    setShowResults(true)
    setGameStarted(false)
  }

  const startGame = (category) => {
    setSelectedCategory(category)
    setGameStarted(true)
    setShowResults(false)
    setFinalScore(0)
  }

  if (gameStarted && !showResults) {
    return (
      <div style={containerStyle}>
        <div style={backButtonContainer}>
          <button
            onClick={() => setGameStarted(false)}
            style={backButtonStyle}
          >
            ⬅️ 返回游戏选择
          </button>
        </div>
        <GameBoard
          onGameOver={handleGameOver}
          category={selectedCategory}
        />
      </div>
    )
  }

  return (
    <div style={containerStyle}>
      <div style={contentWrapperStyle}>
        {!showResults ? (
          <>
            <div style={backButtonContainer}>
              <Link to="/" style={backButtonStyle}>
                ⬅️ 返回首页
              </Link>
            </div>

            <h1 style={titleStyle}>🎮 互动游戏</h1>
            <p style={subtitleStyle}>选择一个分类开始游戏!</p>

            <div style={gamesContainer}>
              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => startGame(cat.id)}
                  style={{
                    ...gameCardStyle,
                    backgroundColor: getCategoryColor(cat.id)
                  }}
                >
                  <div style={gameEmojiStyle}>{cat.emoji}</div>
                  <h2 style={gameTitleStyle}>{cat.name}</h2>
                  <p style={gameDescStyle}>
                    {cat.id === 'all' ? '全部单词' : `学习${cat.name}类单词`}
                  </p>
                  <div style={gamePreviewStyle}>
                    <span style={gameTagStyle}>🎯 配对</span>
                    <span style={gameTagStyle}>⏱️ 60秒</span>
                  </div>
                </button>
              ))}
            </div>

            <div style={instructionsStyle}>
              <h3 style={instructionsTitleStyle}>📖 游戏规则</h3>
              <ul style={instructionsListStyle}>
                <li style={instructionItemStyle}>
                  🎯 根据英文单词选择正确的 emoji
                </li>
                <li style={instructionItemStyle}>
                  ⏱️ 限时 60 秒完成所有题目
                </li>
                <li style={instructionItemStyle}>
                  ⭐ 答对一题得 1 分
                </li>
                <li style={instructionItemStyle}>
                  🎉 完成后查看你的成绩!
                </li>
              </ul>
            </div>
          </>
        ) : (
          <div style={resultsContainerStyle}>
            <div style={resultsCardStyle}>
              <div style={resultsEmojiStyle}>
                {finalScore >= 5 ? '🎉' : finalScore >= 3 ? '👏' : '💪'}
              </div>
              <h2 style={resultsTitleStyle}>游戏结束!</h2>
              <div style={scoreDisplayStyle}>
                <span style={scoreLabelStyle}>你的得分:</span>
                <span style={scoreValueStyle}>{finalScore}</span>
              </div>
              <p style={scoreCommentStyle}>
                {finalScore >= 8 && '太棒了!你是个小天才! 🌟🌟🌟'}
                {finalScore >= 5 && finalScore < 8 && '做得很好!继续保持! 👏👏'}
                {finalScore >= 3 && finalScore < 5 && '不错的表现!再接再厉! 💪'}
                {finalScore < 3 && '不要灰心,再试一次! 你可以的! 🤗'}
              </p>
              <div style={resultsButtonStyle}>
                <button
                  onClick={() => setGameStarted(true)}
                  style={retryButtonStyle}
                >
                  再玩一次
                </button>
                <Link to="/" style={homeButtonStyle}>
                  返回首页
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

const getCategoryColor = (categoryId) => {
  const colors = {
    all: '#667eea',
    animals: '#FF6B6B',
    fruits: '#4ECDC4',
    colors: '#FFE66D',
    numbers: '#95A5A6'
  }
  return colors[categoryId] || '#667eea'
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
  border: 'none',
  cursor: 'pointer',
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
  marginBottom: '3rem',
  opacity: 0.95
}

const gamesContainer = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
  gap: '1.5rem',
  marginBottom: '3rem'
}

const gameCardStyle = {
  padding: '2rem',
  borderRadius: '25px',
  textAlign: 'center',
  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
  transition: 'all 0.3s ease',
  cursor: 'pointer',
  border: '4px solid rgba(255, 255, 255, 0.3)'
}

const gameEmojiStyle = {
  fontSize: '5rem',
  marginBottom: '1rem',
  filter: 'drop-shadow(2px 2px 4px rgba(0, 0, 0, 0.2))'
}

const gameTitleStyle = {
  color: '#fff',
  fontSize: '2rem',
  marginBottom: '0.5rem',
  margin: 0,
  textShadow: '2px 2px 4px rgba(0, 0, 0, 0.2)'
}

const gameDescStyle = {
  color: 'rgba(255, 255, 255, 0.9)',
  fontSize: '1rem',
  marginBottom: '1.5rem'
}

const gamePreviewStyle = {
  display: 'flex',
  gap: '0.5rem',
  justifyContent: 'center',
  flexWrap: 'wrap'
}

const gameTagStyle = {
  backgroundColor: 'rgba(255, 255, 255, 0.2)',
  color: '#fff',
  padding: '0.4rem 1rem',
  borderRadius: '20px',
  fontSize: '0.9rem',
  fontWeight: 'bold'
}

const instructionsStyle = {
  backgroundColor: 'rgba(255, 255, 255, 0.95)',
  borderRadius: '20px',
  padding: '2rem',
  maxWidth: '700px',
  margin: '0 auto',
  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.15)'
}

const instructionsTitleStyle = {
  color: '#FF6B6B',
  fontSize: '1.5rem',
  marginBottom: '1.5rem',
  margin: 0,
  textAlign: 'center'
}

const instructionsListStyle = {
  listStyle: 'none',
  padding: 0,
  margin: 0
}

const instructionItemStyle = {
  color: '#2C3E50',
  fontSize: '1.1rem',
  marginBottom: '1rem',
  padding: '0.8rem',
  backgroundColor: '#F7F9FC',
  borderRadius: '10px',
  borderLeft: '4px solid #4ECDC4'
}

const resultsContainerStyle = {
  minHeight: '80vh',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center'
}

const resultsCardStyle = {
  backgroundColor: '#fff',
  padding: '3rem',
  borderRadius: '30px',
  boxShadow: '0 10px 40px rgba(0, 0, 0, 0.2)',
  textAlign: 'center',
  maxWidth: '500px'
}

const resultsEmojiStyle = {
  fontSize: '6rem',
  marginBottom: '1.5rem'
}

const resultsTitleStyle = {
  color: '#FF6B6B',
  fontSize: '2.5rem',
  margin: '0 0 2rem 0'
}

const scoreDisplayStyle = {
  marginBottom: '1.5rem'
}

const scoreLabelStyle = {
  fontSize: '1.3rem',
  color: '#7F8C8D',
  marginRight: '1rem'
}

const scoreValueStyle = {
  fontSize: '4rem',
  fontWeight: 'bold',
  color: '#4ECDC4'
}

const scoreCommentStyle = {
  color: '#2C3E50',
  fontSize: '1.3rem',
  marginBottom: '2rem',
  fontWeight: 'bold',
  lineHeight: '1.6'
}

const resultsButtonStyle = {
  display: 'flex',
  gap: '1rem',
  justifyContent: 'center'
}

const retryButtonStyle = {
  padding: '1rem 2.5rem',
  fontSize: '1.3rem',
  borderRadius: '50px',
  border: 'none',
  backgroundColor: '#4ECDC4',
  color: '#fff',
  cursor: 'pointer',
  fontWeight: 'bold',
  boxShadow: '0 4px 10px rgba(78, 205, 196, 0.4)',
  transition: 'all 0.3s ease'
}

const homeButtonStyle = {
  display: 'inline-block',
  padding: '1rem 2.5rem',
  backgroundColor: '#FF6B6B',
  color: '#fff',
  textDecoration: 'none',
  borderRadius: '50px',
  fontSize: '1.3rem',
  fontWeight: 'bold',
  boxShadow: '0 4px 10px rgba(255, 107, 107, 0.4)',
  transition: 'all 0.3s ease'
}

export default Games