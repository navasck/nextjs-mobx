"use client";

import { createContext, useContext, useRef } from "react";
import { RootStore } from "./index";

const StoreContext = createContext<RootStore | null>(null);

export function StoreProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const store = useRef(new RootStore());

  return (
    <StoreContext.Provider value={store.current}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStores() {
  const store = useContext(StoreContext);

  if (!store) {
    throw new Error("StoreProvider is missing");
  }

  return store;
}