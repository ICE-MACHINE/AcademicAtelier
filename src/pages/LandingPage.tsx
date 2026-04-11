import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Box, 
  Typography, 
  Button, 
  Container, 
  Avatar, 
  AvatarGroup,
  Card,
  CardContent
} from '@mui/material';
import { 
  ArrowForward, 
  School, 
  Psychology, 
  AutoGraph, 
  VerifiedUser,
  MenuBook,
  Groups,
  WorkspacePremium
} from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext';
import { motion } from 'motion/react';

export default function LandingPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  if (user) {
    navigate('/dashboard');
  }

  return (
    <div className="min-h-screen bg-surface font-body selection:bg-primary selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl border-b border-outline-variant/10 px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg">
            <School />
          </div>
          <Typography variant="h6" className="font-headline font-black tracking-tighter text-primary">
            Academic Atelier
          </Typography>
        </div>
        <div className="hidden md:flex gap-10 items-center">
          {['Curriculum', 'Scholars', 'Philosophy', 'Pricing'].map((item) => (
            <Link key={item} to="#" className="text-on-surface-variant font-bold hover:text-primary transition-colors no-underline text-sm uppercase tracking-widest">
              {item}
            </Link>
          ))}
        </div>
        <div className="flex gap-4">
          <Button 
            variant="text" 
            className="text-primary font-bold normal-case px-6"
            onClick={() => navigate('/login')}
          >
            Sign In
          </Button>
          <Button 
            variant="contained" 
            className="bg-primary text-white font-bold rounded-xl px-8 py-2 normal-case shadow-lg"
            onClick={() => navigate('/register')}
          >
            Join the Sanctuary
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <Box className="pt-40 pb-24 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[600px] bg-primary/5 rounded-full blur-[120px] -z-10"></div>
        <Container maxWidth="lg">
          <Box className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <Box className="inline-flex items-center gap-2 bg-primary/5 px-4 py-2 rounded-full mb-8 border border-primary/10">
                <WorkspacePremium className="text-primary" fontSize="small" />
                <Typography variant="caption" className="font-black text-primary uppercase tracking-widest">
                  The Gold Standard in E-Learning
                </Typography>
              </Box>
              <Typography variant="h1" className="text-7xl font-headline font-extrabold tracking-tighter leading-[1.05] text-on-surface mb-8">
                Where Intellectual <br/>
                <span className="text-primary">Flow</span> Meets Refined <br/>
                Craftsmanship.
              </Typography>
              <Typography variant="body1" className="text-xl text-on-surface-variant leading-relaxed max-w-xl mb-12 font-medium">
                Step into a sanctuary designed for the modern scholar. Academic Atelier transcends traditional learning, offering an architectural approach to knowledge mastery.
              </Typography>
              <Box className="flex flex-col sm:flex-row gap-6">
                <Button 
                  variant="contained" 
                  size="large"
                  className="bg-primary hover:bg-primary-container text-white px-12 py-5 rounded-2xl font-bold text-lg normal-case shadow-2xl"
                  endIcon={<ArrowForward />}
                  onClick={() => navigate('/register')}
                >
                  Begin Your Pursuit
                </Button>
                <Box className="flex items-center gap-4">
                  <AvatarGroup max={4}>
                    <Avatar src="https://i.pravatar.cc/150?u=1" />
                    <Avatar src="https://i.pravatar.cc/150?u=2" />
                    <Avatar src="https://i.pravatar.cc/150?u=3" />
                    <Avatar src="https://i.pravatar.cc/150?u=4" />
                  </AvatarGroup>
                  <Box>
                    <Typography variant="subtitle2" className="font-bold text-on-surface">12k+ Scholars</Typography>
                    <Typography variant="caption" className="text-on-surface-variant">Active this month</Typography>
                  </Box>
                </Box>
              </Box>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative"
            >
              <Box className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] border-8 border-white">
                <img 
                  src="https://picsum.photos/seed/atelier/1200/1500" 
                  alt="Academic Sanctuary" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </Box>
              <Box className="absolute -bottom-10 -left-10 bg-white p-8 rounded-3xl shadow-2xl max-w-[240px] border border-outline-variant/10">
                <Box className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-secondary-container rounded-xl flex items-center justify-center text-primary">
                    <AutoGraph />
                  </div>
                  <Typography variant="subtitle2" className="font-bold">Momentum</Typography>
                </Box>
                <Typography variant="body2" className="text-on-surface-variant leading-relaxed">
                  Scholars on our platform report a 40% increase in deep-work focus.
                </Typography>
              </Box>
            </motion.div>
          </Box>
        </Container>
      </Box>

      {/* Features Section */}
      <Box className="py-32 bg-white">
        <Container maxWidth="lg">
          <Box className="text-center mb-20">
            <Typography variant="overline" className="text-primary font-black tracking-[0.3em] uppercase mb-4 block">
              The Atelier Experience
            </Typography>
            <Typography variant="h2" className="text-5xl font-headline font-extrabold tracking-tight text-on-surface">
              Designed for Deep Intellectual Growth
            </Typography>
          </Box>

          <Box className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { icon: <Psychology fontSize="large" />, title: "Cognitive Flow", desc: "Our interface is optimized to reduce cognitive load, allowing you to enter a state of deep focus." },
              { icon: <MenuBook fontSize="large" />, title: "Curated Curriculum", desc: "Every module is hand-selected and structured by leading practitioners in their respective fields." },
              { icon: <Groups fontSize="large" />, title: "Scholarly Community", desc: "Connect with a global network of researchers and thinkers in a high-signal environment." }
            ].map((feature, i) => (
              <Card key={i} className="p-10 rounded-[2.5rem] bg-surface-container-low border-none shadow-none hover:shadow-xl transition-all duration-500 group">
                <CardContent className="p-0">
                  <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-primary mb-8 shadow-sm group-hover:bg-primary group-hover:text-white transition-colors">
                    {feature.icon}
                  </div>
                  <Typography variant="h5" className="font-bold mb-4 text-on-surface">{feature.title}</Typography>
                  <Typography variant="body1" className="text-on-surface-variant leading-relaxed">
                    {feature.desc}
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </Box>
        </Container>
      </Box>

      {/* Social Proof / Stats */}
      <Box className="py-24 bg-primary text-white overflow-hidden relative">
        <Box className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
        </Box>
        <Container maxWidth="lg" className="relative z-10">
          <Box className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {[
              { label: "Active Scholars", value: "12,000+" },
              { label: "Mastery Modules", value: "450+" },
              { label: "Expert Mentors", value: "85+" },
              { label: "Success Rate", value: "94%" }
            ].map((stat, i) => (
              <Box key={i}>
                <Typography variant="h3" className="font-black mb-2">{stat.value}</Typography>
                <Typography variant="overline" className="opacity-70 font-bold tracking-widest">{stat.label}</Typography>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* CTA Section */}
      <Box className="py-32">
        <Container maxWidth="md">
          <Box className="bg-surface-container-high p-16 rounded-[3rem] text-center shadow-2xl border border-outline-variant/10 relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
            <Typography variant="h3" className="font-headline font-extrabold tracking-tight text-on-surface mb-6">
              Ready to redefine your <br/>intellectual boundaries?
            </Typography>
            <Typography variant="body1" className="text-on-surface-variant text-lg mb-10 max-w-lg mx-auto leading-relaxed">
              Join Academic Atelier today and gain access to a world-class curriculum designed for the modern mind.
            </Typography>
            <Box className="flex flex-col sm:flex-row justify-center gap-4">
              <Button 
                variant="contained" 
                size="large"
                className="bg-primary text-white px-10 py-4 rounded-xl font-bold normal-case shadow-lg"
                onClick={() => navigate('/register')}
              >
                Get Started Now
              </Button>
              <Button 
                variant="outlined" 
                size="large"
                className="border-primary text-primary px-10 py-4 rounded-xl font-bold normal-case"
              >
                View Curriculum
              </Button>
            </Box>
            <Box className="mt-12 flex items-center justify-center gap-2 text-on-surface-variant">
              <VerifiedUser fontSize="small" className="text-primary" />
              <Typography variant="caption" className="font-bold">30-Day Intellectual Satisfaction Guarantee</Typography>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Footer */}
      <footer className="py-16 border-t border-outline-variant/10 bg-white">
        <Container maxWidth="lg">
          <Box className="flex flex-col md:flex-row justify-between items-center gap-8">
            <Box className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white">
                <School fontSize="small" />
              </div>
              <Typography variant="h6" className="font-headline font-black tracking-tighter text-primary">
                Academic Atelier
              </Typography>
            </Box>
            <Box className="flex gap-10">
              {['Privacy', 'Terms', 'Contact', 'Press'].map((item) => (
                <Link key={item} to="#" className="text-on-surface-variant hover:text-primary transition-colors no-underline text-sm font-bold uppercase tracking-widest">
                  {item}
                </Link>
              ))}
            </Box>
            <Typography variant="caption" className="text-outline font-medium">
              © 2024 Academic Atelier. All rights reserved.
            </Typography>
          </Box>
        </Container>
      </footer>
    </div>
  );
}
