const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");
const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");
const listingController = require("../controllers/listings.js");
const multer = require('multer');
//STORE FILES
const {storage} = require("../cloudConfig.js");
const upload = multer({storage});

//NEW ROUTE
router.get("/new", isLoggedIn, listingController.renderNewForm);

router
  .route("/")
  //INDEX route
  .get(wrapAsync(listingController.index))
  
  //CREATE route
  .post(
    isLoggedIn,
    validateListing,
    upload.single('listing[image][url]'),
    wrapAsync(listingController.createListing),
  );

router
  .route("/:id")
  //SHOW route
  .get(wrapAsync(listingController.showListing))

  //UPDATE route
  .put(
    isLoggedIn,
    isOwner,
    upload.single('listing[image][url]'),
    validateListing,
    wrapAsync(listingController.updateListing),
  )

  //DELETE route
  .delete(isLoggedIn, isOwner, wrapAsync(listingController.destroyListing));

//EDIT route
router.get(
  "/:id/edit",
  isLoggedIn,
  isOwner,
  wrapAsync(listingController.renderEditForm),
);

module.exports = router;
