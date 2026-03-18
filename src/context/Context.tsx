import React, { createContext, useState, ReactNode } from "react";
import { FetchApiResponse } from "../lib/utils";

interface ContextType {
  apiData: FetchApiResponse | null;
  setApiData: React.Dispatch<
    React.SetStateAction<FetchApiResponse | null>
  >;
}

export const Context = createContext<ContextType | undefined>(
  undefined,
);

export const DataProvider = ({ children }: { children: ReactNode }) => {
  const [apiData, setApiData] = useState<FetchApiResponse | null>(null);
  return (
    <Context.Provider value={{ apiData, setApiData }}>
      {children}
    </Context.Provider>
  );
};
