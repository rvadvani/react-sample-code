import { create } from "zustand";
import { persist } from "zustand/middleware";

interface FunctionsList {
    __id: number;
    test_id: number;
    name: string;
    low: number;
    limit: number;
    high: number;
    soft: number;
    hard: number;
    created_at: string;
}

interface FunctionsListStore {
    function_lists: FunctionsList[];
    addFunctionsList: (function_list: FunctionsList) => void;
    removeFunctionsList: (id: number) => void;
    clearFunctionsLists: () => void;
}

export const useFunctionsListStore = create<FunctionsListStore>()(
    persist(
        (set) => ({
            function_lists: [
                {
            __id: 1,
            test_id: 1,
            name: "Test Function Name 001",
            low: 11,
            limit: 34,
            high: 94,
            soft: 25,
            hard: 77,
            created_at: "Jun 7"
        },
        {
            __id: 2,
            test_id: 2,
            name: "Test Function Name 002",
            low: 16,
            limit: 25,
            high: 92,
            soft: 34,
            hard: 78,
            created_at: "Aug 16"
        },
        {
            __id: 3,
            test_id: 1,
            name: "Test Function Name 003",
            low: 23,
            limit: 45,
            high: 83,
            soft: 28,
            hard: 86,
            created_at: "Sept 25"
        },
        {
            __id: 4,
            test_id: 2,
            name: "Test Function Name 004",
            low: 32,
            limit: 33,
            high: 68,
            soft: 34,
            hard: 97,
            created_at: "Nov 4"
        }
            ],
            addFunctionsList: (function_list) => set((state) => ({ function_lists: [...state.function_lists, function_list] })),
            removeFunctionsList: (id) => set((state) => ({ function_lists: state.function_lists.filter((d) => d.__id !== id) })),
            clearFunctionsLists: () => set({ function_lists: [] }),
        }),
        {
            name: "test-functions-storage", // 🗂 key in localStorage
            getStorage: () => localStorage, // optional (default)
        }
    )
);
