import { Link } from 'react-router-dom';
import { styled } from '@mui/material/styles';

const HomeLink = styled(Link)(({ theme }) => ({
  display: 'inline-flex',
  alignItems: 'center',
  gap: theme.spacing(1.25),
  fontFamily: theme.typography.h1.fontFamily,
  fontSize: '1.6rem',
  fontWeight: 700,
  letterSpacing: '-0.04em',
  lineHeight: 1,
  textDecoration: 'none',
}));

// Keep in sync with public/favicon.svg
export const Logo: React.FC = () => (
  <HomeLink to="/" aria-label="Elem home">
    <svg
      width="26"
      height="26"
      viewBox="0 0 32 32"
      aria-hidden="true"
    >
      <path fill="#7F7CC4" d="M2 2h8v28H2z" />
      <path fill="#7E8F47" d="M12 2h18v8H12z" />
      <path fill="#2F7FA3" d="M12 12h13v8H12z" />
      <path fill="#E0702B" d="M12 22h18v8H12z" />
    </svg>
    Elem
  </HomeLink>
);
