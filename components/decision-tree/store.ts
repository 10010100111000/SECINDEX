import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type NodeStatus = 'pending' | 'hit' | 'clear';

export interface TargetVars {
  TARGET: string;
  RHOST: string;
  DOMAIN: string;
  USER: string;
  LHOST: string;
  LPORT: string;
}

interface DecisionTreeState {
  expanded: string[];
  status: Record<string, NodeStatus>;
  clues: Record<string, string>;
  vars: TargetVars;
  proxy: boolean;
  toggleBranch: (id: string) => void;
  expandBranch: (id: string) => void;
  expandAll: () => void;
  collapseAll: () => void;
  setStatus: (id: string, status: NodeStatus) => void;
  setClue: (id: string, clue: string) => void;
  setVar: (key: keyof TargetVars, value: string) => void;
  setProxy: (proxy: boolean) => void;
}

export const useDecisionTreeStore = create<DecisionTreeState>()(
  persist(
    (set) => ({
      expanded: ['recon'],
      status: {},
      clues: {},
      vars: { TARGET: '', RHOST: '', DOMAIN: '', USER: '', LHOST: '', LPORT: '4444' },
      proxy: false,
      toggleBranch: (id) =>
        set((state) => ({
          expanded: state.expanded.includes(id)
            ? state.expanded.filter((item) => item !== id)
            : [...state.expanded, id],
        })),
      expandBranch: (id) =>
        set((state) =>
          state.expanded.includes(id) ? state : { expanded: [...state.expanded, id] },
        ),
      expandAll: () =>
        set({
          expanded: ['recon', 'discovery', 'auth', 'injection', 'file-request', 'logic-api', 'rce-creds'],
        }),
      collapseAll: () => set({ expanded: [] }),
      setStatus: (id, status) =>
        set((state) => ({ status: { ...state.status, [id]: status } })),
      setClue: (id, clue) => set((state) => ({ clues: { ...state.clues, [id]: clue } })),
      setVar: (key, value) => set((state) => ({ vars: { ...state.vars, [key]: value } })),
      setProxy: (proxy) => set({ proxy }),
    }),
    { name: 'secindex-decision-tree-v1' },
  ),
);

export function fillVars(cmd: string, vars: TargetVars, proxy: boolean): string {
  let filled = cmd;
  (Object.keys(vars) as (keyof TargetVars)[]).forEach((key) => {
    const value = vars[key].trim();
    filled = filled.split(`{{${key}}}`).join(value || `{{${key}}}`);
  });
  if (proxy && /^(curl|ffuf|hydra|sqlmap|whatweb)\b/.test(filled)) {
    filled = `proxychains4 -q ${filled}`;
  }
  return filled;
}
