let price = prompt("Enter Your Price Here");
let discount = prompt("Enter Your Discount");

let processingOne = 0 - discount;
let processingTwo = price * processingOne;
let lastPrice = price - processingTwo;

console.log("Your Price Is " + price);
console.log("Your Discount Is " + discount);
console.log("Final Price Is " + lastPrice);
