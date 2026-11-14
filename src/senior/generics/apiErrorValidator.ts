interface ApiError {
  message: string;
  code: number;
}

// const request: Promise<unknown> = new Promise((resolve) =>
//   setTimeout(() => resolve({ message: "Error", code: 403 }), 1000),
// );
const request: Promise<unknown> = new Promise((resolve) =>
  setTimeout(() => resolve({ id: 123, name: "Alice" }), 1000),
);

function isApiError(data: unknown): data is ApiError {
  // Тут ми перевіряємо:
  // 1. Чи є значення об'єктом.
  // 2. Чи не є воно null.
  // 3. Чи існує code і чи це число.
  // 4. Чи є message рядком.
  if (typeof data !== "object" || data === null) {
    return false;
  }
  const apiError = data as ApiError;
  return (
    typeof apiError.message === "string" && typeof apiError.code === "number"
  );
}

async function main() {
  let response = await request;
  if (isApiError(response)) {
    console.log(response.message);
    console.log(response.code);
  } else {
    throw Error("Invalid API Error");
  }
}

main();
