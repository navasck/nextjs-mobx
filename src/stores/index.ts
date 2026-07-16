import { CounterStore } from "./counter-store";
import { UserStore } from "./user-store";

export class RootStore {
  counterStore: CounterStore;
  userStore: UserStore;

  constructor() {
    this.counterStore = new CounterStore();
    this.userStore = new UserStore();
  }
}

export const rootStore = new RootStore();