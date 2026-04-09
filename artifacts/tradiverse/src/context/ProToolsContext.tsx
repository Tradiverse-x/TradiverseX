import { createContext, useContext, useState, type ReactNode } from "react";

interface ProToolsContextType {
  isModalOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
}

const ProToolsContext = createContext<ProToolsContextType | null>(null);

export function ProToolsProvider({ children }: { children: ReactNode }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <ProToolsContext.Provider value={{
      isModalOpen,
      openModal: () => setIsModalOpen(true),
      closeModal: () => setIsModalOpen(false),
    }}>
      {children}
    </ProToolsContext.Provider>
  );
}

export function useProToolsModal() {
  const ctx = useContext(ProToolsContext);
  if (!ctx) throw new Error("useProToolsModal must be used within ProToolsProvider");
  return ctx;
}
