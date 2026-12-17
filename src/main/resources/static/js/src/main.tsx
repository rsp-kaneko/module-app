import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@mui/material/styles';
import App from './App';
import RootProvider from './contexts/RootProvider';
import theme from './theme';

const container = document.getElementById('root');
if (!container) {
  throw new Error('#root 要素が見つかりません');
}

createRoot(container).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
        <RootProvider>
          <App />
        </RootProvider>
    </ThemeProvider>
  </StrictMode>,
);
