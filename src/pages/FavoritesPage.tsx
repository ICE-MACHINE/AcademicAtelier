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
  Chip
} from '@mui/material';
import { Favorite, ArrowForward, Insights } from '@mui/icons-material';

export default function FavoritesPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const favorites = user?.favorites || [];

  return (
    <div className="flex min-h-screen bg-surface">
      <Sidebar />
      <main className="flex-1 flex flex-col min-h-screen">
        <Navbar />
        <Box className="px-8 py-12 max-w-7xl mx-auto w-full">
          <Box className="mb-12">
            <Typography variant="h2" className="text-[3.5rem] font-headline font-extrabold text-primary leading-none tracking-tighter mb-4">
              Curated Favorites
            </Typography>
            <Typography variant="body1" className="text-on-surface-variant max-w-xl text-lg font-body leading-relaxed">
              Your personal sanctuary of intellectual growth. Revisit the lectures and modules that inspired your most profound breakthroughs.
            </Typography>
          </Box>

          <Box className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <Box className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              {favorites.length > 0 ? (
                favorites.map((fav: any) => (
                  <Card key={fav.id} className="bg-white rounded-[2rem] p-6 group hover:shadow-2xl transition-all duration-500 flex flex-col h-full border-none shadow-lg">
                    <Box className="h-48 mb-6 rounded-2xl overflow-hidden relative">
                      <CardMedia
                        component="img"
                        image={fav.course.imageUrl || `https://picsum.photos/seed/fav-${fav.id}/800/600`}
                        alt={fav.course.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <Box className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur rounded-full">
                        <Favorite className="text-primary" fontSize="small" />
                      </Box>
                    </Box>
                    <Chip 
                      label={fav.course.category || 'General'} 
                      size="small" 
                      className="w-fit bg-primary/5 text-primary font-bold uppercase tracking-widest text-[10px] mb-2" 
                    />
                    <Typography variant="h5" className="font-headline font-bold text-on-surface mb-3 leading-tight">
                      {fav.course.title}
                    </Typography>
                    <Typography variant="body2" className="text-on-surface-variant text-sm mb-6 flex-1 line-clamp-2">
                      {fav.course.description}
                    </Typography>
                    <Box className="flex items-center justify-between mt-auto pt-4 border-t border-outline-variant/10">
                      <Typography variant="caption" className="font-medium text-outline">12 Lessons</Typography>
                      <Button 
                        endIcon={<ArrowForward />} 
                        className="text-primary font-bold normal-case"
                        onClick={() => navigate('/dashboard')}
                      >
                        Resume
                      </Button>
                    </Box>
                  </Card>
                ))
              ) : (
                <Box className="col-span-full bg-white border-2 border-dashed border-outline-variant/30 rounded-[2.5rem] p-20 flex flex-col items-center justify-center text-center">
                  <Box className="w-20 h-20 bg-surface-container rounded-full flex items-center justify-center text-primary mb-6">
                    <Favorite className="text-primary" fontSize="large" />
                  </Box>
                  <Typography variant="h5" className="font-bold text-on-surface mb-2">No favorites yet</Typography>
                  <Typography variant="body1" className="text-on-surface-variant max-w-sm mb-8">
                    Heart the courses that inspire you to keep them here for quick access.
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

            {/* Insights Card */}
            {favorites.length > 0 && (
              <Box className="lg:col-span-4">
                <Box className="bg-gradient-to-br from-primary-container/10 to-surface-container-high/40 backdrop-blur-xl rounded-[2rem] p-8 border border-white/20 flex flex-col justify-center relative overflow-hidden h-full shadow-lg">
                  <Box className="absolute -right-12 -top-12 w-48 h-48 bg-primary/10 rounded-full blur-3xl"></Box>
                  <Box className="relative z-10">
                    <Insights className="text-primary mb-6" fontSize="large" />
                    <Typography variant="h5" className="font-headline font-bold text-primary mb-2">Learning Rhythm</Typography>
                    <Typography variant="body2" className="text-sm text-on-surface-variant mb-6 leading-relaxed">
                      Your favorited courses average a 94% retention rate. You are most active between 6:00 AM and 8:00 AM.
                    </Typography>
                    <Box className="space-y-4">
                      <Box className="bg-white/50 p-4 rounded-xl">
                        <Typography variant="caption" className="font-bold uppercase text-outline-variant block mb-1">Top Category</Typography>
                        <Typography variant="h6" className="font-bold text-on-surface">Applied Science</Typography>
                      </Box>
                      <Box className="bg-white/50 p-4 rounded-xl">
                        <Typography variant="caption" className="font-bold uppercase text-outline-variant block mb-1">Time Spent</Typography>
                        <Typography variant="h6" className="font-bold text-on-surface">42.5 Hours</Typography>
                      </Box>
                    </Box>
                  </Box>
                </Box>
              </Box>
            )}
          </Box>
        </Box>
      </main>
    </div>
  );
}
