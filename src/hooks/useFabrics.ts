import { useLocalStorage } from './useLocalStorage';
import { Fabric, FabricFormData } from '../types';
import { v4 as uuidv4 } from 'uuid';

export function useFabrics() {
  const [fabrics, setFabrics] = useLocalStorage<Fabric[]>('fabric-manager-data', []);

  const generateCode = (clothingType: string) => {
    const prefix = clothingType.substring(0, 3).toUpperCase();
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    return `FAB-${prefix}-${randomNum}`;
  };

  const addFabric = (data: FabricFormData) => {
    const newFabric: Fabric = {
      ...data,
      id: uuidv4(),
      code: generateCode(data.clothingType),
      createdAt: new Date().toISOString(),
    };
    setFabrics([newFabric, ...fabrics]);
  };

  const updateFabric = (id: string, data: Partial<Fabric>) => {
    setFabrics(
      fabrics.map((fabric) => (fabric.id === id ? { ...fabric, ...data } : fabric))
    );
  };

  const deleteFabric = (id: string) => {
    setFabrics(fabrics.filter((fabric) => fabric.id !== id));
  };

  const clearAllFabrics = () => {
    setFabrics([]);
  };

  const exportToCSV = () => {
    if (fabrics.length === 0) return;
    
    const headers = ['Code,Name,Type,Color,Hex Code,Date Added'];
    const rows = fabrics.map((f) => {
      const escapedName = f.name.replace(/"/g, '""');
      const escapedColor = f.colorName.replace(/"/g, '""');
      return `${f.code},"${escapedName}",${f.clothingType},"${escapedColor}",${f.hexCode},${new Date(f.createdAt).toLocaleDateString()}`;
    });
    
    const csvContent = headers.concat(rows).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `fabrics_export_${new Date().getTime()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return { fabrics, addFabric, updateFabric, deleteFabric, clearAllFabrics, exportToCSV };
}
