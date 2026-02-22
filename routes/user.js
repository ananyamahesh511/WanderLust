const express = require("express");
const router = express.Router();
const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");
const userController = require("../controllers/users.js");

router
  .route("/signup")
  //get user-signup
  .get(userController.renderSignupForm)

  //post-user signup
  .post(wrapAsync(userController.signup));

router
  .route("/login")
  //get user-login 
  .get(userController.renderLoginForm)

  //post user-login
  .post(
    saveRedirectUrl,
    passport.authenticate("local", {
      failureRedirect: "/login",
      failureFlash: true,
    }),
    userController.login,
  );

//get logout-user
router.get("/logout", userController.logout);

module.exports = router;
