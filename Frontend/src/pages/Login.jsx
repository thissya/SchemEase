import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import Header from '../components/layout/Header';
import Button from '../components/ui/Button';
import InputField from '../components/ui/InputField';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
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
    if (!formData.email || !formData.password) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await api.post('/user/login', formData);
      const token = res.data.data;

      // Save token
      localStorage.setItem('token', token);
      console.log("token:", token);

      // Decode token to get userId (assuming JWT)
      let userId = null;
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        userId = payload.userId || payload.id || payload._id;
        if (userId) localStorage.setItem('userId', userId);
      } catch (e) {
        console.error('Failed to decode token:', e);
      }

      // Check if user details exist
      try {
        const detailRes = await api.get(`/userDetail/id?userId=${userId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        console.log("User detail response:", detailRes.data);
        if (detailRes.data && detailRes.data.data && detailRes.data.data._id) {
          navigate('/dashboard');
        } else {
          navigate('/profile-setup');
        }
      } catch (err) {
        // If not found, go to profile setup
        navigate('/profile-setup');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <><Header /><div className="flex items-center justify-center h-screen bg-gradient-to-b from-[#FDFDFD] via-[#289489] to-[#006264]">
      <div className="bg-[#006264] rounded-lg shadow-lg p-8 md:p-12 lg:p-16 max-w-md w-full">
        
        <h2 className="text-2xl font-bold text-white mb-4">Login</h2>

        <form onSubmit={handleSubmit}>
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

          {error && (
            <p className="text-sm text-red-500 mt-2">{error}</p>
          )}

          <Button
            type="submit"
            fullWidth
            disabled={loading}
            className="mt-4 bg-[#3CFFE2]"
          >
            {loading ? 'Logging in...' : 'Proceed'}
          </Button>
        </form>

        <p className="mt-4 text-center text-sm text-white">
          Don't have an account?{' '}
          <Link to="/register" className="text-[#3CFFE2] hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div></>
  );
};

export default Login;