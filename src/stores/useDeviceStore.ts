import { create } from "zustand";
import { persist } from "zustand/middleware";

interface Device {
  __id: number;
  name: string;
  block: number;
  test_function: number;
  type: string;
  device: string;
}

interface DeviceStore {
  devices: Device[];
  addDevice: (device: Device) => void;
  removeDevice: (id: number) => void;
  clearDevices: () => void;
}

export const useDeviceStore = create<DeviceStore>()(
  persist(
    (set) => ({
      devices: [
        {
          __id: 1,
          name: "AdvanTest-93K",
          block: 34,
          test_function: 234,
          type: "39K",
          device: "Device 001",
        },
        {
          __id: 2,
          name: "ETS-88",
          block: 45,
          test_function: 293,
          type: "39K",
          device: "Device 002",
        },
      ],
      addDevice: (device) => set((state) => ({ devices: [...state.devices, device] })),
      removeDevice: (id) => set((state) => ({ devices: state.devices.filter((d) => d.__id !== id) })),
      clearDevices: () => set({ devices: [] }),
    }),
    {
      name: "device-storage", // 🗂 key in localStorage
      getStorage: () => localStorage, // optional (default)
    }
  )
);
