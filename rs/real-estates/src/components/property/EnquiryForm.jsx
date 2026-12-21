import { useState } from 'react';
import Button from '../common/Button';
import Field from '../common/Field';
import FormMessage from '../common/FormMessage';
import useForm from '../../hooks/useForm';
import { createEnquiry } from '../../api/enquiryApi';
import { useAuth } from '../../context/AuthContext';
import { emailRule, messageRule, phoneRule, required } from '../../utils/validators';

/**
 * Used for property enquiries, project enquiries and the contact page.
 * Pass `propertyId` or `projectId` to attach the enquiry; omit both for a general enquiry.
 */
export default function EnquiryForm({ propertyId, projectId, subjectLabel, showSubject = false, submitLabel = 'Send enquiry' }) {
  const { user } = useAuth();
  const [sent, setSent] = useState(false);

  const form = useForm({
    initialValues: {
      name: user?.name ?? '',
      email: user?.email ?? '',
      phone: user?.phone ?? '',
      subject: '',
      message: subjectLabel ? `I am interested in ${subjectLabel}. Please contact me with more details.` : '',
    },
    validate: (v) => ({
      name: required(v.name, 'Enter your full name.'),
      email: emailRule(v.email),
      phone: phoneRule(v.phone),
      subject: showSubject ? required(v.subject, 'Choose or write a subject.') : '',
      message: messageRule(v.message),
    }),
    onSubmit: async (v) => {
      await createEnquiry({
        type: propertyId ? 'property' : projectId ? 'project' : 'general',
        propertyId,
        projectId,
        name: v.name.trim(),
        email: v.email.trim(),
        phone: v.phone.trim(),
        subject: showSubject ? v.subject.trim() : undefined,
        message: v.message.trim(),
      });
      setSent(true);
    },
  });

  if (sent) {
    return (
      <FormMessage type="success">
        <p className="font-medium">Your enquiry has been sent.</p>
        <p className="mt-1 text-stone">An advisor will reply by email or phone, usually within one working day.</p>
      </FormMessage>
    );
  }

  const { values, errors, handleChange, handleSubmit, submitting, formError } = form;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <FormMessage>{formError}</FormMessage>
      <Field label="Full name" name="name" autoComplete="name" value={values.name} onChange={handleChange} error={errors.name} />
      <Field label="Email" name="email" type="email" autoComplete="email" value={values.email} onChange={handleChange} error={errors.email} />
      <Field label="Phone" name="phone" type="tel" autoComplete="tel" value={values.phone} onChange={handleChange} error={errors.phone} hint="Include your country code." />
      {showSubject && <Field label="Subject" name="subject" value={values.subject} onChange={handleChange} error={errors.subject} />}
      <Field as="textarea" rows={5} label="Message" name="message" value={values.message} onChange={handleChange} error={errors.message} />
      <Button type="submit" loading={submitting} className="w-full">{submitLabel}</Button>
    </form>
  );
}
