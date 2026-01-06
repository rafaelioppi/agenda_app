import React from 'react';
import Booking from './pages/Booking';
import AppointmentsList from './components/AppointmentsList';

function App() {
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Agenda Online</h1>
      <Booking />
      <AppointmentsList />
    </div>
  );
}

export default App;
