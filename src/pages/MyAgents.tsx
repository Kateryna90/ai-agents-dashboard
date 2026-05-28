import { useState } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';
import { Bot } from 'lucide-react';
import { AgentCard } from '../components/AgentCard';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { useAgents } from '../context/AgentsContext';
import type { Agent } from '../types';
import type { OutletCtx } from '../components/AppLayout';

export function MyAgentsPage() {
  const { myAgents, deleteAgent } = useAgents();
  const { openCreate, openEdit } = useOutletContext<OutletCtx>();
  const navigate = useNavigate();
  const [toDelete, setToDelete] = useState<Agent | null>(null);

  if (myAgents.length === 0) {
    return (
      <div className="grid min-h-[60vh] place-items-center">
        <div className="flex max-w-sm flex-col items-center text-center">
          <span className="grid h-16 w-16 place-items-center rounded-2xl bg-brand-50 text-brand-600">
            <Bot className="h-8 w-8" aria-hidden="true" />
          </span>
          <h2 className="mt-5 text-xl font-semibold text-gray-900">
            You don't have any agents yet
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Create one from scratch, or browse the Agent Library for ready-made
            templates.
          </p>
          <button
            type="button"
            onClick={openCreate}
            className="btn-secondary mt-6"
          >
            Add your first agent
          </button>
        </div>
      </div>
    );
  }

  return (
    <section>
      <header className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
          My Agents
        </h1>
        <p className="mt-1 text-sm text-gray-600">
          {myAgents.length} {myAgents.length === 1 ? 'agent' : 'agents'} ready to
          go.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {myAgents.map((agent) => (
          <AgentCard
            key={agent.id}
            agent={agent}
            onOpen={() => navigate(`/chat/${agent.id}`)}
            onEdit={() => openEdit(agent)}
            onDelete={() => setToDelete(agent)}
          />
        ))}
      </div>

      <ConfirmDialog
        open={Boolean(toDelete)}
        title="Delete agent"
        message={
          toDelete
            ? `Are you sure you want to delete ${toDelete.name}?`
            : ''
        }
        confirmLabel="Delete"
        onConfirm={() => {
          if (toDelete) deleteAgent(toDelete.id);
          setToDelete(null);
        }}
        onCancel={() => setToDelete(null)}
      />
    </section>
  );
}
