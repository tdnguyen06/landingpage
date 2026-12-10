import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProgramDetailSection } from './components/ProgramDetailSection';
import { ProgramOverviewGrid } from './components/ProgramOverviewGrid';
import { RegisterModal } from './components/RegisterModal';
import { usePrograms } from './hooks/usePrograms';

export function App() {
  const { catalog, loading, error } = usePrograms();
  const [isDark, setIsDark] = useState(true);
  const [activeProgramId, setActiveProgramId] = useState('ai-engineer-360');
  const [activeSection, setActiveSection] = useState('tong-quan');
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
    if (!catalog) return;

    const sectionIds = [
      'tong-quan',
      ...catalog.programs.map((p) => p.id),
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0.05 },
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [catalog]);

  function handleOpenRegisterModal(programId?: string) {
    if (programId) {
      setActiveProgramId(programId);
    }
    setModalOpen(true);
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--bg-page)] text-sm font-semibold text-[var(--text-secondary)]">
        Đang tải dữ liệu 3 chương trình đào tạo...
      </div>
    );
  }

  if (error || !catalog || catalog.programs.length === 0) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--bg-page)] p-6">
        <div className="surface-card max-w-md rounded-2xl p-6 text-center">
          <h1 className="text-lg font-extrabold text-amber-500">Không thể tải dữ liệu chương trình</h1>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            {error ?? 'Tệp cấu hình /data/programs.json chưa có dữ liệu hợp lệ.'}
          </p>
        </div>
      </div>
    );
  }

  const { meta, programs } = catalog;

  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)]">
      <Navbar
        announcementText={meta.announcementText}
        programs={programs}
        activeSection={activeSection}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onOpenRegisterModal={handleOpenRegisterModal}
      />

      <main>
        <HeroSection
          subtitle={meta.subtitle}
          programs={programs}
          activeProgramId={activeProgramId}
          onSelectProgram={setActiveProgramId}
          unavailableLabel={meta.unavailableLabel}
        />

        <ProgramOverviewGrid
          programs={programs}
          unavailableLabel={meta.unavailableLabel}
          onSelectProgram={setActiveProgramId}
        />

        {programs.map((program, idx) => (
          <ProgramDetailSection
            key={program.id}
            program={program}
            index={idx}
            unavailableLabel={meta.unavailableLabel}
            onOpenRegisterModal={handleOpenRegisterModal}
          />
        ))}
      </main>

      <Footer
        primaryWebsite={meta.primaryWebsite}
        programs={programs}
        onOpenRegisterModal={() => handleOpenRegisterModal()}
      />

      {modalOpen && (
        <RegisterModal
          programs={programs}
          selectedProgramId={activeProgramId}
          unavailableLabel={meta.unavailableLabel}
          onSelectProgram={setActiveProgramId}
          onClose={() => setModalOpen(false)}
        />
      )}
    </div>
  );
}

export default App;
