import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ICollaction } from "./collaction.types";

export const useCollaction = create<ICollaction>()(persist((set) => ({
   collactions: [],
   addToCollaction: (item) => {
    set((state) => ({
        collactions: [...state.collactions, item],
    }))
   },
   removeFromCollaction: (name) => {
    set((state) => ({
        collactions: state.collactions.filter((el) => el.name !== name)
    }))
   },
}),  {name: "collaction"}))