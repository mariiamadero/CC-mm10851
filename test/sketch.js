let map = L.map("map", { zoomControl: false }).setView([40.7175, -73.957], 15);
L.control.zoom({ position: "bottomleft" }).addTo(map);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: "&copy; OpenStreetMap contributors"
}).addTo(map);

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

L.polyline(route, { color: "white", weight: 8, opacity: 0.9 }).addTo(map);
let line = L.polyline(route, { color: "#6b2fa0", weight: 4 }).addTo(map);
map.fitBounds(line.getBounds(), { padding: [40, 40] });

let pins = [
  {
    position: [40.71270, -73.94153],
    photo: "willmsburg/IMG_1590.jpeg",
    desc: "The walk started with a construction lot, abandoned. This was one of many seen throughout the walk. This ties more into permitting and the city’s development. The city is constantly changing, and this is a prime example of that."
  },
  {
    position: [40.71263, -73.94220],
    photo: "willmsburg/IMG_1611.jpeg",
    desc: "The architectural contrast between the two bulidngs was ironic and dark."
  },
  {
    position: [40.71263, -73.94230],
    photo:  "willmsburg/IMG_1612.jpeg",
    desc: "A build on the contrast."
  },
  {
    position: [40.71257, -73.94279],
    title: "Pin 2",
    photo: "willmsburg/IMG_1621.jpeg",
    desc: "Further emphasis on the architecture, alongside the Citi Bike riders. Citi Bike usage has drastically increased within the last 5 years, especially following a major expansion into the outer boroughs that was announced under the de Blasio administration and continued under Adams."
  },
  {
    position: [40.71232, -73.94541],
    photo: "willmsburg/IMG_1630.jpeg",    
    desc: "Emphasis on another empty lot."
  },
  {
    position: [40.71213, -73.94716],
    photo: "willmsburg/IMG_1639.jpeg",
    desc: "Contrast between architecture right on the intersection of Leonard and Powell St."
  },
  {
    position: [40.71326, -73.94915],
    photo: "willmsburg/IMG_1648.jpeg",
    desc: "A person takes out a bike from a Citi Bike dock, a small moment that reflects a much bigger shift in how New Yorkers get around. Citi Bike ridership more than doubled between 2019 and 2024, and riders took more than 45 million trips in 2025, about 70% of them on e-bikes. With personal bikes locked up in the foreground and shared bikes docked across the street, the photo shows how much cycling is part of daily life in Williamsburg."
  },
  {
    position: [40.71398, -73.94928],
    photo: "willmsburg/IMG_1650.jpeg",
    desc: "Pre-war walk-up apartment buildings with brick facades, carved stone details and iron fire escapes, which was very typical of New York's early 20th century housing."
  },
  {
    position: [40.71648, -73.94967],
    photo: "willmsburg/IMG_1654.jpeg",
    desc: "The contrast in architecture became more apparant at this point of the walk. There was an increase in modern, new residentials, especially inching closer to McCarren Park."
  },
  {
    position: [40.71708, -73.94979],
    photo: "willmsburg/IMG_1656.jpeg",
    desc: "Another construction plot with a new residential."
  },
  {
    position: [40.71789, -73.94990],
    photo: "willmsburg/IMG_1663.jpeg",
    desc: "A peek at the pieces inside a local furniture gallery. You could find sculptural decor and art."
  },
  {
    position: [40.71914, -73.95013],
    photo: "willmsburg/IMG_1665.jpeg",
    desc: "A flashy residential off McCarren Park."
  },
  {
    position: [40.72170, -73.95055],
    photo: "willmsburg/IMG_1673.jpeg",
    desc: "At the corner of Lormier and Driggs was a busy restaurant space packed with majority big groups of people."
  },
  {
    position: [40.72295, -73.95123],
    photo: "willmsburg/IMG_1677.jpeg",
    desc: "The architectural contrast."
  },
  {
    position: [40.72345, -73.95153],
    photo: "willmsburg/IMG_1680.jpeg",
    desc: "Another busy intersection off Nassau Avenue."
  },
  {
    position: [40.72114, -73.95410],
    title: "Pin 7",
    photo: "willmsburg/IMG_1684.jpeg",
  },
  {
    position: [40.72028, -73.95501],
    photo: "willmsburg/IMG_1687.jpeg",
  },
  {
    position: [40.71955, -73.95581],
    photo: "willmsburg/IMG_1691.mov",
    desc: "A busy intersection on Bedford and N 10th Street. A very loud and packed corner with people and constant movement. This is a big shift from the quieter residential blocks earlier in the walk."
  },
  {
    position: [40.71937, -73.95597],
    photo: "willmsburg/IMG_1692.jpeg",
    desc: "A closed off deli."
  },
  {
    position: [40.71686, -73.95869],
    photo: "willmsburg/IMG_1697.jpeg",
  },
  {
    position: [40.71674, -73.95881],
    photo: "willmsburg/IMG_1698.jpeg",
  },
  {
    position: [40.71632, -73.95925],
    photo: "willmsburg/IMG_1699.jpeg",
    desc: "Whole Foods stacked in a flashy, glass building with both Equinox and Citibank."
  },
  {
    position: [40.71587, -73.95975],
    photo: "willmsburg/IMG_1704.jpeg",
    desc: "Says enough."
  },
  {
    position: [40.71592, -73.96057],
    title: "Pin 16",
    photo: "willmsburg/IMG_1709.jpeg",
  },
  {
    position: [40.71650, -73.96151],
    photo: "willmsburg/IMG_1715.mov",
  },
  {
    position: [40.71724, -73.96269],
    photo: "willmsburg/IMG_1721.jpeg",
    desc: "New residential building, with new potential retail space on the ground floor. The building is a prime example of the continuous change in character and how upscale this part of Williamsburg has become."
  },
  {
    position: [40.71734, -73.96272],
    photo: "willmsburg/IMG_1722.jpeg",
  },
  {
    position: [40.71694, -73.96314],
    photo: "willmsburg/IMG_1725.jpeg",
 },
  {
    position: [40.71603, -73.96411],
    photo: "willmsburg/IMG_1730.jpeg",
  },
  {
    position: [40.71579, -73.96433],
    photo: "willmsburg/IMG_1733.jpeg",
  },
  {
    position: [40.71643, -73.96731],
    photo: "willmsburg/IMG_1762.jpeg",
  },
  {
    position: [40.71576, -73.96624],
    photo: "willmsburg/IMG_1769.jpeg",
    desc: "A massive, new residential/office space in the works. Its estimated time completion is aimed for Fall 2030."
  },
  {
    position: [40.71576, -73.96650],
    photo: "willmsburg/IMG_1766.mov",
    desc: "The walk ends surrounded this construction space, with new studios, yoga spaces, flashy storefronts, etc. It's all designed to catch the eye of newcomers. The two 50-story towers at 280 Kent Avenue will add 1,262 apartments to the waterfront." 
  }
];

let panel = document.getElementById("panel");
let panelPhoto = document.getElementById("panel-photo");
let panelVideo = document.getElementById("panel-video");
let panelDesc = document.getElementById("panel-desc");

// voice memo player (shows up under the description)
let panelAudio = document.createElement("audio");
panelAudio.src = "willmsburg/voicerec.m4a";
panelAudio.controls = true;
panelAudio.style.width = "100%";
panelAudio.style.display = "none";
panelDesc.after(panelAudio);

let currentPin = -1;

function isVideo(file) {
  return file.endsWith(".mov") || file.endsWith(".mp4");
}

function openPanel(p) {
  panelDesc.innerHTML = p.desc || "";
  panelDesc.style.display = p.desc ? "block" : "none";

  // pins 15-23 play the voice memo
  let pinNumber = currentPin + 1;
  let hasMemo = pinNumber >= 15 && pinNumber <= 23;

  panelVideo.muted = hasMemo; // so video sound doesn't talk over the memo

  if (isVideo(p.photo)) {
    panelPhoto.style.display = "none";
    panelVideo.style.display = "block";
    panelVideo.src = p.photo;
    panelVideo.play();
  } else {
    panelVideo.pause();
    panelVideo.style.display = "none";
    panelPhoto.style.display = "block";
    panelPhoto.src = p.photo;
  }

  if (hasMemo) {
    panelAudio.style.display = "block";
    panelAudio.play();
  } else {
    panelAudio.style.display = "none";
    panelAudio.pause();
  }

  panel.classList.add("open");
}

function showPin(i) {
  currentPin = i;
  openPanel(pins[i]);
  zoomToPin(pins[i].position);
}

function closePanel() {
  if (panel.classList.contains("open") == false) {
    return;
  }
  panel.classList.remove("open");
  panelVideo.pause();
  panelAudio.pause();
  currentPin = -1;
  map.flyToBounds(line.getBounds(), { padding: [40, 40] });
}

map.on("click", closePanel);

document.addEventListener("keydown", function (event) {
  if (event.key == "ArrowUp") {
    if (currentPin < pins.length - 1) {
      showPin(currentPin + 1);
    }
  }
  if (event.key == "ArrowDown") {
    if (currentPin > 0) {
      showPin(currentPin - 1);
    }
  }
});

function zoomToPin(position) {
  let zoom = 18; // how close to zoom (bigger = closer)
  let pinPoint = map.project(position, zoom);

  let shift = map.getSize().x * 0.2;
  let centerPoint = L.point(pinPoint.x - shift, pinPoint.y);
  map.flyTo(map.unproject(centerPoint, zoom), zoom);
}

for (let i = 0; i < pins.length; i++) {
  let p = pins[i];

  let icon = L.divIcon({
    className: "pin",
    html: i + 1,
    iconSize: [28, 28]
  });

  let marker = L.marker(p.position, { icon: icon }).addTo(map);

  marker.on("click", function () {
    showPin(i);
  });
  
  // fullscreen: button or F key
function toggleFullscreen() {
  if (document.fullscreenElement) {
    document.exitFullscreen();
  } else {
    document.documentElement.requestFullscreen();
  }
}

let fullscreenControl = L.control({ position: "bottomleft" });

fullscreenControl.onAdd = function () {
  let box = L.DomUtil.create("div", "leaflet-bar");
  let button = L.DomUtil.create("a", "", box);
  button.href = "#";
  button.innerHTML = "⛶";
  button.title = "Fullscreen (F)";

  L.DomEvent.disableClickPropagation(box); // so it doesn't close the panel
  L.DomEvent.on(button, "click", function (event) {
    L.DomEvent.preventDefault(event);
    toggleFullscreen();
  });

  return box;
};

fullscreenControl.addTo(map);

document.addEventListener("keydown", function (event) {
  if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
  if (event.key.toLowerCase() == "f") {
    toggleFullscreen();
  }
});
}