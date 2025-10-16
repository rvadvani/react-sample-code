import { create } from "zustand";
import { persist } from "zustand/middleware";

interface Block {
  __id: number;
  device_id: number;
  name: string;
  block: number;
  test_function: number;
  type: string;
  device: string;
  created_at: string;
}

interface BlockStore {
  blocks: Block[];
  addBlock: (block: Block) => void;
  removeBlock: (id: number) => void;
  clearBlocks: () => void;
}

export const useBlockStore = create<BlockStore>()(
  persist(
    (set) => ({
      blocks: [
        {
           __id: 1,
           device_id: 1,
            name: "Block 001",
            block: 34,
            test_function: 34,
            type: "39K",
            device: "Advance Test",
            created_at: "Jun 7",
        },
        {
            __id: 2,
            device_id: 1,
            name: "Block 002",
            block: 45,
            test_function: 16,
            type: "39K",
            device: "Advance Test",
            created_at: "Aug 16"
        },
        {
            __id: 3,
            device_id: 2,
            name: "Block 003",
            block: 45,
            test_function: 25,
            type: "39K",
            device: "Advance Test",
            created_at: "Sept 25"
        },
        {
            __id: 4,
            device_id: 1,
            name: "Block 004",
            block: 45,
            test_function: 44,
            type: "39K",
            device: "Advance Test",
            created_at: "Nov 4"
        }
      ],
      addBlock: (block) => set((state) => ({ blocks: [...state.blocks, block] })),
      removeBlock: (id) => set((state) => ({ blocks: state.blocks.filter((d) => d.__id !== id) })),
      clearBlocks: () => set({ blocks: [] }),
    }),
    {
      name: "block-storage", // 🗂 key in localStorage
      getStorage: () => localStorage, // optional (default)
    }
  )
);
