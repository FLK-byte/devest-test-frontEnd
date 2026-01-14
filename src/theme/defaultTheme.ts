import { createTheme } from '@mui/material/styles';

export const deafultTheme = createTheme({
  palette: {
    primary: {
      main: '#1976d2', // Azul primário
      light: '#42a5f5', // Azul mais claro
      dark: '#1565c0',  // Azul mais escuro
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#2196f3', // Azul secundário
      light: '#64b5f6',
      dark: '#1976d2',
      contrastText: '#ffffff',
    },
    success: {
      main: '#4caf50',
      light: '#81c784',
      dark: '#388e3c',
    },
    warning: {
      main: '#ff9800',
      light: '#ffb74d',
      dark: '#f57c00',
    },
    error: {
      main: '#f44336',
      light: '#e57373',
      dark: '#d32f2f',
    },
    info: {
      main: '#2196f3',
      light: '#64b5f6',
      dark: '#1976d2',
    },
    background: {
      default: '#f5f7fa', // Cinza azulado muito claro
      paper: '#ffffff',
    },
    text: {
      primary: '#2c3e50', // Azul escuro para texto
      secondary: '#546e7a', // Cinza azulado
    },
    divider: '#e0e0e0',
  },
  typography: {
    fontFamily: [
      'Roboto',
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      'Arial',
      'sans-serif',
    ].join(','),
    h1: {
      fontWeight: 600,
      color: '#1976d2',
    },
    h2: {
      fontWeight: 600,
      color: '#1976d2',
    },
    h3: {
      fontWeight: 600,
      color: '#2196f3',
    },
    h4: {
      fontWeight: 500,
      color: '#2c3e50',
    },
    h5: {
      fontWeight: 500,
      color: '#2c3e50',
    },
    h6: {
      fontWeight: 500,
      color: '#546e7a',
    },
    subtitle1: {
      color: '#546e7a',
    },
    subtitle2: {
      color: '#78909c',
      fontSize: '0.875rem',
    },
    button: {
      fontWeight: 600,
      textTransform: 'none', // Remove uppercase padrão dos botões
    },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '10px 20px',
          transition: 'all 0.3s ease',
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0px 4px 12px rgba(25, 118, 210, 0.3)',
          },
        },
        containedPrimary: {
          background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
        },
        containedSecondary: {
          background: 'linear-gradient(135deg, #2196f3 0%, #64b5f6 100%)',
        },
        outlined: {
          borderWidth: 2,
          '&:hover': {
            borderWidth: 2,
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            '&:hover fieldset': {
              borderColor: '#1976d2',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#1976d2',
              borderWidth: 2,
            },
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0px 4px 12px rgba(33, 150, 243, 0.1)',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0px 4px 12px rgba(33, 150, 243, 0.1)',
          transition: 'all 0.3s ease',
          '&:hover': {
            transform: 'translateY(-4px)',
            boxShadow: '0px 8px 20px rgba(33, 150, 243, 0.2)',
          },
        },
      },
    },
  },
});