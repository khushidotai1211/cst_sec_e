// 1. Menu array of objects (at least 5 food items)
const menu = [
  { id: 101, name: "Margherita Pizza", price: 299, available: true },
  { id: 102, name: "Veg Burger", price: 149, available: true },
  { id: 103, name: "Paneer Tikka Wrap", price: 189, available: true },
  { id: 104, name: "Cold Coffee", price: 120, available: false },
  { id: 105, name: "Pasta Alfredo", price: 349, available: true }
];

// 2. Demonstrate all required JavaScript data types
let sampleNumber = 299;                        // Number
let sampleString = "TasteBite";                  // String
let sampleBoolean = true;                      // Boolean
let promoCode = null;                          // Null
let pendingNote;                               // Undefined
let restaurantInfo = { name: "TasteBite", city: "Chandigarh" }; // Object
let orderHistoryIds = [101, 103];                // Array

// 6. map() - names of all available food items
const availableItemNames = menu
  .filter(item => item.available)
  .map(item => item.name);

// 7. filter() - items with price below ₹200
const budgetItems = menu.filter(item => item.price < 200);

// 8. forEach() - name and price of each available food item
const availableSummary = [];
menu.forEach(item => {
  if (item.available) {
    availableSummary.push(`${item.name} - ₹${item.price}`);
  }
});

// 9. reduce() - total value of all food items in the menu
const totalMenuValue = menu.reduce((sum, item) => sum + item.price, 0);

// 14. Log array utility outputs to console
console.log("Data types check:", {
  sampleNumber: typeof sampleNumber,
  sampleString: typeof sampleString,
  sampleBoolean: typeof sampleBoolean,
  promoCode,
  pendingNote: typeof pendingNote,
  restaurantInfo: typeof restaurantInfo,
  isArray: Array.isArray(orderHistoryIds)
});
console.log("Available item names (map):", availableItemNames);
console.log("Items below ₹200 (filter):", budgetItems);
console.log("Available items (forEach):", availableSummary);
console.log("Total menu value (reduce): ₹" + totalMenuValue);

// 3. Customer inputs
let customerName = prompt("Enter customer's name:") || "Guest";
let itemId = Number(prompt("Enter Item ID to order (101-105):"));
let quantity = Number(prompt("Enter quantity:"));

if (Number.isNaN(quantity) || quantity <= 0) {
  quantity = 1;
}

// 4. Membership confirmation
let isRegisteredMember = confirm("Are you a registered member of the restaurant?");

// 5. find() - search food item by Item ID
const selectedItem = menu.find(item => item.id === itemId);
console.log("Selected item (find):", selectedItem);

if (!selectedItem) {
  alert("Item not found for ID: " + itemId);
} else {
  // 10. Arithmetic and assignment operators for total bill
  let totalAmount = 0;
  totalAmount += selectedItem.price * quantity;

  // 11. Comparison and logical operators
  let isOrderAbove500 = totalAmount >= 500;
  let isEligibleMemberOrder = isRegisteredMember && isOrderAbove500;

  // 12. Ternary operator for discount rate
  let discountRate = !isOrderAbove500
    ? 0
    : (isRegisteredMember ? 0.15 : 0.05);

  let discountAmount = totalAmount * discountRate;
  let finalPayableAmount = totalAmount;
  finalPayableAmount -= discountAmount;

  let memberLabel = isRegisteredMember ? "Registered Member" : "Non-Registered Customer";
  let discountLabel = (discountRate * 100) + "%";

  console.log("Order checks:", { isOrderAbove500, isEligibleMemberOrder, discountRate });

  // 13. Final billing summary
  alert(
    "=== ORDER BILLING SUMMARY ===\n" +
    "Customer Name       : " + customerName + "\n" +
    "Membership          : " + memberLabel + "\n" +
    "Selected Food Item  : " + selectedItem.name + " (₹" + selectedItem.price + ")\n" +
    "Quantity            : " + quantity + "\n" +
    "Total Amount        : ₹" + totalAmount.toFixed(2) + "\n" +
    "Discount Received   : ₹" + discountAmount.toFixed(2) + " (" + discountLabel + ")\n" +
    "Final Payable Amount: ₹" + finalPayableAmount.toFixed(2)
  );
}