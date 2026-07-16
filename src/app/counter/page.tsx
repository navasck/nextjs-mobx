"use client";

import { observer } from "mobx-react-lite";
import { useStores } from "@/stores/store-provider";

function Counter() {
  const { counterStore } = useStores();

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 p-6">
      <div className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-xl">
        <h2 className="text-center text-2xl font-bold text-slate-800">
          MobX Counter
        </h2>

        <div className="my-8 flex justify-center">
          <div className="flex h-32 w-32 items-center justify-center rounded-full bg-blue-50 shadow-inner">
            <span className="text-5xl font-bold text-blue-600">
              {counterStore.count}
            </span>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => counterStore.decrement()}
            className="flex-1 rounded-lg bg-red-500 px-4 py-3 text-xl font-semibold text-white transition hover:bg-red-600 active:scale-95"
          >
            −
          </button>

          <button
            onClick={() => counterStore.increment()}
            className="flex-1 rounded-lg bg-green-500 px-4 py-3 text-xl font-semibold text-white transition hover:bg-green-600 active:scale-95"
          >
            +
          </button>
        </div>

        <button
          onClick={() => counterStore.reset()}
          className="mt-4 w-full rounded-lg border border-slate-300 bg-slate-100 px-4 py-3 font-medium text-slate-700 transition hover:bg-slate-200 active:scale-95"
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default observer(Counter);