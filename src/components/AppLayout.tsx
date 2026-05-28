import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { NavBar } from './NavBar';
import { AgentModal } from './AgentModal';
import { useAgents } from '../context/AgentsContext';
import type { Agent } from '../types';

interface OutletCtx {
  openCreate: () => void;
  openEdit: (agent: Agent) => void;
}

export function AppLayout() {
  const { addAgent, updateAgent } = useAgents();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Agent | null>(null);

  function openCreate() {
    setEditing(null);
    setModalOpen(true);
  }
  function openEdit(agent: Agent) {
    setEditing(agent);
    setModalOpen(true);
  }
  function handleSave(data: Omit<Agent, 'id'>) {
    if (editing) updateAgent(editing.id, data);
    else addAgent(data);
    setModalOpen(false);
    setEditing(null);
  }

  const ctx: OutletCtx = { openCreate, openEdit };

  return (
    <div className="min-h-full">
      <NavBar onNewAgent={openCreate} />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Outlet context={ctx} />
      </main>
      <AgentModal
        open={modalOpen}
        initial={editing}
        onCancel={() => {
          setModalOpen(false);
          setEditing(null);
        }}
        onSave={handleSave}
      />
    </div>
  );
}

export type { OutletCtx };
