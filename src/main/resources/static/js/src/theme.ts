import { createTheme } from '@mui/material/styles';

// アプリ全体の Material UI テーマ。
// CssBaseline が body の背景色・フォントを上書きするため、
// 既存の app.css と同じ値を指定して見た目を揃えている。
const theme = createTheme({
  palette: {
    primary: {
      main: '#2563eb',
    },
    error: {
      main: '#dc2626',
    },
    background: {
      default: '#e5e5e5',
    },
    text: {
      primary: '#1f2937',
    },
  },
  typography: {
    fontFamily: "system-ui, -apple-system, 'Segoe UI', 'Hiragino Sans', 'Meiryo', sans-serif",
  },
});

export default theme;
