import React from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { registerUser } from '../redux/actions/authActions';

interface RegisterFormInputs {
  username: string;
  email: string;
  password: string;
}

const RegisterPage: React.FC = () => {
  const dispatch = useDispatch();
  const { register, handleSubmit, formState: { errors } } = useForm<RegisterFormInputs>();

  const onSubmit = (data: RegisterFormInputs) => {
    dispatch(registerUser(data.username, data.email, data.password));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-8 rounded shadow-md w-96">
        <h1 className="text-2xl mb-4">Register</h1>
        <div className="mb-4">
          <label htmlFor="username" className="block text-sm font-bold mb-2">Username</label>
          <input type="text" id="username" className="w-full p-2 border rounded" {...register('username', { required: 'Username is required' })} aria-invalid={errors.username ? 'true' : 'false'} />
          {errors.username && <p role="alert" className="text-red-500 text-xs mt-1">{errors.username.message}</p>}
        </div>
        <div className="mb-4">
          <label htmlFor="email" className="block text-sm font-bold mb-2">Email</label>
          <input type="email" id="email" className="w-full p-2 border rounded" {...register('email', { required: 'Email is required' })} aria-invalid={errors.email ? 'true' : 'false'} />
          {errors.email && <p role="alert" className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
        </div>
        <div className="mb-4">
          <label htmlFor="password" className="block text-sm font-bold mb-2">Password</label>
          <input type="password" id="password" className="w-full p-2 border rounded" {...register('password', { required: 'Password is required' })} aria-invalid={errors.password ? 'true' : 'false'} />
          {errors.password && <p role="alert" className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
        </div>
        <button type="submit" className="bg-blue-600 text-white w-full py-2 rounded">Register</button>
      </form>
    </div>
  );
};

export default RegisterPage;
