import { Box, Container, Typography } from '@mui/material';

import { Columns } from '../ui';
import { Logo } from './Logo';

export const Footer: React.FC = () => (
  <Box
    component="footer"
    sx={{
      mt: 12,
      py: 6,
      bgcolor: 'primary.main',
      color: 'common.white',
    }}
  >
    <Container maxWidth="xl">
      <Columns ratio={[1, 2]}>
        <Logo />
        <Typography>
          A demo shop, built with Django, PostgreSQL, React and
          TypeScript.{' '}
          <a href="https://github.com/gmurielN5/python_ecommerce">
            See the code on GitHub
          </a>
        </Typography>
      </Columns>
    </Container>
  </Box>
);
