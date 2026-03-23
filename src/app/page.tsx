'use client';
import LoginForm from '@/components/auth/LoginForm';

export default function LoginPage() {
  return (
    <main className="login-bg min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `linear-gradient(rgba(26,43,69,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(26,43,69,0.4) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Ambient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-5 blur-3xl"
        style={{ background: 'radial-gradient(circle, #06B6D4, transparent)' }} />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-5 blur-3xl"
        style={{ background: 'radial-gradient(circle, #6366F1, transparent)' }} />

      <LoginForm />
    </main>
  );
}
