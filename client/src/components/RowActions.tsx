import { Link } from 'react-router-dom';
import { IconButton } from '@mui/material';
import { EditOutlined } from '@mui/icons-material';

import { DeleteButton } from '../ui';

type RowActionsProps = {
  name: string;
  editPath: string;
  onDelete: () => void;
};

export const RowActions: React.FC<RowActionsProps> = ({
  name,
  editPath,
  onDelete,
}) => (
  <>
    <IconButton
      component={Link}
      to={editPath}
      size="small"
      aria-label={`Edit ${name}`}
    >
      <EditOutlined />
    </IconButton>
    <DeleteButton name={name} onDelete={onDelete} />
  </>
);
