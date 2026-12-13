const { rooms, get, add, loadReservations, saveReservations } = window.Roomly;
let reservations = loadReservations();

function displayReservations() {
  const list = get("reservation-list");
  list.innerHTML = "";
  get("no-reservations").hidden = reservations.length > 0;
  get("reservation-count").textContent =
    reservations.length + (reservations.length === 1 ? " booking" : " bookings");

  reservations.forEach(item => {
    const room = rooms.find(room => String(room.id) === String(item.roomId));
    const row = add(list, "div", "", "reservation");
    const details = add(row, "div");
    add(details, "strong", item.name + " — " +
      (room ? room.name : "Room no longer available"));
    const hours = Number(item.duration) || 1;
    add(details, "p", item.date + " at " + item.time + " · " +
      hours + (hours === 1 ? " hour" : " hours"));
    const cancel = add(row, "button", "Cancel", "cancel");
    cancel.dataset.reservation = item.id;
  });
}

get("reservation-list").addEventListener("click", event => {
  const button = event.target.closest("[data-reservation]");
  if (!button) return;
  reservations = reservations.filter(item => item.id !== Number(button.dataset.reservation));
  saveReservations(reservations);
  displayReservations();
});

displayReservations();
