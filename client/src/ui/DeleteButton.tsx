import { useState } from 'react';
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  IconButton,
} from '@mui/material';
import { DeleteOutlined as DeleteOutlinedIcon } from '@mui/icons-material';

export const DeleteButton: React.FC<{
  name: string;
  onDelete: () => void;
}> = ({ name, onDelete }) => {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <IconButton
        size="small"
        aria-label={`Delete ${name}`}
        onClick={() => setOpen(true)}
      >
        <DeleteOutlinedIcon />
      </IconButton>
      <Dialog open={open} onClose={close}>
        <DialogTitle>Delete {name}?</DialogTitle>
        <DialogContent>
          <DialogContentText>This can’t be undone.</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={close}>Cancel</Button>
          <Button
            color="error"
            variant="contained"
            onClick={() => {
              close();
              onDelete();
            }}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};
