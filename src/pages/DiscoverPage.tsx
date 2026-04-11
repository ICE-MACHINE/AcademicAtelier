import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { Icons } from '../components/Icons';
import { courseService } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import { 
  Box, 
  Typography, 
  Card, 
  CardContent, 
  CardMedia, 
  Button, 
  IconButton,
  Skeleton,
  Chip,
  Avatar,
  Snackbar,
  Alert
} from '@mui/material';
import { Favorite, FavoriteBorder } from '@mui/icons-material';

export default function DiscoverPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' });

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const response = await courseService.getAll();
      setCourses(response.data);
    } catch (error) {
      console.error("Failed to fetch courses", error);
    } finally {
      setLoading(false);
    }
  };

  const handleEnroll = async (courseId: number) => {
    try {
      await courseService.enroll(courseId);
      setSnackbar({ open: true, message: 'Successfully enrolled!', severity: 'success' });
      // Refresh user info to update enrollments
      window.location.reload(); 
    } catch (error: any) {
      setSnackbar({ open: true, message: error.response?.data?.message || 'Enrollment failed', severity: 'error' });
    }
  };

  const handleFavorite = async (courseId: number) => {
    try {
      await courseService.favorite(courseId);
      setSnackbar({ open: true, message: 'Favorites updated!', severity: 'success' });
      fetchCourses();
    } catch (error) {
      setSnackbar({ open: true, message: 'Failed to update favorites', severity: 'error' });
    }
  };

  const isEnrolled = (courseId: number) => {
    return user?.enrollments?.some((e: any) => e.course.id === courseId);
  };

  return (
    <div className="flex min-h-screen bg-surface">
      <Sidebar />
      <main className="flex-1 min-w-0">
        <Navbar />
        <Box className="px-8 py-10 max-w-7xl mx-auto">
          {/* Hero Section */}
          <section className="mb-16 relative overflow-hidden rounded-[3rem] bg-primary p-12 flex flex-col md:flex-row items-center gap-12 shadow-2xl">
            <Box className="flex-1 z-10">
              <Chip 
                label={`Welcome Back, ${user?.firstName}`} 
                className="bg-white/10 text-white font-bold mb-6 px-2" 
                size="small"
              />
              <Typography variant="h2" className="text-5xl font-extrabold font-headline text-white tracking-tight leading-[1.1] mb-6">
                Master the Art of <br/><span className="text-secondary-container">Architectural Design</span>
              </Typography>
              <Typography variant="body1" className="text-lg text-white/80 font-body leading-relaxed max-w-lg mb-10">
                Expand your intellectual horizons with curated workshops from world-class practitioners. Today's suggested path: Sustainable Urbanism.
              </Typography>
              <Button 
                variant="contained" 
                className="bg-white text-primary hover:bg-white/90 px-10 py-4 rounded-xl font-bold normal-case shadow-xl"
                onClick={() => navigate('/dashboard')}
              >
                Resume Journey
              </Button>
            </Box>
            <Box className="flex-1 relative hidden lg:block">
              <Box className="aspect-video w-full rounded-2xl overflow-hidden shadow-2xl rotate-3 bg-white">
                <img 
                  alt="Featured Course" 
                  className="w-full h-full object-cover" 
                  src="https://picsum.photos/seed/arch2/1200/800"
                  referrerPolicy="no-referrer"
                />
              </Box>
              <Box className="absolute -bottom-6 -left-6 w-32 h-32 rounded-3xl bg-secondary-container shadow-xl -rotate-6 flex items-center justify-center p-6 text-primary text-center font-bold text-xs">
                New Content Available
              </Box>
            </Box>
          </section>

          {/* Catalog Headers */}
          <Box className="flex justify-between items-end mb-12">
            <Box>
              <Typography variant="h4" className="font-bold font-headline text-on-surface tracking-tight">Academic Atelier Catalog</Typography>
              <Typography variant="body2" className="text-on-surface-variant font-body mt-1">Explore our premium intellectual modules</Typography>
            </Box>
            <Box className="flex gap-3">
              {['All Topics', 'Design', 'Philosophy', 'Technology'].map((cat, i) => (
                <Button 
                  key={cat}
                  variant={i === 0 ? 'contained' : 'text'}
                  className={`rounded-full px-6 py-2 normal-case font-bold ${i === 0 ? 'bg-primary' : 'text-on-surface-variant hover:bg-surface-container-high'}`}
                >
                  {cat}
                </Button>
              ))}
            </Box>
          </Box>

          {/* Catalog Grid */}
          <Box className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {loading ? (
              [1, 2, 3, 4, 5, 6].map(i => (
                <Skeleton key={i} variant="rectangular" height={450} className="rounded-[2rem]" />
              ))
            ) : courses.length > 0 ? (
              courses.map((course) => (
                <Card key={course.id} className="bg-white rounded-[2rem] overflow-hidden group hover:shadow-2xl transition-all duration-500 flex flex-col h-full border-none shadow-lg">
                  <Box className="aspect-[16/10] overflow-hidden relative">
                    <CardMedia
                      component="img"
                      image={course.imageUrl || `https://picsum.photos/seed/${course.id}/800/600`}
                      alt={course.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <IconButton 
                      className="absolute top-4 right-4 bg-white/80 backdrop-blur-md text-primary hover:bg-white shadow-lg"
                      onClick={() => handleFavorite(course.id)}
                    >
                      {user?.favorites?.some((f: any) => f.course.id === course.id) ? <Favorite /> : <FavoriteBorder />}
                    </IconButton>
                  </Box>
                  <CardContent className="p-8 flex-grow flex flex-col">
                    <Box className="flex items-center gap-2 mb-4">
                      <Chip 
                        label={course.category || 'General'} 
                        size="small" 
                        className="bg-primary/5 text-primary font-black uppercase tracking-widest text-[10px]" 
                      />
                      <Typography variant="caption" className="text-outline font-bold">• 12 Lectures</Typography>
                    </Box>
                    <Typography variant="h5" className="font-bold font-headline text-on-surface mb-3 group-hover:text-primary transition-colors leading-tight">
                      {course.title}
                    </Typography>
                    <Typography variant="body2" className="text-on-surface-variant line-clamp-2 mb-8 leading-relaxed">
                      {course.description}
                    </Typography>
                    <Box className="flex items-center justify-between mt-auto">
                      <Box className="flex items-center gap-3">
                        <Avatar 
                          src={`https://i.pravatar.cc/150?u=${course.teacher?.id}`} 
                          className="w-8 h-8"
                        />
                        <Typography variant="caption" className="font-bold text-on-surface-variant">
                          {course.teacher?.firstName} {course.teacher?.lastName}
                        </Typography>
                      </Box>
                      {isEnrolled(course.id) ? (
                        <Button 
                          variant="text" 
                          className="text-primary font-bold normal-case"
                          onClick={() => navigate('/dashboard')}
                        >
                          Resume
                        </Button>
                      ) : (
                        <Button 
                          variant="contained" 
                          className="bg-primary text-white px-6 py-2 rounded-xl font-bold normal-case"
                          onClick={() => handleEnroll(course.id)}
                        >
                          Enroll
                        </Button>
                      )}
                    </Box>
                  </CardContent>
                </Card>
              ))
            ) : (
              <Box className="col-span-full text-center py-20 w-full">
                <Typography variant="h5" className="text-outline">No courses available in the catalog yet.</Typography>
              </Box>
            )}
          </Box>
        </Box>

        <Snackbar 
          open={snackbar.open} 
          autoHideDuration={4000} 
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        >
          <Alert severity={snackbar.severity} className="rounded-xl shadow-lg">
            {snackbar.message}
          </Alert>
        </Snackbar>
      </main>
    </div>
  );
}
