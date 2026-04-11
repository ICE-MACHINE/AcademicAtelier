import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { courseService } from '../services/api';
import { 
  Box, 
  Typography, 
  TextField, 
  Button, 
  Alert, 
  CircularProgress, 
  MenuItem 
} from '@mui/material';
import { ArrowBack, CloudUpload, Save } from '@mui/icons-material';

export default function CreateCoursePage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    imageUrl: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.description) {
      setError('Title and Description are required');
      return;
    }
    setError('');
    setLoading(true);
    try {
      await courseService.create(formData);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to create course. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-surface">
      <Sidebar />
      <main className="flex-1 flex flex-col min-h-screen">
        <Navbar />
        <Box className="p-8 max-w-5xl mx-auto w-full">
          <Box className="mb-12">
            <Button 
              startIcon={<ArrowBack />} 
              onClick={() => navigate(-1)}
              className="text-primary font-bold mb-4 normal-case hover:bg-primary/5 rounded-full"
            >
              Back to Curriculum
            </Button>
            <Typography variant="h2" className="text-5xl font-extrabold tracking-tighter text-on-surface mb-4">
              Create New Course
            </Typography>
            <Typography variant="body1" className="text-on-surface-variant text-lg max-w-2xl leading-relaxed">
              Design a transformative learning experience. Structure your modules with diverse content types to ensure intellectual flow and student engagement.
            </Typography>
          </Box>

          {error && <Alert severity="error" className="mb-8 rounded-xl">{error}</Alert>}

          <form onSubmit={handleSubmit} className="space-y-12">
            {/* Core Identity */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
              <Box className="md:col-span-1">
                <Typography variant="h6" className="font-bold text-primary mb-2">Core Identity</Typography>
                <Typography variant="body2" className="text-outline leading-relaxed">
                  Establish the foundation of your course with a compelling title and an editorial description.
                </Typography>
              </Box>
              <Box className="md:col-span-2 space-y-6">
                <TextField
                  fullWidth
                  label="Course Title"
                  name="title"
                  variant="filled"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="e.g. The Architecture of Modern Thought"
                  slotProps={{
                    input: { disableUnderline: true, className: "rounded-xl p-2" }
                  } as any}
                />
                <TextField
                  select
                  fullWidth
                  label="Category"
                  name="category"
                  variant="filled"
                  value={formData.category}
                  onChange={handleChange as any}
                  slotProps={{
                    input: { disableUnderline: true, className: "rounded-xl p-2" }
                  } as any}
                >
                  <MenuItem value="Technology">Technology</MenuItem>
                  <MenuItem value="Design">Design</MenuItem>
                  <MenuItem value="Humanities">Humanities</MenuItem>
                  <MenuItem value="Science">Science</MenuItem>
                  <MenuItem value="Business">Business</MenuItem>
                </TextField>
                <TextField
                  fullWidth
                  multiline
                  rows={5}
                  label="Description"
                  name="description"
                  variant="filled"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Describe the journey students will embark upon..."
                  slotProps={{
                    input: { disableUnderline: true, className: "rounded-xl p-2" }
                  } as any}
                />
              </Box>
            </section>

            {/* Visual Assets */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
              <Box className="md:col-span-1">
                <Typography variant="h6" className="font-bold text-primary mb-2">Visual Assets</Typography>
                <Typography variant="body2" className="text-outline leading-relaxed">
                  Add a cover image to make your course stand out in the catalog.
                </Typography>
              </Box>
              <Box className="md:col-span-2">
                <TextField
                  fullWidth
                  label="Cover Image URL"
                  name="imageUrl"
                  variant="filled"
                  value={formData.imageUrl}
                  onChange={handleChange}
                  placeholder="https://example.com/image.jpg"
                  slotProps={{
                    input: { disableUnderline: true, className: "rounded-xl p-2" }
                  } as any}
                />
                <Box className="mt-8 p-12 border-2 border-dashed border-outline-variant/30 rounded-3xl bg-white flex flex-col items-center text-center">
                  {formData.imageUrl ? (
                    <Box className="w-full h-48 rounded-2xl overflow-hidden mb-4">
                      <img src={formData.imageUrl} alt="Preview" className="w-full h-full object-cover" />
                    </Box>
                  ) : (
                    <Box className="w-16 h-16 bg-surface-container rounded-full flex items-center justify-center mb-4">
                      <CloudUpload className="text-primary" fontSize="large" />
                    </Box>
                  )}
                  <Typography variant="h6" className="font-bold text-on-surface">
                    {formData.imageUrl ? 'Image Preview' : 'No image provided'}
                  </Typography>
                  <Typography variant="body2" className="text-outline mt-1">
                    {formData.imageUrl ? 'Your course cover looks great!' : 'Provide a URL above to see a preview'}
                  </Typography>
                </Box>
              </Box>
            </section>

            {/* Actions */}
            <Box className="pt-12 border-t border-outline-variant/10 flex flex-col sm:flex-row justify-between items-center gap-6">
              <Box className="flex items-center gap-4">
                <Button 
                  variant="text" 
                  className="text-outline font-bold px-6 py-3 rounded-full hover:bg-surface-container normal-case"
                  onClick={() => navigate(-1)}
                >
                  Discard Draft
                </Button>
              </Box>
              <Button 
                type="submit"
                variant="contained"
                disabled={loading}
                className="w-full sm:w-auto bg-primary hover:bg-primary-container text-white text-lg font-bold px-12 py-4 rounded-xl shadow-xl normal-case"
                startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <Save />}
              >
                {loading ? 'Saving...' : 'Save Course'}
              </Button>
            </Box>
          </form>
        </Box>
      </main>
    </div>
  );
}
