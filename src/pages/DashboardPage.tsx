import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { Icons } from '../components/Icons';
import { useAuth } from '../contexts/AuthContext';
import { courseService } from '../services/api';
import { 
  Box, 
  Typography, 
  Card, 
  CardContent, 
  CardMedia, 
  Button, 
  IconButton,
  LinearProgress,
  Skeleton
} from '@mui/material';
import { 
  AreaChart,
  Area,
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer
} from 'recharts';

const data = [
  { name: 'Mon', progress: 40 },
  { name: 'Tue', progress: 30 },
  { name: 'Wed', progress: 65 },
  { name: 'Thu', progress: 45 },
  { name: 'Fri', progress: 90 },
  { name: 'Sat', progress: 70 },
  { name: 'Sun', progress: 85 },
];

export default function DashboardPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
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
    fetchCourses();
  }, []);

  const myCourses = user?.role === 'teacher' 
    ? courses.filter(c => c.teacher?.id === user.id)
    : courses.filter(c => user?.enrollments?.some((e: any) => e.course.id === c.id));

  return (
    <div className="flex min-h-screen bg-surface">
      <Sidebar />
      <main className="flex-1 flex flex-col min-h-screen">
        <Navbar />
        <Box className="p-8 space-y-12 max-w-7xl mx-auto w-full">
          {/* Hero Stats */}
          <Box className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <Box className="md:col-span-8 bg-gradient-to-r from-primary to-primary-container p-10 rounded-[2.5rem] text-white flex flex-col justify-between relative overflow-hidden min-h-[280px] shadow-2xl">
              <Box className="relative z-10">
                <Typography variant="h3" className="font-headline font-extrabold tracking-tight mb-2">
                  Welcome back, {user?.firstName}
                </Typography>
                <Typography variant="body1" className="text-white/80 font-medium max-w-md mb-8">
                  {user?.role === 'teacher' 
                    ? "Your students are making great progress. Ready to share more wisdom today?"
                    : "You've completed 75% of your weekly goals. The sanctuary awaits your focus."}
                </Typography>
                <Box className="flex gap-4">
                  <Button variant="contained" className="bg-white text-primary hover:bg-white/90 rounded-xl font-bold px-8 py-3 normal-case">
                    View Analytics
                  </Button>
                  <Button variant="outlined" className="border-white/30 text-white hover:bg-white/10 rounded-xl font-bold px-8 py-3 normal-case">
                    Manage Schedule
                  </Button>
                </Box>
              </Box>
              <Box className="absolute -right-20 -bottom-20 w-80 h-80 bg-white/10 rounded-full blur-3xl"></Box>
            </Box>
            <Box className="md:col-span-4 bg-white p-10 rounded-[2.5rem] flex flex-col justify-between h-full shadow-lg border border-outline-variant/10">
              <Box>
                <Typography variant="overline" className="text-on-surface-variant font-bold tracking-widest">
                  {user?.role === 'teacher' ? 'Total Students' : 'Completed Modules'}
                </Typography>
                <Typography variant="h2" className="font-black text-primary mt-2">
                  {user?.role === 'teacher' ? '1,284' : '42'}
                </Typography>
              </Box>
              <Box className="mt-8">
                <Typography variant="body2" className="text-on-surface-variant mb-4">Activity this week</Typography>
                <Box className="h-24 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                      <defs>
                        <linearGradient id="colorProgress" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#003d9b" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#003d9b" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <Area type="monotone" dataKey="progress" stroke="#003d9b" fillOpacity={1} fill="url(#colorProgress)" strokeWidth={3} />
                    </AreaChart>
                  </ResponsiveContainer>
                </Box>
              </Box>
            </Box>
          </Box>

          {/* My Courses */}
          <Box className="space-y-8">
            <Box className="flex justify-between items-end">
              <Box>
                <Typography variant="h4" className="font-extrabold tracking-tight text-on-surface">
                  {user?.role === 'teacher' ? 'My Curriculum' : 'My Learning Path'}
                </Typography>
                <Typography variant="body1" className="text-on-surface-variant font-medium">
                  {user?.role === 'teacher' ? 'Curating knowledge for the modern mind.' : 'Your active intellectual pursuits.'}
                </Typography>
              </Box>
              <Button 
                endIcon={<Icons.ArrowRight />} 
                className="text-primary font-bold hover:bg-primary/5 rounded-full px-6 py-2"
              >
                View All
              </Button>
            </Box>

            <Box className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {loading ? (
                [1, 2, 3].map(i => (
                  <Skeleton key={i} variant="rectangular" height={400} className="rounded-[2rem]" />
                ))
              ) : myCourses.length > 0 ? (
                myCourses.map((course) => (
                  <Card key={course.id} className="group bg-white rounded-[2rem] overflow-hidden flex flex-col h-full transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 border-none shadow-lg">
                    <Box className="h-52 relative overflow-hidden">
                      <CardMedia
                        component="img"
                        image={course.imageUrl || `https://picsum.photos/seed/${course.id}/800/600`}
                        alt={course.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <Box className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-primary shadow-sm">
                        {course.category || 'General'}
                      </Box>
                    </Box>
                    <CardContent className="p-8 flex-grow flex flex-col">
                      <Box className="mb-6">
                        <Typography variant="h5" className="font-extrabold text-on-surface leading-tight mb-2">
                          {course.title}
                        </Typography>
                        <Box className="flex items-center gap-2 text-sm text-on-surface-variant">
                          <Icons.User size={14} />
                          <span>{course.teacher?.firstName} {course.teacher?.lastName}</span>
                        </Box>
                      </Box>
                      
                      {user?.role === 'student' && (
                        <Box className="mb-6">
                          <Box className="flex justify-between items-center mb-2">
                            <Typography variant="caption" className="font-bold text-outline">Progress</Typography>
                            <Typography variant="caption" className="font-bold text-primary">65%</Typography>
                          </Box>
                          <LinearProgress variant="determinate" value={65} className="h-1.5 rounded-full bg-surface-container-high" />
                        </Box>
                      )}

                      <Box className="mt-auto flex items-center justify-between pt-6 border-t border-outline-variant/10">
                        {user?.role === 'teacher' ? (
                          <>
                            <Box className="flex gap-2">
                              <IconButton className="bg-surface-container text-primary hover:bg-primary hover:text-white transition-all rounded-xl">
                                <Icons.Edit size={18} />
                              </IconButton>
                              <IconButton className="bg-surface-container text-error hover:bg-error/10 transition-all rounded-xl">
                                <Icons.Delete size={18} />
                              </IconButton>
                            </Box>
                            <Button variant="contained" className="bg-primary text-white px-6 py-2 rounded-xl font-bold normal-case">
                              Update
                            </Button>
                          </>
                        ) : (
                          <Button 
                            fullWidth 
                            variant="contained" 
                            className="bg-primary text-white py-3 rounded-xl font-bold normal-case"
                            onClick={() => navigate('/discover')}
                          >
                            Continue Learning
                          </Button>
                        )}
                      </Box>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <Box className="col-span-full bg-white border-2 border-dashed border-outline-variant/30 rounded-[2.5rem] p-20 flex flex-col items-center justify-center text-center">
                  <Box className="w-20 h-20 bg-surface-container rounded-full flex items-center justify-center text-primary mb-6">
                    <Icons.Enrolled size={40} />
                  </Box>
                  <Typography variant="h5" className="font-bold text-on-surface mb-2">No courses found</Typography>
                  <Typography variant="body1" className="text-on-surface-variant max-w-sm mb-8">
                    {user?.role === 'teacher' 
                      ? "You haven't created any courses yet. Start your teaching journey today."
                      : "You haven't enrolled in any courses yet. Explore our catalog to find your next pursuit."}
                  </Typography>
                  <Button 
                    variant="contained" 
                    className="bg-primary text-white px-10 py-4 rounded-xl font-bold normal-case"
                    onClick={() => navigate(user?.role === 'teacher' ? '/create-course' : '/discover')}
                  >
                    {user?.role === 'teacher' ? 'Create Your First Course' : 'Discover Courses'}
                  </Button>
                </Box>
              )}
            </Box>
          </Box>

          {/* Learning Momentum Chart */}
          <Box className="bg-white p-10 rounded-[3rem] shadow-lg border border-outline-variant/10">
            <Box className="flex items-center justify-between mb-10">
              <Box>
                <Typography variant="h5" className="font-extrabold text-on-surface">Learning Momentum</Typography>
                <Typography variant="body2" className="text-on-surface-variant">Your intellectual activity over the past 7 days.</Typography>
              </Box>
              <Box className="flex items-center gap-2 bg-primary/5 px-4 py-2 rounded-full">
                <Box className="w-2 h-2 rounded-full bg-primary"></Box>
                <Typography variant="caption" className="font-bold text-primary tracking-widest uppercase">Live Insights</Typography>
              </Box>
            </Box>
            <Box className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#737685', fontSize: 12, fontWeight: 600 }}
                    dy={10}
                  />
                  <YAxis hide />
                  <Tooltip 
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
                    cursor={{ stroke: '#003d9b', strokeWidth: 2, strokeDasharray: '5 5' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="progress" 
                    stroke="#003d9b" 
                    strokeWidth={4} 
                    dot={{ r: 6, fill: '#003d9b', strokeWidth: 3, stroke: '#fff' }}
                    activeDot={{ r: 8, strokeWidth: 0 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </Box>
          </Box>
        </Box>
      </main>
    </div>
  );
}
