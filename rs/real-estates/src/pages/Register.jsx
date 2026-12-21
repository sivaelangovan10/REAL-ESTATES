import { Link, useLocation, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/auth/AuthLayout';
import PasswordField from '../components/auth/PasswordField';
import Field from '../components/common/Field';
import Button from '../components/common/Button';
import FormMessage from '../components/common/FormMessage';
import useForm from '../hooks/useForm';
import usePageTitle from '../hooks/usePageTitle';
import { useAuth } from '../context/AuthContext';
import { emailRule, passwordRule, phoneRule, required } from '../utils/validators';

export default function Register() {
  usePageTitle('Create account');
  const { register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const { values, errors, handleChange, handleSubmit, submitting, formError } = useForm({
    initialValues: { name: '', email: '', phone: '', password: '', confirmPassword: '', terms: false },
    validate: (v) => ({
      name: required(v.name, 'Enter your full name.'),
      email: emailRule(v.email),
      phone: phoneRule(v.phone, { optional: true }),
      password: passwordRule(v.password),
      confirmPassword: !v.confirmPassword ? 'Confirm your password.' : v.confirmPassword !== v.password ? 'Passwords do not match.' : '',
      terms: v.terms ? '' : 'Accept the terms to continue.',
    }),
    onSubmit: async (v) => {
      await register({ name: v.name.trim(), email: v.email.trim(), phone: v.phone.trim() || undefined, password: v.password });
      navigate(location.state?.from?.pathname ?? '/dashboard', { replace: true });
    },
  });

  return (
    <AuthLayout
      title="Create account"
      subtitle="Save homes, request visits and follow your enquiries."
      footer={<>Already registered? <Link to="/login" className="text-link text-ink">Sign in</Link></>}
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <FormMessage>{formError}</FormMessage>
        <Field label="Full name" name="name" autoComplete="name" value={values.name} onChange={handleChange} error={errors.name} />
        <Field label="Email" name="email" type="email" autoComplete="email" value={values.email} onChange={handleChange} error={errors.email} />
        <Field label="Phone (optional)" name="phone" type="tel" autoComplete="tel" value={values.phone} onChange={handleChange} error={errors.phone} />
        <PasswordField label="Password" name="password" autoComplete="new-password" value={values.password} onChange={handleChange} error={errors.password} hint="At least 8 characters, with a letter and a number." />
        <PasswordField label="Confirm password" name="confirmPassword" autoComplete="new-password" value={values.confirmPassword} onChange={handleChange} error={errors.confirmPassword} />
        <div>
          <label className="flex items-start gap-3 text-sm">
            <input type="checkbox" name="terms" checked={values.terms} onChange={handleChange} aria-invalid={errors.terms ? 'true' : undefined} className="mt-0.5 h-4 w-4 accent-[#7D6430]" />
            <span>I agree to the terms of service and privacy policy.</span>
          </label>
          {errors.terms && <p role="alert" className="mt-1.5 text-sm text-red-700">{errors.terms}</p>}
        </div>
        <Button type="submit" loading={submitting} size="lg" className="w-full">Create account</Button>
      </form>
    </AuthLayout>
  );
}
