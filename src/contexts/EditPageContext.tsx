import React, { createContext, useContext, useState } from 'react';

interface EditPageContextType {
  isEditPage: boolean;
  setIsEditPage: (value: boolean) => void;
  record: any | null;
  setRecord: (record: any | null) => void;
  resource: string | null;
  setResource: (resource: string | null) => void;
}

const EditPageContext = createContext<EditPageContextType | undefined>(undefined);

export const EditPageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isEditPage, setIsEditPage] = useState(false);
  const [record, setRecord] = useState<any | null>(null);
  const [resource, setResource] = useState<string | null>(null);

  return (
    <EditPageContext.Provider value={{ 
      isEditPage, 
      setIsEditPage, 
      record, 
      setRecord,
      resource,
      setResource
    }}>
      {children}
    </EditPageContext.Provider>
  );
};

export const useEditPage = () => {
  const context = useContext(EditPageContext);
  if (context === undefined) {
    throw new Error('useEditPage must be used within an EditPageProvider');
  }
  return context;
}; 