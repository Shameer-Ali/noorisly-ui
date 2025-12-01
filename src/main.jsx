import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router-dom";
import App from './App.jsx'
import { ThemeProvider, CssBaseline, createTheme } from "@mui/material";
import './index.css'
import {
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
const theme = createTheme();

// 🔹 Create ONE QueryClient for the whole app
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 min: don't refetch if data is "fresh"
      cacheTime: 10 * 60 * 1000, // 10 min: keep unused data in cache
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
     <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <App />
      </ThemeProvider>
      </QueryClientProvider>
    </BrowserRouter>
  </StrictMode>,
)
