import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProgramDetailSection } from './components/ProgramDetailSection';
import { RegisterModal } from './components/RegisterModal';
import { useProgram } from './hooks/useProgram';

export function App() {
  const { program, programId, loading, error } = useProgram();
  const [isDark, setIsDark] = useState(() => programId !== 'ai-mobile-app-engineer-pro');
  const [activeSection, setActiveSection] = useState('lo-trinh');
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

  useEffect(() => {
    if (!program) return;

    const sectionIds = ['lo-trinh', 'dac-quyen', 'hinh-anh', 'feedback', 'dang-ky'];

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-28% 0px -55% 0px', threshold: 0.05 },
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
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

  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)]">
      <Navbar
        program={program}
        activeSection={activeSection}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onOpenRegisterModal={() => setModalOpen(true)}
      />

      <main>
        <HeroSection
          program={program}
          onOpenRegisterModal={() => setModalOpen(true)}
        />

        <ProgramDetailSection
          program={program}
          onOpenRegisterModal={() => setModalOpen(true)}
        />
      </main>

      <Footer
        program={program}
        onOpenRegisterModal={() => setModalOpen(true)}
      />

      {modalOpen && (
        <RegisterModal
          program={program}
          onClose={() => setModalOpen(false)}
        />
      )}
    </div>
  );
}

export default App;
