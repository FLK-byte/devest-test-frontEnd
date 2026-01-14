import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { ThemeProvider } from "@emotion/react";
import { deafultTheme } from './theme/defaultTheme.ts';


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider theme={deafultTheme}>
     <App/>
    </ThemeProvider>
  </StrictMode>,
)
