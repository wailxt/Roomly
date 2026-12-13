window.Roomly = {
  rooms: [
    { id: "room-1", name: "Room 1", type: "Class", info: "Projector, board, Wi-Fi", image: "../assets/rooms/Salle-1.jpg" },
    { id: "room-2", name: "Room 2", type: "Class", info: "Projector, board, Wi-Fi", image: "../assets/rooms/Salle-1.jpg" },
    { id: "room-3", name: "Room 3", type: "Class", info: "Projector, board, Wi-Fi", image: "../assets/rooms/Salle-1.jpg" },
    { id: "room-4", name: "Room 4", type: "Class", info: "Projector, board, Wi-Fi", image: "../assets/rooms/Salle-1.jpg" },
    { id: "lecture-hall-1", name: "Lecture Hall 1", type: "Lecture Hall", info: "Large board, 2 display screens, 1 large display screen, projector", image: "../assets/rooms/Salle-3.jpg" },
    { id: "lecture-hall-2", name: "Lecture Hall 2", type: "Lecture Hall", info: "Board, Wi-Fi, projector", image: "../assets/rooms/Salle-3.jpg" },
    { id: "lecture-hall-3", name: "Lecture Hall 3", type: "Lecture Hall", info: "Board, Wi-Fi, projector", image: "../assets/rooms/Salle-3.jpg" },
    { id: "library", name: "Library", type: "Library", info: "Wi-Fi, books", image: "../assets/rooms/Salle-4.jpg" },
    { id: "workshop-1", name: "Workshop 1", type: "Workshop", info: "3D printers, materials", image: "../assets/rooms/Salle-5.jpg" },
    { id: "workshop-2", name: "Workshop 2", type: "Workshop", info: "3D printers, materials", image: "../assets/rooms/Salle-6.jpg" },
    { id: "meeting-room", name: "Meeting Room", type: "Meeting Room", info: "Display screen, meeting table", image: "../assets/rooms/Salle-8.jpg" },
    { id: "lab-1", name: "Lab 1", type: "Lab", info: "Computers, board, projector, sink", image: "../assets/rooms/Salle_TP-4.jpg" },
    { id: "lab-2", name: "Lab 2", type: "Lab", info: "Computers, board, projector, sink", image: "../assets/rooms/Salle_TP-7.jpg" },
    { id: "lab-3", name: "Lab 3", type: "Lab", info: "Computers, board, projector, sink", image: "../assets/rooms/Salle_TP-9.jpg" },
    { id: "lab-4", name: "Lab 4", type: "Lab", info: "Computers, board, projector, sink", image: "../assets/rooms/Salle_TP-10.jpg" }
  ],

  get(id) {
    return document.getElementById(id);
  },

  add(parent, tag, text = "", className = "") {
    const element = document.createElement(tag);
    if (className) element.className = className;
    element.textContent = text;
    parent.appendChild(element);
    return element;
  },

  loadReservations() {
    return JSON.parse(localStorage.getItem("roomlyReservations")) || [];
  },

  saveReservations(reservations) {
    localStorage.setItem("roomlyReservations", JSON.stringify(reservations));
  }
};
