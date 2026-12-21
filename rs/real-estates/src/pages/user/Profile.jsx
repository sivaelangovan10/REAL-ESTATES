import { useState } from 'react';
import PageHeader from '../../components/dashboard/PageHeader';
import PasswordField from '../../components/auth/PasswordField';
import Field from '../../components/common/Field';
import Button from '../../components/common/Button';
import FormMessage from '../../components/common/FormMessage';
import useForm from '../../hooks/useForm';
import usePageTitle from '../../hooks/usePageTitle';
import { useAuth } from '../../context/AuthContext';
import { changePassword, updateProfile } from '../../api/userApi';
import { passwordRule, phoneRule, required } from '../../utils/validators';

function ProfileForm() {
  const { user, setUser } = useAuth();
  const [saved, setSaved] = useState(false);
  const { values, errors, handleChange, handleSubmit, submitting, formError } = useForm({
    initialValues: { name: user?.name ?? '', phone: user?.phone ?? '' },
    validate: (v) => ({ name: required(v.name, 'Enter your full name.'), phone: phoneRule(v.phone, { optional: true }) }),
    onSubmit: async (v) => {
      const response = await updateProfile({ name: v.name.trim(), phone: v.phone.trim() });
      setUser(response.data.user);
      setSaved(true);
    },
  });

  return (
    <form onSubmit={(e) => { setSaved(false); handleSubmit(e); }} noValidate className="max-w-lg space-y-5">
      <h2 className="text-3xl">Your details</h2>
      <FormMessage>{formError}</FormMessage>
      {saved && <FormMessage type="success">Profile updated.</FormMessage>}
      <Field label="Full name" name="name" autoComplete="name" value={values.name} onChange={handleChange} error={errors.name} />
      <Field label="Email" name="email" value={user?.email ?? ''} readOnly hint="Contact us if you need to change your email address." />
      <Field label="Phone" name="phone" type="tel" autoComplete="tel" value={values.phone} onChange={handleChange} error={errors.phone} />
      <Button type="submit" loading={submitting}>Save changes</Button>
    </form>
  );
}

function PasswordForm() {
  const [done, setDone] = useState(false);
  const { values, errors, handleChange, handleSubmit, submitting, formError, reset } = useForm({
    initialValues: { currentPassword: '', newPassword: '', confirmPassword: '' },
    validate: (v) => ({
      currentPassword: required(v.currentPassword, 'Enter your current password.'),
      newPassword: passwordRule(v.newPassword),
      confirmPassword: v.confirmPassword !== v.newPassword ? 'Passwords do not match.' : '',
    }),
    onSubmit: async (v) => {
      await changePassword({ currentPassword: v.currentPassword, newPassword: v.newPassword });
      reset();
      setDone(true);
    },
  });

  return (
    <form onSubmit={(e) => { setDone(false); handleSubmit(e); }} noValidate className="max-w-lg space-y-5">
      <h2 className="text-3xl">Change password</h2>
      <FormMessage>{formError}</FormMessage>
      {done && <FormMessage type="success">Password updated.</FormMessage>}
      <PasswordField label="Current password" name="currentPassword" autoComplete="current-password" value={values.currentPassword} onChange={handleChange} error={errors.currentPassword} />
      <PasswordField label="New password" name="newPassword" autoComplete="new-password" value={values.newPassword} onChange={handleChange} error={errors.newPassword} hint="At least 8 characters, with a letter and a number." />
      <PasswordField label="Confirm new password" name="confirmPassword" autoComplete="new-password" value={values.confirmPassword} onChange={handleChange} error={errors.confirmPassword} />
      <Button type="submit" variant="outline" loading={submitting}>Update password</Button>
    </form>
  );
}

export default function Profile() {
  usePageTitle('Profile');
  return (
    <>
      <PageHeader title="Profile" text="Manage your details and password." />
      <div className="space-y-16">
        <ProfileForm />
        <PasswordForm />
      </div>
    </>
  );
}
