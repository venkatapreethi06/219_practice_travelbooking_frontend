import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import '../style/main.css';

export default function Booking() {
  const location = useLocation();
  const navigate = useNavigate();
  const { stay, flight, car, members, date } = location.state || {};
  
  const item = stay || flight || car;
  const [history, setHistory] = useState([]);

  const userId = localStorage.getItem('userEmail') || 'guest'; // Use logged-in user identifier

  useEffect(() => {
    const allHistory = JSON.parse(localStorage.getItem('bookingHistory')) || {};
    const userHistory = allHistory[userId] || [];
    setHistory(userHistory);
  }, [userId]);

  if (!item && history.length === 0) {
    return <div className="page"><p>No booking data available.</p></div>;
  }

  const totalAmount = item ? item.price * members : 0;

  const handleConfirm = () => {
    navigate('/payment', { state: { stay, flight, car, members, date, totalAmount } });
  };

  return (
    <div className="page">
      <h2>Booking Confirmation</h2>
      {item && (
        <div className="card">
          <h3>{item.name || item.route}</h3>
          {stay && (
            <>
              <p>Location: {item.location}</p>
              <p>Rating: {item.rating}</p>
            </>
          )}
          {flight && (
            <>
              <p>Airline: {item.airline}</p>
              <p>Departure: {item.departure}</p>
              <p>Arrival: {item.arrival}</p>
            </>
          )}
          {car && (
            <>
              <p>Seats: {item.seats}</p>
              <p>Transmission: {item.transmission}</p>
            </>
          )}
          <p>Price per person: ₹{item.price}</p>
          <p>Number of Persons: {members}</p>
          <p>Date: {date}</p>
          <p>Total Amount: ₹{totalAmount}</p>
          <button className="btn" onClick={handleConfirm}>Proceed to Payment</button>
        </div>
      )}

      <h2>Booking History</h2>
      {history.length > 0 ? (
        <ul>
          {history.map((b, idx) => (
            <li key={idx}>
              <strong>{b.name}</strong> | Date: {b.date} | Persons: {b.members} | 
              Days: {b.days} | Total: ₹{b.totalAmount} | Time: {b.timestamp}
            </li>
          ))}
        </ul>
      ) : (
        <p>No history yet.</p>
      )}
    </div>
  );
}