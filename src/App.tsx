import { lazy, Suspense, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { ChatbotProvider } from '@/components/chatbot/ChatbotProvider';
import { ThemeProvider } from '@/components/theme/ThemeProvider';
import { Toaster } from '@/components/ui/toaster';
import { AuthProvider } from '@/context/AuthContext';
import Index from '@/pages/Index';

// The home page is in the first download. Every other page loads when it is opened.
const AllStates = lazy(() => import('@/pages/AllStates'));
const StateDetail = lazy(() => import('@/pages/StateDetail'));
const Cuisine = lazy(() => import('@/pages/Cuisine'));
const Culture = lazy(() => import('@/pages/Culture'));
const JourneyDetail = lazy(() => import('@/pages/JourneyDetail'));
const JourneyPlanner = lazy(() => import('@/pages/JourneyPlanner'));
const Login = lazy(() => import('@/pages/Login'));
const SignUp = lazy(() => import('@/pages/SignUp'));
const Profile = lazy(() => import('@/pages/Profile'));
const AccountSettings = lazy(() => import('@/pages/AccountSettings'));
const NotFound = lazy(() => import('@/pages/NotFound'));

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const PageLoading = () => (
  <div className="min-h-screen flex items-center justify-center" role="status">
    <span className="h-10 w-10 rounded-full border-4 border-indigo-500 border-t-transparent animate-spin" />
    <span className="sr-only">Loading</span>
  </div>
);

const App = () => (
  <ThemeProvider>
    <AuthProvider>
      <ChatbotProvider>
        <Helmet>
          <title>Mystic India: Explore the Heritage</title>
        </Helmet>
        <Toaster />
        <BrowserRouter>
          <ScrollToTop />
          <Suspense fallback={<PageLoading />}>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/states" element={<AllStates />} />
              <Route path="/state/:stateId" element={<StateDetail />} />
              <Route path="/cuisine" element={<Cuisine />} />
              <Route path="/culture" element={<Culture />} />
              <Route path="/journey/:journeyId" element={<JourneyDetail />} />
              <Route path="/journey-planner" element={<JourneyPlanner />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<SignUp />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/account-settings" element={<AccountSettings />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </ChatbotProvider>
    </AuthProvider>
  </ThemeProvider>
);

export default App;
