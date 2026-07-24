import React, { useState } from 'react';
import { toast } from 'sonner';
import { Trash2 } from 'lucide-react';
import { Dialog } from '../ui/dialog';
import { Button } from '../ui/button';
import { AppSettings } from '../../types';

interface SettingsDialogProps {
  isOpen: boolean;
  onClose: () => void;
  settings: AppSettings;
  updateSettings: (settings: Partial<AppSettings>) => void;
  fabricsCount: number;
  onClearData: () => void;
}

export function SettingsDialog({
  isOpen,
  onClose,
  settings,
  updateSettings,
  fabricsCount,
  onClearData,
}: SettingsDialogProps) {
  const [showConfirmClear, setShowConfirmClear] = useState(false);
  const [prevIsOpen, setPrevIsOpen] = useState(isOpen);

  if (isOpen !== prevIsOpen) {
    setPrevIsOpen(isOpen);
    if (!isOpen) {
      setShowConfirmClear(false);
    }
  }

  const handleClearData = () => {
    onClearData();
    toast.success('All fabric data has been cleared!');
    setShowConfirmClear(false);
    onClose();
  };

  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      title="App Settings"
      description="Configure your workspace preferences."
    >
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-200">Compact Table View</p>
            <p className="text-xs text-slate-500">Reduce padding and font sizes in inventory table.</p>
          </div>
          <button
            type="button"
            onClick={() => {
              const next = !settings.compactMode;
              updateSettings({ compactMode: next });
              toast.info(next ? 'Compact table view enabled' : 'Comfortable table view restored');
            }}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500 ${settings.compactMode ? 'bg-indigo-600' : 'bg-slate-700'}`}
          >
            <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${settings.compactMode ? 'translate-x-6' : 'translate-x-1'}`} />
          </button>
        </div>

        <div className="border-t border-slate-800 pt-6">
          <p className="text-sm font-medium text-red-400 mb-2 flex items-center gap-2">
            <Trash2 className="h-4 w-4" /> Danger Zone
          </p>
          <p className="text-xs text-slate-500 mb-4">This action cannot be undone. All your fabric records will be permanently deleted from local storage.</p>

          {showConfirmClear ? (
            <div className="p-3 bg-red-950/40 border border-red-800/60 rounded-lg space-y-3">
              <p className="text-xs font-medium text-red-200">
                Are you sure? You have {fabricsCount} fabric record{fabricsCount === 1 ? '' : 's'} that will be permanently deleted.
              </p>
              <div className="flex items-center gap-2">
                <Button variant="destructive" size="sm" className="w-full text-xs" onClick={handleClearData}>
                  Yes, Delete All Data
                </Button>
                <Button variant="ghost" size="sm" className="w-full text-xs text-slate-300" onClick={() => setShowConfirmClear(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          ) : (
            <Button variant="destructive" className="w-full" onClick={() => setShowConfirmClear(true)}>
              Clear All Data
            </Button>
          )}
        </div>
      </div>
    </Dialog>
  );
}
