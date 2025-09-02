import { useState } from 'react';
import { useForm } from 'react-hook-form';

export default function Signup() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();
  const [serverError, setServerError] = useState(null);

  const onSubmit = async (data) => {
    setServerError(null);
    const res = await fetch('/api/auth/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const json = await res.json();
    if (!res.ok || !json.success) { setServerError(json.error || 'Signup failed'); return; }
    window.location.href = '/';
  };

  return (
    <div className="max-w-md mx-auto px-4 py-10">
      <h1 className="text-2xl font-semibold mb-6 text-center">Sign Up</h1>
      <div className="rounded-lg border border-gray-200 bg-white shadow-sm p-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Name</label>
            <input className="w-full rounded border border-gray-300 px-3 py-2" {...register('name', { required: 'Name is required' })} />
            {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input type="email" className="w-full rounded border border-gray-300 px-3 py-2" {...register('email', { required: 'Email is required', pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email' } })} />
            {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input type="password" className="w-full rounded border border-gray-300 px-3 py-2" {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'Min 6 characters' } })} />
            {errors.password && <p className="text-red-600 text-sm mt-1">{errors.password.message}</p>}
          </div>
          {serverError && <p className="text-red-600 text-sm">{serverError}</p>}
          <button disabled={isSubmitting} className="w-full rounded bg-blue-600 text-white px-4 py-2 hover:bg-blue-700">{isSubmitting ? 'Submitting...' : 'Create Account'}</button>
        </form>
      </div>
    </div>
  );
}


