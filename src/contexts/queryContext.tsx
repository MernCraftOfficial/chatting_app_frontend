import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useState,
} from "react";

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
  const [error, setError] = useState<string | null>(null);

  const call = useCallback(async (callback: () => Promise<any>) => {
    try {
      setLoading(true);

      const response = await callback(); // wait for API call
      setData(response);

      return response;
    } catch (error: any) {
      setError(error.message);
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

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
