import { Alert, Button } from '@mui/material';
import { totalCart } from '../utils/cart';
import { formatPrice } from '../utils/productUtils';
import { useState } from 'react';
import FormField from '../components/FormField';
import { useStoredState } from '../hooks/useStoredState';
import { emptyDraft, validateOrder } from '../utils/formValidation';

function normalizeDraft(value, fallback) {
  if (!value || typeof value !== 'object') return fallback;
  return Object.fromEntries(Object.entries(fallback).map(([key, initial]) => [
    key, typeof value[key] === typeof initial ? value[key] : initial
  ]));
}

export default function OrderPage({ cart, onComplete }) {
  const [formData, setFormData] = useStoredState('vinylshop:react:draft', emptyDraft, normalizeDraft);
  const [submitted, setSubmitted] = useState(false);
  const [success, setSuccess] = useState(false);
  const errors = submitted ? validateOrder(formData) : {};

  function handleChange(event) {
    const { name, type, value, checked } = event.target;
    setSuccess(false);
    setFormData((previous) => ({ ...previous, [name]: type === 'checkbox' ? checked : value }));
  }
  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    const invalid = Object.keys(validateOrder(formData));
    if (invalid.length) {
      event.currentTarget.elements.namedItem(invalid[0])?.focus();
      return;
    }
    setFormData(emptyDraft);
    setSubmitted(false);
    setSuccess(true);
    onComplete();
  }

  return <>
    <h1>Заявка на заказ</h1>
    <p>Учебная форма. Для демонстрации используйте вымышленные контакты.</p>
    {cart.length > 0 && <p>Позиции: {cart.map(({ title, quantity }) => `${title} × ${quantity}`).join(', ')}.
      Итого: {formatPrice(totalCart(cart))}.</p>}
    <form className="panel form" noValidate onSubmit={handleSubmit}>
      <FormField name="name" label="Имя" value={formData.name} onChange={handleChange} error={errors.name} autoComplete="name" />
      <FormField name="email" label="E-mail" type="email" value={formData.email} onChange={handleChange} error={errors.email} autoComplete="email" />
      <FormField name="phone" label="Телефон" type="tel" value={formData.phone} onChange={handleChange} error={errors.phone} autoComplete="tel" />
      <FormField name="comment" label="Комментарий" multiline value={formData.comment} onChange={handleChange} />
      <FormField name="consent" label="Я подтверждаю согласие" type="checkbox" checked={formData.consent}
        onChange={handleChange} error={errors.consent} />
      <Button variant="contained" type="submit">Подготовить заявку</Button>
      {success && <Alert severity="success" role="status">Заявка подготовлена. Данные не отправлены.</Alert>}
    </form>
  </>;
}
