const express = require("express");
const router = express.Router();
const { customers, accountApplications } = require("../models/data");

router.get("/", (req, res) => {
  res.json(customers);
});

router.post("/apply", (req, res) => {
  const application = {
    id: accountApplications.length + 1,
    ...req.body,
    status: "Pending"
  };

  accountApplications.push(application);
  res.json({ message: "Account application submitted", application });
});

router.get("/applications", (req, res) => {
  res.json(accountApplications);
});

module.exports = router;