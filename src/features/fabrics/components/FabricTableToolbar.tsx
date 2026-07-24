import React from 'react';
import { Search, FileDown, AlignJustify, LayoutList } from 'lucide-react';
import { Input } from '../../../components/ui/input';
import { Button } from '../../../components/ui/button';

interface FabricTableToolbarProps {
  search: string;
  setSearch: (search: string) => void;
  filterType: string;
  setFilterType: (filterType: string) => void;
  compactMode?: boolean;
  onToggleCompact?: () => void;
  onExport: () => void;
}

export function FabricTableToolbar({
  search,
  setSearch,
  filterType,
  setFilterType,
  compactMode = false,
  onToggleCompact,
  onExport,
}: FabricTableToolbarProps) {
  const btnSize = compactMode ? 'h-8 text-xs px-2.5' : 'h-10 text-sm px-4';

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-2 max-w-sm w-full">
        <div className="relative w-full">
          <Search className={`absolute left-2.5 ${compactMode ? 'top-2.5 h-3.5 w-3.5' : 'top-3 h-4 w-4'} text-slate-500`} />
          <Input
            placeholder="Search code or name..."
            className={`pl-9 bg-slate-900/50 ${compactMode ? 'h-8 text-xs' : 'h-10 text-sm'}`}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select
          className={`rounded-md border border-slate-700 bg-slate-900/50 px-3 text-slate-300 focus:ring-2 focus:ring-indigo-500 ${compactMode ? 'h-8 text-xs' : 'h-10 text-sm'}`}
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
        >
          <option value="All">All Types</option>
          <option value="Shirts">Shirts</option>
          <option value="Pants">Pants</option>
          <option value="Dresses">Dresses</option>
          <option value="Jackets">Jackets</option>
          <option value="Activewear">Activewear</option>
          <option value="Accessories">Accessories</option>
        </select>
      </div>

      <div className="flex items-center gap-2 self-end sm:self-auto">
        {onToggleCompact && (
          <Button 
            variant="outline" 
            onClick={onToggleCompact} 
            className={`shrink-0 border-slate-700 ${compactMode ? 'bg-indigo-600/20 border-indigo-500/50 text-indigo-300' : 'bg-slate-900/50 text-slate-300'} ${btnSize}`}
            title="Toggle Compact Mode"
          >
            {compactMode ? (
              <>
                <AlignJustify className="mr-1.5 h-3.5 w-3.5 text-indigo-400" />
                <span>Compact</span>
              </>
            ) : (
              <>
                <LayoutList className="mr-1.5 h-3.5 w-3.5 text-slate-400" />
                <span>Comfortable</span>
              </>
            )}
          </Button>
        )}

        <Button variant="outline" onClick={onExport} className={`shrink-0 bg-slate-900/50 border-slate-700 ${btnSize}`}>
          <FileDown className={`${compactMode ? 'mr-1.5 h-3.5 w-3.5' : 'mr-2 h-4 w-4'}`} /> Export CSV
        </Button>
      </div>
    </div>
  );
}
