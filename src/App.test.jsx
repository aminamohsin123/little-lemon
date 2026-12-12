import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App.jsx";

describe("Little Lemon booking form", () => {
  it("renders the booking form and its key fields", () => {
    render(<App />);
    expect(screen.getByRole("heading", { name: /make a reservation/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/choose date/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/choose time/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/number of guests/i)).toBeInTheDocument();
  });

  it("shows validation messages when required fields are missing", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole("button", { name: /reserve a table/i }));
    expect(screen.getByText("Please choose a date.")).toBeInTheDocument();
    expect(screen.getByText("Please choose a reservation time.")).toBeInTheDocument();
    expect(screen.getByText("Please enter your name.")).toBeInTheDocument();
    expect(screen.getByText("Please enter your email address.")).toBeInTheDocument();
  });

  it("shows a confirmation after valid details are submitted", async () => {
    const user = userEvent.setup();
    render(<App />);
    const dateInput = screen.getByLabelText(/choose date/i);
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 1);
    const localDate = new Date(futureDate.getTime() - futureDate.getTimezoneOffset() * 60000)
      .toISOString().slice(0, 10);

    await user.type(dateInput, localDate);
    await user.selectOptions(screen.getByLabelText(/choose time/i), "18:00");
    await user.type(screen.getByLabelText(/full name/i), "Sam Taylor");
    await user.type(screen.getByLabelText(/email address/i), "sam@example.com");
    await user.click(screen.getByRole("button", { name: /reserve a table/i }));

    expect(screen.getByRole("heading", { name: /your table request is ready/i })).toBeInTheDocument();
    expect(screen.getByText(/thank you, sam taylor/i)).toBeInTheDocument();
  });
});
