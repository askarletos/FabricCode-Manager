import React from 'react';
import { motion } from 'motion/react';
import { Fabric } from '../../../types';
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card';
import { Layers, Palette, Shirt, TrendingUp } from 'lucide-react';
import { differenceInDays } from 'date-fns';

interface FabricStatsProps {
  fabrics: Fabric[];
}

export function FabricStats({ fabrics }: FabricStatsProps) {
  const totalFabrics = fabrics.length;
  
  const uniqueTypes = new Set(fabrics.map(f => f.clothingType)).size;
  const uniqueColors = new Set(fabrics.map(f => f.colorName.toLowerCase())).size;
  
  const recentAdditions = fabrics.filter(f => {
    return differenceInDays(new Date(), new Date(f.createdAt)) <= 7;
  }).length;

  const stats = [
    { title: 'Total Fabrics', value: totalFabrics, icon: Layers, color: 'text-blue-400' },
    { title: 'Clothing Types', value: uniqueTypes, icon: Shirt, color: 'text-emerald-400' },
    { title: 'Unique Colors', value: uniqueColors, icon: Palette, color: 'text-purple-400' },
    { title: 'New This Week', value: recentAdditions, icon: TrendingUp, color: 'text-amber-400' },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, index) => (
        <motion.div
          key={index}
          whileHover={{ y: -4 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          <Card className="bg-slate-900/50 backdrop-blur border-slate-800/60 h-full">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-400">
                {stat.title}
              </CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-50">{stat.value}</div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
