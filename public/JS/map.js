mapboxgl.accessToken = mapToken; // 👈 constructor se PEHLE

const map = new mapboxgl.Map({
  container: "map",
  style: "mapbox://styles/mapbox/streets-v12",
  projection: "globe",
  zoom: 9,
  center: listing.geometry.coordinates, // starting position [lng, lat]
});

// house icon
const el = document.createElement("div");
el.innerHTML = " 🏠";
el.style.fontSize = "30px";

const marker1 = new mapboxgl.Marker(el)
  .setLngLat(listing.geometry.coordinates)
  .setPopup(
    new mapboxgl.Popup({ offset: 25 }).setHTML(
      `<h4>${listing.title}</h4><p>Exact Location Will Be Provided After Booking</p>`,
    ),
  )
  .addTo(map);
