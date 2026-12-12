import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import BookingForm from "./BookingForm.jsx";
import { initializeTimes, updateTimes } from "./times.js";

function renderForm() {
  const props = { availableTimes: ["18:00"], onDateChange: vi.fn(), onSubmit: vi.fn() };
  render(<BookingForm {...props} />);
  return props;
}

describe("BookingForm", () => {
  it("shows the times passed in by its parent", () => {
    renderForm();
    expect(screen.getByRole("option", { name: "6:00 PM" })).toBeInTheDocument();
  });

  it("tells its parent when the date changes", () => {
    const { onDateChange } = renderForm();
    fireEvent.change(screen.getByLabelText(/choose date/i), { target: { value: "2099-01-01" } });
    expect(onDateChange).toHaveBeenCalledWith("2099-01-01");
  });

  it("rejects a past date, a bad email and a bad phone number", async () => {
    const user = userEvent.setup();
    const { onSubmit } = renderForm();
    fireEvent.change(screen.getByLabelText(/choose date/i), { target: { value: "2000-01-01" } });
    await user.type(screen.getByLabelText(/email address/i), "sam@");
    await user.type(screen.getByLabelText(/phone number/i), "abc");
    await user.click(screen.getByRole("button", { name: /reserve a table/i }));
    expect(screen.getByText("Choose today or a future date.")).toBeInTheDocument();
    expect(screen.getByText("Enter a valid email address.")).toBeInTheDocument();
    expect(screen.getByText("Enter a valid phone number, or leave it blank.")).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });
});

describe("available times", () => {
  it("initialises and updates the time slots", () => {
    const times = initializeTimes();
    expect(times).toContain("18:00");
    expect(updateTimes(times, { type: "date-changed", date: "2099-01-01" })).toEqual(times);
  });
});
