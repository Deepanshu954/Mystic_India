import React, { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, type LucideIcon } from 'lucide-react';
import { motion } from 'framer-motion';

const StarBackground = lazy(() => import('@/components/ui/StarBackground'));

interface AuthPageProps {
  title: string;
  subtitle: string;
  submitLabel: string;
  onSubmit: () => void;
  /** The link to the other page, below the form. */
  other: { question: string; label: string; to: string };
  children: React.ReactNode;
}

/** The frame that logging in and signing up share. */
export const AuthPage: React.FC<AuthPageProps> = ({ title, subtitle, submitLabel, onSubmit, other, children }) => {
  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative isolate overflow-hidden bg-[#120a2a]">
      <Suspense fallback={null}>
        <StarBackground />
      </Suspense>
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 w-2/3 h-2/3 bg-violet-600/30 rounded-full filter blur-3xl opacity-40 animate-float" />
        <div className="absolute bottom-0 right-0 w-2/3 h-2/3 bg-indigo-600/20 rounded-full filter blur-3xl opacity-40 animate-pulse-slow" />
      </div>

      <motion.div
        className="max-w-md w-full"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-600">
            {title}
          </h1>
          <p className="text-gray-300">{subtitle}</p>
        </div>

        <div className="backdrop-blur-lg bg-gray-900/70 border border-white/10 rounded-xl p-8 shadow-xl">
          <p className="mb-6 rounded-lg bg-violet-500/15 px-4 py-3 text-sm text-violet-100">
            This is a demo account. It is stored only in this browser, so there is no password.
          </p>
          <form onSubmit={handleSubmit} className="space-y-6">
            {children}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors group"
            >
              {submitLabel}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        </div>

        <p className="mt-8 text-center text-gray-300">
          {other.question}{' '}
          <Link to={other.to} className="text-violet-300 font-medium hover:text-violet-200">
            {other.label}
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

interface AuthFieldProps {
  id: string;
  label: string;
  type: 'text' | 'email';
  icon: LucideIcon;
  autoComplete: string;
  value: string;
  onChange: (value: string) => void;
}

export const AuthField: React.FC<AuthFieldProps> = ({ id, label, icon: Icon, onChange, ...input }) => (
  <div>
    <label htmlFor={id} className="block text-sm font-medium text-gray-300 mb-2">
      {label}
    </label>
    <div className="relative">
      <Icon className="absolute left-4 top-1/2 -translate-y-1/2 text-violet-400 w-5 h-5" />
      <input
        id={id}
        required
        className="w-full bg-gray-800/80 text-white pl-12 pr-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500 border border-violet-500/30"
        onChange={(event) => onChange(event.target.value)}
        {...input}
      />
    </div>
  </div>
);
