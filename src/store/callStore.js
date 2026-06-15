import { create } from 'zustand';
import { SEED_LEADS } from '../data/leads';

const useCallStore = create((set, get) => ({
  leads: SEED_LEADS,
  filter: 'all',          // 'all' | 'pending' | 'completed'
  selectedLeadId: null,

  // Active call state
  activeCall: null,       // { id, name, phone, startedAt, elapsed }
  callInterval: null,

  // Custom call form
  customPhone: '',
  customName: '',

  setFilter: (f) => set({ filter: f }),
  selectLead: (id) => set({ selectedLeadId: id }),

  setCustomPhone: (v) => set({ customPhone: v.replace(/\D/g, '').slice(0, 10) }),
  setCustomName: (v) => set({ customName: v }),

  // Start a call (leadId = null for custom calls)
  startCall: (phone, name, leadId = null) => {
    const { callInterval } = get();
    if (callInterval) clearInterval(callInterval);

    const interval = setInterval(() => {
      set(state => ({
        activeCall: state.activeCall
          ? { ...state.activeCall, elapsed: state.activeCall.elapsed + 1 }
          : null,
      }));
    }, 1000);

    set({
      activeCall: { id: leadId, name, phone, elapsed: 0 },
      callInterval: interval,
      selectedLeadId: leadId,
    });
  },

  // End call and mark lead as completed
  endCall: (notes = '') => {
    const { activeCall, callInterval, leads } = get();
    if (callInterval) clearInterval(callInterval);
    if (!activeCall) return;

    const elapsed = activeCall.elapsed;
    const mins = Math.floor(elapsed / 60);
    const secs = String(elapsed % 60).padStart(2, '0');
    const duration = `${mins}:${secs}`;
    const calledAt = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });

    const updatedLeads = activeCall.id
      ? leads.map(l => l.id === activeCall.id
          ? { ...l, status: 'completed', calledAt, duration, notes }
          : l)
      : leads;

    set({ leads: updatedLeads, activeCall: null, callInterval: null, customPhone: '', customName: '' });
  },

  updateLeadNotes: (id, notes) => set(state => ({
    leads: state.leads.map(l => l.id === id ? { ...l, notes } : l),
  })),
}));

export default useCallStore;
