"use client";

import { useEffect, useState } from "react";
import { Provider } from "react-redux";
import { learnerIdentified } from "./learnerSlice";
import { fetchProgress } from "./progressSlice";
import { makeStore } from "./store";

const KEY = "bitmimo.learnerId";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [store] = useState(makeStore);

  useEffect(() => {
    let id: string | null = null;
    try {
      id = localStorage.getItem(KEY);
      if (!id) {
        id = crypto.randomUUID();
        localStorage.setItem(KEY, id);
      }
    } catch {
      id = crypto.randomUUID(); // storage blocked: progress lasts for this visit only
    }
    store.dispatch(learnerIdentified(id));
    store.dispatch(fetchProgress(id));
  }, [store]);

  return <Provider store={store}>{children}</Provider>;
}
