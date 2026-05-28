import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, Plus } from 'lucide-react';
import { AgentCard } from '../components/AgentCard';
import { useAgents } from '../context/AgentsContext';
import { LIBRARY_AGENTS } from '../data/libraryAgents';
import { CATEGORIES, type Category } from '../types';

type Filter = 'All' | Category;
const FILTERS: Filter[] = ['All', ...CATEGORIES];

export function LibraryPage() {
  const { importFromSource, hasFromSource } = useAgents();
  const navigate = useNavigate();
  const [filter, setFilter] = useState<Filter>('All');

  const visible = useMemo(
    () =>
      filter === 'All'
        ? LIBRARY_AGENTS
        : LIBRARY_AGENTS.filter((a) => a.category === filter),
    [filter],
  );

  return (
    <section>
      <header className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
          Agent Library
        </h1>
        <p className="mt-1 text-sm text-gray-600">
          Pre-built agents you can add to your collection.
        </p>
      </header>

      <div
        className="mb-6 flex flex-wrap gap-2"
        role="tablist"
        aria-label="Filter by category"
      >
        {FILTERS.map((f) => {
          const active = f === filter;
          return (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(f)}
              className={`pill border transition ${
                active
                  ? 'border-brand-600 bg-brand-600 text-white'
                  : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              {f}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((agent) => {
          const added = hasFromSource(agent.id);
          return (
            <AgentCard
              key={agent.id}
              agent={agent}
              onOpen={() => navigate(`/chat/${agent.id}`)}
              footer={
                added ? (
                  <button
                    type="button"
                    disabled
                    className="btn-secondary w-full justify-center"
                  >
                    <Check className="h-4 w-4" aria-hidden="true" />
                    Already added
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => importFromSource(agent)}
                    className="btn-secondary w-full justify-center hover:border-brand-300 hover:text-brand-700"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    Add to My Agents
                  </button>
                )
              }
            />
          );
        })}
      </div>

      {visible.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center text-sm text-gray-500">
          No agents match this category.
        </div>
      ) : null}
    </section>
  );
}
