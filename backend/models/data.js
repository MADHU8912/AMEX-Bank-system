const customers = [
  { id: 1, name: "Nikhil", username: "nikhil", password: "1234", balance: 5000, accountNumber: "100001" },
  { id: 2, name: "Abhi", username: "abhi", password: "1234", balance: 7000, accountNumber: "100002" }
];

const employees = [
  { id: 1, name: "Ravi", username: "ravi", password: "1234", role: "employee" }
];

const admins = [
  { id: 1, name: "Admin", username: "admin", password: "1234", role: "admin" }
];

const accountApplications = [];
const loans = [];
const transfers = [];

module.exports = {
  customers,
  employees,
  admins,
  accountApplications,
  loans,
  transfers
};