// Use TypeScript's Array.reduce() to build a keyed lookup object from an array of API results. ⁠

interface User {
  id: number;
  name: string;
}

const users: User[] = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
];

// Option1: Use reduce to create a keyed lookup object where the key is the user ID and the value is the user name
const userLookupObject = users.reduce<Record<number, User>>((acc, user) => {
  acc[user.id] = user;
  return acc;
}, {});

console.log(userLookupObject[1]); // { id: 1, name: "Alice" }
console.log(userLookupObject[2]); // { id: 2, name: "Bob" }

// Option2: Use reduce to create a Map where the key is the user ID and the value is the user name
const userLookup = users.reduce((acc, user) => {
  acc.set(user.id, user.name);
  return acc;
}, new Map<number, string>());

console.log(userLookup); // Map { 1 => 'Alice', 2 => 'Bob' }
