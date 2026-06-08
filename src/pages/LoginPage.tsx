import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth0 } from '@auth0/auth0-react';
import { CheckSquare, ArrowRight, Loader } from 'lucide-react';

export default function LoginPage() {
  const navigate = useNavigate();
  const { loginWithRedirect, isAuthenticated, isLoading } = useAuth0();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900 flex items-center justify-center">
        <Loader size={32} className="text-white animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-3xl shadow-2xl p-8">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <div className="flex flex-col items-center gap-3">
              <div className="w-14 h-14 rounded-2xl bg-brand-600 flex items-center justify-center shadow-lg">
                <CheckSquare size={28} className="text-white" />
              </div>
              <div className="text-center">
                <h1 className="text-xl font-bold text-gray-900">Novestra Tasks</h1>
                <p className="text-sm text-gray-400 mt-0.5">Sign in to manage your tasks</p>
              </div>
            </div>
          </div>

          <button
            onClick={() => loginWithRedirect()}
            className="w-full flex items-center justify-center gap-2 py-3 bg-brand-600 text-white text-sm font-semibold rounded-xl hover:bg-brand-700 active:scale-[0.98] transition-all shadow-sm"
          >
            Sign in with Auth0
            <ArrowRight size={16} />
          </button>

          <p className="mt-4 text-center text-xs text-gray-400">
            New users will be prompted to create an account.
          </p>
        </div>
      </div>
    </div>
  );
}
