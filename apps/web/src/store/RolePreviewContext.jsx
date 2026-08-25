import { createContext, useContext, useState, useEffect } from 'react';

const RolePreviewContext = createContext(null);

export function RolePreviewProvider({ children }) {
  // Try to load preview role from localStorage so it persists across reloads during dev
  const [previewRole, setPreviewRole] = useState(() => {
    return localStorage.getItem('campushub_preview_role') || 'student';
  });

  useEffect(() => {
    localStorage.setItem('campushub_preview_role', previewRole);
  }, [previewRole]);

  return (
    <RolePreviewContext.Provider value={{ previewRole, setPreviewRole }}>
      {children}
    </RolePreviewContext.Provider>
  );
}

export function useRolePreview() {
  const context = useContext(RolePreviewContext);
  if (!context) {
    throw new Error('useRolePreview must be used within a RolePreviewProvider');
  }
  return context;
}
