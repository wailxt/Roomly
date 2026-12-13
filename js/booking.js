const { rooms, get, add, loadReservations, saveReservations } = window.Roomly;
let reservations = loadReservations();

function displaySelectedRoom() {
  const choice = get("room-choice");
  const preview = get("selected-room-preview");
  const room = rooms.find(room => room.id === choice.value);
  preview.hidden = !room;
  if (!room) return;

  const image = get("selected-room-image");
  image.src = room.image;
  image.alt = room.name;
  get("selected-room-type").textContent = room.type;
  get("selected-room-name").textContent = room.name;
  get("selected-room-info").textContent = room.info;
}

function dateText(date) {
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0")].join("-");
}

function timeText(date) {
  return String(date.getHours()).padStart(2, "0") + ":" +
    String(date.getMinutes()).padStart(2, "0");
}

function blockedTime(item) {
  const start = new Date(item.date + "T" + item.time);
  if (!Number.isFinite(start.getTime())) return item.date + " at " + item.time;

  const end = new Date(start.getTime() + (Number(item.duration) || 1) * 3600000);
  const endText = dateText(end) === item.date
    ? timeText(end)
    : dateText(end) + " " + timeText(end);
  return item.date + " " + item.time + " to " + endText;
}

function displayBlockedTimes() {
  const choice = get("room-choice");
  const list = get("blocked-times-list");
  const empty = get("blocked-times-empty");
  list.innerHTML = "";

  if (!choice.value) {
    empty.textContent = "Select a room to see its blocked times.";
    empty.hidden = false;
    return;
  }

  const bookings = reservations.filter(item => String(item.roomId) === choice.value)
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));

  empty.textContent = "No blocked times for this room.";
  empty.hidden = bookings.length > 0;
  bookings.forEach(item => add(list, "li", blockedTime(item)));
}

function overlaps(roomId, date, time, duration) {
  const start = new Date(`${date}T${time}`).getTime();
  if (!Number.isFinite(start)) return false;
  const end = start + duration * 3600000;

  return reservations.some(item => {
    if (String(item.roomId) !== roomId) return false;
    const existingStart = new Date(`${item.date}T${item.time}`).getTime();
    if (!Number.isFinite(existingStart)) return false;
    return start < existingStart + (Number(item.duration) || 1) * 3600000 &&
      existingStart < end;
  });
}

const roomChoice = get("room-choice");
rooms.forEach(room => {
  const option = add(roomChoice, "option", room.name + " (" + room.type + ")");
  option.value = room.id;
});

const selectedRoom = new URLSearchParams(window.location.search).get("roomId");
if (selectedRoom) roomChoice.value = selectedRoom;
displaySelectedRoom();
displayBlockedTimes();
roomChoice.addEventListener("change", () => {
  displaySelectedRoom();
  displayBlockedTimes();
});

const bookingForm = get("booking-form");
const date = get("date"), time = get("time"), duration = get("duration");
const message = get("message");
const submit = bookingForm.querySelector('button[type="submit"]');
const unavailable = "This room is already booked during that time. Choose another time or a shorter duration.";

function updateAvailability() {
  const hours = Number(duration.value);
  const valid = Number.isInteger(hours) && hours >= 1 && hours <= 4;
  const booked = valid && Boolean(roomChoice.value && date.value && time.value) &&
    overlaps(roomChoice.value, date.value, time.value, hours);
  submit.disabled = booked;
  if (booked || message.textContent === unavailable) {
    message.textContent = booked ? unavailable : "";
    message.className = booked ? "message error" : "message";
  }
  return booked;
}

bookingForm.addEventListener("change", updateAvailability);
updateAvailability();

bookingForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const hours = Number(duration.value);
  message.className = "message";

  if (!Number.isInteger(hours) || hours < 1 || hours > 4) {
    message.textContent = "Choose a duration between 1 and 4 hours.";
    message.classList.add("error");
    return;
  }
  if (updateAvailability()) return;

  const roomId = roomChoice.value;
  reservations.push({
    id: Date.now(),
    name: get("name").value.trim(),
    roomId,
    date: date.value,
    time: time.value,
    duration: hours
  });
  saveReservations(reservations);
  displayBlockedTimes();
  bookingForm.reset();
  roomChoice.value = roomId;
  displaySelectedRoom();
  updateAvailability();
  message.textContent = "Booking confirmed.";
  message.classList.add("success");
});
