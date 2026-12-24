import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { Mail } from 'lucide-react';
import { AuthField, AuthPage } from '@/components/auth/AuthPage';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/hooks/use-toast';

const Login = () => {
  const [email, setEmail] = useState('');
  const { logIn, isAuthenticated } = useAuth();
  const { toast } = useToast();

  if (isAuthenticated) {
    return <Navigate to="/profile" replace />;
  }

  const handleSubmit = () => {
    const result = logIn(email);
    toast(
      result.success
        ? { title: 'Welcome back!', description: `You are logged in as ${result.user.name}.` }
        : { title: 'Login failed', description: result.message, variant: 'destructive' },
    );
  };

  return (
    <AuthPage
      title="Welcome Back"
      subtitle="Log in to continue your journey through India"
      submitLabel="Log In"
      onSubmit={handleSubmit}
      other={{ question: "Don't have an account?", label: 'Sign up', to: '/signup' }}
    >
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

export default Login;
