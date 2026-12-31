import { ReactNode } from 'react';
import { Container, Stack, Typography } from '@mui/material';

type PageProps = {
  title: string;
  action?: ReactNode;
  width?: 'sm' | 'lg';
  children: ReactNode;
};

export const Page: React.FC<PageProps> = ({
  title,
  action,
  width = 'lg',
  children,
}) => (
  <Container
    component="main"
    maxWidth={width}
    sx={{ pt: { xs: 4, md: 6 } }}
  >
    <Stack
      direction="row"
      sx={{
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 2,
        mb: { xs: 3, md: 4 },
      }}
    >
      <Typography component="h1" variant="h2">
        {title}
      </Typography>
      {action}
    </Stack>
    {children}
  </Container>
);
