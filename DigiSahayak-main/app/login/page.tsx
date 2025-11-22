'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { LogIn, AlertCircle, ArrowLeft } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();

  // ---------- NEW : login type state ----------
  const [loginType, setLoginType] = useState<"user" | "admin">("user");

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // ---------- NEW : callback URLs ----------
  const callbackUrl = loginType === "admin" ? "/admin/dashboard" : "/dashboard";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const res = await signIn('credentials', {
      email,
      password,
      loginType,  // backend ko role bhej rahe (aap credentials provider me handle karenge)
      redirect: false,
    });

    if (res?.ok) {
      router.push(callbackUrl);
    } else {
      setError("Invalid email or password");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="max-w-md w-full space-y-8 bg-white shadow-lg rounded-2xl p-8">

        <button
          onClick={() => router.push("/")}
          className="text-gray-600 hover:text-black flex items-center gap-2 mb-3"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </button>

        <div className="text-center">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-blue-600 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-2xl">DS</span>
            </div>
          </div>
          <h2 className="text-3xl font-bold text-gray-900">DigiSahayak</h2>
          <p className="text-sm text-gray-600 mt-1">Sign in to your account</p>
        </div>

        {/* ---------- NEW : Login Type Tabs ---------- */}
        <div className="flex gap-2 bg-gray-100 p-1 rounded-lg">
          <button
            onClick={() => setLoginType("user")}
            className={`w-1/2 py-2 rounded-lg text-sm font-medium 
            ${loginType === "user" ? "bg-blue-600 text-white" : "text-gray-700"}`}
          >
            User Login
          </button>

          <button
            onClick={() => setLoginType("admin")}
            className={`w-1/2 py-2 rounded-lg text-sm font-medium 
            ${loginType === "admin" ? "bg-blue-600 text-white" : "text-gray-700"}`}
          >
            Admin Login
          </button>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600" />
            <p className="text-sm text-red-800">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-lg text-white bg-blue-600"
          >
            {loading ? 'Signing in…' : (
              <>
                <LogIn className="w-5 h-5" />
                <span>Sign in</span>
              </>
            )}
          </button>
        </form>

        <div className="text-center text-sm text-gray-700">
          Don't have an account?{" "}
          <Link href="/register" className="text-blue-600 hover:underline">
            Register here
          </Link>
        </div>

        <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <p className="text-xs font-semibold text-blue-900 mb-1">Demo Accounts:</p>
          <div className="space-y-1 text-xs text-blue-800">
            <p>User: user@demo.com / password123</p>
            <p>Admin: admin@demo.com / password123</p>
          </div>
        </div>

      </div>
    </div>
  );
}
