const { rooms, get, add } = window.Roomly;

function displayRooms() {
  const list = get("room-list");
  if (!list) return;

  const filter = get("type-filter").value;
  const matches = rooms.filter(room => filter === "all" || room.type === filter);
  list.innerHTML = "";
  get("no-rooms").hidden = matches.length > 0;

  for (const room of matches) {
    const card = add(list, "article", "", "room-card");
    const image = add(card, "img");
    Object.assign(image, { src: room.image, alt: room.name, loading: "lazy" });
    add(card, "h3", room.name);
    add(card, "p", room.type, "room-type");
    add(card, "p", room.info, "room-info");
    const link = add(card, "a", "Book This Room", "button");
    link.href = "booking.html?roomId=" + encodeURIComponent(room.id);
  }
}

get("type-filter").addEventListener("change", displayRooms);
displayRooms();
