export function TypingDots() {
  return (
    <div className="flex items-center gap-1" aria-label="Agent is typing">
      <span
        className="h-2 w-2 animate-bounce-dot rounded-full bg-gray-400"
        style={{ animationDelay: '0ms' }}
      />
      <span
        className="h-2 w-2 animate-bounce-dot rounded-full bg-gray-400"
        style={{ animationDelay: '150ms' }}
      />
      <span
        className="h-2 w-2 animate-bounce-dot rounded-full bg-gray-400"
        style={{ animationDelay: '300ms' }}
      />
    </div>
  );
}
