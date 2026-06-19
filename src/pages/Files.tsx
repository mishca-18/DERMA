import React, {
  useMemo,
  useState,
  useRef,
  createElement,
  Component } from
'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import mammoth from "mammoth";
import {
  UploadCloud,
  File,
  FileText,
  Image as ImageIcon,
  Search,
  MoreVertical,
  Eye,
  Download,
  Trash2,
  ChevronLeft,
  ChevronRight,
  ArrowUpDown } from
'lucide-react';
import { format } from 'date-fns';
import { toast } from 'sonner';
export function Files() {
  const { user, files, uploadFile, deleteFile, incrementDownload } = useStore();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortConfig, setSortConfig] = useState<{
    key: string;
    direction: 'asc' | 'desc';
  }>({
    key: 'uploadedAt',
    direction: 'desc'
  });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  // File Upload Handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };
  const handleDrop = (e: React.DragEvent) => {
  e.preventDefault();
  setIsDragging(false);

  if (e.dataTransfer.files.length > 0) {
    Array.from(e.dataTransfer.files).forEach(processFile);
  }
};
  const handleDragLeave = () => {
    setIsDragging(false);
  };
  const processFile = (file: File) => {
  const allowedTypes = [
    'application/pdf',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    'text/csv',
    'text/plain'
  ];

  if (
    !allowedTypes.includes(file.type) &&
    !file.name.endsWith('.csv')
  ) {
    toast.error(
      'File type not supported. Please upload PDF, Word, Excel, PPT, CSV, or TXT files.'
    );
    return;
  }

  const reader = new FileReader();

  reader.onload = () => {
    uploadFile({
      userId: user!.id,

      fileName: file.name,

      fileType:
        file.type ||
        (file.name.endsWith('.csv')
          ? 'text/csv'
          : 'unknown'),

      fileSize: file.size,

      dataUrl: reader.result as string
    });

    toast.success(
      `${file.name} uploaded successfully`
    );
  };

  if (
    file.type.startsWith('text/') ||
    file.name.endsWith('.csv')
  ) {
    reader.readAsText(file);
  } else {
    reader.readAsDataURL(file);
  }
};
  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      Array.from(e.target.files).forEach(processFile);
    }
    // Reset input
    if (fileInputRef.current) fileInputRef.current.value = '';
  };
  // File List Handlers
  const handleSort = (key: string) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({
      key,
      direction
    });
  };
  const filteredAndSortedFiles = useMemo(() => {
    let result = [...files];
    // Filter
    if (searchQuery) {
      result = result.filter((file) =>
      file.fileName.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    // Sort
    result.sort((a, b) => {
      if (
      a[sortConfig.key as keyof typeof a] <
      b[sortConfig.key as keyof typeof b])
      {
        return sortConfig.direction === 'asc' ? -1 : 1;
      }
      if (
      a[sortConfig.key as keyof typeof a] >
      b[sortConfig.key as keyof typeof b])
      {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });
    return result;
  }, [files, searchQuery, sortConfig]);
  // Pagination
  const totalPages = Math.ceil(filteredAndSortedFiles.length / itemsPerPage);
  const paginatedFiles = filteredAndSortedFiles.slice(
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
  const getFileIcon = (type: string, name: string) => {
    if (type.includes('pdf')) return <File className="h-5 w-5 text-red-500" />;
    if (type.includes('word') || name.endsWith('.docx'))
    return <FileText className="h-5 w-5 text-blue-500" />;
    if (
    type.includes('excel') ||
    type.includes('spreadsheet') ||
    name.endsWith('.xlsx') ||
    name.endsWith('.csv'))

    return <File className="h-5 w-5 text-green-500" />;
    if (type.includes('presentation') || name.endsWith('.pptx'))
    return <File className="h-5 w-5 text-orange-500" />;
    if (type.includes('text'))
    return <FileText className="h-5 w-5 text-slate-500" />;
    return <File className="h-5 w-5 text-slate-400" />;
  };
  const handleDownload = (file: any) => {
    incrementDownload(file.id);
    // Create a mock download link
    const a = document.createElement('a');
    a.href =
    file.dataUrl ||
    `data:${file.fileType};charset=utf-8,${encodeURIComponent(file.content || '')}`;
    a.download = file.fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    toast.success(`Started download: ${file.fileName}`);
  };
  const handleDelete = (id: string, name: string) => {
    if (window.confirm(`Are you sure you want to delete ${name}?`)) {
      deleteFile(id);
      toast.success('File deleted successfully');
    }
  };
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">My Files</h1>
        <p className="text-slate-500 mt-1">
          Upload, view, and manage your documents.
        </p>
      </div>

      {/* Upload Zone */}
      <div
        className={`
          border-2 border-dashed rounded-xl p-8 text-center transition-colors
          ${isDragging ? 'border-brand-500 bg-brand-50' : 'border-slate-300 bg-white hover:border-brand-300 hover:bg-slate-50'}
        `}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}>
        
        <div className="mx-auto w-16 h-16 mb-4 bg-brand-100 rounded-full flex items-center justify-center">
          <UploadCloud
            className={`h-8 w-8 ${isDragging ? 'text-brand-600' : 'text-brand-500'}`} />
          
        </div>
        <h3 className="text-lg font-semibold text-slate-900 mb-1">
          Drag & drop files here
        </h3>
        <p className="text-sm text-slate-500 mb-4">
          Supported formats: PDF, DOCX, XLSX, PPTX, CSV, TXT
        </p>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileInput}
          className="hidden"
          multiple
          accept=".pdf,.docx,.xlsx,.xls,.pptx,.csv,.txt,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.presentationml.presentation,text/csv,text/plain" />
        
        <button
          onClick={() => fileInputRef.current?.click()}
          className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-brand-900 bg-white border border-brand-200 rounded-lg hover:bg-brand-50 transition-colors">
          
          Browse Files
        </button>
      </div>

      {/* File List */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="relative w-full sm:w-64">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-slate-400" />
            </div>
            <input
              type="text"
              placeholder="Search files..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg text-sm placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-brand-500 focus:border-brand-500" />
            
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider cursor-pointer hover:bg-slate-100"
                  onClick={() => handleSort('fileName')}>
                  
                  <div className="flex items-center gap-1">
                    File Name
                    <ArrowUpDown className="h-3 w-3" />
                  </div>
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider cursor-pointer hover:bg-slate-100"
                  onClick={() => handleSort('fileSize')}>
                  
                  <div className="flex items-center gap-1">
                    Size
                    <ArrowUpDown className="h-3 w-3" />
                  </div>
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider cursor-pointer hover:bg-slate-100"
                  onClick={() => handleSort('uploadedAt')}>
                  
                  <div className="flex items-center gap-1">
                    Date Uploaded
                    <ArrowUpDown className="h-3 w-3" />
                  </div>
                </th>
                <th scope="col" className="relative px-6 py-3">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200">
              {paginatedFiles.length > 0 ?
              paginatedFiles.map((file) =>
              <tr
                key={file.id}
                className="hover:bg-slate-50 transition-colors group">
                
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10 bg-slate-100 rounded-lg flex items-center justify-center">
                          {getFileIcon(file.fileType, file.fileName)}
                        </div>
                        <div className="ml-4">
                          <div
                        className="text-sm font-medium text-slate-900 truncate max-w-[200px] sm:max-w-xs"
                        title={file.fileName}>
                        
                            {file.fileName}
                          </div>
                          <div className="text-xs text-slate-500">
                            {file.fileType.split('/')[1] ||
                        file.fileName.split('.').pop()?.toUpperCase()}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                      {formatBytes(file.fileSize)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                      {format(new Date(file.uploadedAt), 'MMM d, yyyy')}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                      onClick={() => navigate(`/viewer/${file.id}`)}
                      className="p-1.5 text-slate-400 hover:text-brand-600 hover:bg-brand-50 rounded"
                      title="View">
                      
                          <Eye className="h-4 w-4" />
                        </button>
                        <button
                      onClick={() => handleDownload(file)}
                      className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded"
                      title="Download">
                      
                          <Download className="h-4 w-4" />
                        </button>
                        <button
                      onClick={() => handleDelete(file.id, file.fileName)}
                      className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded"
                      title="Delete">
                      
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
              ) :

              <tr>
                  <td colSpan={4} className="px-6 py-12 text-center">
                    <div className="flex flex-col items-center justify-center">
                      <FileText className="h-12 w-12 text-slate-300 mb-3" />
                      <p className="text-sm font-medium text-slate-900">
                        No files found
                      </p>
                      <p className="text-sm text-slate-500 mt-1">
                        {searchQuery ?
                      'Try adjusting your search' :
                      'Upload a file to get started'}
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
                    {Math.min(
                    currentPage * itemsPerPage,
                    filteredAndSortedFiles.length
                  )}
                  </span>{' '}
                  of{' '}
                  <span className="font-medium">
                    {filteredAndSortedFiles.length}
                  </span>{' '}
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

                  {Array.from({
                  length: totalPages
                }).map((_, i) =>
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium
                        ${currentPage === i + 1 ? 'z-10 bg-brand-50 border-brand-500 text-brand-600' : 'bg-white border-slate-300 text-slate-500 hover:bg-slate-50'}
                      `}>
                  
                      {i + 1}
                    </button>
                )}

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
    </div>);

}