import { AVATAR_PRESETS, type AvatarKey } from '../types';

interface AgentAvatarProps {
  avatar: AvatarKey;
  name: string;
  size?: 'sm' | 'md' | 'lg';
}

const SIZES: Record<NonNullable<AgentAvatarProps['size']>, string> = {
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-14 w-14 text-lg',
};

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).slice(0, 2);
  return parts.map((p) => p.charAt(0).toUpperCase()).join('');
}

export function AgentAvatar({ avatar, name, size = 'md' }: AgentAvatarProps) {
  const preset =
    AVATAR_PRESETS.find((p) => p.key === avatar) ?? AVATAR_PRESETS[0];
  return (
    <div
      className={`inline-flex shrink-0 items-center justify-center rounded-xl font-semibold ring-1 ${preset.bg} ${preset.text} ${preset.ring} ${SIZES[size]}`}
      aria-hidden="true"
    >
      {initials(name)}
    </div>
  );
}
