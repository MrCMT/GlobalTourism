import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useState, type FormEvent } from 'react';
import { LogIn, UserPlus, AlertCircle } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

type Mode = 'signin' | 'signup';

export function AuthPage({ initialMode = 'signin' }: { initialMode?: Mode }) {
  const { signIn, signUp } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const nextPath = searchParams.get('next');
  const safeNextPath = nextPath && nextPath.startsWith('/') && !nextPath.startsWith('//') ? nextPath : '/participate/observe';
  const [mode, setMode] = useState<Mode>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setNotice(null);

    if (mode === 'signup' && password !== confirm) {
      setError('Passwords do not match.');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }

    setBusy(true);
    if (mode === 'signup') {
      const { error: err } = await signUp(email, password);
      if (err) {
        setError(err);
        setBusy(false);
        return;
      }
      setNotice('Account created — you are signed in and can now submit observations.');
      setBusy(false);
      navigate(safeNextPath);
    } else {
      const { error: err } = await signIn(email, password);
      if (err) {
        setError(err);
        setBusy(false);
        return;
      }
      navigate('/participate/observe');
    }
  }

  return (
    <div>
      <section className="bg-savannah-900">
        <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <p className="text-xs uppercase tracking-[0.24em] text-gold-300 mb-3">Participate</p>
          <h1 className="font-serif text-4xl sm:text-5xl text-sand-50 text-balance max-w-3xl">
            {mode === 'signin' ? 'Sign in' : 'Create your account'}
          </h1>
          <p className="mt-5 max-w-2xl text-sand-100/85 leading-relaxed">
            {mode === 'signin'
              ? 'Sign in to submit wildlife observations and track their review status.'
              : 'Create an account to report what you have seen. Every submission enters a review process before it can appear publicly.'}
          </p>
        </div>
      </section>

      <section className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="max-w-md rounded-2xl border border-savannah-200 bg-white p-8 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="flex gap-2.5 rounded-lg border border-earth-300 bg-earth-50 p-3.5" role="alert">
                <AlertCircle className="h-4 w-4 text-earth-700 shrink-0 mt-0.5" />
                <p className="text-sm text-charcoal-700">{error}</p>
              </div>
            )}
            {notice && (
              <div className="rounded-lg border border-savannah-200 bg-savannah-50 p-3.5">
                <p className="text-sm text-charcoal-700">{notice}</p>
              </div>
            )}

            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-savannah-900 mb-1.5">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-savannah-200 px-3.5 py-2.5 text-sm text-charcoal-900 placeholder:text-charcoal-400 focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-gold-400"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-savannah-900 mb-1.5">
                Password
              </label>
              <input
                id="password"
                type="password"
                required
                minLength={8}
                autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-savannah-200 px-3.5 py-2.5 text-sm text-charcoal-900 focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-gold-400"
                placeholder="At least 8 characters"
              />
            </div>

            {mode === 'signup' && (
              <div>
                <label htmlFor="confirm" className="block text-sm font-semibold text-savannah-900 mb-1.5">
                  Confirm password
                </label>
                <input
                  id="confirm"
                  type="password"
                  required
                  autoComplete="new-password"
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  className="w-full rounded-lg border border-savannah-200 px-3.5 py-2.5 text-sm text-charcoal-900 focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-gold-400"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={busy}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-savannah-800 px-6 py-3 text-sm font-semibold text-sand-50 hover:bg-savannah-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
            >
              {mode === 'signin' ? <LogIn className="h-4 w-4" /> : <UserPlus className="h-4 w-4" />}
              {busy ? 'Please wait…' : mode === 'signin' ? 'Sign in' : 'Create account'}
            </button>
          </form>

          <div className="mt-6 border-t border-savannah-100 pt-5 text-sm text-charcoal-600">
            {mode === 'signin' ? (
              <p>
                New here?{' '}
                <button
                  onClick={() => { setMode('signup'); setError(null); setNotice(null); }}
                  className="font-semibold text-savannah-700 hover:text-gold-700 transition-colors"
                >
                  Create an account
                </button>
              </p>
            ) : (
              <p>
                Already have an account?{' '}
                <button
                  onClick={() => { setMode('signin'); setError(null); setNotice(null); }}
                  className="font-semibold text-savannah-700 hover:text-gold-700 transition-colors"
                >
                  Sign in
                </button>
              </p>
            )}
            <p className="mt-3 text-xs text-charcoal-500 leading-relaxed">
              By continuing you agree to submit only observations you genuinely made. False or
              fabricated reports may be rejected and accounts that abuse the process may be
              suspended. See our{' '}
              <Link to="/attend" className="text-savannah-700 underline hover:text-gold-700">
                participation guidelines
              </Link>.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
