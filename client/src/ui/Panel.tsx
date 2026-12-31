import { ReactNode } from 'react';
import { Card, CardContent, Stack, Typography } from '@mui/material';

type PanelProps = {
  title: string;
  sticky?: boolean;
  children: ReactNode;
};

export const Panel: React.FC<PanelProps> = ({
  title,
  sticky,
  children,
}) => (
  <Card
    component="section"
    sx={sticky ? { position: { md: 'sticky' }, top: 96 } : undefined}
  >
    <CardContent>
      <Stack spacing={1.5}>
        <Typography component="h2" variant="h5">
          {title}
        </Typography>
        {children}
      </Stack>
    </CardContent>
  </Card>
);
