import { createTheme } from '@mui/material/styles';

export default createTheme({
  palette: {
    primary: { main: '#a5361f' },
    background: { default: '#f8f5ed', paper: '#fffdfa' },
    text: { primary: '#24201c', secondary: '#62584e' }
  },
  shape: { borderRadius: 10 },
  typography: { fontFamily: 'system-ui, sans-serif', button: { textTransform: 'none' } }
});
