const myPromise = new Promise((resolve, reject) => {
  // Simulate an asynchronous operation (e.g., an API call)
  setTimeout(() => {
    const success = false; // Placeholder for actual operation outcome
    if (success) {
      resolve("Operation successful!"); // Call resolve on success
    } else {
      reject(new Error("Operation failed!")); // Call reject on failure
    }
  }, 1000);
});

// Using .then(), .catch(), and .finally() to handle the promise
myPromise
  .then((value) => {
    console.log(value); // Logs "Operation successful!"
  })
  .catch((error) => {
    console.error(error.message); // Logs "Operation failed!" if rejected
  })
  .finally(() => {
    console.log("Promise operation finished."); // Runs in both cases
  });

// Using async/await for better readability and error handling
async function handlePromise() {
  try {
    const value = await myPromise;
    console.log(value); // Logs "Operation successful!"
  } catch (error) {
    console.error(error instanceof Error ? error.message : error); // Logs "Operation failed!" if rejected
  } finally {
    console.log("Promise operation finished."); // Runs in both cases
  }
}

handlePromise();
