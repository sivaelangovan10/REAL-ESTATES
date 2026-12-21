import { Link, useLocation, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/auth/AuthLayout';
import PasswordField from '../components/auth/PasswordField';
import Field from '../components/common/Field';
import Button from '../components/common/Button';
import FormMessage from '../components/common/FormMessage';
import useForm from '../hooks/useForm';
import usePageTitle from '../hooks/usePageTitle';
import { useAuth } from '../context/AuthContext';
import { emailRule, required } from '../utils/validators';

export default function Login() {
  usePageTitle('Sign in');
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const { values, errors, handleChange, handleSubmit, submitting, formError } = useForm({
    initialValues: { email: '', password: '' },
    validate: (v) => ({ email: emailRule(v.email), password: required(v.password, 'Enter your password.') }),
    onSubmit: async (v) => {
      const user = await login({ email: v.email.trim(), password: v.password });
      navigate(location.state?.from?.pathname ?? (user.role === 'admin' ? '/admin' : '/dashboard'), { replace: true });
    },
  });

  return (
    <AuthLayout
      title="Sign in"
      subtitle="Access your saved properties, enquiries and visits."
      footer={<>New here? <Link to="/register" className="text-link text-ink">Create an account</Link></>}
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <FormMessage>{formError}</FormMessage>
        <Field label="Email" name="email" type="email" autoComplete="email" value={values.email} onChange={handleChange} error={errors.email} />
        <PasswordField label="Password" name="password" autoComplete="current-password" value={values.password} onChange={handleChange} error={errors.password} />
        <div className="text-right text-sm"><Link to="/forgot-password" className="text-link">Forgot password?</Link></div>
        <Button type="submit" loading={submitting} size="lg" className="w-full">Sign in</Button>
      </form>
    </AuthLayout>
  );
}
