import { makeAutoObservable, runInAction } from "mobx";

export interface User {
  id: number;
  name: string;
  email: string;
}

export class UserStore {
  users: User[] = [];
  loading = false;
  error: string | null = null;

  constructor() {
    makeAutoObservable(this);
  }

  async fetchUsers() {
    this.loading = true;
    this.error = null;

    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch users");
      }

      const data: User[] = await response.json();

      runInAction(() => {
        this.users = data;
        this.loading = false;
      });
    } catch (error) {
      runInAction(() => {
        this.loading = false;
        this.error =
          error instanceof Error ? error.message : "Something went wrong";
      });
    }
  }

  get totalUsers() {
    return this.users.length;
  }

  clearUsers() {
    this.users = [];
  }
}