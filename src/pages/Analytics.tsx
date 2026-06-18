import React, { useMemo, useState, createElement } from 'react';
import { useStore } from '../store/useStore';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend } from
'recharts';
import { format, subDays, isAfter, startOfDay, parseISO } from 'date-fns';
import { Download, Calendar, TrendingUp, Activity } from 'lucide-react';
import { toast } from 'sonner';
export function Analytics() {
  const { activityLog } = useStore();
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d'>('30d');
  // Generate chart data based on activity log
  const chartData = useMemo(() => {
    const days = timeRange === '7d' ? 7 : timeRange === '30d' ? 30 : 90;
    const startDate = startOfDay(subDays(new Date(), days - 1));
    // Initialize data array with empty days
    const data = Array.from({
      length: days
    }).map((_, i) => {
      const date = subDays(new Date(), days - 1 - i);
      return {
        date: format(date, 'MMM dd'),
        rawDate: date,
        uploads: 0,
        downloads: 0
      };
    });
    // Fill with actual data
    activityLog.forEach((log) => {
      const logDate = parseISO(log.createdAt);
      if (isAfter(logDate, startDate)) {
        const dateStr = format(logDate, 'MMM dd');
        const dayData = data.find((d) => d.date === dateStr);
        if (dayData) {
          if (log.eventType === 'upload') dayData.uploads += 1;
          if (log.eventType === 'download') dayData.downloads += 1;
        }
      }
    });
    return data;
  }, [activityLog, timeRange]);
  // Calculate summary stats
  const stats = useMemo(() => {
    const totalUploads = chartData.reduce((sum, day) => sum + day.uploads, 0);
    const totalDownloads = chartData.reduce(
      (sum, day) => sum + day.downloads,
      0
    );
    const daysWithActivity = chartData.filter(
      (day) => day.uploads > 0 || day.downloads > 0
    );
    const avgUploads =
    daysWithActivity.length > 0 ?
    (totalUploads / daysWithActivity.length).toFixed(1) :
    '0';
    const mostActiveDay = [...chartData].sort(
      (a, b) => b.uploads + b.downloads - (a.uploads + a.downloads)
    )[0];
    return {
      totalUploads,
      totalDownloads,
      avgUploads,
      mostActiveDay:
      mostActiveDay && (
      mostActiveDay.uploads > 0 || mostActiveDay.downloads > 0) ?
      mostActiveDay.date :
      'None'
    };
  }, [chartData]);
  const handleExportCSV = () => {
    const headers = ['Date', 'Uploads', 'Downloads'];
    const csvContent = [
    headers.join(','),
    ...chartData.map((row) => `${row.date},${row.uploads},${row.downloads}`)].
    join('\n');
    const blob = new Blob([csvContent], {
      type: 'text/csv;charset=utf-8;'
    });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `derma_analytics_${timeRange}.csv`;
    link.click();
    toast.success('Analytics exported successfully');
  };
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Analytics</h1>
          <p className="text-slate-500 mt-1">
            Track your document activity over time.
          </p>
        </div>
        <div className="flex items-center gap-2 bg-white p-1 rounded-lg border border-slate-200 shadow-sm">
          {(['7d', '30d', '90d'] as const).map((range) =>
          <button
            key={range}
            onClick={() => setTimeRange(range)}
            className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${timeRange === range ? 'bg-brand-50 text-brand-900' : 'text-slate-600 hover:bg-slate-50'}`}>
            
              {range === '7d' ?
            '7 Days' :
            range === '30d' ?
            '30 Days' :
            '90 Days'}
            </button>
          )}
        </div>
      </div>

      {/* Chart Section */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-slate-900">
            Activity Overview
          </h2>
          <button
            onClick={handleExportCSV}
            className="inline-flex items-center px-3 py-1.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors">
            
            <Download className="mr-2 h-4 w-4" />
            Export CSV
          </button>
        </div>

        <div className="h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={chartData}
              margin={{
                top: 5,
                right: 20,
                bottom: 5,
                left: 0
              }}>
              
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#e2e8f0" />
              
              <XAxis
                dataKey="date"
                axisLine={false}
                tickLine={false}
                tick={{
                  fill: '#64748b',
                  fontSize: 12
                }}
                dy={10} />
              
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{
                  fill: '#64748b',
                  fontSize: 12
                }}
                allowDecimals={false} />
              
              <Tooltip
                contentStyle={{
                  borderRadius: '8px',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                }}
                cursor={{
                  stroke: '#cbd5e1',
                  strokeWidth: 1,
                  strokeDasharray: '3 3'
                }} />
              
              <Legend
                iconType="circle"
                wrapperStyle={{
                  paddingTop: '20px'
                }} />
              
              <Line
                type="monotone"
                name="Uploads"
                dataKey="uploads"
                stroke="#0F4C5C" // Brand Teal
                strokeWidth={3}
                dot={{
                  r: 4,
                  strokeWidth: 2
                }}
                activeDot={{
                  r: 6,
                  strokeWidth: 0
                }} />
              
              <Line
                type="monotone"
                name="Downloads"
                dataKey="downloads"
                stroke="#E36414" // Accent Orange
                strokeWidth={3}
                dot={{
                  r: 4,
                  strokeWidth: 2
                }}
                activeDot={{
                  r: 6,
                  strokeWidth: 0
                }} />
              
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-brand-50 text-brand-600 rounded-lg">
              <TrendingUp className="h-5 w-5" />
            </div>
            <h3 className="text-sm font-medium text-slate-600">
              Total Uploads
            </h3>
          </div>
          <p className="text-2xl font-bold text-slate-900">
            {stats.totalUploads}
          </p>
          <p className="text-xs text-slate-500 mt-1">in selected period</p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-orange-50 text-orange-600 rounded-lg">
              <Download className="h-5 w-5" />
            </div>
            <h3 className="text-sm font-medium text-slate-600">
              Total Downloads
            </h3>
          </div>
          <p className="text-2xl font-bold text-slate-900">
            {stats.totalDownloads}
          </p>
          <p className="text-xs text-slate-500 mt-1">in selected period</p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
              <Calendar className="h-5 w-5" />
            </div>
            <h3 className="text-sm font-medium text-slate-600">
              Most Active Day
            </h3>
          </div>
          <p className="text-2xl font-bold text-slate-900">
            {stats.mostActiveDay}
          </p>
          <p className="text-xs text-slate-500 mt-1">
            highest combined activity
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
              <Activity className="h-5 w-5" />
            </div>
            <h3 className="text-sm font-medium text-slate-600">
              Avg. Uploads/Day
            </h3>
          </div>
          <p className="text-2xl font-bold text-slate-900">
            {stats.avgUploads}
          </p>
          <p className="text-xs text-slate-500 mt-1">on active days</p>
        </div>
      </div>
    </div>);

}