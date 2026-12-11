import { useEffect, useState } from 'react';
import type { ProgramData, ProgramId } from '../types/program';

const VALID_PROGRAM_IDS: ReadonlySet<string> = new Set<ProgramId>([
  'ai-engineer-360',
  'ai-mobile-app-engineer-pro',
  'embedded-iot-engineer',
]);

function resolveProgramId(): ProgramId {
  if (import.meta.env.DEV && typeof window !== 'undefined') {
    const queryParam = new URLSearchParams(window.location.search).get('program');
    if (queryParam && VALID_PROGRAM_IDS.has(queryParam)) {
      return queryParam as ProgramId;
    }
  }

  const envId = import.meta.env.VITE_PROGRAM_ID as string | undefined;
  if (envId && VALID_PROGRAM_IDS.has(envId)) {
    return envId as ProgramId;
  }

  return 'ai-engineer-360';
}

interface UseProgramResult {
  program: ProgramData | null;
  programId: ProgramId;
  loading: boolean;
  error: string | null;
}

/**
 * Fetches the active program's structured JSON from /data/<programId>.json at runtime
 * so content can be updated without modifying application source code.
 */
export function useProgram(): UseProgramResult {
  const programId = resolveProgramId();
  const [program, setProgram] = useState<ProgramData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadProgram() {
      try {
        const res = await fetch(`/data/${programId}.json`, { cache: 'no-store' });
        if (!res.ok) {
          throw new Error(`Không thể tải dữ liệu chương trình ${programId} (HTTP ${res.status})`);
        }
        const data: ProgramData = await res.json();
        if (!cancelled) {
          setProgram(data);
          document.title = `${data.brand} — ${data.slogan}`;
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Lỗi không xác định khi tải dữ liệu');
          setLoading(false);
        }
      }
    }

    loadProgram();
    return () => {
      cancelled = true;
    };
  }, [programId]);

  return { program, programId, loading, error };
}
