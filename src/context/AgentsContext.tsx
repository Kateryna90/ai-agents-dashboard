import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { Agent } from '../types';
import { TEAM_AGENTS_SEED } from '../data/libraryAgents';

interface AgentsContextValue {
  myAgents: Agent[];
  teamAgents: Agent[];
  addAgent: (data: Omit<Agent, 'id'>) => Agent;
  updateAgent: (id: string, data: Omit<Agent, 'id'>) => void;
  deleteAgent: (id: string) => void;
  importFromSource: (source: Agent) => void;
  hasFromSource: (sourceId: string) => boolean;
  findById: (id: string) => Agent | undefined;
}

const AgentsContext = createContext<AgentsContextValue | undefined>(undefined);

function makeId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function AgentsProvider({ children }: { children: ReactNode }) {
  const [myAgents, setMyAgents] = useState<Agent[]>([]);
  const [teamAgents, setTeamAgents] = useState<Agent[]>(TEAM_AGENTS_SEED);

  const addAgent = useCallback((data: Omit<Agent, 'id'>): Agent => {
    const agent: Agent = { ...data, id: makeId('agent') };
    setMyAgents((prev) => [agent, ...prev]);
    if (agent.sharedWithTeam) {
      setTeamAgents((prev) => [
        { ...agent, addedBy: 'You', sourceId: agent.id },
        ...prev,
      ]);
    }
    return agent;
  }, []);

  const updateAgent = useCallback(
    (id: string, data: Omit<Agent, 'id'>) => {
      setMyAgents((prev) =>
        prev.map((a) => (a.id === id ? { ...data, id } : a)),
      );
      setTeamAgents((prev) => {
        const existingFromMe = prev.find((a) => a.sourceId === id);
        const filtered = prev.filter((a) => a.sourceId !== id);
        if (data.sharedWithTeam) {
          const refreshed: Agent = {
            ...data,
            id: existingFromMe?.id ?? makeId('team'),
            addedBy: 'You',
            sourceId: id,
          };
          return [refreshed, ...filtered];
        }
        return filtered;
      });
    },
    [],
  );

  const deleteAgent = useCallback((id: string) => {
    setMyAgents((prev) => prev.filter((a) => a.id !== id));
    setTeamAgents((prev) => prev.filter((a) => a.sourceId !== id));
  }, []);

  const importFromSource = useCallback((source: Agent) => {
    setMyAgents((prev) => {
      if (prev.some((a) => a.sourceId === source.id)) return prev;
      const copy: Agent = {
        ...source,
        id: makeId('agent'),
        sharedWithTeam: false,
        addedBy: undefined,
        sourceId: source.id,
      };
      return [copy, ...prev];
    });
  }, []);

  const hasFromSource = useCallback(
    (sourceId: string) => myAgents.some((a) => a.sourceId === sourceId),
    [myAgents],
  );

  const findById = useCallback(
    (id: string) =>
      myAgents.find((a) => a.id === id) ?? teamAgents.find((a) => a.id === id),
    [myAgents, teamAgents],
  );

  const value = useMemo<AgentsContextValue>(
    () => ({
      myAgents,
      teamAgents,
      addAgent,
      updateAgent,
      deleteAgent,
      importFromSource,
      hasFromSource,
      findById,
    }),
    [
      myAgents,
      teamAgents,
      addAgent,
      updateAgent,
      deleteAgent,
      importFromSource,
      hasFromSource,
      findById,
    ],
  );

  return (
    <AgentsContext.Provider value={value}>{children}</AgentsContext.Provider>
  );
}

export function useAgents(): AgentsContextValue {
  const ctx = useContext(AgentsContext);
  if (!ctx) throw new Error('useAgents must be used inside AgentsProvider');
  return ctx;
}
