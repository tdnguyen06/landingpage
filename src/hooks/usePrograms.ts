import { useEffect, useState } from 'react';
import type { ProgramsCatalog } from '../types/program';

interface UseProgramsResult {
  catalog: ProgramsCatalog | null;
  loading: boolean;
  error: string | null;
}

/**
 * Fetches structured program data from /data/programs.json at runtime
 * so content can be updated without modifying application source code.
 */
export function usePrograms(): UseProgramsResult {
  const [catalog, setCatalog] = useState<ProgramsCatalog | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadPrograms() {
      try {
        const res = await fetch('/data/programs.json', { cache: 'no-store' });
        if (!res.ok) {
          throw new Error(`Không thể tải dữ liệu khóa học (HTTP ${res.status})`);
        }
        const data: ProgramsCatalog = await res.json();
        if (!cancelled) {
          setCatalog(data);
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Lỗi không xác định khi tải dữ liệu');
          setLoading(false);
        }
      }
    }

    loadPrograms();
    return () => {
      cancelled = true;
    };
  }, []);

  return { catalog, loading, error };
}
