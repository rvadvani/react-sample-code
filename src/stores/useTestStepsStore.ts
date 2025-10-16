import { create } from "zustand";
import { persist } from "zustand/middleware";

interface TestStep {
    __id: number;
    test_id: number;
    name: string;
    position: string;
    created_at: string;
}

interface TestStepStore {
    test_steps: TestStep[];
    addTestStep: (test_step: TestStep) => void;
    removeTestStep: (id: number) => void;
    clearTestSteps: () => void;
}

export const useTestStepStore = create<TestStepStore>()(
    persist(
        (set) => ({
            test_steps: [
                {
                    __id: "1",
                    test_id: 1,
                    name: "Tiger Nixon",
                    position: "System Architect",
                    created_at: "Jun 7"
                },
                {
                    __id: "2",
                    test_id: 2,
                    name: "Garrett Winters",
                    position: "Accountant",
                    created_at: "Aug 16"
                },
            ],
            addTestStep: (test_step) => set((state) => ({ test_steps: [...state.test_steps, test_step] })),
            removeTestStep: (id) => set((state) => ({ test_steps: state.test_steps.filter((d) => d.__id !== id) })),
            clearTestSteps: () => set({ test_steps: [] }),
        }),
        {
            name: "test-steps-storage", // 🗂 key in localStorage
            getStorage: () => localStorage, // optional (default)
        }
    )
);
