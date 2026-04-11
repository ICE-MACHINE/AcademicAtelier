import React from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { useAuth } from '../contexts/AuthContext';
import { 
  Box, 
  Typography, 
  Card, 
  CardContent, 
  CardMedia, 
  Button, 
  LinearProgress,
  Chip
} from '@mui/material';
import { PlayArrow, CheckCircle, Book } from '@mui/icons-material';

export default function EnrolledPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const enrollments = user?.enrollments || [];

  return (
    <div className="flex min-h-screen bg-surface">
      <Sidebar />
      <main className="flex-1 flex flex-col min-h-screen">
        <Navbar />
        <Box className="px-8 py-12 max-w-7xl mx-auto w-full">
          <Box className="mb-12">
            <Typography variant="h2" className="text-[3.5rem] font-headline font-extrabold text-primary leading-none tracking-tighter mb-4">
              My Learning Path
            </Typography>
            <Typography variant="body1" className="text-on-surface-variant max-w-xl text-lg font-body leading-relaxed">
              Your active intellectual pursuits. Continue your journey through the curated modules you've embarked upon.
            </Typography>
          </Box>

          <Box className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {enrollments.length > 0 ? (
              enrollments.map((enrollment: any) => (
                <Card key={enrollment.id} className="bg-white rounded-[2rem] overflow-hidden group hover:shadow-2xl transition-all duration-500 flex flex-col h-full border-none shadow-lg">
                  <Box className="h-48 relative overflow-hidden">
                    <CardMedia
                      component="img"
                      image={enrollment.course.imageUrl || `https://picsum.photos/seed/enrolled-${enrollment.id}/800/600`}
                      alt={enrollment.course.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <Box className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
                      <CheckCircle className="text-success" fontSize="small" />
                      <Typography variant="caption" className="font-bold text-on-surface">Active</Typography>
                    </Box>
                  </Box>
                  <CardContent className="p-8 flex-grow flex flex-col">
                    <Box className="flex items-center gap-2 mb-4">
                      <Chip 
                        label={enrollment.course.category || 'General'} 
                        size="small" 
                        className="bg-primary/5 text-primary font-bold uppercase tracking-widest text-[10px]" 
                      />
                      <Typography variant="caption" className="text-outline font-bold">• {enrollment.progress || 0}% Complete</Typography>
                    </Box>
                    <Typography variant="h5" className="font-headline font-bold text-on-surface mb-3 leading-tight">
                      {enrollment.course.title}
                    </Typography>
                    <Box className="mb-8">
                      <LinearProgress 
                        variant="determinate" 
                        value={enrollment.progress || 0} 
                        className="h-1.5 rounded-full bg-surface-container-high mb-2" 
                      />
                      <Typography variant="caption" className="text-on-surface-variant font-medium">
                        Next Lesson: The Ethics of Modernism
                      </Typography>
                    </Box>
                    <Button 
                      fullWidth 
                      variant="contained" 
                      startIcon={<PlayArrow />}
                      className="mt-auto bg-primary text-white py-3 rounded-xl font-bold normal-case shadow-lg"
                      onClick={() => navigate('/dashboard')}
                    >
                      Resume Lesson
                    </Button>
                  </CardContent>
                </Card>
              ))
            ) : (
              <Box className="col-span-full bg-white border-2 border-dashed border-outline-variant/30 rounded-[2.5rem] p-20 flex flex-col items-center justify-center text-center">
                <Box className="w-20 h-20 bg-surface-container rounded-full flex items-center justify-center text-primary mb-6">
                  <Book className="text-primary" fontSize="large" />
                </Box>
                <Typography variant="h5" className="font-bold text-on-surface mb-2">No active enrollments</Typography>
                <Typography variant="body1" className="text-on-surface-variant max-w-sm mb-8">
                  You haven't started any courses yet. Explore our catalog to find your next intellectual pursuit.
                </Typography>
                <Button 
                  variant="contained" 
                  className="bg-primary text-white px-10 py-4 rounded-xl font-bold normal-case"
                  onClick={() => navigate('/discover')}
                >
                  Explore Catalog
                </Button>
              </Box>
            )}
          </Box>
        </Box>
      </main>
    </div>
  );
}
