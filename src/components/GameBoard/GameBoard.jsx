import { useState, useEffect } from 'react'
import { wordsData } from '../../data/words'

function GameBoard({ onGameOver, category }) {
  const [words, setWords] = useState([])
  const [gameStarted, setGameStarted] = useState(false)
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(60)
  const [showSuccess, setShowSuccess] = useState(false)
  const [currentWordIndex, setCurrentWordIndex] = useState(0)
  const [selectedOption, setSelectedOption] = useState(null)
  const [gameWon, setGameWon] = useState(false)

  useEffect(() => {
    let filteredWords = wordsData
    if (category && category !== 'all') {
      filteredWords = wordsData.filter(word => word.category === category)
    }
    setWords(filteredWords)
  }, [category])

  useEffect(() => {
    if (gameStarted && timeLeft > 0 && !gameWon) {
      const timer = setInterval(() => {
        setTimeLeft(prev => prev - 1)
      }, 1000)
      return () => clearInterval(timer)
    } else if (timeLeft === 0 && !gameWon) {
      setGameWon(true)
      onGameOver(score)
    }
  }, [gameStarted, timeLeft, gameWon, onGameOver, score])

  const startGame = () => {
    setGameStarted(true)
    setScore(0)
    setTimeLeft(60)
    setCurrentWordIndex(0)
    setSelectedOption(null)
    setGameWon(false)
    setShowSuccess(false)
  }

  const handleOptionClick = (option) => {
    if (showSuccess) return

    setSelectedOption(option)
    const correctOption = words[currentWordIndex].emoji

    if (option === correctOption) {
      setScore(prev => prev + 1)
      setShowSuccess(true)
      setTimeout(() => {
        setShowSuccess(false)
        setSelectedOption(null)
        if (currentWordIndex < words.length - 1) {
          setCurrentWordIndex(prev => prev + 1)
        }
      }, 1000)
    }
  }

  const handleNextWord = () => {
    if (currentWordIndex < words.length - 1) {
      setCurrentWordIndex(prev => prev + 1)
      setSelectedOption(null)
    } else {
      setGameWon(true)
      onGameOver(score)
    }
  }

  const currentWord = words[currentWordIndex]

  if (!gameStarted && !gameWon) {
    return (
      <div style={startScreenStyle}>
        <div style={startContentStyle}>
          <h2 style={startTitleStyle}>🎮 开始游戏</h2>
          <p style={startDescStyle}>
            选择一张卡片开始学习
          </p>
          <div style={instructionsStyle}>
            <p style={instructionItemStyle}>
              🎯 点击正确的 emoji
            </p>
            <p style={instructionItemStyle}>
              ⏱️ 限时60秒
            </p>
            <p style={instructionItemStyle}>
              🌟 每答对一题得1分
            </p>
          </div>
          <button onClick={startGame} style={startButtonStyle}>
            开始学习!
          </button>
        </div>
      </div>
    )
  }

  if (gameWon) {
    return (
      <div style={endScreenStyle}>
        <div style={endContentStyle}>
          <div style={emojiStyle}>🎉</div>
          <h2 style={endTitleStyle}>游戏结束!</h2>
          <p style={scoreStyle}>
            你的得分: {score} / {words.length}
          </p>
          <p style={scoreCommentStyle}>
            {score === words.length && '太棒了！满分！🌟'}
            {score >= words.length * 0.7 && '做得好！继续保持！👏'}
            {score < words.length * 0.7 && '继续努力！💪'}
          </p>
          <button onClick={startGame} style={startButtonStyle}>
            再来一次!
          </button>
        </div>
      </div>
    )
  }

  const options = [
    currentWord.emoji,
    words[Math.floor(Math.random() * words.length)].emoji,
    words[Math.floor(Math.random() * words.length)].emoji
  ]

  return (
    <div style={gameContainerStyle}>
      <div style={gameHeaderStyle}>
        <div style={scoreBoxStyle}>
          <span style={scoreLabelStyle}>得分:</span>
          <span style={scoreValueStyle}>{score}</span>
        </div>
        <div style={timerBoxStyle}>
          <span style={timerLabelStyle}>时间:</span>
          <span style={timerValueStyle}>{timeLeft}</span>
        </div>
      </div>
      <div style={gameProgressStyle}>
        <span style={progressTextStyle}>进度: {currentWordIndex + 1} / {words.length}</span>
      </div>
      <div style={questionStyle}>
        <h2 style={questionTitleStyle}>这是哪一个 {currentWord.english}?</h2>
        <p style={questionHintStyle}>(点击下面的 emoji)</p>
      </div>
      <div style={optionsContainerStyle}>
        {options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleOptionClick(option)}
            style={{
              ...optionButtonStyle,
              ...(selectedOption === option && (option === currentWord.emoji ? optionButtonStyle_correct : optionButtonStyle_wrong))
            }}
          >
            {option}
          </button>
        ))}
      </div>
      {showSuccess && (
        <div style={successMessageStyle}>
          <span style={successEmojiStyle}>✨</span>
          <span style={successTextStyle}>正确!</span>
        </div>
      )}
    </div>
  )
}

const startScreenStyle = {
  minHeight: '80vh',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: '#F7F9FC'
}

const startContentStyle = {
  backgroundColor: '#fff',
  padding: '3rem',
  borderRadius: '30px',
  boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15)',
  textAlign: 'center',
  maxWidth: '500px'
}

const startTitleStyle = {
  color: '#FF6B6B',
  fontSize: '2.5rem',
  marginBottom: '1.5rem',
  margin: 0
}

const startDescStyle = {
  fontSize: '1.3rem',
  color: '#7F8C8D',
  marginBottom: '2rem'
}

const instructionsStyle = {
  textAlign: 'left',
  marginBottom: '2rem'
}

const instructionItemStyle = {
  fontSize: '1.2rem',
  color: '#2C3E50',
  margin: '0.5rem 0'
}

const startButtonStyle = {
  padding: '1.2rem 3rem',
  fontSize: '1.5rem',
  borderRadius: '50px',
  border: 'none',
  backgroundColor: '#4ECDC4',
  color: '#fff',
  cursor: 'pointer',
  fontWeight: 'bold',
  boxShadow: '0 6px 20px rgba(78, 205, 196, 0.4)',
  transition: 'all 0.3s ease'
}

const endScreenStyle = {
  minHeight: '80vh',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: '#F7F9FC'
}

const endContentStyle = {
  backgroundColor: '#fff',
  padding: '3rem',
  borderRadius: '30px',
  boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15)',
  textAlign: 'center',
  maxWidth: '500px'
}

const emojiStyle = {
  fontSize: '6rem',
  marginBottom: '1rem'
}

const endTitleStyle = {
  color: '#FF6B6B',
  fontSize: '2.5rem',
  margin: '0 0 1.5rem 0'
}

const scoreStyle = {
  fontSize: '2rem',
  color: '#2C3E50',
  marginBottom: '1rem'
}

const scoreCommentStyle = {
  fontSize: '1.3rem',
  color: '#4ECDC4',
  marginBottom: '2rem',
  fontWeight: 'bold'
}

const gameContainerStyle = {
  minHeight: '70vh',
  backgroundColor: '#F7F9FC',
  padding: '2rem'
}

const gameHeaderStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  marginBottom: '2rem',
  padding: '1rem 2rem',
  backgroundColor: '#fff',
  borderRadius: '20px',
  boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)'
}

const scoreBoxStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem'
}

const scoreLabelStyle = {
  fontSize: '1.2rem',
  color: '#7F8C8D'
}

const scoreValueStyle = {
  fontSize: '2rem',
  fontWeight: 'bold',
  color: '#FF6B6B'
}

const timerBoxStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem'
}

const timerLabelStyle = {
  fontSize: '1.2rem',
  color: '#7F8C8D'
}

const timerValueStyle = {
  fontSize: '2rem',
  fontWeight: 'bold',
  color: '#4ECDC4'
}

const gameProgressStyle = {
  marginBottom: '2rem',
  textAlign: 'center'
}

const progressTextStyle = {
  color: '#7F8C8D',
  fontSize: '1.1rem'
}

const questionStyle = {
  backgroundColor: '#fff',
  padding: '2rem',
  borderRadius: '20px',
  boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)',
  marginBottom: '2rem',
  textAlign: 'center'
}

const questionTitleStyle = {
  color: '#2C3E50',
  fontSize: '2rem',
  margin: '0 0 0.5rem 0'
}

const questionHintStyle = {
  color: '#95A5A6',
  fontSize: '1rem'
}

const optionsContainerStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(3, 1fr)',
  gap: '1.5rem',
  maxWidth: '600px',
  margin: '0 auto'
}

const optionButtonStyle = {
  padding: '1.5rem',
  fontSize: '4rem',
  borderRadius: '20px',
  border: '4px solid #BDC3C7',
  background: '#fff',
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  height: '150px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center'
}

const optionButtonStyle_correct = {
  borderColor: '#2ECC71',
  backgroundColor: '#D5F5E3',
  transform: 'scale(1.1)',
  boxShadow: '0 6px 20px rgba(46, 204, 113, 0.5)'
}

const optionButtonStyle_wrong = {
  borderColor: '#E74C3C',
  backgroundColor: '#FADBD8',
  transform: 'scale(0.95)'
}

const successMessageStyle = {
  position: 'fixed',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  backgroundColor: 'rgba(46, 204, 113, 0.95)',
  color: '#fff',
  padding: '2rem 4rem',
  borderRadius: '30px',
  fontSize: '2rem',
  fontWeight: 'bold',
  animation: 'pulse 0.5s ease'
}

const successEmojiStyle = {
  fontSize: '3rem',
  marginRight: '0.5rem'
}

const successTextStyle = {
  fontSize: '2rem'
}

export default GameBoard