/* 
Full mini module: 
  ApiClient 
  + validator 
  + mapper 
  + cache 
*/

class ApiClient {
  async get(url: string): Promise<unknown> {
    const response = await fetch(url);
    return response.json();
  }
}

interface ApiUser {
  user_id: number;
  full_name: string;
  email: string;
}

function isApiUser(obj: unknown): obj is ApiUser {
  if (typeof obj !== "object" || obj === null) {
    return false;
  }
  const apiUser = obj as ApiUser;
  return (
    typeof apiUser.user_id === "number" &&
    typeof apiUser.full_name === "string" &&
    typeof apiUser.email === "string"
  );
}

interface User {
  id: number;
  name: string;
  email: string;
}

function mapUser(data: ApiUser): User {
  return {
    id: data.user_id,
    name: data.full_name,
    email: data.email,
  };
}

class Cache<T> {
  private storage = new Map<string, T>();

  set(key: string, value: T): void {
    this.storage.set(key, value);
  }

  get(key: string): T | undefined {
    return this.storage.get(key);
  }

  has(key: string): boolean {
    return this.storage.has(key);
  }
}

class UserService {
  constructor(
    private apiClient: ApiClient,
    private cache: Cache<User>,
  ) {}

  async getUser(id: number): Promise<User> {
    const cacheKey = `user-${id}`;

    if (this.cache.has(cacheKey)) {
      return this.cache.get(cacheKey)!;
    }

    // const rawData = await this.apiClient.get(`/users/${id}`);
    const rawData: unknown = {
      user_id: 1,
      full_name: "John Smith",
      email: "john@test.com",
    };

    if (!isApiUser(rawData)) {
      throw new Error("Invalid API response");
    }

    const user = mapUser(rawData);

    this.cache.set(cacheKey, user);

    return user;
  }
}

async function main() {
  const apiClient = new ApiClient();
  const cache = new Cache<User>();

  const userService = new UserService(apiClient, cache);

  const user = await userService.getUser(1);

  console.log(user.id);
  console.log(user.name);
  console.log(user.email);
}

main();
