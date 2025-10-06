import Leaflet from "leaflet"; // import everything from leaflet
import "leaflet/dist/leaflet.css"; // import leaflet css

const ESOC = [49.8692, 8.6198]; // European Space Operations Centre (ESOC), Darmstadt
const map = Leaflet.map("map").setView(ESOC, 13); // create a map object with a center and zoom level
const markerIcon = Leaflet.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconAnchor: [10, 20],
}); // There was an issue with the default marker icon, so we create a new one
Leaflet.marker(ESOC, { icon: markerIcon }).addTo(map); // add a marker to the map at the WBS coordinates

Leaflet.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: '&copy; <a href="https://google.com" target="_blank">Google</a>',
}).addTo(map); // add a tile layer to the map, the tiles are those images that make up the map

const myLocations = [
  {
    name: "Technoseum",
    location: [49.476396, 8.49755],
    description: "Tech/industrial history museum",
  },
  {
    name: "Technik Museum Speyer",
    location: [49.3075, 8.4412],
    description: "Large tech / aviation / naval exhibits",
  },
  {
    name: "German Museum of Technology",
    location: [52.498611, 13.3775],
    description: "Technology museum & science exhibits",
  },
  {
    name: "European Astronaut Centre (EAC), Cologne",
    location: [50.8512, 7.1253],
    description: "Training & astronaut‐related facilities (ESA)",
  },
  {
    name: "European Space Operations Centre (ESOC), Darmstadt",
    location: [49.8692, 8.6198],
    description: "Mission control for ESA unmanned spacecraft",
  },
  {
    name: "Hermann Oberth Space Travel Museum, Feucht (Bavaria)",
    location: [49.3717, 11.207],
    description: "Space technology & history museum",
  },
  {
    name: "Center of Applied Space Technology and Microgravity (ZARM), Bremen",
    location: [53.1103, 8.8579],
    description: "Research in space tech, microgravity",
  },
];

// Add markers to the map with a popup
myLocations.forEach(location => {
  Leaflet.marker(location.location, { icon: markerIcon })
    .bindPopup(`<b>${location.name}</b><br>${location.description}`)
    .addTo(map);
});

// Set the view to the bounds of all markers
const bounds = Leaflet.latLngBounds(
  myLocations.map((location) => location.location)
);
map.fitBounds(bounds);
