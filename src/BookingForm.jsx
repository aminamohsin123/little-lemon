import { useState } from "react";
import { formatTime, getToday } from "./utils.js";

export default function BookingForm({ availableTimes, onDateChange, onSubmit }) {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState("2");
  const [occasion, setOccasion] = useState("None");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState({});
  function handleDateChange(event) {
    setDate(event.target.value);
    onDateChange(event.target.value);
  }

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

    onSubmit({
      date,
      time,
      guests,
      occasion,
      name: name.trim(),
      email: email.trim(),
    });
  }

  return (
    <form className="booking-form" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="booking-date">
            Choose date <span aria-hidden="true">*</span>
          </label>
          <input
            id="booking-date"
            type="date"
            min={getToday()}
            value={date}
            onChange={handleDateChange}
            aria-invalid={Boolean(errors.date)}
            aria-describedby={errors.date ? "date-error" : undefined}
          />
          {errors.date && (
            <p className="error" id="date-error">
              {errors.date}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="booking-time">
            Choose time <span aria-hidden="true">*</span>
          </label>
          <select
            id="booking-time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            aria-invalid={Boolean(errors.time)}
            aria-describedby={errors.time ? "time-error" : undefined}
          >
            <option value="">Select a time</option>
            {availableTimes.map((slot) => (
              <option key={slot} value={slot}>
                {formatTime(slot)}
              </option>
            ))}
          </select>
          {errors.time && (
            <p className="error" id="time-error">
              {errors.time}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="booking-guests">
            Number of guests <span aria-hidden="true">*</span>
          </label>
          <select
            id="booking-guests"
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            aria-invalid={Boolean(errors.guests)}
            aria-describedby={errors.guests ? "guests-error" : undefined}
          >
            {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
              <option key={n} value={String(n)}>
                {n} {n === 1 ? "guest" : "guests"}
              </option>
            ))}
          </select>
          {errors.guests && (
            <p className="error" id="guests-error">
              {errors.guests}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="booking-occasion">Occasion</label>
          <select
            id="booking-occasion"
            value={occasion}
            onChange={(e) => setOccasion(e.target.value)}
          >
            <option>None</option>
            <option>Birthday</option>
            <option>Anniversary</option>
            <option>Engagement</option>
            <option>Business meal</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="customer-name">
            Full name <span aria-hidden="true">*</span>
          </label>
          <input
            id="customer-name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          {errors.name && (
            <p className="error" id="name-error">
              {errors.name}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="customer-email">
            Email address <span aria-hidden="true">*</span>
          </label>
          <input
            id="customer-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email && (
            <p className="error" id="email-error">
              {errors.email}
            </p>
          )}
        </div>

        <div className="field full-width">
          <label htmlFor="customer-phone">
            Phone number <span className="optional">(optional)</span>
          </label>
          <input
            id="customer-phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+1 555 123 4567"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
          />
          {errors.phone && (
            <p className="error" id="phone-error">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <p className="required-note">
        <span aria-hidden="true">*</span> Required fields
      </p>
      <button className="primary-button" type="submit">
        Reserve a table
      </button>
      <p className="form-footnote">
        Your details are used only to demonstrate the booking flow in this project.
      </p>
    </form>
  );
}
