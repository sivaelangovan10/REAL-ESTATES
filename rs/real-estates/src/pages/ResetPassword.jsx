import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import AuthLayout from '../components/auth/AuthLayout';
import PasswordField from '../components/auth/PasswordField';
import Button from '../components/common/Button';
import FormMessage from '../components/common/FormMessage';
import useForm from '../hooks/useForm';
import usePageTitle from '../hooks/usePageTitle';
import { resetPassword } from '../api/authApi';
import { passwordRule } from '../utils/validators';

export default function ResetPassword() {
  usePageTitle('Choose a new password');
  const { token } = useParams();
  const [done, setDone] = useState(false);
  const { values, errors, handleChange, handleSubmit, submitting, formError } = useForm({
    initialValues: { password: '', confirmPassword: '' },
    validate: (v) => ({
      password: passwordRule(v.password),
      confirmPassword: v.confirmPassword !== v.password ? 'Passwords do not match.' : '',
    }),
    onSubmit: async (v) => {
      await resetPassword(token, { password: v.password });
      setDone(true);
    },
  });

  return (
    <AuthLayout title="New password" subtitle="Choose a password you have not used before.">
      {done ? (
        <div className="space-y-6">
          <FormMessage type="success">Your password has been updated.</FormMessage>
          <Button as={Link} to="/login" size="lg" className="w-full">Sign in</Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <FormMessage>{formError}</FormMessage>
          <PasswordField label="New password" name="password" autoComplete="new-password" value={values.password} onChange={handleChange} error={errors.password} hint="At least 8 characters, with a letter and a number." />
          <PasswordField label="Confirm new password" name="confirmPassword" autoComplete="new-password" value={values.confirmPassword} onChange={handleChange} error={errors.confirmPassword} />
          <Button type="submit" loading={submitting} size="lg" className="w-full">Update password</Button>
        </form>
      )}
    </AuthLayout>
  );
}
