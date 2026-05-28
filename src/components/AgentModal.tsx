import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import {
  AVATAR_PRESETS,
  CATEGORIES,
  type Agent,
  type AvatarKey,
  type Category,
} from '../types';

interface AgentModalProps {
  open: boolean;
  initial?: Agent | null;
  onCancel: () => void;
  onSave: (data: Omit<Agent, 'id'>) => void;
}

const EMPTY: Omit<Agent, 'id'> = {
  name: '',
  description: '',
  apiEndpoint: '',
  webhookUrl: '',
  category: 'Productivity',
  avatar: 'indigo',
  sharedWithTeam: false,
};

export function AgentModal({ open, initial, onCancel, onSave }: AgentModalProps) {
  const [form, setForm] = useState<Omit<Agent, 'id'>>(EMPTY);
  const [errors, setErrors] = useState<{ name?: string; description?: string }>(
    {},
  );

  useEffect(() => {
    if (open) {
      setForm(
        initial
          ? {
              name: initial.name,
              description: initial.description,
              apiEndpoint: initial.apiEndpoint,
              webhookUrl: initial.webhookUrl,
              category: initial.category,
              avatar: initial.avatar,
              sharedWithTeam: initial.sharedWithTeam,
            }
          : EMPTY,
      );
      setErrors({});
    }
  }, [open, initial]);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onCancel();
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onCancel]);

  if (!open) return null;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const next: typeof errors = {};
    if (!form.name.trim()) next.name = 'Name is required';
    if (!form.description.trim()) next.description = 'Description is required';
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    onSave({
      ...form,
      name: form.name.trim(),
      description: form.description.trim(),
      apiEndpoint: form.apiEndpoint.trim(),
      webhookUrl: form.webhookUrl.trim(),
    });
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="agent-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        className="absolute inset-0 bg-gray-900/50"
        onClick={onCancel}
        aria-hidden="true"
      />
      <form
        onSubmit={handleSubmit}
        className="relative max-h-[90vh] w-full max-w-lg animate-fade-in overflow-y-auto rounded-2xl bg-white shadow-xl"
      >
        <header className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
          <h2 id="agent-modal-title" className="text-lg font-semibold text-gray-900">
            {initial ? 'Edit Agent' : 'New Agent'}
          </h2>
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg p-1.5 text-gray-500 transition hover:bg-gray-100"
            aria-label="Close"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </header>

        <div className="space-y-4 px-6 py-5">
          <div>
            <label className="label" htmlFor="agent-name">
              Agent Name
            </label>
            <input
              id="agent-name"
              className="input"
              placeholder="e.g. Meeting Summarizer"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            {errors.name ? (
              <p className="mt-1 text-xs text-red-600">{errors.name}</p>
            ) : null}
          </div>

          <div>
            <label className="label" htmlFor="agent-desc">
              Description
            </label>
            <textarea
              id="agent-desc"
              className="input min-h-[80px] resize-none"
              placeholder="What does this agent do?"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
            />
            {errors.description ? (
              <p className="mt-1 text-xs text-red-600">{errors.description}</p>
            ) : null}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="agent-api">
                API Endpoint
              </label>
              <input
                id="agent-api"
                className="input"
                placeholder="https://api.example.com/agent"
                value={form.apiEndpoint}
                onChange={(e) =>
                  setForm({ ...form, apiEndpoint: e.target.value })
                }
              />
            </div>
            <div>
              <label className="label" htmlFor="agent-webhook">
                Webhook URL
              </label>
              <input
                id="agent-webhook"
                className="input"
                placeholder="https://hooks.example.com/agent"
                value={form.webhookUrl}
                onChange={(e) =>
                  setForm({ ...form, webhookUrl: e.target.value })
                }
              />
            </div>
          </div>

          <div>
            <label className="label" htmlFor="agent-cat">
              Category
            </label>
            <select
              id="agent-cat"
              className="input"
              value={form.category}
              onChange={(e) =>
                setForm({ ...form, category: e.target.value as Category })
              }
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <span className="label">Agent Avatar</span>
            <div className="flex flex-wrap gap-3">
              {AVATAR_PRESETS.map((preset) => {
                const selected = form.avatar === preset.key;
                return (
                  <button
                    type="button"
                    key={preset.key}
                    onClick={() =>
                      setForm({ ...form, avatar: preset.key as AvatarKey })
                    }
                    aria-pressed={selected}
                    aria-label={`Avatar ${preset.key}`}
                    className={`h-10 w-10 rounded-xl ring-2 transition ${preset.bg} ${
                      selected
                        ? 'ring-brand-600 ring-offset-2'
                        : 'ring-transparent'
                    }`}
                  />
                );
              })}
            </div>
          </div>

          <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-gray-200 p-3 hover:bg-gray-50">
            <input
              type="checkbox"
              className="mt-0.5 h-4 w-4 rounded border-gray-300 text-brand-600 focus:ring-brand-500"
              checked={form.sharedWithTeam}
              onChange={(e) =>
                setForm({ ...form, sharedWithTeam: e.target.checked })
              }
            />
            <span className="text-sm">
              <span className="block font-medium text-gray-900">
                Share with team
              </span>
              <span className="text-gray-500">
                Teammates will see this agent in Team Agents.
              </span>
            </span>
          </label>
        </div>

        <footer className="flex justify-end gap-2 border-t border-gray-100 px-6 py-4">
          <button type="button" className="btn-secondary" onClick={onCancel}>
            Cancel
          </button>
          <button type="submit" className="btn-primary">
            Save Agent
          </button>
        </footer>
      </form>
    </div>
  );
}
