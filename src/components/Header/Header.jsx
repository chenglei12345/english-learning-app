import { Link, useLocation } from 'react-router-dom'

function Header() {
  const location = useLocation()
  const isHome = location.pathname === '/'

  return (
    <header style={headerStyle}>
      <div style={logoStyle}>
        <span style={{ fontSize: '2rem' }}>📚</span>
        <h1 style={titleStyle}>English Learning</h1>
      </div>
      {!isHome && (
        <nav style={navStyle}>
          <Link to="/" style={linkStyle}>
            <span style={{ fontSize: '1.5rem' }}>🏠</span>
          </Link>
        </nav>
      )}
    </header>
  )
}

const headerStyle = {
  backgroundColor: '#FF6B6B',
  padding: '1rem 2rem',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
  position: 'sticky',
  top: 0,
  zIndex: 100
}

const logoStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '1rem'
}

const titleStyle = {
  color: '#fff',
  margin: 0,
  fontSize: '1.8rem',
  fontWeight: 'bold',
  textShadow: '2px 2px 4px rgba(0, 0, 0, 0.2)'
}

const navStyle = {
  display: 'flex',
  gap: '1rem'
}

const linkStyle = {
  textDecoration: 'none',
  color: '#fff',
  fontSize: '1.2rem',
  padding: '0.5rem 1rem',
  borderRadius: '20px',
  backgroundColor: 'rgba(255, 255, 255, 0.2)',
  transition: 'all 0.3s ease'
}

export default Header