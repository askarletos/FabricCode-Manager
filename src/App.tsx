import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Toaster, toast } from 'sonner';
import { Header } from './components/layout/Header';
import { FabricStats } from './features/fabrics/components/FabricStats';
import { FabricCharts } from './features/fabrics/components/FabricCharts';
import { FabricForm } from './features/fabrics/components/FabricForm';
import { FabricTable } from './features/fabrics/components/FabricTable';
import { useFabrics } from './hooks/useFabrics';
import { useUser } from './hooks/useUser';
import { useSettings } from './hooks/useSettings';
import { useProfileForm } from './hooks/useProfileForm';
import { SettingsDialog } from './components/settings/SettingsDialog';
import { Loader2 } from 'lucide-react';
import { Dialog } from './components/ui/dialog';
import { Input } from './components/ui/input';
import { Button } from './components/ui/button';
import { LoginScreen } from './features/auth/LoginScreen';

export default function App() {
  const { fabrics, addFabric, updateFabric, deleteFabric, exportToCSV, clearAllFabrics } = useFabrics();
  const { user, updateUser, login, logout } = useUser();
  const { settings, updateSettings } = useSettings();

  const [isLoading, setIsLoading] = useState(true);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const {
    profileName,
    setProfileName,
    profileEmail,
    setProfileEmail,
    handleSaveProfile,
  } = useProfileForm({
    user,
    updateUser,
    isProfileOpen,
    setIsProfileOpen,
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-slate-400">
        <Loader2 className="h-10 w-10 animate-spin text-indigo-500 mb-4" />
        <p className="text-sm font-medium">Loading workspace...</p>
      </div>
    );
  }

  if (!user.isLoggedIn) {
    return (
      <LoginScreen
        onLogin={(name, email) => {
          login(name, email);
          toast.success(`Welcome back, ${name}!`);
        }}
      />
    );
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 300, damping: 24 } },
  };

  return (
    <div className="relative min-h-screen bg-slate-950 selection:bg-indigo-500/30 font-sans text-slate-50">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-900/10 blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-violet-900/10 blur-[120px]" />
      </div>

      <div className="relative z-10">
        <Toaster theme="dark" position="bottom-right" className="!bg-slate-900 !border-slate-800" />
        <Header
          user={user}
          onOpenProfile={() => setIsProfileOpen(true)}
          onOpenSettings={() => setIsSettingsOpen(true)}
          onLogout={() => {
            logout();
            toast.info('You have been logged out.');
          }}
        />

        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <motion.div variants={containerVariants} initial="hidden" animate="show" className="space-y-8">
            <motion.div variants={itemVariants} className="mb-8 flex flex-col gap-2">
              <h1 className="text-3xl font-bold tracking-tight text-slate-50">Dashboard</h1>
              <p className="text-slate-400">Manage your fabric inventory and track materials efficiently.</p>
            </motion.div>

            <motion.section variants={itemVariants}>
              <FabricStats fabrics={fabrics} />
            </motion.section>

            <motion.section variants={itemVariants}>
              <FabricCharts fabrics={fabrics} />
            </motion.section>

            <motion.div variants={itemVariants} className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
              <section className="lg:col-span-4 lg:sticky lg:top-24">
                <FabricForm onSubmit={addFabric} />
              </section>

              <section className="lg:col-span-8">
                <div className="rounded-xl border border-slate-800/60 bg-slate-900/50 p-6 shadow-xl backdrop-blur">
                  <div className="mb-6">
                    <h2 className="text-lg font-semibold text-slate-100">Inventory Records</h2>
                    <p className="text-sm text-slate-400">View and manage all fabric entries.</p>
                  </div>
                  <FabricTable
                    fabrics={fabrics}
                    compactMode={settings.compactMode}
                    onToggleCompact={() => updateSettings({ compactMode: !settings.compactMode })}
                    onUpdate={updateFabric}
                    onDelete={deleteFabric}
                    onExport={exportToCSV}
                  />
                </div>
              </section>
            </motion.div>
          </motion.div>
        </main>

        <Dialog
          isOpen={isProfileOpen}
          onClose={() => setIsProfileOpen(false)}
          title="Edit Profile"
          description="Update your personal details below."
        >
          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Name</label>
              <Input value={profileName} onChange={(e) => setProfileName(e.target.value)} required />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Email Address</label>
              <Input type="email" value={profileEmail} onChange={(e) => setProfileEmail(e.target.value)} required />
            </div>
            <div className="pt-4 flex justify-end gap-3">
              <Button type="button" variant="ghost" onClick={() => setIsProfileOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Save Changes</Button>
            </div>
          </form>
        </Dialog>

        <SettingsDialog
          isOpen={isSettingsOpen}
          onClose={() => setIsSettingsOpen(false)}
          settings={settings}
          updateSettings={updateSettings}
          fabricsCount={fabrics.length}
          onClearData={clearAllFabrics}
        />
      </div>
    </div>
  );
}
