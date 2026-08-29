import React, { useState } from 'react';
import { NavBar } from "../components/layout/NavBar";
import { Footer } from "../components/layout/Footer";
import { Link, useNavigate } from 'react-router-dom';

const RegisterPage = () => {
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const navigate = useNavigate();

  const handleFormSubmission = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    // 1. Password Match Validation
    if (confirmPassword !== password ) {
      setErrorMessage("Passwords do not match.");
      return;
    }

    setIsLoading(true);

    try {
      // 2. Fetch Call to Express Auth API
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: name, // Maps to backend 'username' schema
          email,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Registration failed');
      }

      // Redirect user to login page upon success
      navigate('/login');
    } catch (err: any) {
      setErrorMessage(err.message || 'Something went wrong');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <NavBar />
      <div className='min-h-screen mx-auto my-auto max-w-md p-4'>
        <div className='text-orange-500 transition-colors text-xs'>START YOUR JOURNEY</div>
        <p className='font-semibold text-white text-xl'>
          Join <span className='text-orange-500'>Melodia</span>
        </p>
        <p className='text-sm text-gray-400 mb-4'>Create your account and build your sanctuary today</p>

        <div>
          {/* Display API / Validation Errors */}
          {errorMessage && (
            <div className='bg-red-500/10 border border-red-500 text-red-500 text-xs p-3 rounded mb-4'>
              {errorMessage}
            </div>
          )}

          <form onSubmit={handleFormSubmission}>
            {/* Full Name & Email Section */}
            <div className='flex flex-col gap-4 mb-4'>
              <div>
                <label htmlFor='fullName' className='block text-xs mb-1'>Full Name</label>
                <input 
                  id='fullName'
                  type='text' 
                  value={name} 
                  placeholder='John Doe' 
                  onChange={(e) => setName(e.target.value)} 
                  className='w-full p-2 bg-gray-800 rounded border border-gray-700'
                  required 
                />
              </div>

              <div>
                <label htmlFor='email' className='block text-xs mb-1'>Email Address</label>
                <input 
                  id='email'
                  type='email'
                  value={email}
                  placeholder='john@example.com'
                  onChange={(e) => setEmail(e.target.value)}
                  className='w-full p-2 bg-gray-800 rounded border border-gray-700'
                  required
                />
              </div>
            </div>

            {/* Password Section */}
            <div className='flex flex-col gap-4 mb-4'>
              <div>
                <label htmlFor='password' className='block text-xs mb-1'>Password</label>
                <input 
                  id='password'
                  type='password' 
                  value={password} 
                  placeholder='********' 
                  onChange={(e) => setPassword(e.target.value)}
                  className='w-full p-2 bg-gray-800 rounded border border-gray-700'
                  required
                />
              </div>

              <div>
                <label htmlFor='confirmPassword' className='block text-xs mb-1'>Confirm Password</label>
                <input 
                  id='confirmPassword'
                  type='password' 
                  value={confirmPassword} 
                  placeholder='********' 
                  onChange={(e) => setConfirmPassword(e.target.value)} 
                  className='w-full p-2 bg-gray-800 rounded border border-gray-700'
                  required
                />
              </div>
            </div>

            {/* Privacy Policy */}
            <div className='flex flex-row gap-2 items-center mb-6'>
              <input id='terms' type='checkbox' required />
              <label htmlFor='terms' className='text-xs'>
                I agree to the terms of Service and Privacy Policy
              </label>
            </div>

            {/* Submit Button */}
            <button 
              type='submit' 
              disabled={isLoading}
              className='w-full py-2 text-xs font-semibold bg-orange-500 hover:bg-orange-600 rounded-lg text-white transition'
            >
              {isLoading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>
          
          <p className='mt-4 text-xs text-center'>
            Already have an account?{' '}
            <span className="text-orange-500">
              <Link to="/login">Sign In Here</Link>
            </span>
          </p>
        </div>

        <div className='flex flex-row justify-center items-center gap-4 text-[10px] text-gray-500 mt-8'>
          <p>SECURE ENCRYPTION</p>
          <p>INSTANT ACTIVATION</p>
          <p>50M+ TRACKS</p>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default RegisterPage;