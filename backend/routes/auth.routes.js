const express = require("express");
const router = express.Router();
const { customers, employees, admins } = require("../models/data");

router.post("/admin-login", (req, res) => {
  const { username, password } = req.body;
  const user = admins.find(u => u.username === username && u.password === password);

  if (!user) {
    return res.status(401).json({ message: "Invalid admin login" });
  }

  res.json({ message: "Admin login success", user });
});

router.post("/employee-login", (req, res) => {
  const { username, password } = req.body;
  const user = employees.find(u => u.username === username && u.password === password);

  if (!user) {
    return res.status(401).json({ message: "Invalid employee login" });
  }

  res.json({ message: "Employee login success", user });
});

router.post("/customer-login", (req, res) => {
  const { username, password } = req.body;
  const user = customers.find(u => u.username === username && u.password === password);

  if (!user) {
    return res.status(401).json({ message: "Invalid customer login" });
  }

  res.json({ message: "Customer login success", user });
});

module.exports = router;