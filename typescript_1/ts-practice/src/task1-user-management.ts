// Task 1: User Management System (Lecture 24 — TypeScript for Angular)

// 1. String Enum for UserStatus
enum UserStatus {
  Active = 'Active',
  Inactive = 'Inactive',
  Suspended = 'Suspended',
}

// 2. Function to create and format user details (with default status parameter)
function createUser(
  name: string,
  age: number,
  status: UserStatus = UserStatus.Active
): string {
  return `User: ${name}, Age: ${age}, Status: ${status}`;
}

// 3. Function to calculate total after discount (with optional default 10%)
function calculateDiscount(
  prices: number[],
  discountPercentage: number = 10
): number {
  const total = prices.reduce((sum, price) => sum + price, 0);
  const discountAmount = (total * discountPercentage) / 100;
  return total - discountAmount;
}

// 4. Test cases
console.log(createUser('Alice', 28));
// Expected: "User: Alice, Age: 28, Status: Active"

console.log(createUser('Omar', 32, UserStatus.Suspended));
// Expected: "User: Omar, Age: 32, Status: Suspended"

console.log(calculateDiscount([100, 200, 300], 15));
// Expected: 510 (total 600, minus 15% = 90)

console.log(calculateDiscount([100, 200]));
// Expected: 270 (total 300, minus default 10% = 30)
