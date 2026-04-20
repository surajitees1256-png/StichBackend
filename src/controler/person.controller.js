const Person = require("../model/person.model.js");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


// ✅ REGISTER
const register = async (req, res) => {
  try {
    const { name, mobile, role, username, email, password } = req.body;

    const userExist = await Person.findOne({ email });

    if (userExist) {
      return res.status(400).json({
        message: "❌ User already exists",
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await Person.create({
      name,
      mobile,
      role: role || "user", // ✅ default role
      username,
      email,
      password: hashedPassword,
    });

    res.status(201).json({
      message: "✅ User registered successfully",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });

  } catch (error) {
    res.status(500).json({
      message: "❌ Register error",
      error: error.message,
    });
  }
};


// ✅ LOGIN
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await Person.findOne({ email });

    if (!user) {
      return res.status(400).json({
        message: "❌ User not found",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "❌ Invalid credentials",
      });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      "secretkey",
      { expiresIn: "1d" }
    );

    res.status(200).json({
      message: "✅ Login successful",
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });

  } catch (error) {
    res.status(500).json({
      message: "❌ Login error",
      error: error.message,
    });
  }
};

module.exports = { register, login };