import { create } from 'zustand';

const useNavStore = create(set => ({
  view: 'cto',   // 'cto' | 'calls'
  setView: (v) => set({ view: v }),
}));

export default useNavStore;
