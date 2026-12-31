import { useEffect, useState } from 'react';
import { Snackbar } from '@mui/material';
import axios from 'axios';

import { Message } from '../ui';

const SHOW_AFTER = 3000;

/** The free server sleeps when nobody visits, and is slow to wake. */
export const WakingNotice: React.FC = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setOpen(true), SHOW_AFTER);
    const finish = () => {
      clearTimeout(timer);
      setOpen(false);
    };
    axios
      .get(`${import.meta.env.VITE_API_URL}/health/`)
      .then(finish, finish);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Snackbar open={open}>
      <div role="status">
        <Message severity="info" busy>
          Waking up the demo server. This can take a minute.
        </Message>
      </div>
    </Snackbar>
  );
};
