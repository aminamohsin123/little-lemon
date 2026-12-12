import { useReducer, useState } from "react";
import BookingForm from "./BookingForm.jsx";
import { formatTime } from "./utils.js";
import { initializeTimes, updateTimes } from "./times.js";

export default function App() {
  const [booking, setBooking] = useState(null);
  const [availableTimes, dispatch] = useReducer(updateTimes, undefined, initializeTimes);

  function handleDateChange(date) {
    dispatch({ type: "date-changed", date });
  }

  function handleBooking(details) {
    setBooking({ ...details, time: formatTime(details.time) });
  }

  if (booking) {
    return (
      <div className="page-shell">
        <header className="site-header">
          <a className="brand" href="#home" aria-label="Little Lemon home">
            <span className="brand-mark" aria-hidden="true">
              🍋
            </span>
            <span>Little Lemon</span>
          </a>
        </header>
        <main>
          <section className="confirmation" aria-labelledby="confirmation-title">
            <p className="eyebrow">LITTLE LEMON · CHICAGO</p>
            <h1 id="confirmation-title">Your table request is ready!</h1>
            <p className="intro">Thank you, {booking.name}. Here are the details you entered.</p>
            <dl className="booking-summary">
              <div>
                <dt>Date</dt>
                <dd>{booking.date}</dd>
              </div>
              <div>
                <dt>Time</dt>
                <dd>{booking.time}</dd>
              </div>
              <div>
                <dt>Guests</dt>
                <dd>{booking.guests}</dd>
              </div>
              <div>
                <dt>Occasion</dt>
                <dd>{booking.occasion}</dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>{booking.email}</dd>
              </div>
            </dl>
            <p className="notice">
              Demo only: this project displays a confirmation but does not send or store a real
              reservation.
            </p>
            <button className="primary-button" onClick={() => setBooking(null)}>
              Make another reservation
            </button>
          </section>
        </main>
        <footer className="site-footer">© {new Date().getFullYear()} Little Lemon · Chicago</footer>
      </div>
    );
  }

  return (
    <div className="page-shell" id="home">
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Little Lemon home">
          <span className="brand-mark" aria-hidden="true">
            🍋
          </span>
          <span>Little Lemon</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#menu">Menu</a>
          <a href="#booking" aria-current="page">
            Reservations
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="about">
          <div className="hero-copy">
            <p className="eyebrow">LITTLE LEMON · CHICAGO</p>
            <h1>Make a reservation</h1>
            <p>Join us for fresh Mediterranean flavours, warm hospitality, and a lovely evening.</p>
          </div>
          <div
            className="hero-art"
            role="img"
            aria-label="Illustration of a lemon and fresh leaves"
          >
            <span aria-hidden="true">🍋</span>
          </div>
        </section>

        <section className="booking-section" id="booking" aria-labelledby="booking-title">
          <div className="section-heading">
            <p className="eyebrow">YOUR TABLE IS WAITING</p>
            <h2 id="booking-title">Book your table</h2>
            <p>Choose your preferred date and time, then tell us how to reach you.</p>
          </div>

          <BookingForm
            availableTimes={availableTimes}
            onDateChange={handleDateChange}
            onSubmit={handleBooking}
          />
        </section>

        <section className="info-strip" id="menu">
          <div>
            <span aria-hidden="true">🥗</span>
            <h3>Fresh ingredients</h3>
            <p>Seasonal flavours inspired by the Mediterranean.</p>
          </div>
          <div>
            <span aria-hidden="true">🍽️</span>
            <h3>A warm welcome</h3>
            <p>A relaxed space for friends, family, and good food.</p>
          </div>
          <div>
            <span aria-hidden="true">📍</span>
            <h3>Chicago</h3>
            <p>Come by and enjoy a little taste of the Mediterranean.</p>
          </div>
        </section>
      </main>

      <footer className="site-footer">© {new Date().getFullYear()} Little Lemon · Chicago</footer>
    </div>
  );
}
