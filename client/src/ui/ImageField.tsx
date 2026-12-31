import { ChangeEvent, useState } from 'react';
import { Button, Stack } from '@mui/material';

import { Thumbnail } from './Thumbnail';

type ImageFieldProps = {
  label: string;
  src: string;
  onSelect: (file: File) => void;
};

export const ImageField: React.FC<ImageFieldProps> = ({
  label,
  src,
  onSelect,
}) => {
  const [preview, setPreview] = useState(src);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    onSelect(file);
    const reader = new FileReader();
    reader.onload = () => setPreview(reader.result as string);
    reader.readAsDataURL(file);
  };

  return (
    <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
      {preview && <Thumbnail src={preview} size="large" />}
      <Button component="label" variant="outlined">
        {label}
        <input
          type="file"
          accept="image/*"
          hidden
          onChange={handleChange}
        />
      </Button>
    </Stack>
  );
};
