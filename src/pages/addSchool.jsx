import { useState } from 'react';
import { useForm } from 'react-hook-form';

export default function AddSchool() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();
  const [serverError, setServerError] = useState(null);
  const [serverSuccess, setServerSuccess] = useState(null);

  const onSubmit = async (data) => {
    setServerError(null);
    setServerSuccess(null);
    const formData = new FormData();
    for (const key of ['name','address','city','state','contact','email_id']) {
      formData.append(key, data[key]);
    }
    if (data.image && data.image[0]) formData.append('image', data.image[0]);

    const res = await fetch('/api/schools', { method: 'POST', body: formData });
    const json = await res.json();
    if (!res.ok || !json.success) { setServerError(json.error || 'Failed to save.'); return; }
    setServerSuccess('School added successfully.');
    reset();
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <div className="text-center mb-8">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">Add School</h1>
        <p className="text-gray-600 mt-2 text-base">Fill the form to add a school to the directory.</p>
        <div className="mt-4 mx-auto h-px w-24 bg-gray-200" />
      </div>
      <div className="rounded-lg border border-gray-200 bg-white shadow-sm p-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" encType="multipart/form-data">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Name</label>
              <input type="text" className="w-full rounded border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" {...register('name', { required: 'Name is required' })} />
              {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">City</label>
              <input type="text" className="w-full rounded border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" {...register('city', { required: 'City is required' })} />
              {errors.city && <p className="text-red-600 text-sm mt-1">{errors.city.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">State</label>
              <input type="text" className="w-full rounded border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" {...register('state', { required: 'State is required' })} />
              {errors.state && <p className="text-red-600 text-sm mt-1">{errors.state.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Contact</label>
              <input type="tel" className="w-full rounded border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" {...register('contact', { required: 'Contact is required', pattern: { value: /^[0-9]{7,15}$/, message: 'Enter a valid phone number' } })} />
              {errors.contact && <p className="text-red-600 text-sm mt-1">{errors.contact.message}</p>}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Address</label>
            <textarea rows={3} className="w-full rounded border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" {...register('address', { required: 'Address is required' })} />
            {errors.address && <p className="text-red-600 text-sm mt-1">{errors.address.message}</p>}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input type="email" className="w-full rounded border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" {...register('email_id', { required: 'Email is required', pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email' } })} />
              {errors.email_id && <p className="text-red-600 text-sm mt-1">{errors.email_id.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Image</label>
              <input type="file" accept="image/*" className="w-full rounded border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" {...register('image', { required: 'Image is required' })} />
              {errors.image && <p className="text-red-600 text-sm mt-1">{errors.image.message}</p>}
            </div>
          </div>
          {serverError && <p className="text-red-600 text-sm">{serverError}</p>}
          {serverSuccess && <p className="text-green-600 text-sm">{serverSuccess}</p>}
          <button type="submit" disabled={isSubmitting} className="inline-flex items-center justify-center rounded bg-green-600 px-4 py-2 text-white hover:bg-green-700 disabled:opacity-50">{isSubmitting ? 'Submitting...' : 'Add School'}</button>
        </form>
      </div>
    </div>
  );
}


