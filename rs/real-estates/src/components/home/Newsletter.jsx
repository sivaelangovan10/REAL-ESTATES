import { useState } from 'react';
import Button from '../common/Button';
import Field from '../common/Field';
import FormMessage from '../common/FormMessage';
import useForm from '../../hooks/useForm';
import { subscribeNewsletter } from '../../api/enquiryApi';
import { emailRule } from '../../utils/validators';

export default function Newsletter() {
  const [done, setDone] = useState(false);
  const { values, errors, handleChange, handleSubmit, submitting, formError } = useForm({
    initialValues: { email: '' },
    validate: (v) => ({ email: emailRule(v.email) }),
    onSubmit: async (v) => {
      await subscribeNewsletter({ email: v.email.trim() });
      setDone(true);
    },
  });

  return (
    <section aria-labelledby="newsletter-title" className="bg-gold-light/40 py-20 md:py-24">
      <div className="container-x grid gap-10 md:grid-cols-2 md:items-center">
        <div>
          <h2 id="newsletter-title" className="text-4xl leading-[1.05] md:text-5xl">New homes, before they are listed</h2>
          <p className="mt-4 max-w-md text-lg text-stone">One email a month with new launches and private viewings. Unsubscribe at any time.</p>
        </div>
        <div>
          {done ? (
            <FormMessage type="success">You are subscribed. Look out for our next update.</FormMessage>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <FormMessage>{formError}</FormMessage>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
                <Field label="Email address" name="email" type="email" autoComplete="email" value={values.email} onChange={handleChange} error={errors.email} className="flex-1" />
                <Button type="submit" loading={submitting} size="lg" className="sm:mt-[1.65rem]">Subscribe</Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
