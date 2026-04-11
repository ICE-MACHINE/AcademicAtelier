import React from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { Icons } from '../components/Icons';
import { Box, Typography, Card, Button, LinearProgress, Chip, IconButton } from '@mui/material';
import { Visibility, History, Delete, CloudUpload } from '@mui/icons-material';

export default function LibraryPage() {
  const resources = [
    { title: "The Ethics of Artificial Intelligence", type: "E-Book", date: "2024-03-12", size: "4.2 MB", icon: Icons.Reports },
    { title: "Neural Networks: A Visual Introduction", type: "PDF", date: "2024-02-28", size: "12.8 MB", icon: Icons.Visibility },
    { title: "Sustainable Urbanism Case Studies", type: "Archive", date: "2024-01-15", size: "85.0 MB", icon: Icons.Enrolled },
    { title: "Modern Philosophy Lecture Series", type: "Audio", date: "2023-12-10", size: "120 MB", icon: Icons.Audio },
  ];

  return (
    <div className="flex min-h-screen bg-surface">
      <Sidebar />
      <main className="flex-1 flex flex-col min-h-screen">
        <Navbar />
        <Box className="px-8 py-12 max-w-7xl mx-auto w-full">
          <Box className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
            <Box>
              <Typography variant="h2" className="text-[3.5rem] font-headline font-extrabold text-primary leading-none tracking-tighter mb-4">
                The Library
              </Typography>
              <Typography variant="body1" className="text-on-surface-variant max-w-xl text-lg font-body leading-relaxed">
                Your curated repository of intellectual assets. Access your saved books, research papers, and multimedia resources.
              </Typography>
            </Box>
            <Button 
              variant="contained" 
              startIcon={<CloudUpload />}
              className="bg-primary text-white px-8 py-4 rounded-xl font-bold shadow-lg normal-case"
            >
              Upload Resource
            </Button>
          </Box>

          <Box className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Categories Sidebar */}
            <Box className="lg:col-span-3 space-y-6">
              <Box className="bg-white p-6 rounded-2xl shadow-sm border border-outline-variant/10">
                <Typography variant="caption" className="font-bold uppercase tracking-widest text-primary mb-6 block">Collections</Typography>
                <nav className="space-y-2">
                  {['All Resources', 'Research Papers', 'E-Books', 'Audio Lectures', 'Video Archives'].map((cat, i) => (
                    <Button 
                      key={i} 
                      fullWidth 
                      className={`justify-start px-4 py-3 rounded-xl text-sm font-medium normal-case ${i === 0 ? 'bg-primary text-white' : 'text-on-surface-variant hover:bg-surface-container-high'}`}
                    >
                      {cat}
                    </Button>
                  ))}
                </nav>
              </Box>
              <Box className="bg-tertiary-container/10 p-6 rounded-2xl border border-tertiary/10">
                <Typography variant="caption" className="font-bold text-tertiary mb-2 block">Storage Status</Typography>
                <LinearProgress variant="determinate" value={65} className="h-2 rounded-full bg-white/30 mb-2" />
                <Typography variant="caption" className="text-on-surface-variant">3.2 GB of 5 GB used</Typography>
              </Box>
            </Box>

            {/* Resources List */}
            <Box className="lg:col-span-9 space-y-4">
              <Box className="flex items-center justify-between mb-4 px-4">
                <Typography variant="body2" className="font-bold text-on-surface-variant">4 Resources found</Typography>
              </Box>
              
              {resources.map((res, i) => (
                <Card key={i} className="bg-white p-6 rounded-2xl flex items-center justify-between group hover:shadow-xl transition-all border border-outline-variant/10 shadow-sm">
                  <Box className="flex items-center gap-6">
                    <Box className="w-14 h-14 bg-surface-container rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                      <res.icon size={28} />
                    </Box>
                    <Box>
                      <Typography variant="h6" className="font-bold text-on-surface group-hover:text-primary transition-colors">{res.title}</Typography>
                      <Box className="flex items-center gap-4 mt-1">
                        <Chip label={res.type} size="small" className="text-[10px] font-bold" />
                        <Typography variant="caption" className="text-outline">• {res.date}</Typography>
                        <Typography variant="caption" className="text-outline">• {res.size}</Typography>
                      </Box>
                    </Box>
                  </Box>
                  <Box className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <IconButton size="small" className="text-outline hover:text-primary"><Visibility fontSize="small" /></IconButton>
                    <IconButton size="small" className="text-outline hover:text-primary"><History fontSize="small" /></IconButton>
                    <IconButton size="small" className="text-outline hover:text-error"><Delete fontSize="small" /></IconButton>
                  </Box>
                </Card>
              ))}
            </Box>
          </Box>
        </Box>
      </main>
    </div>
  );
}
