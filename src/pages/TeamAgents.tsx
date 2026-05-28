import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, MoreHorizontal, UserPlus } from 'lucide-react';
import { AgentCard } from '../components/AgentCard';
import { useAgents } from '../context/AgentsContext';
import type { Agent } from '../types';

interface TeamCardMenuProps {
  agent: Agent;
  added: boolean;
  onAdd: () => void;
}

function TeamCardMenu({ agent, added, onAdd }: TeamCardMenuProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, [open]);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="rounded-lg bg-white p-1.5 text-gray-600 ring-1 ring-gray-200 transition hover:bg-gray-50 hover:text-gray-900"
        aria-label={`More options for ${agent.name}`}
        aria-haspopup="menu"
        aria-expanded={open}
      >
        <MoreHorizontal className="h-4 w-4" aria-hidden="true" />
      </button>
      {open ? (
        <div
          role="menu"
          className="absolute right-0 mt-2 w-52 origin-top-right animate-fade-in rounded-xl border border-gray-200 bg-white p-1 shadow-lg"
        >
          {added ? (
            <span className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-gray-400">
              <Check className="h-4 w-4" aria-hidden="true" />
              Already added
            </span>
          ) : (
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                onAdd();
                setOpen(false);
              }}
              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-gray-700 hover:bg-gray-100"
            >
              <UserPlus className="h-4 w-4" aria-hidden="true" />
              Add to My Agents
            </button>
          )}
        </div>
      ) : null}
    </div>
  );
}

export function TeamAgentsPage() {
  const { teamAgents, importFromSource, hasFromSource } = useAgents();
  const navigate = useNavigate();

  return (
    <section>
      <header className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
          Team Agents
        </h1>
        <p className="mt-1 text-sm text-gray-600">
          Agents shared by people on your team.
        </p>
      </header>

      {teamAgents.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center">
          <p className="text-sm text-gray-600">
            No team agents yet. Share one from your own list to get started.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {teamAgents.map((agent) => {
            const added = hasFromSource(agent.id);
            return (
              <AgentCard
                key={agent.id}
                agent={agent}
                onOpen={() => navigate(`/chat/${agent.id}`)}
                meta={
                  agent.addedBy ? (
                    <span>Added by {agent.addedBy}</span>
                  ) : null
                }
                topRightSlot={
                  <TeamCardMenu
                    agent={agent}
                    added={added}
                    onAdd={() => importFromSource(agent)}
                  />
                }
              />
            );
          })}
        </div>
      )}
    </section>
  );
}
