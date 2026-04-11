import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Box, 
  Button, 
  TextField, 
  Typography, 
  MenuItem, 
  IconButton, 
  InputAdornment,
  Alert,
  CircularProgress
} from '@mui/material';
import { Visibility, VisibilityOff, ArrowForward, CalendarToday } from '@mui/icons-material';
import { authService } from '../services/api';
import { useAuth } from '../contexts/AuthContext';

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    birthDate: '',
    role: 'student'
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const userData = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        username: formData.username,
        email: formData.email,
        password: formData.password,
        birthDate: formData.birthDate,
        role: formData.role
      };
      const response = await authService.register(userData);
      login(response.data);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface font-body text-on-surface flex flex-col">
      <header className="sticky top-0 z-50 w-full px-8 py-4 flex justify-between items-center bg-white/80 backdrop-blur-xl border-b border-outline-variant/10">
        <Link to="/" className="text-2xl font-bold tracking-tighter text-primary font-headline no-underline">
          Academic Atelier
        </Link>
        <div className="hidden md:flex gap-8 items-center text-on-surface-variant font-medium">
          <Link to="/login" className="text-on-surface-variant hover:text-primary transition-colors no-underline">About</Link>
          <Link to="/login" className="text-on-surface-variant hover:text-primary transition-colors no-underline">Curriculum</Link>
          <Link to="/register" className="text-primary font-bold border-b-2 border-primary pb-1 no-underline">Join</Link>
        </div>
      </header>

      <main className="flex-grow flex flex-col lg:flex-row items-stretch overflow-hidden">
        {/* Left Side - Visual */}
        <section className="hidden lg:flex w-1/2 relative bg-surface-container-low overflow-hidden items-center justify-center p-12">
          <div className="absolute inset-0 z-0">
            <img 
              className="w-full h-full object-cover opacity-80 mix-blend-multiply" 
              src="https://picsum.photos/seed/library/1200/1200" 
              referrerPolicy="no-referrer"
              alt="Library"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/40 to-transparent"></div>
          </div>
          <div className="relative z-10 max-w-md">
            <h1 className="text-6xl font-headline font-extrabold text-on-surface tracking-tighter leading-none mb-6">
              Enter the <br/><span className="text-primary">Sanctuary.</span>
            </h1>
            <p className="text-lg text-on-surface-variant leading-relaxed mb-8">
              An intellectual flow designed for the modern scholar. Join a community where learning is treated with architectural grace.
            </p>
            <div className="flex items-center gap-4">
              <div className="flex -space-x-3">
                {[4, 5, 6].map(i => (
                  <img key={i} className="w-10 h-10 rounded-full border-2 border-white shadow-sm" src={`https://i.pravatar.cc/150?u=${i}`} referrerPolicy="no-referrer" />
                ))}
              </div>
              <span className="text-sm font-medium text-on-surface">Joined by 12k+ researchers this month</span>
            </div>
          </div>
        </section>

        {/* Right Side - Form */}
        <section className="w-full lg:w-1/2 flex items-center justify-center p-6 md:p-12 lg:p-24 bg-white">
          <Box className="w-full max-w-lg">
            <header className="mb-10">
              <Typography variant="h4" className="font-headline font-bold text-on-surface tracking-tight mb-2">Create your identity</Typography>
              <Typography variant="body2" className="text-on-surface-variant">Step into your personalized learning environment.</Typography>
            </header>

            {error && <Alert severity="error" className="mb-6">{error}</Alert>}

            <form onSubmit={handleSubmit} className="space-y-6">
              <Box className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <TextField
                  fullWidth
                  label="First Name"
                  name="firstName"
                  variant="filled"
                  value={formData.firstName}
                  onChange={handleChange}
                  slotProps={{
                    input: { disableUnderline: true, className: "rounded-xl" }
                  } as any}
                />
                <TextField
                  fullWidth
                  label="Last Name"
                  name="lastName"
                  variant="filled"
                  value={formData.lastName}
                  onChange={handleChange}
                  slotProps={{
                    input: { disableUnderline: true, className: "rounded-xl" }
                  } as any}
                />
              </Box>

              <TextField
                fullWidth
                label="Username"
                name="username"
                variant="filled"
                value={formData.username}
                onChange={handleChange}
                slotProps={{
                  input: { disableUnderline: true, className: "rounded-xl" }
                } as any}
              />

              <TextField
                fullWidth
                label="Email"
                name="email"
                type="email"
                variant="filled"
                value={formData.email}
                onChange={handleChange}
                slotProps={{
                  input: { disableUnderline: true, className: "rounded-xl" }
                } as any}
              />

              <TextField
                select
                fullWidth
                label="Role"
                name="role"
                variant="filled"
                value={formData.role}
                onChange={handleChange as any}
                slotProps={{
                  input: { disableUnderline: true, className: "rounded-xl" }
                } as any}
              >
                <MenuItem value="student">Student</MenuItem>
                <MenuItem value="teacher">Teacher</MenuItem>
              </TextField>

              <TextField
                fullWidth
                label="Birth Date"
                name="birthDate"
                type="date"
                variant="filled"
                value={formData.birthDate}
                onChange={handleChange}
                slotProps={{
                  input: { 
                    disableUnderline: true, 
                    className: "rounded-xl",
                    endAdornment: <CalendarToday className="text-outline" fontSize="small" />
                  },
                  inputLabel: { shrink: true }
                } as any}
              />

              <TextField
                fullWidth
                label="Password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                variant="filled"
                value={formData.password}
                onChange={handleChange}
                slotProps={{
                  input: { 
                    disableUnderline: true, 
                    className: "rounded-xl",
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    )
                  }
                } as any}
              />

              <TextField
                fullWidth
                label="Confirm Password"
                name="confirmPassword"
                type="password"
                variant="filled"
                value={formData.confirmPassword}
                onChange={handleChange}
                slotProps={{
                  input: { disableUnderline: true, className: "rounded-xl" }
                } as any}
              />

              <Box className="pt-4">
                <Button 
                  type="submit"
                  fullWidth
                  variant="contained"
                  size="large"
                  disabled={loading}
                  className="py-4 bg-primary hover:bg-primary-container text-white font-bold text-lg rounded-xl shadow-lg normal-case"
                  endIcon={loading ? <CircularProgress size={20} color="inherit" /> : <ArrowForward />}
                >
                  {loading ? 'Creating Account...' : 'Register'}
                </Button>
              </Box>

              <Typography variant="body2" className="text-center text-on-surface-variant pt-4">
                Already have an account? <Link to="/login" className="text-primary font-semibold hover:underline">Log in here</Link>
              </Typography>
            </form>
          </Box>
        </section>
      </main>
    </div>
  );
}
