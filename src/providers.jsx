// src/app/providers.jsx
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { PrimeReactProvider } from "primereact/api";
import { setQueryClientRef } from "./shared/store/authStore";
// import "primereact/resources/themes/lara-light-cyan/theme.css";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      staleTime: 5 * 60 * 1000,
      refetchOnWindowFocus: false,
    },
  },
});

setQueryClientRef(queryClient);

export function Providers({ children }) {
  return (
    <QueryClientProvider client={queryClient}>
      <PrimeReactProvider>
        {children}
      </PrimeReactProvider>
    </QueryClientProvider>
  );
}
