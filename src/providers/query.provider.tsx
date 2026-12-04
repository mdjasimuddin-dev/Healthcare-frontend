'use client';
import { environmentManager, QueryClient, QueryClientProvider } from '@tanstack/react-query';
import GoogleAuthProvider from './google-auth.provider';

const makeQueryClient = () => {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000, // 1 minute
      },
    },
  });
};

let browserQueryClient: QueryClient | undefined = undefined;

const getQueryClient = () => {
  if (environmentManager.isServer()) {
    return makeQueryClient();
  } else {
    if (!browserQueryClient) {
      browserQueryClient = makeQueryClient();
    }
    return browserQueryClient;
  }
};

const QueryProvider = ({ children }: { children: React.ReactNode }) => {
  const queryClient = getQueryClient();
  return (
    <GoogleAuthProvider>
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </GoogleAuthProvider>
  );
};

export default QueryProvider;
