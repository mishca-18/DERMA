import React, { useMemo, useState } from 'react';
import { useStore } from '../store/useStore';
import {
  UploadCloud,
  Download,
  Trash2,
  Filter,
  ChevronLeft,
  ChevronRight,
  FileText,
  AlertTriangle } from
'lucide-react';
import { format } from 'date-fns';
import { toast } from 'sonner';
export function Activity() {
  const { activityLog, clearActivityLog } = useStore();
  const [filter, setFilter] = useState<'all' | 'upload' | 'download'>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const itemsPerPage = 15;
  const filteredLog = useMemo(() => {
    let result = [...activityLog];
    if (filter !== 'all') {
      result = result.filter((log) => log.eventType === filter);
    }
    return result;
  }, [activityLog, filter]);
  // Pagination
  const totalPages = Math.ceil(filteredLog.length / itemsPerPage);
  const paginatedLog = filteredLog.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );
  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };
  const handleClearHistory = () => {
    clearActivityLog();
    setShowClearConfirm(false);
    toast.success('Activity history cleared');
  };
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Activity Log</h1>
          <p className="text-slate-500 mt-1">
            A complete history of all file events.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-white p-1 rounded-lg border border-slate-200 shadow-sm">
            <Filter className="h-4 w-4 text-slate-400 ml-2" />
            <select
              value={filter}
              onChange={(e) => {
                setFilter(e.target.value as any);
                setCurrentPage(1);
              }}
              className="bg-transparent border-none text-sm font-medium text-slate-700 focus:ring-0 py-1 pr-8 cursor-pointer">
              
              <option value="all">All Events</option>
              <option value="upload">Uploads Only</option>
              <option value="download">Downloads Only</option>
            </select>
          </div>
          <button
            onClick={() => setShowClearConfirm(true)}
            disabled={activityLog.length === 0}
            className="inline-flex items-center px-3 py-2 text-sm font-medium text-red-600 bg-white border border-red-200 rounded-lg hover:bg-red-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
            
            <Trash2 className="mr-2 h-4 w-4" />
            Clear History
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  
                  Event
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  
                  File Details
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  
                  Date & Time
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200">
              {paginatedLog.length > 0 ?
              paginatedLog.map((log) =>
              <tr
                key={log.id}
                className="hover:bg-slate-50 transition-colors">
                
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                    className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${log.eventType === 'upload' ? 'bg-blue-50 text-blue-700 border border-blue-200' : 'bg-green-50 text-green-700 border border-green-200'}`}>
                    
                        {log.eventType === 'upload' ?
                    <UploadCloud className="mr-1.5 h-3 w-3" /> :

                    <Download className="mr-1.5 h-3 w-3" />
                    }
                        {log.eventType === 'upload' ? 'Upload' : 'Download'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <FileText className="h-5 w-5 text-slate-400 mr-3" />
                        <div>
                          <div
                        className="text-sm font-medium text-slate-900 truncate max-w-[200px] sm:max-w-xs"
                        title={log.fileName}>
                        
                            {log.fileName}
                          </div>
                          <div className="text-xs text-slate-500">
                            {formatBytes(log.fileSize)} •{' '}
                            {log.fileType.split('/')[1] ||
                        log.fileName.split('.').pop()?.toUpperCase()}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                      {format(new Date(log.createdAt), 'MMM d, yyyy • h:mm a')}
                    </td>
                  </tr>
              ) :

              <tr>
                  <td colSpan={3} className="px-6 py-12 text-center">
                    <div className="flex flex-col items-center justify-center">
                      <ActivityIcon className="h-12 w-12 text-slate-300 mb-3" />
                      <p className="text-sm font-medium text-slate-900">
                        No activity found
                      </p>
                      <p className="text-sm text-slate-500 mt-1">
                        {filter !== 'all' ?
                      `No ${filter} events found.` :
                      'Upload or download files to see activity here.'}
                      </p>
                    </div>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 &&
        <div className="px-4 py-3 border-t border-slate-200 flex items-center justify-between sm:px-6">
            <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
              <div>
                <p className="text-sm text-slate-700">
                  Showing{' '}
                  <span className="font-medium">
                    {(currentPage - 1) * itemsPerPage + 1}
                  </span>{' '}
                  to{' '}
                  <span className="font-medium">
                    {Math.min(currentPage * itemsPerPage, filteredLog.length)}
                  </span>{' '}
                  of <span className="font-medium">{filteredLog.length}</span>{' '}
                  results
                </p>
              </div>
              <div>
                <nav
                className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px"
                aria-label="Pagination">
                
                  <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-slate-300 bg-white text-sm font-medium text-slate-500 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed">
                  
                    <span className="sr-only">Previous</span>
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                  onClick={() =>
                  setCurrentPage((p) => Math.min(totalPages, p + 1))
                  }
                  disabled={currentPage === totalPages}
                  className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-slate-300 bg-white text-sm font-medium text-slate-500 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed">
                  
                    <span className="sr-only">Next</span>
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </nav>
              </div>
            </div>
          </div>
        }
      </div>

      {/* Clear Confirmation Modal */}
      {showClearConfirm &&
      <div
        className="fixed inset-0 z-50 overflow-y-auto"
        aria-labelledby="modal-title"
        role="dialog"
        aria-modal="true">
        
          <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div
            className="fixed inset-0 bg-slate-900 bg-opacity-75 transition-opacity"
            aria-hidden="true"
            onClick={() => setShowClearConfirm(false)}>
          </div>
            <span
            className="hidden sm:inline-block sm:align-middle sm:h-screen"
            aria-hidden="true">
            
              &#8203;
            </span>
            <div className="inline-block align-bottom bg-white rounded-xl text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
              <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                <div className="sm:flex sm:items-start">
                  <div className="mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-red-100 sm:mx-0 sm:h-10 sm:w-10">
                    <AlertTriangle
                    className="h-6 w-6 text-red-600"
                    aria-hidden="true" />
                  
                  </div>
                  <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
                    <h3
                    className="text-lg leading-6 font-medium text-slate-900"
                    id="modal-title">
                    
                      Clear Activity History
                    </h3>
                    <div className="mt-2">
                      <p className="text-sm text-slate-500">
                        Are you sure you want to clear all activity logs? This
                        action cannot be undone. Your actual files will not be
                        deleted.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-slate-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                <button
                type="button"
                onClick={handleClearHistory}
                className="w-full inline-flex justify-center rounded-lg border border-transparent shadow-sm px-4 py-2 bg-red-600 text-base font-medium text-white hover:bg-red-700 focus:outline-none sm:ml-3 sm:w-auto sm:text-sm transition-colors">
                
                  Clear History
                </button>
                <button
                type="button"
                onClick={() => setShowClearConfirm(false)}
                className="mt-3 w-full inline-flex justify-center rounded-lg border border-slate-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-slate-700 hover:bg-slate-50 focus:outline-none sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm transition-colors">
                
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      }
    </div>);

}
// Need to import Activity for the empty state
import { Activity as ActivityIcon } from 'lucide-react';