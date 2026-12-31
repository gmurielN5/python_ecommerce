import { createTheme } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface TypographyVariants {
    lead: React.CSSProperties;
    eyebrow: React.CSSProperties;
    price: React.CSSProperties;
  }
  interface TypographyVariantsOptions {
    lead?: React.CSSProperties;
    eyebrow?: React.CSSProperties;
    price?: React.CSSProperties;
  }
}

declare module '@mui/material/Typography' {
  interface TypographyPropsVariantOverrides {
    lead: true;
    eyebrow: true;
    price: true;
  }
}

const ink = '#14201C';
const muted = '#56635D';
const paper = '#FFFFFF';
const ground = '#F3F5F2';
const line = '#D5DBD6';

const display = '"Bricolage Grotesque Variable", "Arial", sans-serif';
const body = '"Instrument Sans Variable", "Arial", sans-serif';

const heading = (min: string, fluid: string, max: string) => ({
  fontFamily: display,
  fontWeight: 650,
  fontSize: `clamp(${min}, ${fluid}, ${max})`,
  letterSpacing: '-0.025em',
  lineHeight: 1.05,
  textWrap: 'balance',
});

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: ink, contrastText: paper },
    secondary: { main: muted },
    background: { default: ground, paper },
    text: { primary: ink, secondary: muted },
    error: { main: '#B3261E' },
    success: { main: '#2C6E49' },
    warning: { main: '#8A5A00' },
    info: { main: '#1F6386' },
    divider: line,
  },
  shape: { borderRadius: 4 },
  transitions: {
    easing: { easeOut: 'cubic-bezier(.2, .7, .2, 1)' },
    duration: { complex: 500 },
  },
  typography: {
    fontFamily: body,
    h1: heading('2.5rem', '1.6rem + 3.6vw', '4.75rem'),
    h2: heading('2rem', '1.5rem + 2vw', '3rem'),
    h3: heading('1.75rem', '1.4rem + 1.2vw', '2.25rem'),
    h4: heading('1.625rem', '1.4rem + 0.8vw', '2rem'),
    h5: {
      fontFamily: display,
      fontWeight: 650,
      fontSize: '1.25rem',
      letterSpacing: '-0.01em',
      lineHeight: 1.25,
    },
    h6: {
      fontFamily: display,
      fontWeight: 600,
      fontSize: '1.0625rem',
      lineHeight: 1.3,
    },
    body1: { fontSize: '1rem', lineHeight: 1.6 },
    body2: { fontSize: '0.9rem', lineHeight: 1.5 },
    lead: { fontFamily: body, fontSize: '1.125rem', lineHeight: 1.6 },
    eyebrow: { fontFamily: body, fontSize: '1rem', fontWeight: 600 },
    price: {
      fontFamily: body,
      fontSize: '1rem',
      fontWeight: 600,
      fontVariantNumeric: 'tabular-nums',
    },
    button: {
      textTransform: 'none',
      fontWeight: 600,
      fontSize: '1rem',
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        a: { color: 'inherit', textUnderlineOffset: '0.2em' },
        img: { display: 'block', maxWidth: '100%' },
        ':focus-visible': {
          outline: `3px solid ${ink}`,
          outlineOffset: 2,
        },
        '@media (prefers-reduced-motion: reduce)': {
          '*, *::before, *::after': {
            animationDuration: '0.01ms !important',
            transitionDuration: '0.01ms !important',
          },
        },
      },
    },
    MuiTypography: {
      defaultProps: {
        variantMapping: { lead: 'p', eyebrow: 'span', price: 'span' },
      },
    },
    MuiAppBar: {
      defaultProps: {
        elevation: 0,
        position: 'sticky',
        color: 'transparent',
      },
      styleOverrides: {
        root: {
          backgroundColor: ground,
          borderBottom: `1px solid ${line}`,
        },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { padding: '10px 20px', whiteSpace: 'nowrap' },
        text: { padding: '8px 12px' },
        sizeLarge: { padding: '14px 28px', fontSize: '1.0625rem' },
        sizeSmall: { padding: '5px 12px', fontSize: '0.9rem' },
      },
    },
    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: { root: { border: `1px solid ${line}` } },
    },
    MuiCardContent: {
      styleOverrides: {
        root: { padding: 24, '&:last-child': { paddingBottom: 24 } },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: { root: { backgroundColor: paper } },
    },
    MuiTableContainer: {
      styleOverrides: {
        root: {
          border: `1px solid ${line}`,
          borderRadius: 4,
          backgroundColor: paper,
          boxShadow: 'none',
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: { borderColor: line, whiteSpace: 'nowrap' },
        head: { color: muted, fontWeight: 600 },
        body: { fontVariantNumeric: 'tabular-nums' },
      },
    },
    MuiTableRow: {
      styleOverrides: {
        root: { '&:last-child td': { borderBottom: 0 } },
      },
    },
    MuiChip: { styleOverrides: { root: { fontWeight: 600 } } },
    MuiRating: {
      styleOverrides: {
        iconFilled: { color: ink },
        iconEmpty: { color: '#A9B3AD' },
      },
    },
  },
});

export default theme;
