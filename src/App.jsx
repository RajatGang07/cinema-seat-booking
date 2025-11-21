import { useState } from 'react'

import './App.css'
import CinemaSeatBooking from './components/cinema-seat-bookings'

function App() {

  return (
    <CinemaSeatBooking
      layout={{ rows: 10, seatsPerRow: 12, aislePoisition: 6 }}
      seatType={{
        regular: { name: "REGULAR", price: 150, rows: [0, 1, 2] },
        premium: { name: "PREMIUM", price: 450, rows: [3, 4, 5] },
        vip: { name: "VIP", price: 250, rows: [6, 7] },
      }}
    />
  )
}

export default App
