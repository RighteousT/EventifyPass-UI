export const API_BASE_URL = "http://localhost:8080/api";

// Fetch all events
export async function getEvents() {
  const response = await fetch(`${API_BASE_URL}/events`);
  return response.json();
}

// Fetch single event
export async function getEventById(id) {
  const response = await fetch(`${API_BASE_URL}/events/${id}`);
  return response.json();
}

// Submit ticket purchase
export async function purchaseTicket(data) {
  const response = await fetch(`${API_BASE_URL}/purchase`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return response.json();
}
