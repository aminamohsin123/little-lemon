const TIMES = ["17:00", "17:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00"];

export function initializeTimes() {
  return TIMES;
}

// Demo data: every date currently offers the same slots.
export function updateTimes(currentTimes, action) {
  return action.type === "date-changed" ? initializeTimes() : currentTimes;
}
