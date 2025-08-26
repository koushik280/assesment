const User = require("../model/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

class HomeController {
  async getLoginPage(req, res) {
    res.render("loginform"); // Flash messages are in res.locals
  }

  async getRegisterPage(req, res) {
    res.render("register"); // Flash messages are in res.locals
  }
  async dashboard(req, res) {
    res.render("dashboard", {
      username: req.user.name,
      email: req.user.email,
      id: req.user.id,
    });
  }

  // POST Routes REGISTER

  async register(req, res) {
    try {
      const { uname, email, password } = req.body;

      if (!uname || !email || !password) {
        req.flash("error_msg", "All fields are required");
        return res.redirect("/register");
      }

      const existingUser = await User.findOne({ email });
      if (existingUser) {
        req.flash("error_msg", "Email already registered");
        return res.redirect("/register");
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const newUser = new User({
        username: uname,
        email,
        password: hashedPassword,
      });
      await newUser.save();

      req.flash("success_msg", "Registration successful! Please login.");
      return res.redirect("/login");
    } catch (error) {
      console.error(error);
      req.flash("error_msg", "Something went wrong. Please try again.");
      return res.redirect("/register");
    }
  }

  // POST ROUTES LOGIN

  async postLogin(req, res) {
    const { email, password } = req.body;

    try {
      if (!email || !password) {
        req.flash("error_msg", "All fields are required");
        return res.redirect("/login");
      }

      const user = await User.findOne({ email });
      if (!user) {
        req.flash("error_msg", "Invalid email or password");
        return res.redirect("/login");
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        req.flash("error_msg", "Invalid email or password");
        return res.redirect("/login");
      }

      // Generate JWT
      const payload = { id: user._id, email: user.email, name: user.username };
      const token = jwt.sign(payload, process.env.JWT_SECRET || "mySecretKey", {
        expiresIn: "1h",
      });

      // Store token in HTTP-only cookie
      res.cookie("token", token, {
        httpOnly: true,
        maxAge: 3600000, // 1 hour
      });

      req.flash("success_msg", "Login successful!");
      return res.redirect("/dashboard");
    } catch (error) {
      console.error(error);
      req.flash("error_msg", "Something went wrong. Please try again.");
      return res.redirect("/login");
    }
  }

  // Inside HomeController class
  async logout(req, res) {
    try {
      // Clear the cookie
      res.clearCookie("token");

      req.flash("success_msg", "You have been logged out successfully.");
      return res.redirect("/login");
    } catch (err) {
      console.error("Logout error:", err);
      req.flash("error_msg", "Something went wrong while logging out.");
      return res.redirect("/dashboard");
    }
  }
}

module.exports = new HomeController();
