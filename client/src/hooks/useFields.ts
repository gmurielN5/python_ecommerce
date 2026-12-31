import { ChangeEvent, useState } from 'react';

/** Usage: `<TextField {...field('email')} />` */
export const useFields = <Values extends Record<string, string>>(
  initial: Values
) => {
  const [values, setValues] = useState(initial);

  const field = (name: Extract<keyof Values, string>) => ({
    id: name,
    name,
    value: values[name],
    onChange: (
      e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) =>
      setValues((current) => ({
        ...current,
        [name]: e.target.value,
      })),
  });

  return { values, field };
};
