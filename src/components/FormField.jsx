export default function FormField({ name, label, error, multiline, ...field }) {
  const Input = multiline ? 'textarea' : 'input';
  return <label className="field" htmlFor={name}>
    {label}
    <Input id={name} name={name} aria-invalid={Boolean(error)}
      aria-describedby={error ? `${name}-error` : undefined} {...field} />
    {error && <span className="error" id={`${name}-error`}>{error}</span>}
  </label>;
}
