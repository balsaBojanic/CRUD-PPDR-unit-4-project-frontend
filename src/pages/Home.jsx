import { Link } from 'react-router-dom'

const Home = ({ user, member }) => {
  return (
    <div className="home">
      <div className="hero">
        <h1>Welcome to GeekLoop</h1>
        <p>Share board games with your local community</p>
        
        {user ? (
          <div className="user-dashboard">
            <h2>Welcome back, {member?.display_name || user.username}!</h2>
            <div className="quick-actions">
              <Link to="/search" className="btn">Find Games Near You</Link>
              <Link to="/my-games" className="btn">Manage My Games</Link>
              <Link to="/reservations" className="btn">View Reservations</Link>
            </div>
          </div>
        ) : (
          <div className="cta">
            <Link to="/register" className="btn btn-primary">Join GeekLoop</Link>
            <Link to="/login" className="btn btn-secondary">Sign In</Link>
          </div>
        )}
      </div>
      
      <div className="features">
        <div className="feature">
          <h3>🎲 Share Games</h3>
          <p>Lend your board games to local players</p>
        </div>
        <div className="feature">
          <h3>📍 Find Locally</h3>
          <p>Discover games available near you</p>
        </div>
        <div className="feature">
          <h3>⭐ Build Reputation</h3>
          <p>Rate and get rated for trustworthy exchanges</p>
        </div>
      </div>
    </div>
  )
}

export default Home