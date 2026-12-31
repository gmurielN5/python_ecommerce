import { ReactNode } from 'react';
import { Container, Typography } from '@mui/material';

type SectionProps = {
  title?: string;
  level?: 'h1' | 'h2';
  width?: 'lg' | 'xl';
  compact?: boolean;
  children: ReactNode;
};

export const Section: React.FC<SectionProps> = ({
  title,
  level = 'h2',
  width = 'xl',
  compact,
  children,
}) => (
  <Container
    component="section"
    maxWidth={width}
    sx={{ mt: compact ? { xs: 4, md: 6 } : { xs: 8, md: 12 } }}
  >
    {title && (
      <Typography component={level} variant="h2" sx={{ mb: 4 }}>
        {title}
      </Typography>
    )}
    {children}
  </Container>
);
