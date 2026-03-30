let currentBalance = 0;
const annualRate = 7;
let incomingAmount = 50000;

function getMonthlyInterest(amount) {
  // Calculates interest for ONE day based on the provided amount
  return (amount / 100) * (annualRate / 12);
}
console.log(getMonthlyInterest(50000));

for (let i = 0; i <= 12; i++) {
  let monthlyInterest = getMonthlyInterest(currentBalance);
  // 1. Calculate the new total
  let updatedBalance = currentBalance + monthlyInterest;

  // 2. CRITICAL STEP: Update currentBalance for the NEXT day
  currentBalance = updatedBalance + incomingAmount;

  console.log(`Month ${i}: INR${currentBalance.toFixed(2)}`);
}

console.log("---------------------------");
console.log(`Final Balance after 1 years : INR${currentBalance.toFixed(2)}`);
