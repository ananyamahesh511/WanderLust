require("dotenv").config({ path: "../.env" });

const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");
const geocodingClient = mbxGeocoding({
  accessToken: process.env.MAP_TOKEN,
});

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderLustDesktopCopy";

main().then( () => {
    console.log("Connected to DB");
}).catch((err) => {
    console.log(err);
});
async function main () {
    await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
    await Listing.deleteMany({});
    // initData.data = initData.data.map((obj) => ({...obj, owner:"69461a3acef447a25a4e860a"}));
    initData.data = await Promise.all(
    initData.data.map(async (obj) => {
      const response = await geocodingClient
        .forwardGeocode({
          query: obj.location,
          limit: 1,
        })
        .send();

      return {
        ...obj,
        owner: "69461a3acef447a25a4e860a",
        geometry: response.body.features[0].geometry,
      };
    })
  );
    await Listing.insertMany(initData.data); // initData refers to data.js & .data refers to the key in data.js
    console.log("Data was initialised");
}

initDB();