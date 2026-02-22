mapboxgl.accessToken = window.mapData.mapToken;

const listing = window.mapData.listing;
// const location = window.mapData.location;
console.log("Coordinates:", listing.geometry.coordinates);

const map = new mapboxgl.Map({
  container: "map",
  style: "mapbox://styles/mapbox/streets-v12",
  center: listing.geometry.coordinates,
  zoom: 9,
});

map.on("load", () => {
  map.resize();

  const marker = new mapboxgl.Marker({ color: "red" })
  .setLngLat(listing.geometry.coordinates)

  .setPopup(new mapboxgl.Popup({offset: 25})
    .setHTML(`<h4>${listing.title}</h4><p>Exact location will be provided after booking</p>`)
  )

  .addTo(map);
});