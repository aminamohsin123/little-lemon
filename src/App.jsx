import { useMemo, useState } from "react";

const TIMES = ["17:00", "17:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00"];

function getToday() {
  const today = new Date();
  const local = new Date(today.getTime() - today.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

function formatTime(time) {
  const [hour, minute] = time.split(":").map(Number);
  const suffix = hour >= 12 ? "PM" : "AM";
  return `${hour % 12 || 12}:${String(minute).padStart(2, "0")} ${suffix}`;
}

export default function App() {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState("2");
  const [occasion, setOccasion] = useState("None");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState({});
  const [booking, setBooking] = useState(null);

  const availableTimes = useMemo(() => TIMES, []);

  function validate() {
    const next = {};
    if (!date) next.date = "Please choose a date.";
    else if (date < getToday()) next.date = "Choose today or a future date.";
    if (!time) next.time = "Please choose a reservation time.";
    if (!guests || Number(guests) < 1 || Number(guests) > 10) {
      next.guests = "Choose between 1 and 10 guests.";
    }
    if (!name.trim()) next.name = "Please enter your name.";
    if (!email.trim()) next.email = "Please enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = "Enter a valid email address.";
    }
    if (phone && !/^[+()\d\s-]{7,20}$/.test(phone)) {
      next.phone = "Enter a valid phone number, or leave it blank.";
    }
    return next;
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setBooking({
      date,
      time: formatTime(time),
      guests,
      occasion,
      name: name.trim(),
      email: email.trim()
    });
  }

  function startAnotherBooking() {
    setBooking(null);
    setDate("");
    setTime("");
    setGuests("2");
    setOccasion("None");
    setName("");
    setEmail("");
    setPhone("");
    setErrors({});
  }

  if (booking) {
    return (
      <main className="page-shell">
        <header className="site-header">
          <a className="brand" href="#home" aria-label="Little Lemon home">
            <span className="brand-mark" aria-hidden="true">🍋</span>
            <span>Little Lemon</span>
          </a>
        </header>
        <section className="confirmation" aria-labelledby="confirmation-title">
          <p className="eyebrow">LITTLE LEMON · CHICAGO</p>
          <h1 id="confirmation-title">Your table request is ready!</h1>
          <p className="intro">Thank you, {booking.name}. Here are the details you entered.</p>
          <dl className="booking-summary">
            <div><dt>Date</dt><dd>{booking.date}</dd></div>
            <div><dt>Time</dt><dd>{booking.time}</dd></div>
            <div><dt>Guests</dt><dd>{booking.guests}</dd></div>
            <div><dt>Occasion</dt><dd>{booking.occasion}</dd></div>
            <div><dt>Email</dt><dd>{booking.email}</dd></div>
          </dl>
          <p className="notice">Demo only: this project displays a confirmation but does not send or store a real reservation.</p>
          <button className="primary-button" onClick={startAnotherBooking}>Make another reservation</button>
        </section>
        <footer className="site-footer">© {new Date().getFullYear()} Little Lemon · Chicago</footer>
      </main>
    );
  }

  return (
    <main className="page-shell" id="home">
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Little Lemon home">
          <span className="brand-mark" aria-hidden="true">🍋</span>
          <span>Little Lemon</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#menu">Menu</a>
          <a href="#booking" aria-current="page">Reservations</a>
        </nav>
      </header>

      <section className="hero" id="about">
        <div className="hero-copy">
          <p className="eyebrow">LITTLE LEMON · CHICAGO</p>
          <h1>Make a reservation</h1>
          <p>Join us for fresh Mediterranean flavours, warm hospitality, and a lovely evening.</p>
        </div>
        <div className="hero-art" role="img" aria-label="Illustration of a lemon and fresh leaves">
          <span aria-hidden="true">🍋</span>
        </div>
      </section>

      <section className="booking-section" id="booking" aria-labelledby="booking-title">
        <div className="section-heading">
          <p className="eyebrow">YOUR TABLE IS WAITING</p>
          <h2 id="booking-title">Book your table</h2>
          <p>Choose your preferred date and time, then tell us how to reach you.</p>
        </div>

        <form className="booking-form" onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <div className="field">
              <label htmlFor="booking-date">Choose date <span aria-hidden="true">*</span></label>
              <input id="booking-date" type="date" min={getToday()} value={date}
                onChange={(e) => setDate(e.target.value)} aria-invalid={Boolean(errors.date)}
                aria-describedby={errors.date ? "date-error" : undefined} />
              {errors.date && <p className="error" id="date-error">{errors.date}</p>}
            </div>

            <div className="field">
              <label htmlFor="booking-time">Choose time <span aria-hidden="true">*</span></label>
              <select id="booking-time" value={time} onChange={(e) => setTime(e.target.value)}
                aria-invalid={Boolean(errors.time)} aria-describedby={errors.time ? "time-error" : undefined}>
                <option value="">Select a time</option>
                {availableTimes.map((slot) => <option key={slot} value={slot}>{formatTime(slot)}</option>)}
              </select>
              {errors.time && <p className="error" id="time-error">{errors.time}</p>}
            </div>

            <div className="field">
              <label htmlFor="booking-guests">Number of guests <span aria-hidden="true">*</span></label>
              <select id="booking-guests" value={guests} onChange={(e) => setGuests(e.target.value)}
                aria-invalid={Boolean(errors.guests)} aria-describedby={errors.guests ? "guests-error" : undefined}>
                {Array.from({ length: 10 }, (_, i) => i + 1).map((n) =>
                  <option key={n} value={String(n)}>{n} {n === 1 ? "guest" : "guests"}</option>
                )}
              </select>
              {errors.guests && <p className="error" id="guests-error">{errors.guests}</p>}
            </div>

            <div className="field">
              <label htmlFor="booking-occasion">Occasion</label>
              <select id="booking-occasion" value={occasion} onChange={(e) => setOccasion(e.target.value)}>
                <option>None</option>
                <option>Birthday</option>
                <option>Anniversary</option>
                <option>Engagement</option>
                <option>Business meal</option>
              </select>
            </div>

            <div className="field">
              <label htmlFor="customer-name">Full name <span aria-hidden="true">*</span></label>
              <input id="customer-name" type="text" autoComplete="name" value={name}
                onChange={(e) => setName(e.target.value)} placeholder="Your name"
                aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} />
              {errors.name && <p className="error" id="name-error">{errors.name}</p>}
            </div>

            <div className="field">
              <label htmlFor="customer-email">Email address <span aria-hidden="true">*</span></label>
              <input id="customer-email" type="email" autoComplete="email" value={email}
                onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com"
                aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} />
              {errors.email && <p className="error" id="email-error">{errors.email}</p>}
            </div>

            <div className="field full-width">
              <label htmlFor="customer-phone">Phone number <span className="optional">(optional)</span></label>
              <input id="customer-phone" type="tel" autoComplete="tel" value={phone}
                onChange={(e) => setPhone(e.target.value)} placeholder="+1 555 123 4567"
                aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? "phone-error" : undefined} />
              {errors.phone && <p className="error" id="phone-error">{errors.phone}</p>}
            </div>
          </div>

          <p className="required-note"><span aria-hidden="true">*</span> Required fields</p>
          <button className="primary-button" type="submit">Reserve a table</button>
          <p className="form-footnote">Your details are used only to demonstrate the booking flow in this project.</p>
        </form>
      </section>

      <section className="info-strip" id="menu">
        <div><span aria-hidden="true">🥗</span><h3>Fresh ingredients</h3><p>Seasonal flavours inspired by the Mediterranean.</p></div>
        <div><span aria-hidden="true">🍽️</span><h3>A warm welcome</h3><p>A relaxed space for friends, family, and good food.</p></div>
        <div><span aria-hidden="true">📍</span><h3>Chicago</h3><p>Come by and enjoy a little taste of the Mediterranean.</p></div>
      </section>

      <footer className="site-footer">© {new Date().getFullYear()} Little Lemon · Chicago</footer>
    </main>
  );
}
