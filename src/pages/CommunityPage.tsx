import React from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { Icons } from '../components/Icons';
import { Box, Typography, Card, Button, Avatar, Chip, TextField, IconButton } from '@mui/material';
import { ArrowForward, Comment, Visibility, VideoCall, Description, Language } from '@mui/icons-material';

export default function CommunityPage() {
  const discussions = [
    { author: "Dr. Helena Vance", role: "Instructor", title: "The impact of generative AI on creative writing", replies: 42, views: "1.2k", time: "2h ago", avatar: "https://i.pravatar.cc/150?u=1" },
    { author: "Elias Thorne", role: "Scholar", title: "Seeking study group for Advanced Neural Networks", replies: 15, views: "450", time: "5h ago", avatar: "https://i.pravatar.cc/150?u=4" },
    { author: "Sonia Chen", role: "Instructor", title: "Visualizing Complexity: New workshop announced", replies: 8, views: "890", time: "1d ago", avatar: "https://i.pravatar.cc/150?u=2" },
  ];

  return (
    <div className="flex min-h-screen bg-surface">
      <Sidebar />
      <main className="flex-1 flex flex-col min-h-screen">
        <Navbar />
        <Box className="px-8 py-12 max-w-7xl mx-auto w-full">
          <Box className="mb-12">
            <Typography variant="h2" className="text-[3.5rem] font-headline font-extrabold text-primary leading-none tracking-tighter mb-4">
              The Community Hub
            </Typography>
            <Typography variant="body1" className="text-on-surface-variant max-w-xl text-lg font-body leading-relaxed">
              Connect with fellow scholars and instructors. Share insights, ask questions, and foster intellectual growth together.
            </Typography>
          </Box>

          <Box className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Main Feed */}
            <Box className="lg:col-span-8 space-y-6">
              <Card className="p-6 rounded-3xl shadow-sm border border-outline-variant/10 bg-white">
                <Box className="flex items-center gap-4 mb-6">
                  <Avatar src="https://i.pravatar.cc/150?u=me" />
                  <TextField 
                    fullWidth 
                    placeholder="What's on your mind, Professor?" 
                    variant="filled"
                    slotProps={{
                      input: { disableUnderline: true, className: "rounded-full" }
                    } as any}
                  />
                </Box>
                <Box className="flex gap-4 border-t border-outline-variant/10 pt-4">
                  <Button startIcon={<VideoCall />} className="text-on-surface-variant normal-case font-bold">Video</Button>
                  <Button startIcon={<Description />} className="text-on-surface-variant normal-case font-bold">Document</Button>
                  <Button startIcon={<Language />} className="text-on-surface-variant normal-case font-bold">Link</Button>
                </Box>
              </Card>

              <Box className="space-y-4">
                {discussions.map((post, i) => (
                  <Card key={i} className="p-8 rounded-3xl shadow-sm border border-outline-variant/10 hover:shadow-md transition-all group cursor-pointer bg-white">
                    <Box className="flex justify-between items-start mb-6">
                      <Box className="flex items-center gap-4">
                        <Avatar src={post.avatar} className="w-12 h-12" />
                        <Box>
                          <Typography variant="subtitle1" className="font-bold text-on-surface">{post.author}</Typography>
                          <Typography variant="caption" className="font-bold text-primary uppercase tracking-widest">{post.role}</Typography>
                        </Box>
                      </Box>
                      <Typography variant="caption" className="text-outline font-medium">{post.time}</Typography>
                    </Box>
                    <Typography variant="h5" className="font-bold text-on-surface mb-4 group-hover:text-primary transition-colors leading-tight">
                      {post.title}
                    </Typography>
                    <Box className="flex items-center gap-6 pt-6 border-t border-outline-variant/10">
                      <Box className="flex items-center gap-2 text-on-surface-variant">
                        <Comment fontSize="small" />
                        <Typography variant="caption" className="font-bold">{post.replies} Replies</Typography>
                      </Box>
                      <Box className="flex items-center gap-2 text-on-surface-variant">
                        <Visibility fontSize="small" />
                        <Typography variant="caption" className="font-bold">{post.views} Views</Typography>
                      </Box>
                      <Button endIcon={<ArrowForward />} className="ml-auto text-primary font-bold normal-case">
                        Join Discussion
                      </Button>
                    </Box>
                  </Card>
                ))}
              </Box>
            </Box>

            {/* Sidebar Info */}
            <Box className="lg:col-span-4 space-y-8">
              <Box className="bg-primary p-8 rounded-3xl shadow-lg relative overflow-hidden text-white">
                <Box className="relative z-10">
                  <Typography variant="h5" className="font-bold mb-4">Community Guidelines</Typography>
                  <Typography variant="body2" className="opacity-90 leading-relaxed mb-6">
                    Our sanctuary thrives on mutual respect and intellectual rigor. Please ensure your contributions are constructive and well-researched.
                  </Typography>
                  <Button variant="contained" className="bg-white text-primary hover:bg-white/90 font-bold rounded-xl normal-case">
                    Read Rules
                  </Button>
                </Box>
                <Box className="absolute -right-8 -bottom-8 w-40 h-40 bg-white/10 rounded-full blur-2xl"></Box>
              </Box>

              <Box className="bg-surface-container-low p-8 rounded-3xl">
                <Typography variant="caption" className="font-bold uppercase tracking-widest text-primary mb-6 block">Trending Topics</Typography>
                <Box className="space-y-4">
                  {[
                    { tag: "#NeuralEthics", count: "1.2k posts" },
                    { tag: "#SustainableDesign", count: "850 posts" },
                    { tag: "#ModernStoicism", count: "420 posts" },
                  ].map((topic, i) => (
                    <Box key={i} className="flex justify-between items-center group cursor-pointer">
                      <Typography variant="body2" className="font-bold text-on-surface group-hover:text-primary transition-colors">{topic.tag}</Typography>
                      <Typography variant="caption" className="text-outline">{topic.count}</Typography>
                    </Box>
                  ))}
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
      </main>
    </div>
  );
}
