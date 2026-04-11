import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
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
import { Visibility, VisibilityOff, Login as LoginIcon, History as HistoryIcon, Language, HelpOutlined, CardMembership } from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext';
import { authService } from '../services/api';
import { Icons } from '../components/Icons';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/dashboard";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!role) {
      setError('Please select a role');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const response = await authService.login({ username, password });
      login(response.data);
      navigate(from, { replace: true });
    } catch (err: any) {
      setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-surface-container rounded-full opacity-50 blur-[100px]"></div>
      <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-secondary-container rounded-full opacity-30 blur-[120px]"></div>

      <main className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-0 shadow-2xl rounded-3xl overflow-hidden relative z-10 border border-outline-variant/10">
        {/* Left Side - Hero */}
        <div className="lg:col-span-7 hidden lg:flex flex-col justify-between p-12 relative bg-primary overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              className="w-full h-full object-cover opacity-30 mix-blend-overlay" 
              src="https://picsum.photos/seed/sanctuary/1200/1200" 
              referrerPolicy="no-referrer"
              alt="Sanctuary"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-primary/80 to-primary-container/40"></div>
          </div>
          <div className="relative z-10">
            <Link to="/" className="flex items-center gap-3 no-underline">
              <div className="w-10 h-10 bg-white flex items-center justify-center rounded-xl">
                <Icons.Enrolled className="text-primary" size={24} />
              </div>
              <span className="text-white font-headline font-extrabold text-2xl tracking-tighter">Academic Atelier</span>
            </Link>
          </div>
          <div className="relative z-10 mt-auto">
            <h1 className="text-white text-5xl font-headline font-extrabold tracking-tighter leading-none mb-6">
              Enter the <br/><span className="text-secondary-container">Sanctuary of Mind.</span>
            </h1>
            <p className="text-white/80 text-lg max-w-md font-body leading-relaxed">
              Where intellectual flow meets refined digital craftsmanship. Continue your pursuit of mastery.
            </p>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="lg:col-span-5 bg-white p-8 md:p-16 flex flex-col justify-center">
          <header className="mb-10">
            <Typography variant="h4" className="text-on-surface font-headline font-extrabold tracking-tight mb-2">
              Welcome Back
            </Typography>
            <Typography variant="body2" className="text-on-surface-variant font-body">
              Please sign in to access your dashboard.
            </Typography>
          </header>

          {error && <Alert severity="error" className="mb-6">{error}</Alert>}

          <form onSubmit={handleSubmit} className="space-y-6">
            <TextField
              select
              fullWidth
              label="User Role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              variant="filled"
              sx={{ mb: 2 }}
              slotProps={{
                input: { disableUnderline: true, className: "rounded-xl" }
              } as any}
            >
              <MenuItem value="student">Student</MenuItem>
              <MenuItem value="teacher">Teacher</MenuItem>
            </TextField>

            <TextField
              fullWidth
              label="Username"
              variant="filled"
              value={username}
              sx={{ mb: 2 }}
              onChange={(e) => setUsername(e.target.value)}
              slotProps={{
                input: { 
                  disableUnderline: true, 
                  className: "rounded-xl",
                  endAdornment: <InputAdornment position="end">@</InputAdornment>
                }
              } as any}
            />

            <TextField
              fullWidth
              label="Password"
              type={showPassword ? 'text' : 'password'}
              variant="filled"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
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

            <Box className="pt-4 flex flex-col gap-4">
              <Button 
                type="submit"
                variant="contained" 
                size="large"
                disabled={loading}
                className="py-4 bg-primary hover:bg-primary-container text-white rounded-xl shadow-lg normal-case font-bold text-lg"
                startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <LoginIcon />}
              >
                {loading ? 'Signing in...' : 'Login'}
              </Button>
              <Button 
                variant="outlined" 
                size="large"
                onClick={() => { setUsername(''); setPassword(''); setRole(''); setError(''); }}
                className="py-4 border-outline-variant text-primary rounded-xl normal-case font-bold text-lg"
                startIcon={<HistoryIcon />}
              >
                Reset
              </Button>
            </Box>
          </form>

          <footer className="mt-12 text-center">
            <Typography variant="body2" className="text-on-surface-variant">
              Don't have an account? 
              <Link to="/register" className="text-primary font-bold hover:underline ml-1">Request Access</Link>
            </Typography>
            <div className="mt-8 flex justify-center gap-8 text-outline/40">
              <Language className="hover:text-primary transition-colors cursor-pointer" />
              <HelpOutlined className="hover:text-primary transition-colors cursor-pointer" />
              <CardMembership className="hover:text-primary transition-colors cursor-pointer" />
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
}
