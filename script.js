// Available rooms and their photos.
const rooms = [
  { id: "room-1", name: "Room 1", type: "Class", info: "Projector, board, Wi-Fi", image: "assets/rooms/Salle-1.jpg" },
  { id: "room-2", name: "Room 2", type: "Class", info: "Projector, board, Wi-Fi", image: "assets/rooms/Salle-1.jpg" },
  { id: "room-3", name: "Room 3", type: "Class", info: "Projector, board, Wi-Fi", image: "assets/rooms/Salle-1.jpg" },
  { id: "room-4", name: "Room 4", type: "Class", info: "Projector, board, Wi-Fi", image: "assets/rooms/Salle-1.jpg" },
  { id: "lecture-hall-1", name: "Lecture Hall 1", type: "Lecture Hall", info: "Large board, 2 display screens, 1 large display screen, projector", image: "assets/rooms/Salle-3.jpg" },
  { id: "lecture-hall-2", name: "Lecture Hall 2", type: "Lecture Hall", info: "Board, Wi-Fi, projector", image: "assets/rooms/Salle-3.jpg" },
  { id: "lecture-hall-3", name: "Lecture Hall 3", type: "Lecture Hall", info: "Board, Wi-Fi, projector", image: "assets/rooms/Salle-3.jpg" },
  { id: "library", name: "Library", type: "Library", info: "Wi-Fi, books", image: "assets/rooms/Salle-4.jpg" },
  { id: "workshop-1", name: "Workshop 1", type: "Workshop", info: "3D printers, materials", image: "assets/rooms/Salle-5.jpg" },
  { id: "workshop-2", name: "Workshop 2", type: "Workshop", info: "3D printers, materials", image: "assets/rooms/Salle-6.jpg" },
  { id: "meeting-room", name: "Meeting Room", type: "Meeting Room", info: "Display screen, meeting table", image: "assets/rooms/Salle-8.jpg" },
  { id: "lab-1", name: "Lab 1", type: "Lab", info: "Computers, board, projector, sink", image: "assets/rooms/Salle_TP-4.jpg" },
  { id: "lab-2", name: "Lab 2", type: "Lab", info: "Computers, board, projector, sink", image: "assets/rooms/Salle_TP-7.jpg" },
  { id: "lab-3", name: "Lab 3", type: "Lab", info: "Computers, board, projector, sink", image: "assets/rooms/Salle_TP-9.jpg" },
  { id: "lab-4", name: "Lab 4", type: "Lab", info: "Computers, board, projector, sink", image: "assets/rooms/Salle_TP-10.jpg" }
];

// Load bookings already saved in the browser.
let reservations = JSON.parse(localStorage.getItem("roomlyReservations")) || [];

const roomList = document.getElementById("room-list");
const roomChoice = document.getElementById("room-choice");
const reservationList = document.getElementById("reservation-list");

function displaySelectedRoom() {
  if (!roomChoice) return;

  const preview = document.getElementById("selected-room-preview");
  if (!preview) return;

  const selectedRoom = rooms.find(function (room) {
    return room.id === roomChoice.value;
  });

  if (!selectedRoom) {
    preview.hidden = true;
    return;
  }

  const image = document.getElementById("selected-room-image");
  image.src = selectedRoom.image;
  image.alt = selectedRoom.name;
  document.getElementById("selected-room-type").textContent = selectedRoom.type;
  document.getElementById("selected-room-name").textContent = selectedRoom.name;
  document.getElementById("selected-room-info").textContent = selectedRoom.info;
  preview.hidden = false;
}

function formatBlockedTime(reservation) {
  const start = new Date(reservation.date + "T" + reservation.time);
  if (!Number.isFinite(start.getTime())) return reservation.date + " at " + reservation.time;

  const duration = Number(reservation.duration) || 1;
  const end = new Date(start.getTime() + duration * 60 * 60 * 1000);
  const endDate = [
    end.getFullYear(),
    String(end.getMonth() + 1).padStart(2, "0"),
    String(end.getDate()).padStart(2, "0")
  ].join("-");
  const endTime = String(end.getHours()).padStart(2, "0") + ":" +
    String(end.getMinutes()).padStart(2, "0");
  const endLabel = endDate === reservation.date ? endTime : endDate + " " + endTime;

  return reservation.date + " " + reservation.time + " to " + endLabel;
}

function displayBlockedTimes() {
  if (!roomChoice) return;

  const blockedTimesList = document.getElementById("blocked-times-list");
  const emptyMessage = document.getElementById("blocked-times-empty");
  if (!blockedTimesList || !emptyMessage) return;

  blockedTimesList.innerHTML = "";
  if (!roomChoice.value) {
    emptyMessage.textContent = "Select a room to see its blocked times.";
    emptyMessage.hidden = false;
    return;
  }

  const blockedReservations = reservations
    .filter(function (reservation) {
      return String(reservation.roomId) === roomChoice.value;
    })
    .sort(function (first, second) {
      return (first.date + first.time).localeCompare(second.date + second.time);
    });

  emptyMessage.textContent = "No blocked times for this room.";
  emptyMessage.hidden = blockedReservations.length > 0;
  blockedReservations.forEach(function (reservation) {
    const item = document.createElement("li");
    item.textContent = formatBlockedTime(reservation);
    blockedTimesList.appendChild(item);
  });
}

// Show all available rooms.
function displayRooms() {
  if (!roomList) return;

  const selectedType = document.getElementById("type-filter").value;
  const matchingRooms = rooms.filter(function (room) {
    return selectedType === "all" || room.type === selectedType;
  });

  roomList.innerHTML = "";
  document.getElementById("no-rooms").hidden = matchingRooms.length > 0;

  matchingRooms.forEach(function (room) {
    const card = document.createElement("article");
    card.className = "room-card";
    const image = document.createElement("img");
    image.src = room.image;
    image.alt = room.name;
    image.loading = "lazy";
    const title = document.createElement("h3");
    title.textContent = room.name;
    const type = document.createElement("p");
    type.className = "room-type";
    type.textContent = room.type;
    const info = document.createElement("p");
    info.className = "room-info";
    info.textContent = room.info;
    const bookingLink = document.createElement("a");
    bookingLink.className = "button";
    bookingLink.href = "booking.html?roomId=" + encodeURIComponent(room.id);
    bookingLink.textContent = "Book This Room";
    card.appendChild(image);
    card.appendChild(title);
    card.appendChild(type);
    card.appendChild(info);
    card.appendChild(bookingLink);
    roomList.appendChild(card);
  });
}

// Add rooms to the booking form when it is on this page.
if (roomChoice) {
  rooms.forEach(function (room) {
    const option = document.createElement("option");
    option.value = room.id;
    option.textContent = room.name + " (" + room.type + ")";
    roomChoice.appendChild(option);
  });

  const selectedRoom = new URLSearchParams(window.location.search).get("roomId");
  if (selectedRoom) roomChoice.value = selectedRoom;
  displaySelectedRoom();
  displayBlockedTimes();
  roomChoice.addEventListener("change", displaySelectedRoom);
  roomChoice.addEventListener("change", displayBlockedTimes);
}

// Display existing bookings.
function displayReservations() {
  if (!reservationList) return;

  reservationList.innerHTML = "";
  document.getElementById("no-reservations").hidden = reservations.length > 0;
  document.getElementById("reservation-count").textContent =
    reservations.length + (reservations.length === 1 ? " booking" : " bookings");

  reservations.forEach(function (reservation) {
    const room = rooms.find(function (item) {
      return String(item.id) === String(reservation.roomId);
    });

    const row = document.createElement("div");
    row.className = "reservation";
    const details = document.createElement("div");
    const title = document.createElement("strong");
    title.textContent = reservation.name + " — " + (room ? room.name : "Room no longer available");
    const dateTime = document.createElement("p");
    const duration = Number(reservation.duration) || 1;
    dateTime.textContent = reservation.date + " at " + reservation.time + " · " +
      duration + (duration === 1 ? " hour" : " hours");
    const cancelButton = document.createElement("button");
    cancelButton.className = "cancel";
    cancelButton.dataset.reservation = reservation.id;
    cancelButton.textContent = "Cancel";
    details.appendChild(title);
    details.appendChild(dateTime);
    row.appendChild(details);
    row.appendChild(cancelButton);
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

function bookingOverlapsExisting(roomId, date, time, duration) {
  const requestedStart = new Date(date + "T" + time).getTime();
  if (!Number.isFinite(requestedStart)) return false;

  const hourInMilliseconds = 60 * 60 * 1000;
  const requestedEnd = requestedStart + duration * hourInMilliseconds;

  return reservations.some(function (reservation) {
    if (String(reservation.roomId) !== roomId) return false;

    const existingStart = new Date(reservation.date + "T" + reservation.time).getTime();
    if (!Number.isFinite(existingStart)) return false;

    const existingDuration = Number(reservation.duration) || 1;
    const existingEnd = existingStart + existingDuration * hourInMilliseconds;
    return requestedStart < existingEnd && existingStart < requestedEnd;
  });
}

// Validate the form and create a booking if the time slot is available.
const bookingForm = document.getElementById("booking-form");
if (bookingForm) {
  const dateInput = document.getElementById("date");
  const timeInput = document.getElementById("time");
  const durationInput = document.getElementById("duration");
  const message = document.getElementById("message");
  const submitButton = bookingForm.querySelector('button[type="submit"]');
  const unavailableMessage = "This room is already booked during that time. Choose another time or a shorter duration.";

  function updateBookingAvailability() {
    const duration = Number(durationInput.value);
    const validDuration = Number.isInteger(duration) && duration >= 1 && duration <= 4;
    const hasDateAndTime = roomChoice.value && dateInput.value && timeInput.value;
    const alreadyBooked = validDuration && hasDateAndTime &&
      bookingOverlapsExisting(roomChoice.value, dateInput.value, timeInput.value, duration);

    submitButton.disabled = alreadyBooked;

    if (alreadyBooked) {
      message.textContent = unavailableMessage;
      message.className = "message error";
    } else if (message.textContent === unavailableMessage) {
      message.textContent = "";
      message.className = "message";
    }

    return alreadyBooked;
  }

  roomChoice.addEventListener("change", updateBookingAvailability);
  dateInput.addEventListener("change", updateBookingAvailability);
  timeInput.addEventListener("change", updateBookingAvailability);
  durationInput.addEventListener("change", updateBookingAvailability);
  updateBookingAvailability();

  bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const roomId = roomChoice.value;
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;
    const duration = Number(durationInput.value);
    const message = document.getElementById("message");
    message.className = "message";

    if (!Number.isInteger(duration) || duration < 1 || duration > 4) {
      message.textContent = "Choose a duration between 1 and 4 hours.";
      message.classList.add("error");
      return;
    }

    if (updateBookingAvailability()) return;

    reservations.push({
      id: Date.now(),
      name: name,
      roomId: roomId,
      date: date,
      time: time,
      duration: duration
    });

    saveReservations();
    displayBlockedTimes();
    this.reset();
    roomChoice.value = roomId;
    displaySelectedRoom();
    updateBookingAvailability();
    message.textContent = "Booking confirmed.";
    message.classList.add("success");
  });
}

const typeFilter = document.getElementById("type-filter");
if (typeFilter) typeFilter.addEventListener("change", displayRooms);

displayRooms();
displayReservations();
