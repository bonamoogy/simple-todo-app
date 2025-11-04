const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { User } = require("../models");

const JWT_SECRET = process.env.JWT_SECRET || "change_this_secret";

exports.register = async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password)
      return res.status(400).json({ message: "username & password required" });

    const existing = await User.findOne({ where: { username } });
    if (existing)
      return res.status(400).json({ message: "username already used" });

    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ username, password: hash });

    return res.json({ id: user.id, username: user.username });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "server error" });
  }
};

exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password)
      return res.status(400).json({ message: "username & password required" });

    const user = await User.findOne({ where: { username } });
    if (!user) return res.status(401).json({ message: "invalid credentials" });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(401).json({ message: "invalid credentials" });

    const token = jwt.sign(
      { id: user.id, username: user.username },
      JWT_SECRET,
      { expiresIn: "8h" }
    );

    return res.json({
      token,
      user: {
        id: user.id,
        username: user.username,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "server error" });
  }
};
