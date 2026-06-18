import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type User = {
  id: string;
  fullName: string;
  email: string;
};

export type FileMetadata = {
  id: string;
  userId: string;
  fileName: string;
  fileType: string;
  fileSize: number;
  uploadedAt: string;
  downloadCount: number;
  content?: string; // Mock storage for text/csv
  dataUrl?: string; // Mock storage for images/pdfs
};

export type ActivityEvent = {
  id: string;
  userId: string;
  fileId: string;
  fileName: string;
  fileType: string;
  fileSize: number;
  eventType: 'upload' | 'download';
  createdAt: string;
};

interface AppState {
  // Auth
  user: User | null;
  isAuthenticated: boolean;
  login: (user: User) => void;
  logout: () => void;

  // Files
  files: FileMetadata[];
  uploadFile: (
  file: Omit<FileMetadata, 'id' | 'uploadedAt' | 'downloadCount'>)
  => void;
  deleteFile: (id: string) => void;
  incrementDownload: (id: string) => void;

  // Activity
  activityLog: ActivityEvent[];
  logActivity: (event: Omit<ActivityEvent, 'id' | 'createdAt'>) => void;
  clearActivityLog: () => void;
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      login: (user) => set({ user, isAuthenticated: true }),
      logout: () => set({ user: null, isAuthenticated: false }),

      files: [],
      uploadFile: (fileData) => {
        const newFile: FileMetadata = {
          ...fileData,
          id: Math.random().toString(36).substring(2, 9),
          uploadedAt: new Date().toISOString(),
          downloadCount: 0
        };

        set((state) => ({ files: [newFile, ...state.files] }));

        get().logActivity({
          userId: fileData.userId,
          fileId: newFile.id,
          fileName: newFile.fileName,
          fileType: newFile.fileType,
          fileSize: newFile.fileSize,
          eventType: 'upload'
        });
      },
      deleteFile: (id) =>
      set((state) => ({
        files: state.files.filter((f) => f.id !== id)
      })),
      incrementDownload: (id) => {
        set((state) => {
          const file = state.files.find((f) => f.id === id);
          if (file && state.user) {
            // Log download activity asynchronously to avoid infinite loops in render if called directly
            setTimeout(() => {
              get().logActivity({
                userId: state.user!.id,
                fileId: file.id,
                fileName: file.fileName,
                fileType: file.fileType,
                fileSize: file.fileSize,
                eventType: 'download'
              });
            }, 0);
          }

          return {
            files: state.files.map((f) =>
            f.id === id ? { ...f, downloadCount: f.downloadCount + 1 } : f
            )
          };
        });
      },

      activityLog: [],
      logActivity: (eventData) => {
        const newEvent: ActivityEvent = {
          ...eventData,
          id: Math.random().toString(36).substring(2, 9),
          createdAt: new Date().toISOString()
        };
        set((state) => ({ activityLog: [newEvent, ...state.activityLog] }));
      },
      clearActivityLog: () => set({ activityLog: [] })
    }),
    {
      name: 'derma-storage'
    }
  )
);