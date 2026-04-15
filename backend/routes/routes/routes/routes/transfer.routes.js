const express = require("express");
const router = express.Router();
const { customers, transfers } = require("../models/data");

router.post("/", (req, res) => {
  const { fromAccount, toAccount, amount } = req.body;

  const sender = customers.find(c => c.accountNumber === fromAccount);
  const receiver = customers.find(c => c.accountNumber === toAccount);

  if (!sender || !receiver) {
    return res.status(404).json({ message: "Account not found" });
  }

  if (Number(amount) <= 0) {
    return res.status(400).json({ message: "Invalid amount" });
  }

  if (sender.balance < Number(amount)) {
    return res.status(400).json({ message: "Insufficient balance" });
  }

  sender.balance -= Number(amount);
  receiver.balance += Number(amount);

  const transfer = {
    id: transfers.length + 1,
    fromAccount,
    toAccount,
    amount: Number(amount),
    status: "Success"
  };

  transfers.push(transfer);

  res.json({ message: "Transfer successful", transfer });
});

router.get("/", (req, res) => {
  res.json(transfers);
});

module.exports = router;