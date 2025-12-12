import { Link } from 'react-router-dom'

const Nav = ({ user, member, setUser, setMember }) => {
  const handleSignOut = () => {
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
    setUser(null)
    setMember(null)
    window.location.href = '/'
  }

  return (
    <nav>
      <div className="nav-container">
        <Link to="/" className="logo">GeekLoop</Link>
        
        <div className="nav-links">
          <Link to="/games">Browse Games</Link>
          <Link to="/search">Find Near Me</Link>
          
          {user ? (
            <>
              <Link to="/my-games">My Games</Link>
              <Link to="/reservations">Reservations</Link>
              <Link to="/profile">Profile</Link>
              <Link to="/" onClick={handleSignOut}>Sign Out</Link>
            </>
          ) : (
            <>
              <Link to="/register">Register</Link>
              <Link to="/login">Login</Link>
            </>
          )}
        </div>
        
        {member && (
          <div className="user-info">
            Welcome, {member.display_name || user.username}!
          </div>
        )}
      </div>
    </nav>
  )
}

export default Nav