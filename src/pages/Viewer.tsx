import React, { useEffect, useState, createElement, Component } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useStore } from "../store/useStore";
import PdfViewer from "../components/PdfViewer";
import DocxViewer from "../components/DocxViewer";
import ExcelViewer from "../components/ExcelViewer";
import {
  ArrowLeft,
  Download,
  ZoomIn,
  ZoomOut,
  FileText,
  AlertCircle,
} from "lucide-react";
import { toast } from "sonner";
export function Viewer() {
  const { fileId } = useParams<{
    fileId: string;
  }>();
  const navigate = useNavigate();
  const { files, incrementDownload } = useStore();
  const [zoom, setZoom] = useState(100);
  const [isLoading, setIsLoading] = useState(true);

  const file = files.find((f) => f.id === fileId);
  useEffect(() => {
    if (!file) {
      toast.error("File not found");
      navigate("/files");
      return;
    }
    // Simulate loading the document renderer
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, [file, navigate]);
  const handleDownload = () => {
    if (!file) return;
    incrementDownload(file.id);
    const a = document.createElement("a");
    a.href =
      file.dataUrl ||
      `data:${file.fileType};charset=utf-8,${encodeURIComponent(file.content || "")}`;
    a.download = file.fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    toast.success(`Started download: ${file.fileName}`);
  };
  if (!file) return null;
  const isTextBased =
    file.fileType.startsWith("text/") ||
    file.fileName.endsWith(".csv") ||
    file.fileName.endsWith(".txt");
  const isImage = file.fileType.startsWith("image/");
  const isPDF = file.fileType === "application/pdf";
  const isDocx = file.fileName.toLowerCase().endsWith(".docx");

  const isExcel =
    file.fileName.toLowerCase().endsWith(".xlsx") ||
    file.fileName.toLowerCase().endsWith(".xls");
  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      {/* Toolbar */}
      <div className="h-14 border-b border-slate-200 bg-slate-50 flex items-center justify-between px-4 shrink-0">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate("/files")}
            className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-200 rounded-lg transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-2 border-l border-slate-300 pl-4">
            <FileText className="h-4 w-4 text-slate-400" />
            <span
              className="font-medium text-sm text-slate-900 truncate max-w-[200px] sm:max-w-md"
              title={file.fileName}
            >
              {file.fileName}
            </span>
            <span className="px-2 py-0.5 rounded text-xs font-medium bg-slate-200 text-slate-600">
              {file.fileType.split("/")[1] ||
                file.fileName.split(".").pop()?.toUpperCase()}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center gap-1 mr-2 border-r border-slate-300 pr-2">
            <button
              onClick={() => setZoom((z) => Math.max(50, z - 10))}
              className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-200 rounded transition-colors"
            >
              <ZoomOut className="h-4 w-4" />
            </button>
            <span className="text-xs font-medium text-slate-600 w-12 text-center">
              {zoom}%
            </span>
            <button
              onClick={() => setZoom((z) => Math.min(200, z + 10))}
              className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-200 rounded transition-colors"
            >
              <ZoomIn className="h-4 w-4" />
            </button>
          </div>
          <button
            onClick={handleDownload}
            className="inline-flex items-center justify-center px-3 py-1.5 text-sm font-medium text-white bg-brand-900 rounded-lg hover:bg-brand-800 transition-colors"
          >
            <Download className="h-4 w-4 sm:mr-2" />
            <span className="hidden sm:inline">Download</span>
          </button>
        </div>
      </div>

      {/* Viewer Area */}
      <div className="flex-1 overflow-auto bg-slate-100 custom-scrollbar relative flex items-center justify-center p-4 sm:p-8">
        {isLoading ? (
          <div className="flex flex-col items-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-900 mb-4"></div>
            <p className="text-sm text-slate-500">Rendering document...</p>
          </div>
        ) : (
          <div
            className="bg-white shadow-lg rounded-sm transition-transform duration-200 origin-top"
            style={{
              transform: `scale(${zoom / 100})`,
              minHeight: "700px",
              width: "100%",
              maxWidth: "800px",
              padding: "40px",
            }}
          >
            {isTextBased ? (
              <pre className="whitespace-pre-wrap font-mono text-sm text-slate-800">
                {file.dataUrl
                  ? atob(file.dataUrl.split(",")[1])
                  : "No text content available."}
              </pre>
            ) : isImage ? (
              <img
                src={file.dataUrl}
                alt={file.fileName}
                className="max-w-full h-auto"
              />
            ) : isPDF ? (
              <PdfViewer fileUrl={file.dataUrl} />
            ) : isDocx ? (
              <DocxViewer fileUrl={file.dataUrl} />
            ) : isExcel ? (
              <ExcelViewer fileUrl={file.dataUrl} />
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-slate-500">
                <AlertCircle className="h-16 w-16 mb-4 text-brand-400" />
                <p className="text-lg font-medium text-slate-900 mb-2">
                  Unsupported file type
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
