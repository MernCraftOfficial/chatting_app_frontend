import { createContext, ReactNode, useContext, useState } from "react";

interface Query {
  data: any;
  error: any;
  pending: boolean;
}

interface QueryContextProps {
  loading: boolean;
  data: any;
  error: any;
  call: Function;
}

const QueryContext = createContext<QueryContextProps | null>(null);

export function Provider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState<boolean>(false);
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState<any>(null);

  const call = async (callback: Function) => {
    setLoading(true);
    callback()
      .then((response: any) => {
        setData(response);
      })
      .catch((error: any) => {
        setError(error);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <QueryContext.Provider value={{ loading, data, error, call }}>
      {children}
    </QueryContext.Provider>
  );
}

export const useQuery = () => {
  const context = useContext(QueryContext);
  if (!context) {
    throw new Error("Query Context is null");
  }

  return context;
};
