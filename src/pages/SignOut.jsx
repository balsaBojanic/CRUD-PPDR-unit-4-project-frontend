import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const SignOut = ({ setUser, setMember }) => {
  const navigate = useNavigate()

  useEffect(() => {
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
    setUser(null)
    setMember(null)
    navigate('/')
  }, [])

  return (
    <div className="sign-out">
      <h1>Signing you out...</h1>
    </div>
  )
}

export default SignOut