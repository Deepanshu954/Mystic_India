import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { Mail, User } from 'lucide-react';
import { AuthField, AuthPage } from '@/components/auth/AuthPage';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/hooks/use-toast';

const SignUp = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const { signUp, isAuthenticated } = useAuth();
  const { toast } = useToast();

  if (isAuthenticated) {
    return <Navigate to="/profile" replace />;
  }

  const handleSubmit = () => {
    const result = signUp(name, email);
    toast(
      result.success
        ? { title: 'Account created', description: `Welcome to Mystic India, ${result.user.name}!` }
        : { title: 'Sign-up failed', description: result.message, variant: 'destructive' },
    );
  };

  return (
    <AuthPage
      title="Create Account"
      subtitle="Sign up to plan trips and save your favourite states"
      submitLabel="Sign Up"
      onSubmit={handleSubmit}
      other={{ question: 'Already have an account?', label: 'Log in', to: '/login' }}
    >
      <AuthField
        id="name"
        label="Full name"
        type="text"
        icon={User}
        autoComplete="name"
        value={name}
        onChange={setName}
      />
      <AuthField
        id="email"
        label="Email address"
        type="email"
        icon={Mail}
        autoComplete="email"
        value={email}
        onChange={setEmail}
      />
    </AuthPage>
  );
};

export default SignUp;
