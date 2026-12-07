// map 
let map = L.map("map").setView([40.7175, -73.957], 15);

// actual id map
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: "&copy; OpenStreetMap contributors"
}).addTo(map);

// light gray, very minimal (gets blurry when zoomed in close)
// L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}", {
//   maxZoom: 19,
//   maxNativeZoom: 16,
//   attribution: "Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ, &copy; OpenStreetMap contributors"
// }).addTo(map);

// route
let route = [
  [40.71270, -73.94153],
  [40.71256, -73.94317],
  [40.71246, -73.94356],
  [40.71250, -73.94379],
  [40.71236, -73.94442],
  [40.71201, -73.94897],
  [40.71322, -73.94923],
  [40.71354, -73.94919],
  [40.71390, -73.94932],
  [40.71403, -73.94923],
  [40.71448, -73.94944],
  [40.71650, -73.94967],
  [40.71679, -73.94983],
  [40.71686, -73.94969],
  [40.71736, -73.94993],
  [40.71767, -73.94987],
  [40.72171, -73.95056],
  [40.72216, -73.95086],
  [40.72245, -73.95090],
  [40.72346, -73.95156],
  [40.72057, -73.95473],
  [40.72029, -73.95487],
  [40.72035, -73.95492],
  [40.72050, -73.95471],
  [40.71985, -73.95556],
  [40.71952, -73.95577],
  [40.71958, -73.95579],
  [40.71828, -73.95723],
  [40.71734, -73.95812],
  [40.71691, -73.95868],
  [40.71672, -73.95877],
  [40.71646, -73.95916],
  [40.71559, -73.96005],
  [40.71613, -73.96081],
  [40.71700, -73.96240],
  [40.71732, -73.96278],
  [40.71684, -73.96317],
  [40.71578, -73.96434],
  [40.71641, -73.96656],
  [40.71670, -73.96703],
  [40.71666, -73.96720],
  [40.71650, -73.96717],
  [40.71643, -73.96687],
  [40.71635, -73.96686],
  [40.71632, -73.96706],
  [40.71579, -73.96730],
  [40.71575, -73.96765],
  [40.71509, -73.96798],
  [40.71511, -73.96783],
  [40.71496, -73.96771],
  [40.71425, -73.96772],
  [40.71410, -73.96757],
  [40.71402, -73.96724],
  [40.71417, -73.96761],
  [40.71229, -73.96770],
  [40.71412, -73.96756],
  [40.71403, -73.96762],
  [40.71421, -73.96791],
  [40.71413, -73.96815],
  [40.71421, -73.96835],
  [40.71638, -73.96740],
  [40.71643, -73.96726],
  [40.71613, -73.96613],
  [40.71586, -73.96628],
  [40.71573, -73.96620],
  [40.71576, -73.96650]
];

let line = L.polyline(route, { color: "purple", weight: 5 }).addTo(map);
map.fitBounds(line.getBounds());
let pins = [
  {
    position: [40.71270, -73.94153],
    title: "Start",
    photo: "full.williamsburg/IMG_1590.jpeg",
    desc: "Write the history and your notes about this spot here."
  },
  {
    position: [40.71263, -73.94220],
    title: "Pin 2",
    photo: "full.williamsburg/IMG_1611.jpeg",
    desc: "Write the history and your notes about this spot here."
  },
  {
    position: [40.71263, -73.94230],
    title: "Pin 2",
    photo:  "full.williamsburg/IMG_1612.jpeg",
    desc: "Write the history and your notes about this spot here."
  },
  {
    position: [40.71257, -73.94279],
    title: "Pin 2",
    photo: "full.williamsburg/IMG_1621.jpeg",
    desc: "Write the history and your notes about this spot here."
  },
  {
    position: [40.71251, -73.94343],
    title: "Pin 2",
    photo: "full.williamsburg/IMG_1623.jpeg",
    desc: "Write the history and your notes about this spot here."
  },
  {
    position: [40.71240, -73.94463],
    title: "Pin 3",
    photo: "photo2.jpg",
    desc: "Write the history and your notes about this spot here."
  },
  {
    position: [40.71232, -73.94541],
    title: "Pin 2",
    photo: "full.williamsburg/IMG_1630.jpeg",    
    desc: "Write the history and your notes about this spot here."
  },
  {
    position: [40.71213, -73.94716],
    title: "Pin 4",
    photo: "full.williamsburg/IMG_1639.jpeg",
    desc: "Write the history and your notes about this spot here."
  },
  {
    position: [40.71326, -73.94915],
    title: "Pin 5",
    photo: "full.williamsburg/IMG_1648.jpeg",
    desc: "Write the history and your notes about this spot here."
  },
  {
    position: [40.71398, -73.94928],
    title: "Pin 6",
    photo: "full.williamsburg/IMG_1650.jpeg",
    desc: "Write the history and your notes about this spot here."
  },
  {
    position: [40.71648, -73.94967],
    title: "Pin 7",
    photo: "full.williamsburg/IMG_1654.jpeg",
    desc: "Write the history and your notes about this spot here."
  },
  {
    position: [40.71708, -73.94979],
    title: "Pin 8",
    photo: "full.williamsburg/IMG_1656.jpeg",
    desc: "Write the history and your notes about this spot here."
  },
  {
    position: [40.71789, -73.94990],
    title: "Pin 9",
    photo: "full.williamsburg/IMG_1663.jpeg",
    desc: "Write the history and your notes about this spot here."
  },
  {
    position: [40.71914, -73.95013],
    title: "Pin 3: The Park",
    photo: "full.williamsburg/IMG_1666.jpeg",
    desc: "Write the history and your notes about this spot here."
  },
  {
    position: [40.72170, -73.95055],
    title: "Pin 4: The Park",
    photo: "full.williamsburg/IMG_1673.jpeg",
    desc: "Write the history and your notes about this spot here."
  },
  {
    position: [40.72295, -73.95123],
    title: "Pin 4",
    photo: "full.williamsburg/IMG_1677.jpeg",
    desc: "Write the history and your notes about this spot here."
  },
  {
    position: [40.72345, -73.95153],
    title: "Pin 5",
    photo: "full.williamsburg/IMG_1678.jpeg",
    desc: "Write the history and your notes about this spot here."
  },
  {
    position: [40.72114, -73.95410],
    title: "Pin 7",
    photo: "photo4.jpg",
    desc: "Write the history and your notes about this spot here."
  },
  {
    position: [40.72028, -73.95501],
    title: "Pin 8",
    photo: "photo4.jpg",
    desc: "Write the history and your notes about this spot here."
  },
  {
    position: [40.71955, -73.95581],
    title: "Pin 9",
    photo: "photo4.jpg",
    desc: "Write the history and your notes about this spot here."
  },
  {
    position: [40.71937, -73.95597],
    title: "Pin 10",
    photo: "photo4.jpg",
    desc: "Write the history and your notes about this spot here."
  },
  {
    position: [40.71686, -73.95869],
    title: "Pin 11",
    photo: "photo4.jpg",
    desc: "Write the history and your notes about this spot here."
  },
  {
    position: [40.71674, -73.95881],
    title: "Pin 12",
    photo: "photo4.jpg",
    desc: "Write the history and your notes about this spot here."
  },
  {
    position: [40.71632, -73.95925],
    title: "Pin 13",
    photo: "photo4.jpg",
    desc: "Write the history and your notes about this spot here."
  },
  {
    position: [40.71624, -73.95936],
    title: "Pin 14",
    photo: "photo4.jpg",
    desc: "Write the history and your notes about this spot here."
  },
  {
    position: [40.71587, -73.95975],
    title: "Pin 15",
    photo: "photo4.jpg",
    desc: "Write the history and your notes about this spot here."
  },
  {
    position: [40.71592, -73.96057],
    title: "Pin 16",
    photo: "photo4.jpg",
    desc: "Write the history and your notes about this spot here."
  },
  {
    position: [40.71650, -73.96151],
    title: "Pin 17",
    photo: "photo4.jpg",
    desc: "Write the history and your notes about this spot here."
  },
  {
    position: [40.71724, -73.96269],
    title: "Pin 18",
    photo: "photo4.jpg",
    desc: "Write the history and your notes about this spot here."
  },
  {
    position: [40.71734, -73.96272],
    title: "Pin 19",
    photo: "photo4.jpg",
    desc: "Write the history and your notes about this spot here."
  },
  {
    position: [40.71694, -73.96314],
    title: "Pin 20",
    photo: "photo4.jpg",
    desc: "Write the history and your notes about this spot here."
  },
  {
    position: [40.71603, -73.96411],
    title: "Pin 21",
    photo: "photo4.jpg",
    desc: "Write the history and your notes about this spot here."
  },
  {
    position: [40.71579, -73.96433],
    title: "Pin 22",
    photo: "photo4.jpg",
    desc: "Write the history and your notes about this spot here."
  },
  {
    position: [40.71643, -73.96731],
    title: "Pin 23",
    photo: "photo4.jpg",
    desc: "Write the history and your notes about this spot here."
  },
  {
    position: [40.71411, -73.96765],
    title: "Pin 24",
    photo: "photo4.jpg",
    desc: "Write the history and your notes about this spot here."
  },
  {
    position: [40.71576, -73.96624],
    title: "Pin 24",
    photo: "photo4.jpg",
    desc: "Write the history and your notes about this spot here."
  },

  {
    position: [40.71576, -73.96650],
    title: "End",
    photo: "photo5.jpg",
    desc: "Write the history and your notes about this spot here."
  }
];

let panel = document.getElementById("panel");
let panelTitle = document.getElementById("panel-title");
let panelPhoto = document.getElementById("panel-photo");
let panelDesc = document.getElementById("panel-desc");
let closeButton = document.getElementById("close-button");

function openPanel(p) {
  panelTitle.innerHTML = p.title;
  panelPhoto.src = p.photo;
  panelDesc.innerHTML = p.desc;
  panel.classList.add("open");   // adding "open" makes it slide in
}

function closePanel() {
  if (panel.classList.contains("open") == false) {
    return;
  }
  panel.classList.remove("open");
  map.flyToBounds(line.getBounds());
}

closeButton.onclick = closePanel;
map.on("click", closePanel);

function zoomToPin(position) {
  let zoom = 18; // how close to zoom (bigger = closer)
  let pinPoint = map.project(position, zoom);

  let shift = map.getSize().x * 0.2;
  let centerPoint = L.point(pinPoint.x - shift, pinPoint.y);
  map.flyTo(map.unproject(centerPoint, zoom), zoom);
}

for (let i = 0; i < pins.length; i++) {
  let p = pins[i];
  let marker = L.marker(p.position).addTo(map);

  marker.on("click", function () {
    openPanel(p);
    zoomToPin(p.position);
  });
}