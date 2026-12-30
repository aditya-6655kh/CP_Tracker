/** Shown above stats that are still on screen after a refresh failed. */
export default function RefreshError({ message }: { message: string }) {
  return (
    <p role="alert" className="mb-4 rounded-lg border border-red-500/20 bg-red-500/10 px-3 py-2.5 font-mono text-sm text-red-400">
      Refresh failed, so these are your last loaded stats. {message}
    </p>
  );
}
