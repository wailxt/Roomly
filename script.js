// Sample available rooms.
const rooms = [
  { id: 1, name: "Horizon Room", type: "Meeting", capacity: 12, equipment: "Projector, whiteboard, Wi-Fi" },
  { id: 2, name: "Atlas Study Space", type: "Study", capacity: 6, equipment: "Whiteboard, Wi-Fi" },
  { id: 3, name: "Light Room", type: "Training", capacity: 24, equipment: "Projector, whiteboard, Wi-Fi" }
];

// Load bookings already saved in the browser.
let reservations = JSON.parse(localStorage.getItem("roomlyReservations")) || [];

const roomList = document.getElementById("room-list");
const roomChoice = document.getElementById("room-choice");
const reservationList = document.getElementById("reservation-list");

// Show rooms that match the capacity filter.
function displayRooms() {
  const minimum = Number(document.getElementById("capacity-filter").value);
  const matchingRooms = rooms.filter(function (room) {
    return room.capacity >= minimum;
  });

  roomList.innerHTML = "";
  document.getElementById("no-rooms").hidden = matchingRooms.length > 0;

  matchingRooms.forEach(function (room) {
    const card = document.createElement("article");
    card.className = "room-card";
    card.innerHTML = `<h3>${room.name}</h3>
      <p>${room.type} · ${room.capacity} people</p>
      <div class="equipment">${room.equipment}</div>
      <button class="button" data-id="${room.id}">Book This Room</button>`;
    roomList.appendChild(card);
  });

  document.querySelectorAll("[data-id]").forEach(function (button) {
    button.addEventListener("click", function () {
      roomChoice.value = button.dataset.id;
      document.getElementById("booking").scrollIntoView();
    });
  });
}

// Add rooms to the booking form.
rooms.forEach(function (room) {
  const option = document.createElement("option");
  option.value = room.id;
  option.textContent = room.name;
  roomChoice.appendChild(option);
});

// Display existing bookings.
function displayReservations() {
  reservationList.innerHTML = "";
  document.getElementById("no-reservations").hidden = reservations.length > 0;
  document.getElementById("reservation-count").textContent =
    reservations.length + (reservations.length === 1 ? " booking" : " bookings");

  reservations.forEach(function (reservation) {
    const room = rooms.find(function (item) {
      return item.id === Number(reservation.roomId);
    });
    if (!room) return;

    const row = document.createElement("div");
    row.className = "reservation";
    row.innerHTML = `<div><strong>${reservation.name} — ${room.name}</strong>
      <p>${reservation.date} at ${reservation.time}</p></div>
      <button class="cancel" data-reservation="${reservation.id}">Cancel</button>`;
    reservationList.appendChild(row);
  });

  document.querySelectorAll("[data-reservation]").forEach(function (button) {
    button.addEventListener("click", function () {
      reservations = reservations.filter(function (item) {
        return item.id !== Number(button.dataset.reservation);
      });
      saveReservations();
      displayReservations();
    });
  });
}

// Save bookings in the browser's local storage.
function saveReservations() {
  localStorage.setItem("roomlyReservations", JSON.stringify(reservations));
}

// Validate the form and create a booking if the time slot is available.
document.getElementById("booking-form").addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const roomId = Number(roomChoice.value);
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;
  const message = document.getElementById("message");
  message.className = "message";

  const alreadyBooked = reservations.find(function (item) {
    return item.roomId === roomId && item.date === date && item.time === time;
  });

  if (alreadyBooked) {
    message.textContent = "This room is already booked for this time.";
    message.classList.add("error");
    return;
  }

  reservations.push({
    id: Date.now(),
    name: name,
    roomId: roomId,
    date: date,
    time: time
  });

  saveReservations();
  displayReservations();
  this.reset();
  message.textContent = "Booking confirmed.";
  message.classList.add("success");
});

document.getElementById("capacity-filter").addEventListener("change", displayRooms);

displayRooms();
displayReservations();
