import { Pencil, Trash2 } from 'lucide-react';
import type { ReactNode } from 'react';
import type { Agent } from '../types';
import { AgentAvatar } from './AgentAvatar';

interface AgentCardProps {
  agent: Agent;
  onOpen: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  footer?: ReactNode;
  meta?: ReactNode;
  topRightSlot?: ReactNode;
}

export function AgentCard({
  agent,
  onOpen,
  onEdit,
  onDelete,
  footer,
  meta,
  topRightSlot,
}: AgentCardProps) {
  function stop(e: React.MouseEvent) {
    e.stopPropagation();
  }
  function onKey(e: React.KeyboardEvent) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onOpen();
    }
  }

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={onKey}
      className="group relative flex cursor-pointer flex-col rounded-xl border border-gray-200 bg-white p-5 shadow-card transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-card-hover focus:outline-none focus:ring-2 focus:ring-brand-500"
    >
      <div className="flex items-start gap-3">
        <AgentAvatar avatar={agent.avatar} name={agent.name} size="md" />
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-base font-semibold text-gray-900">
            {agent.name}
          </h3>
          <span className="pill mt-1 bg-gray-100 text-gray-700">
            {agent.category}
          </span>
        </div>

        {(onEdit || onDelete || topRightSlot) && (
          <div
            className="absolute right-3 top-3 flex items-center gap-1 opacity-0 transition group-hover:opacity-100 group-focus-within:opacity-100"
            onClick={stop}
          >
            {topRightSlot}
            {onEdit ? (
              <button
                type="button"
                onClick={onEdit}
                className="rounded-lg bg-white p-1.5 text-gray-600 ring-1 ring-gray-200 transition hover:bg-gray-50 hover:text-gray-900"
                aria-label={`Edit ${agent.name}`}
              >
                <Pencil className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : null}
            {onDelete ? (
              <button
                type="button"
                onClick={onDelete}
                className="rounded-lg bg-white p-1.5 text-gray-600 ring-1 ring-gray-200 transition hover:bg-red-50 hover:text-red-600 hover:ring-red-200"
                aria-label={`Delete ${agent.name}`}
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : null}
          </div>
        )}
      </div>

      <p className="mt-3 line-clamp-2 text-sm text-gray-600">
        {agent.description}
      </p>

      {meta ? <div className="mt-3 text-xs text-gray-500">{meta}</div> : null}
      {footer ? (
        <div className="mt-4 border-t border-gray-100 pt-3" onClick={stop}>
          {footer}
        </div>
      ) : null}
    </div>
  );
}
