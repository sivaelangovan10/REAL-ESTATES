import { useState } from 'react';
import { Link } from 'react-router-dom';
import AuthLayout from '../components/auth/AuthLayout';
import Field from '../components/common/Field';
import Button from '../components/common/Button';
import FormMessage from '../components/common/FormMessage';
import useForm from '../hooks/useForm';
import usePageTitle from '../hooks/usePageTitle';
import { forgotPassword } from '../api/authApi';
import { emailRule } from '../utils/validators';

export default function ForgotPassword() {
  usePageTitle('Reset password');
  const [sent, setSent] = useState(false);
  const { values, errors, handleChange, handleSubmit, submitting, formError } = useForm({
    initialValues: { email: '' },
    validate: (v) => ({ email: emailRule(v.email) }),
    onSubmit: async (v) => {
      await forgotPassword({ email: v.email.trim() });
      setSent(true);
    },
  });

  return (
    <AuthLayout title="Reset password" subtitle="Enter your email and we will send a link to choose a new password." footer={<Link to="/login" className="text-link text-ink">Back to sign in</Link>}>
      {sent ? (
        <FormMessage type="success">If an account exists for that email, a reset link is on its way. It expires after a short time.</FormMessage>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <FormMessage>{formError}</FormMessage>
          <Field label="Email" name="email" type="email" autoComplete="email" value={values.email} onChange={handleChange} error={errors.email} />
          <Button type="submit" loading={submitting} size="lg" className="w-full">Send reset link</Button>
        </form>
      )}
    </AuthLayout>
  );
}
