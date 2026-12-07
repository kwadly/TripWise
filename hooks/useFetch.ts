import { useEffect, useState } from "react";
import { useRefreshStore, type DataKey } from "@/hooks/useRefreshStore";

type Options = { enabled?: boolean; refreshOn?: DataKey[] };

export function useFetch<T>(load: () => Promise<T>, deps: unknown[], { enabled = true, refreshOn = [] }: Options = {}) {
  const [data, setData] = useState<T>();
  const [loading, setLoading] = useState(enabled);
  const [error, setError] = useState<Error | null>(null);
  const [retries, setRetries] = useState(0);
  const version = useRefreshStore((state) => refreshOn.reduce((sum, key) => sum + state.versions[key], 0));
  const key = JSON.stringify(deps);

  useEffect(() => {
    setData(undefined);
  }, [key]);

  useEffect(() => {
    if (!enabled) {
      setLoading(false);
      return;
    }
    let cancelled = false;

    async function run() {
      try {
        setLoading(true);
        setError(null);
        const result = await load();
        if (!cancelled) setData(result);
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e : new Error(String(e)));
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    run();
    return () => {
      cancelled = true;
    };
  }, [key, enabled, version, retries]);

  return { data, loading: loading && data === undefined, error, reload: () => setRetries((n) => n + 1) };
}
