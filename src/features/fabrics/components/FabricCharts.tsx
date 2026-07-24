import React from 'react';
import { Fabric } from '../../../types';
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { format, subDays } from 'date-fns';
import { BarChart3, PieChart as PieChartIcon } from 'lucide-react';

interface FabricChartsProps {
  fabrics: Fabric[];
}

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

export function FabricCharts({ fabrics }: FabricChartsProps) {
  if (fabrics.length === 0) {
    return (
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card className="bg-slate-900/50">
          <CardHeader>
            <CardTitle className="text-sm text-slate-300">Inventory by Type</CardTitle>
          </CardHeader>
          <CardContent className="h-64 flex flex-col items-center justify-center text-slate-500">
            <PieChartIcon className="h-12 w-12 mb-4 opacity-20" />
            <p className="text-sm">Not enough data to display chart</p>
          </CardContent>
        </Card>
        <Card className="bg-slate-900/50">
          <CardHeader>
            <CardTitle className="text-sm text-slate-300">Additions (Last 7 Days)</CardTitle>
          </CardHeader>
          <CardContent className="h-64 flex flex-col items-center justify-center text-slate-500">
            <BarChart3 className="h-12 w-12 mb-4 opacity-20" />
            <p className="text-sm">Not enough data to display chart</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Prepare data for Pie Chart (By Clothing Type)
  const typeCounts = fabrics.reduce((acc, fabric) => {
    acc[fabric.clothingType] = (acc[fabric.clothingType] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const pieData = Object.entries(typeCounts).map(([name, value]) => ({ name, value }));

  // Prepare data for Bar Chart (Recent Additions)
  const last7Days = Array.from({ length: 7 }).map((_, i) => {
    return format(subDays(new Date(), i), 'MMM d');
  }).reverse();

  const barData = last7Days.map(day => ({
    name: day,
    count: fabrics.filter(f => format(new Date(f.createdAt), 'MMM d') === day).length
  }));

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <Card className="bg-slate-900/50 backdrop-blur border-slate-800/60">
        <CardHeader>
          <CardTitle className="text-sm font-medium text-slate-300">Inventory by Type</CardTitle>
        </CardHeader>
        <CardContent className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
                stroke="none"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '0.5rem', color: '#f8fafc', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.5)' }}
                itemStyle={{ color: '#f8fafc' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
      <Card className="bg-slate-900/50 backdrop-blur border-slate-800/60">
        <CardHeader>
          <CardTitle className="text-sm font-medium text-slate-300">Additions (Last 7 Days)</CardTitle>
        </CardHeader>
        <CardContent className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
              <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} dy={10} />
              <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
              <Tooltip 
                cursor={{ fill: '#1e293b', opacity: 0.4 }}
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '0.5rem', color: '#f8fafc', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.5)' }}
              />
              <Bar dataKey="count" fill="#6366f1" radius={[4, 4, 0, 0]} maxBarSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
