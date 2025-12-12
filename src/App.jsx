import { useState, useEffect } from 'react'
import { verifyUser } from './services/users.js'
import { Routes, Route } from 'react-router-dom'
import Nav from './components/Nav'
import Home from './pages/Home'
import Register from './pages/Register'
import Login from './pages/Login'
import SignOut from './pages/SignOut'
import Games from './pages/Games'
import GameDetail from './pages/GameDetail'
import MyGames from './pages/MyGames'
import AddGame from './pages/AddGame'
import EditGame from './pages/EditGame'
import Profile from './pages/Profile'
import Reservations from './pages/Reservations'
import SearchGames from './pages/SearchGames'
import './App.css'

function App() {
  const [user, setUser] = useState(null);
  const [member, setMember] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      const userData = await verifyUser();
      if (userData) {
        setUser(userData.user);
        setMember(userData.member);
      } else {
        setUser(null);
        setMember(null);
      }
    };

    fetchUser();
  }, []);

  return (
    <>
      <Nav user={user} member={member} setUser={setUser} setMember={setMember} />
      <Routes>
        <Route path="/" element={<Home user={user} member={member} />} />
        <Route path="/register" element={<Register setUser={setUser} setMember={setMember} />} />
        <Route path="/login" element={<Login setUser={setUser} setMember={setMember} />} />
        <Route path="/sign-out" element={<SignOut setUser={setUser} setMember={setMember} />} />
        <Route path="/games" element={<Games user={user} member={member} />} />
        <Route path="/games/:id" element={<GameDetail user={user} member={member} />} />
        <Route path="/my-games" element={<MyGames user={user} member={member} />} />
        <Route path="/add-game" element={<AddGame user={user} member={member} />} />
        <Route path="/edit-game/:id" element={<EditGame user={user} member={member} />} />
        <Route path="/profile" element={<Profile user={user} member={member} />} />
        <Route path="/reservations" element={<Reservations user={user} member={member} />} />
        <Route path="/search" element={<SearchGames user={user} member={member} />} />
      </Routes>
    </>
  )
}

export default App