import { useEffect, useState } from 'react';
import { RegisterModal } from './components/RegisterModal';
import { useProgram } from './hooks/useProgram';
import { AiEngineerPage } from './pages/AiEngineerPage';
import { EmbeddedIotPage } from './pages/EmbeddedIotPage';
import { MobileAppPage } from './pages/MobileAppPage';

export function App() {
  const { program, programId, loading, error } = useProgram();
  const [isDark, setIsDark] = useState(() => programId !== 'ai-mobile-app-engineer-pro');
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  useEffect(() => {
    if (!program) return;
    document.documentElement.dataset.theme = program.themeVariant;
  }, [program]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--bg-page)] text-sm font-semibold text-[var(--text-secondary)]">
        Đang tải dữ liệu chương trình đào tạo...
      </div>
    );
  }

  if (error || !program) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--bg-page)] p-6">
        <div className="surface-card max-w-md rounded-2xl p-6 text-center">
          <h1 className="text-highlight text-lg font-extrabold">Không thể tải dữ liệu chương trình</h1>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            {error ?? `Tệp cấu hình /data/${programId}.json chưa có dữ liệu hợp lệ.`}
          </p>
        </div>
      </div>
    );
  }

  const pageProps = {
    program,
    isDark,
    onToggleTheme: () => setIsDark((prev) => !prev),
    onOpenRegisterModal: () => setModalOpen(true),
  };

  return (
    <>
      {programId === 'ai-mobile-app-engineer-pro' ? (
        <MobileAppPage {...pageProps} />
      ) : programId === 'embedded-iot-engineer' ? (
        <EmbeddedIotPage {...pageProps} />
      ) : (
        <AiEngineerPage {...pageProps} />
      )}

      {modalOpen && (
        <RegisterModal
          program={program}
          onClose={() => setModalOpen(false)}
        />
      )}
    </>
  );
}

export default App;
