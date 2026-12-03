import { Checkbox, FormControl, FormControlLabel, FormHelperText, TextField } from '@mui/material';

export default function FormField({ name, label, error, multiline, type, ...field }) {
  if (type === 'checkbox') {
    return <FormControl error={Boolean(error)}>
      <FormControlLabel label={label} control={<Checkbox id={name} name={name}
        slotProps={{ input: { 'aria-invalid': Boolean(error), 'aria-describedby': error ? `${name}-error` : undefined } }}
        {...field} />} />
      {error && <FormHelperText id={`${name}-error`}>{error}</FormHelperText>}
    </FormControl>;
  }
  return <TextField id={name} name={name} label={label} type={type} multiline={multiline}
    minRows={multiline ? 3 : undefined} error={Boolean(error)} helperText={error} {...field} />;
}
