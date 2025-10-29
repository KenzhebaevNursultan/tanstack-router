import { useState, useEffect, useCallback, useRef } from "react";
import { toast } from "sonner";

// Типы для методов HTTP
type HttpMethod = "GET" | "POST" | "PATCH" | "DELETE";

// Опции для запроса с generic типом для body
interface FetchOptions<TBody = unknown> {
  method?: HttpMethod;
  body?: TBody;
  headers?: HeadersInit;
  showErrorToast?: boolean;
  showSuccessToast?: boolean;
  successMessage?: string;
}

// Результат хука с generic типами
interface UseFetchResult<TData, TBody = unknown> {
  data: TData | null;
  isLoading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
  mutate: (
    body?: TBody,
    options?: Omit<FetchOptions<TBody>, "body">
  ) => Promise<TData | null>;
}

function useFetch<TData = unknown, TBody = unknown>(
  url: string | null,
  options: FetchOptions<TBody> = {},
  dependencies: React.DependencyList = []
): UseFetchResult<TData, TBody> {
  const [data, setData] = useState<TData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<Error | null>(null);

  const abortControllerRef = useRef<AbortController | null>(null);
  const isMountedRef = useRef<boolean>(true);

  const fetchData = useCallback(
    async (
      customBody?: TBody,
      customOptions?: Omit<FetchOptions<TBody>, "body">
    ): Promise<TData | null> => {
      if (!url) return null;

      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }

      abortControllerRef.current = new AbortController();
      setIsLoading(true);
      setError(null);

      const finalOptions = { ...options, ...customOptions };
      const bodyToSend = customBody ?? finalOptions.body;
      const showErrorToast = finalOptions.showErrorToast ?? true;
      const showSuccessToast = finalOptions.showSuccessToast ?? false;

      try {
        const response = await fetch(url, {
          method: finalOptions.method || "GET",
          signal: abortControllerRef.current.signal,
          body: bodyToSend ? JSON.stringify(bodyToSend) : undefined,
          headers: {
            "Content-Type": "application/json",
            ...finalOptions.headers,
          },
        });

        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(
            errorText || `HTTP error! Status: ${response.status}`
          );
        }

        const text = await response.text();
        const result = text ? JSON.parse(text) : null;

        if (isMountedRef.current) {
          setData(result);

          if (showSuccessToast && finalOptions.successMessage) {
            toast.success(finalOptions.successMessage);
          }
        }

        return result;
      } catch (err) {
        if (err instanceof Error) {
          if (err.name === "AbortError") {
            return null;
          }

          if (isMountedRef.current) {
            setError(err);

            if (showErrorToast) {
              toast.error(
                err.message || "Произошла ошибка при выполнении запроса"
              );
            }
          }
        } else {
          const unknownError = new Error("Неизвестная ошибка");
          if (isMountedRef.current) {
            setError(unknownError);
            if (showErrorToast) {
              toast.error("Неизвестная ошибка");
            }
          }
        }
        return null;
      } finally {
        if (isMountedRef.current) {
          setIsLoading(false);
        }
      }
    },
    [
      url,
      options.method,
      options.showErrorToast,
      options.showSuccessToast,
      options.successMessage,
      ...dependencies,
    ]
  );

  const mutate = useCallback(
    async (
      body?: TBody,
      mutateOptions?: Omit<FetchOptions<TBody>, "body">
    ): Promise<TData | null> => {
      return fetchData(body, mutateOptions);
    },
    [fetchData]
  );

  const refetch = useCallback(async (): Promise<void> => {
    await fetchData();
  }, [fetchData]);

  useEffect(() => {
    isMountedRef.current = true;

    if (url && (!options.method || options.method === "GET")) {
      fetchData();
    }

    return () => {
      isMountedRef.current = false;
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [url, fetchData]);

  return { data, isLoading, error, refetch, mutate };
}

export default useFetch;
