import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useState,
} from "react";

interface QueryContextProps {
  loading: boolean;
  fullPageLoading: boolean;
  data: any;
  error: any;
  call: Function;
  mandatoryCall: Function;
}

const QueryContext = createContext<QueryContextProps | null>(null);

export function Provider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState<boolean>(false);
  const [fullPageLoading, setFullPageLoading] = useState<boolean>(false);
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

  const mandatoryCall = useCallback(async (callback: () => Promise<any>) => {
    try {
      setFullPageLoading(true);
      const response = await callback(); // wait for API call
      setData(response);
      return response;
    } catch (error: any) {
      setError(error.message);
      throw error;
    } finally {
      setFullPageLoading(false);
    }
  }, []);

  return (
    <QueryContext.Provider
      value={{ fullPageLoading, loading, data, error, call, mandatoryCall }}
    >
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
