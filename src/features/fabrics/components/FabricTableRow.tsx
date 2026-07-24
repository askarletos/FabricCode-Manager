import React from 'react';
import { motion } from 'motion/react';
import { toast } from 'sonner';
import { format } from 'date-fns';
import { Edit2, Trash2, Check, X, AlertTriangle, Copy } from 'lucide-react';
import { Fabric } from '../../../types';
import { Input } from '../../../components/ui/input';
import { Button } from '../../../components/ui/button';
import { Badge } from '../../../components/ui/badge';

interface FabricTableRowProps {
  fabric: Fabric;
  compactMode: boolean;
  editingId: string | null;
  editForm: Partial<Fabric>;
  setEditForm: React.Dispatch<React.SetStateAction<Partial<Fabric>>>;
  confirmDeleteId: string | null;
  setConfirmDeleteId: (id: string | null) => void;
  onStartEdit: (fabric: Fabric) => void;
  onSaveEdit: () => void;
  onCancelEdit: () => void;
  onDelete: (id: string) => void;
}

export function FabricTableRow({
  fabric,
  compactMode,
  editingId,
  editForm,
  setEditForm,
  confirmDeleteId,
  setConfirmDeleteId,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  onDelete,
}: FabricTableRowProps) {
  const tdPadding = compactMode ? 'px-3 py-1.5' : 'px-4 py-3.5';
  const iconBtnSize = compactMode ? 'h-6 w-6' : 'h-8 w-8';

  const isEditing = editingId === fabric.id;
  const isConfirmingDelete = confirmDeleteId === fabric.id;

  return (
    <motion.tr 
      key={fabric.id}
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0, backgroundColor: 'rgba(239, 68, 68, 0.1)' }}
      transition={{ duration: 0.2 }}
      className="border-b border-slate-800/50 hover:bg-slate-800/30 text-slate-300"
    >
      <td className={`${tdPadding} font-mono text-indigo-300 ${compactMode ? 'text-[11px]' : 'text-xs'}`}>
        <button 
          onClick={() => {
            navigator.clipboard.writeText(fabric.code);
            toast.success(`Copied code ${fabric.code}`);
          }}
          className="group inline-flex items-center gap-1.5 hover:text-indigo-200 transition-colors cursor-pointer"
          title="Click to copy code"
        >
          <span>{fabric.code}</span>
          <Copy className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity text-indigo-400" />
        </button>
      </td>
      <td className={`${tdPadding} font-medium text-slate-100`}>
        {isEditing ? (
          <Input 
            value={editForm.name || ''} 
            onChange={(e) => setEditForm(prev => ({ ...prev, name: e.target.value }))}
            className="h-7 text-xs"
          />
        ) : fabric.name}
      </td>
      <td className={tdPadding}>
        {isEditing ? (
          <select 
            className="h-7 rounded border border-slate-700 bg-slate-900 px-2 text-xs text-slate-300"
            value={editForm.clothingType || ''}
            onChange={(e) => setEditForm(prev => ({ ...prev, clothingType: e.target.value as Fabric['clothingType'] }))}
          >
            <option value="Shirts">Shirts</option>
            <option value="Pants">Pants</option>
            <option value="Dresses">Dresses</option>
            <option value="Jackets">Jackets</option>
            <option value="Activewear">Activewear</option>
            <option value="Accessories">Accessories</option>
          </select>
        ) : (
          <Badge variant="outline" className={compactMode ? 'px-1.5 py-0 text-[10px] h-5' : ''}>{fabric.clothingType}</Badge>
        )}
      </td>
      <td className={tdPadding}>
        {isEditing ? (
          <div className="flex items-center gap-2">
            <label className="flex items-center justify-center h-7 w-7 rounded border border-slate-700 overflow-hidden cursor-pointer shrink-0">
              <input 
                type="color" 
                className="h-10 w-10 bg-transparent -m-2 cursor-pointer" 
                value={editForm.hexCode || '#000000'} 
                onChange={e => setEditForm(prev => ({ ...prev, hexCode: e.target.value }))} 
              />
            </label>
            <Input 
              value={editForm.colorName || ''} 
              onChange={e => setEditForm(prev => ({ ...prev, colorName: e.target.value }))} 
              className="h-7 w-20 text-xs" 
              placeholder="Color name"
            />
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <div className={`${compactMode ? 'h-3 w-3' : 'h-4 w-4'} rounded-full border border-slate-600 shadow-sm shrink-0`} style={{ backgroundColor: fabric.hexCode }} />
            <span className={`${compactMode ? 'text-[11px]' : 'text-xs'} truncate max-w-[100px]`}>{fabric.colorName}</span>
          </div>
        )}
      </td>
      <td className={`${tdPadding} ${compactMode ? 'text-[11px]' : 'text-xs'} text-slate-500 whitespace-nowrap`}>
        {format(new Date(fabric.createdAt), 'MMM d, yyyy')}
      </td>
      <td className={tdPadding}>
        <div className="flex items-center justify-end gap-1.5">
          {isConfirmingDelete ? (
            <div className="flex items-center gap-1 animate-in slide-in-from-right-2">
              <span className="text-xs text-red-400 mr-1 flex items-center gap-0.5">
                <AlertTriangle className="h-3 w-3" /> Sure?
              </span>
              <Button size="icon" variant="ghost" onClick={() => onDelete(fabric.id)} className={`${iconBtnSize} text-red-400 hover:bg-red-950 hover:text-red-300`}><Check className="h-3.5 w-3.5" /></Button>
              <Button size="icon" variant="ghost" onClick={() => setConfirmDeleteId(null)} className={`${iconBtnSize} text-slate-400 hover:text-slate-300`}><X className="h-3.5 w-3.5" /></Button>
            </div>
          ) : isEditing ? (
            <>
              <Button size="icon" variant="ghost" onClick={onSaveEdit} className={`${iconBtnSize} text-emerald-400 hover:text-emerald-300`}><Check className="h-3.5 w-3.5" /></Button>
              <Button size="icon" variant="ghost" onClick={onCancelEdit} className={`${iconBtnSize} text-slate-400 hover:text-slate-300`}><X className="h-3.5 w-3.5" /></Button>
            </>
          ) : (
            <>
              <Button size="icon" variant="ghost" onClick={() => onStartEdit(fabric)} className={`${iconBtnSize} text-indigo-400 hover:text-indigo-300`}><Edit2 className="h-3.5 w-3.5" /></Button>
              <Button size="icon" variant="ghost" onClick={() => setConfirmDeleteId(fabric.id)} className={`${iconBtnSize} text-slate-400 hover:text-red-400`}><Trash2 className="h-3.5 w-3.5" /></Button>
            </>
          )}
        </div>
      </td>
    </motion.tr>
  );
}
