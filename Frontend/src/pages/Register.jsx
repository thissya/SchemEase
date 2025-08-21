import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import Button from '../components/ui/Button';
import Header from '../components/layout/Header';
import { Link } from 'react-router-dom';
import InputField from '../components/ui/InputField';

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    userName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (
      !formData.userName ||
      !formData.email ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      setError('Please fill in all fields');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await api.post('/user/create', formData);
      const { token, user } = res.data;

      // Save token and redirect
      localStorage.setItem('token', token);
      navigate('/login'); // Redirect to profile setup
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <><Header /><div className="flex items-center justify-center h-screen bg-gradient-to-b from-[#FDFDFD] via-[#3CFFE2] to-[#006264]">
      <div className="bg-[#006264] rounded-lg shadow-lg p-8 md:p-12 lg:p-16 max-w-md w-full">
        
        <h2 className="text-2xl font-bold text-white mb-4">Sign Up</h2>

        <form onSubmit={handleSubmit}>
          <InputField
            label="Username"
            name="userName"
            type="text"
            value={formData.userName}
            onChange={handleChange}
            placeholder="Enter your username"
            required />

          <InputField
            label="E-Mail Id"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required />

          <InputField
            label="Password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password"
            required />

          <InputField
            label="Confirm Password"
            name="confirmPassword"
            type="password"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="Confirm your password"
            required />

          {error && (
            <p className="text-sm text-red-500 mt-2">{error}</p>
          )}

          <Button
            type="submit"
            fullWidth
            disabled={loading}
            className="mt-4"
          >
            {loading ? 'Registering...' : 'Proceed to Login'}
          </Button>
        </form>

        <p className="mt-4 text-center text-sm text-white">
          Already have an account?{' '}
          <Link to="/login" className="text-[#3CFFE2] hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </div></>
  );
};

export default Register;