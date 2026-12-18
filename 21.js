// Data types
let num = 2500;
let str = "Customer";
let bool = true;
let empty = null;
let undef;
let obj = { store: "SmartMart" };
let arr = [0, 10, 20];

// Inputs
let customerName = prompt("Enter customer's name:");
let purchaseAmount = Number(prompt("Enter purchase amount:"));
let isPremium = confirm("Is the customer a premium member?");

// Comparisons & logical check
let isAbove2000 = purchaseAmount >= 2000;
let isPremiumAndAbove2000 = isPremium && isAbove2000;

// Ternary discount rate
let discountRate = purchaseAmount < 2000 ? 0 : (isPremium ? 0.2 : 0.1);

// Arithmetic & assignment operators
let discountAmount = 0;
discountAmount += purchaseAmount * discountRate;

let finalAmount = purchaseAmount;
finalAmount -= discountAmount;

let status = isPremium ? "Premium" : "Regular";

// Output
alert(
  "Customer: " + customerName +
  "\nPurchase Amount: ₹" + purchaseAmount +
  "\nMembership: " + status +
  "\nDiscount: ₹" + discountAmount +
  "\nFinal Payable Amount: ₹" + finalAmount
);