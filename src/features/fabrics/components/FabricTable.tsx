import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import { Fabric } from '../../../types';
import { ArrowUpDown, PackageOpen } from 'lucide-react';
import { FabricTableToolbar } from './FabricTableToolbar';
import { FabricTableRow } from './FabricTableRow';

interface FabricTableProps {
  fabrics: Fabric[];
  compactMode?: boolean;
  onToggleCompact?: () => void;
  onUpdate: (id: string, data: Partial<Fabric>) => void;
  onDelete: (id: string) => void;
  onExport: () => void;
}

export function FabricTable({ fabrics, compactMode = false, onToggleCompact, onUpdate, onDelete, onExport }: FabricTableProps) {
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('All');
  const [sortConfig, setSortConfig] = useState<{ key: keyof Fabric; direction: 'asc' | 'desc' } | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<Fabric>>({});
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const handleSort = (key: keyof Fabric) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const filteredAndSorted = useMemo(() => {
    let result = fabrics.filter(f => 
      (f.name.toLowerCase().includes(search.toLowerCase()) || f.code.toLowerCase().includes(search.toLowerCase())) &&
      (filterType === 'All' || f.clothingType === filterType)
    );

    if (sortConfig) {
      result = [...result].sort((a, b) => {
        let valA = a[sortConfig.key];
        let valB = b[sortConfig.key];
        
        if (typeof valA === 'string' && typeof valB === 'string') {
          valA = valA.toLowerCase();
          valB = valB.toLowerCase();
        }
        
        if (valA < valB) return sortConfig.direction === 'asc' ? -1 : 1;
        if (valA > valB) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }
    return result;
  }, [fabrics, search, filterType, sortConfig]);

  const startEdit = (fabric: Fabric) => {
    setEditingId(fabric.id);
    setEditForm(fabric);
    setConfirmDeleteId(null);
  };

  const saveEdit = () => {
    if (editingId) {
      if (!editForm.name?.trim()) {
        toast.error('Fabric name is required');
        return;
      }
      if (!editForm.colorName?.trim()) {
        toast.error('Color name is required');
        return;
      }
      onUpdate(editingId, editForm);
      setEditingId(null);
      toast.success('Fabric updated successfully!');
    }
  };

  const handleDelete = (id: string) => {
    onDelete(id);
    setConfirmDeleteId(null);
    toast.success('Fabric removed.');
  };

  const handleExport = () => {
    onExport();
    toast.info('Export started.');
  };

  const thPadding = compactMode ? 'px-3 py-2 text-[11px]' : 'px-4 py-3 text-xs';
  const fontSize = compactMode ? 'text-xs' : 'text-sm';

  if (fabrics.length === 0) {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center p-12 border border-slate-800 rounded-xl bg-slate-900/50"
      >
        <div className="h-20 w-20 bg-slate-800/80 rounded-full flex items-center justify-center mb-4">
          <PackageOpen className="h-10 w-10 text-slate-500" />
        </div>
        <h3 className="text-xl font-medium text-slate-300">No fabrics found</h3>
        <p className="text-slate-500 mt-2 text-center max-w-sm">
          Your inventory is empty. Add your first fabric record using the form to get started.
        </p>
      </motion.div>
    );
  }

  return (
    <div className="space-y-4">
      <FabricTableToolbar 
        search={search}
        setSearch={setSearch}
        filterType={filterType}
        setFilterType={setFilterType}
        compactMode={compactMode}
        onToggleCompact={onToggleCompact}
        onExport={handleExport}
      />

      <div className="rounded-md border border-slate-800 overflow-x-auto bg-slate-900/50">
        <table className={`w-full text-left ${fontSize}`}>
          <thead className="text-slate-400 bg-slate-900/80 border-b border-slate-800 uppercase">
            <tr>
              <th className={`${thPadding} cursor-pointer hover:bg-slate-800/50`} onClick={() => handleSort('code')}>
                <div className="flex items-center gap-1">Code <ArrowUpDown className="h-3 w-3" /></div>
              </th>
              <th className={`${thPadding} cursor-pointer hover:bg-slate-800/50`} onClick={() => handleSort('name')}>
                <div className="flex items-center gap-1">Name <ArrowUpDown className="h-3 w-3" /></div>
              </th>
              <th className={thPadding}>Type</th>
              <th className={thPadding}>Color</th>
              <th className={`${thPadding} cursor-pointer hover:bg-slate-800/50`} onClick={() => handleSort('createdAt')}>
                <div className="flex items-center gap-1">Added <ArrowUpDown className="h-3 w-3" /></div>
              </th>
              <th className={`${thPadding} text-right`}>Actions</th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence initial={false}>
              {filteredAndSorted.map((fabric) => (
                <FabricTableRow
                  key={fabric.id}
                  fabric={fabric}
                  compactMode={compactMode}
                  editingId={editingId}
                  editForm={editForm}
                  setEditForm={setEditForm}
                  confirmDeleteId={confirmDeleteId}
                  setConfirmDeleteId={setConfirmDeleteId}
                  onStartEdit={startEdit}
                  onSaveEdit={saveEdit}
                  onCancelEdit={() => setEditingId(null)}
                  onDelete={handleDelete}
                />
              ))}
            </AnimatePresence>
            {filteredAndSorted.length === 0 && (search || filterType !== 'All') && (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-slate-500">
                  No matching fabrics found for the selected filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
