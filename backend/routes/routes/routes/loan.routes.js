const express = require("express");
const router = express.Router();
const { loans } = require("../models/data");

router.post("/apply", (req, res) => {
  const loan = {
    id: loans.length + 1,
    ...req.body,
    status: "Pending"
  };

  loans.push(loan);
  res.json({ message: "Loan application submitted", loan });
});

router.get("/", (req, res) => {
  res.json(loans);
});

module.exports = router;