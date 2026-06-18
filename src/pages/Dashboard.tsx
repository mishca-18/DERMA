import React from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../store/useStore';
import {
  Files,
  Download,
  Clock,
  HardDrive,
  UploadCloud,
  ArrowRight } from
'lucide-react';
import { formatDistanceToNow } from 'date-fns';
export function Dashboard() {
  const { user, files, activityLog } = useStore();
  // Calculate stats
  const totalFiles = files.length;
  const totalDownloads = files.reduce(
    (acc, file) => acc + file.downloadCount,
    0
  );
  // Mock storage calculation (assuming 1GB total, converting sizes to bytes)
  const totalStorageBytes = 1024 * 1024 * 1024; // 1GB
  const usedStorageBytes = files.reduce((acc, file) => acc + file.fileSize, 0);
  const storagePercentage = Math.min(
    100,
    usedStorageBytes / totalStorageBytes * 100
  );
  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };
  const recentFile =
  files.length > 0 ?
  [...files].sort(
    (a, b) =>
    new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime()
  )[0] :
  null;
  const recentActivity = activityLog.slice(0, 5);
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Welcome back, {user?.fullName?.split(' ')[0]}
          </h1>
          <p className="text-slate-500 mt-1">
            Here's what's happening with your documents today.
          </p>
        </div>
        <div className="flex gap-3">
          <Link
            to="/files"
            className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-brand-900 rounded-lg hover:bg-brand-800 shadow-sm transition-colors">
            
            <UploadCloud className="mr-2 h-4 w-4" />
            Upload File
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Stat Card 1 */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-slate-500">Total Files</h3>
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
              <Files className="h-5 w-5" />
            </div>
          </div>
          <p className="text-3xl font-bold text-slate-900">{totalFiles}</p>
        </div>

        {/* Stat Card 2 */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-slate-500">
              Total Downloads
            </h3>
            <div className="p-2 bg-green-50 text-green-600 rounded-lg">
              <Download className="h-5 w-5" />
            </div>
          </div>
          <p className="text-3xl font-bold text-slate-900">{totalDownloads}</p>
        </div>

        {/* Stat Card 3 */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-slate-500">
              Recent Upload
            </h3>
            <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
              <Clock className="h-5 w-5" />
            </div>
          </div>
          {recentFile ?
          <div>
              <p
              className="text-sm font-semibold text-slate-900 truncate"
              title={recentFile.fileName}>
              
                {recentFile.fileName}
              </p>
              <p className="text-xs text-slate-500 mt-1">
                {formatDistanceToNow(new Date(recentFile.uploadedAt), {
                addSuffix: true
              })}
              </p>
            </div> :

          <p className="text-sm text-slate-500">No files yet</p>
          }
        </div>

        {/* Stat Card 4 */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-slate-500">Storage Used</h3>
            <div className="p-2 bg-orange-50 text-orange-600 rounded-lg">
              <HardDrive className="h-5 w-5" />
            </div>
          </div>
          <div className="mb-2 flex justify-between items-end">
            <p className="text-xl font-bold text-slate-900">
              {formatBytes(usedStorageBytes)}
            </p>
            <p className="text-xs text-slate-500">of 1 GB</p>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-2">
            <div
              className={`h-2 rounded-full ${storagePercentage > 90 ? 'bg-red-500' : 'bg-brand-500'}`}
              style={{
                width: `${storagePercentage}%`
              }}>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">
            Quick Actions
          </h2>
          <div className="space-y-3">
            <Link
              to="/files"
              className="flex items-center justify-between p-3 rounded-lg border border-slate-100 hover:border-brand-200 hover:bg-brand-50 group transition-colors">
              
              <div className="flex items-center gap-3">
                <div className="bg-white p-2 rounded-md shadow-sm border border-slate-100 group-hover:border-brand-200">
                  <Files className="h-4 w-4 text-brand-600" />
                </div>
                <span className="text-sm font-medium text-slate-700 group-hover:text-brand-900">
                  View All Files
                </span>
              </div>
              <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-brand-600" />
            </Link>
            <Link
              to="/analytics"
              className="flex items-center justify-between p-3 rounded-lg border border-slate-100 hover:border-brand-200 hover:bg-brand-50 group transition-colors">
              
              <div className="flex items-center gap-3">
                <div className="bg-white p-2 rounded-md shadow-sm border border-slate-100 group-hover:border-brand-200">
                  <BarChart3 className="h-4 w-4 text-brand-600" />
                </div>
                <span className="text-sm font-medium text-slate-700 group-hover:text-brand-900">
                  View Analytics
                </span>
              </div>
              <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-brand-600" />
            </Link>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-slate-900">
              Recent Activity
            </h2>
            <Link
              to="/activity"
              className="text-sm font-medium text-brand-600 hover:text-brand-700">
              
              View all
            </Link>
          </div>

          {recentActivity.length > 0 ?
          <div className="space-y-4">
              {recentActivity.map((activity) =>
            <div
              key={activity.id}
              className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0">
              
                  <div className="flex items-center gap-3">
                    <div
                  className={`p-2 rounded-full ${activity.eventType === 'upload' ? 'bg-blue-50 text-blue-600' : 'bg-green-50 text-green-600'}`}>
                  
                      {activity.eventType === 'upload' ?
                  <UploadCloud className="h-4 w-4" /> :

                  <Download className="h-4 w-4" />
                  }
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900">
                        {activity.eventType === 'upload' ?
                    'Uploaded' :
                    'Downloaded'}{' '}
                        <span className="font-semibold">
                          {activity.fileName}
                        </span>
                      </p>
                      <p className="text-xs text-slate-500">
                        {formatDistanceToNow(new Date(activity.createdAt), {
                      addSuffix: true
                    })}
                      </p>
                    </div>
                  </div>
                </div>
            )}
            </div> :

          <div className="text-center py-8 text-slate-500">
              <Activity className="h-8 w-8 mx-auto mb-2 text-slate-300" />
              <p className="text-sm">No recent activity</p>
            </div>
          }
        </div>
      </div>
    </div>);

}
// Need to import BarChart3 for the Quick Actions and Activity for the empty state
import { BarChart3, Activity } from 'lucide-react';