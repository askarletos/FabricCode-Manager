import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { toast } from 'sonner';
import { FabricFormData } from '../../../types';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card';
import { PlusCircle, Save, Sparkles } from 'lucide-react';

const formSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  clothingType: z.enum(['Shirts', 'Pants', 'Dresses', 'Jackets', 'Activewear', 'Accessories']),
  colorName: z.string().min(2, 'Color name is required'),
  hexCode: z.string().regex(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/, 'Must be a valid hex code'),
});

interface FabricFormProps {
  onSubmit: (data: FabricFormData) => void;
}

const PRESETS: FabricFormData[] = [
  { name: 'Egyptian Cotton Blend', clothingType: 'Shirts', colorName: 'Royal Navy', hexCode: '#1e3a8a' },
  { name: 'Raw Japanese Denim', clothingType: 'Pants', colorName: 'Dark Indigo', hexCode: '#1e1b4b' },
  { name: 'Mulberry Silk Satin', clothingType: 'Dresses', colorName: 'Champagne Gold', hexCode: '#d97706' },
  { name: 'Italian Lambskin', clothingType: 'Jackets', colorName: 'Espresso Brown', hexCode: '#451a03' },
  { name: 'DryFit Spandex Mesh', clothingType: 'Activewear', colorName: 'Crimson Red', hexCode: '#b91c1c' },
];

export function FabricForm({ onSubmit }: FabricFormProps) {
  const { register, handleSubmit, reset, watch, setValue, formState: { errors } } = useForm<FabricFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      clothingType: 'Shirts',
      colorName: '',
      hexCode: '#6366f1',
    }
  });

  // React Hook Form watch function is safe to call here for input dynamic preview
  // eslint-disable-next-line react-hooks/incompatible-library
  const hexValue = watch('hexCode');

  const applyPreset = (preset: FabricFormData) => {
    setValue('name', preset.name, { shouldValidate: true });
    setValue('clothingType', preset.clothingType, { shouldValidate: true });
    setValue('colorName', preset.colorName, { shouldValidate: true });
    setValue('hexCode', preset.hexCode, { shouldValidate: true });
    toast.info(`Applied preset: ${preset.name}`);
  };

  const onSubmitForm = (data: FabricFormData) => {
    onSubmit(data);
    toast.success('Fabric added successfully!');
    reset();
  };

  return (
    <Card className="bg-slate-900/50 backdrop-blur border-slate-800/60 sticky top-24">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold text-slate-100 flex items-center gap-2">
          <PlusCircle className="h-5 w-5 text-indigo-400" />
          Add New Fabric
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <label className="text-xs font-medium text-slate-400 mb-1.5 flex items-center gap-1">
            <Sparkles className="h-3 w-3 text-amber-400" /> Quick Presets
          </label>
          <div className="flex flex-wrap gap-1.5">
            {PRESETS.map((preset, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => applyPreset(preset)}
                className="text-[11px] px-2 py-1 rounded bg-slate-800/70 hover:bg-indigo-950 hover:text-indigo-300 border border-slate-700/60 text-slate-300 transition-colors cursor-pointer"
              >
                {preset.name.split(' ')[0]} ({preset.clothingType})
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmitForm)} className="space-y-4 pt-1">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-300">Fabric Name</label>
              <Input {...register('name')} placeholder="e.g. Premium Cotton Blend" />
              {errors.name && <p className="text-xs text-red-400">{errors.name.message}</p>}
            </div>
            
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-300">Clothing Type</label>
              <select 
                {...register('clothingType')}
                className="flex h-10 w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                <option value="Shirts">Shirts</option>
                <option value="Pants">Pants</option>
                <option value="Dresses">Dresses</option>
                <option value="Jackets">Jackets</option>
                <option value="Activewear">Activewear</option>
                <option value="Accessories">Accessories</option>
              </select>
              {errors.clothingType && <p className="text-xs text-red-400">{errors.clothingType.message}</p>}
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-300">Color Name</label>
              <Input {...register('colorName')} placeholder="e.g. Navy Blue" />
              {errors.colorName && <p className="text-xs text-red-400">{errors.colorName.message}</p>}
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-300">Color / Hex</label>
              <div className="relative flex items-center">
                <input 
                  type="color" 
                  {...register('hexCode')}
                  className="absolute left-1.5 h-7 w-7 cursor-pointer rounded opacity-0 z-10"
                />
                <div 
                  className="pointer-events-none absolute left-1.5 h-7 w-7 rounded-sm border border-slate-700 shadow-inner" 
                  style={{ backgroundColor: hexValue || '#000000' }}
                />
                <Input {...register('hexCode')} className="pl-10 font-mono uppercase" />
              </div>
              {errors.hexCode && <p className="text-xs text-red-400">{errors.hexCode.message}</p>}
            </div>
          </div>
          
          <Button type="submit" className="w-full">
            <Save className="mr-2 h-4 w-4" /> Save Fabric
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
