import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Modal from '../common/Modal';
import Button from '../common/Button';
import Field from '../common/Field';
import FormMessage from '../common/FormMessage';
import useForm from '../../hooks/useForm';
import { createBooking } from '../../api/bookingApi';
import { useAuth } from '../../context/AuthContext';
import { TIME_SLOTS } from '../../content/site';
import { phoneRule, required } from '../../utils/validators';
import { formatDate, tomorrowISO } from '../../utils/format';

function VisitForm({ property, onDone }) {
  const { user } = useAuth();
  const [booked, setBooked] = useState(null);

  const form = useForm({
    initialValues: { date: '', timeSlot: '', phone: user?.phone ?? '', notes: '' },
    validate: (v) => ({
      date: !v.date ? 'Choose a date.' : v.date < tomorrowISO() ? 'Choose a date from tomorrow onwards.' : '',
      timeSlot: required(v.timeSlot, 'Choose a time.'),
      phone: phoneRule(v.phone),
    }),
    onSubmit: async (v) => {
      await createBooking({
        propertyId: property._id,
        date: v.date,
        timeSlot: v.timeSlot,
        phone: v.phone.trim(),
        notes: v.notes.trim() || undefined,
      });
      setBooked(v);
    },
  });

  if (booked) {
    return (
      <div className="space-y-6 p-6">
        <FormMessage type="success">
          <p className="font-medium">Visit requested.</p>
          <p className="mt-1 text-stone">
            {property.title} on {formatDate(booked.date)} at {booked.timeSlot}. We will confirm by email. You can track it under Scheduled visits.
          </p>
        </FormMessage>
        <Button onClick={onDone} className="w-full">Done</Button>
      </div>
    );
  }

  const { values, errors, handleChange, handleSubmit, submitting, formError } = form;
  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5 p-6">
      <FormMessage>{formError}</FormMessage>
      <p className="text-stone">{property.title}</p>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Date" name="date" type="date" min={tomorrowISO()} value={values.date} onChange={handleChange} error={errors.date} />
        <Field as="select" label="Time" name="timeSlot" value={values.timeSlot} onChange={handleChange} error={errors.timeSlot}>
          <option value="">Select a time</option>
          {TIME_SLOTS.map((slot) => (
            <option key={slot} value={slot}>{slot}</option>
          ))}
        </Field>
      </div>
      <Field label="Phone" name="phone" type="tel" autoComplete="tel" value={values.phone} onChange={handleChange} error={errors.phone} />
      <Field as="textarea" rows={3} label="Notes (optional)" name="notes" value={values.notes} onChange={handleChange} />
      <Button type="submit" loading={submitting} className="w-full">Request visit</Button>
    </form>
  );
}

export default function VisitModal({ open, onClose, property }) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  return (
    <Modal open={open} onClose={onClose} title="Schedule a visit">
      {isAuthenticated ? (
        <VisitForm property={property} onDone={onClose} />
      ) : (
        <div className="space-y-5 p-6">
          <p className="text-stone">Sign in to request a visit, so you can follow its status in your dashboard.</p>
          <div className="flex gap-3">
            <Button as={Link} to="/login" state={{ from: location }} className="flex-1">Sign in</Button>
            <Button as={Link} to="/register" state={{ from: location }} variant="outline" className="flex-1">Create account</Button>
          </div>
        </div>
      )}
    </Modal>
  );
}
