const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// app.use("/api/accounts", require("./routes/account.routes"));
// app.use("/api/loans", require("./routes/loan.routes"));
// app.use("/api/transfers", require("./routes/transfer.routes"));
app.get("/", (req, res) => {
  res.send("AMEX Bank backend running");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});