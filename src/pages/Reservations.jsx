import { useState, useEffect } from 'react'
import { getReservations, respondToReservation, pickUpGame, returnGame } from '../services/reservations.js'

const Reservations = ({ user, member }) => {
  const [reservations, setReservations] = useState([])
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    if (user) {
      loadReservations()
    }
  }, [user])

  const loadReservations = async () => {
    try {
      const data = await getReservations()
      setReservations(data)
    } catch (error) {
      console.error('Error loading reservations:', error)
    }
  }

  const handleResponse = async (reservationId, action) => {
    try {
      await respondToReservation(reservationId, action)
      loadReservations()
    } catch (error) {
      alert('Error responding to reservation')
    }
  }

  const handlePickUp = async (reservationId) => {
    try {
      await pickUpGame(reservationId)
      loadReservations()
    } catch (error) {
      alert('Error confirming pickup')
    }
  }

  const handleReturn = async (reservationId) => {
    try {
      await returnGame(reservationId)
      loadReservations()
    } catch (error) {
      alert('Error confirming return')
    }
  }

  const filteredReservations = reservations.filter(reservation => {
    if (filter === 'incoming') return reservation.owner.user.id === user.id
    if (filter === 'outgoing') return reservation.borrower.user.id === user.id
    return true
  })

  if (!user) return <div>Please log in to view reservations</div>

  return (
    <div className="reservations">
      <h1>Reservations</h1>
      
      <div className="filter-buttons">
        <button onClick={() => setFilter('all')} className={filter === 'all' ? 'active' : ''}>
          All
        </button>
        <button onClick={() => setFilter('incoming')} className={filter === 'incoming' ? 'active' : ''}>
          Incoming
        </button>
        <button onClick={() => setFilter('outgoing')} className={filter === 'outgoing' ? 'active' : ''}>
          Outgoing
        </button>
      </div>

      <div className="reservations-list">
        {filteredReservations.map(reservation => (
          <div key={reservation.id} className="reservation-item">
            <h3>{reservation.game_copy.game.name}</h3>
            <p>Status: {reservation.status}</p>
            <p>Owner: {reservation.owner.display_name}</p>
            <p>Borrower: {reservation.borrower.display_name}</p>
            
            {reservation.status === 'pending' && reservation.owner.user.id === user.id && (
              <div className="response-buttons">
                <button onClick={() => handleResponse(reservation.id, 'accept')}>
                  Accept
                </button>
                <button onClick={() => handleResponse(reservation.id, 'decline')}>
                  Decline
                </button>
              </div>
            )}
            
            {reservation.status === 'accepted' && reservation.borrower.user.id === user.id && !reservation.picked_up_date && (
              <button onClick={() => handlePickUp(reservation.id)}>
                Confirm Pickup
              </button>
            )}
            
            {reservation.status === 'accepted' && reservation.owner.user.id === user.id && reservation.picked_up_date && !reservation.returned_date && (
              <button onClick={() => handleReturn(reservation.id)}>
                Confirm Return
              </button>
            )}
            
            {reservation.due_date && (
              <p>Due: {new Date(reservation.due_date).toLocaleDateString()}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default Reservations