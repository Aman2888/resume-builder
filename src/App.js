import { useState, useEffect } from 'react';
import { IconButton, Container, Grid, Paper, Button, Box, Stack, Typography, List, ListItem, ListItemText, Modal, TextField, Select, MenuItem, FormControl, InputLabel } from '@mui/material';
import { v4 as uuidv4 } from 'uuid';
import { Delete } from "@mui/icons-material";
import ResumeForm from './components/Form';
import ResumePreview from './components/Preview';
import ThemeSelector from './components/ThemeSelector';
import html2pdf from 'html2pdf.js';

const initialData = (theme = 'modern') => ({
  personal: { name: "", title: "", email: "", phone: "", location: "", summary: "" },
  experience: [],
  education: [],
  skills: [],
  customStyles: {
    modern: {},
    classic: {},
    creative: {},
  }
});

// Lazy initial resume generator
const getInitialResume = (theme = 'modern') => ({
  id: uuidv4(),
  data: initialData(theme),
  currentTheme: theme
});

function App() {
  const [resumes, setResumes] = useState(() => {
    const saved = localStorage.getItem('resumes');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return parsed.map(r => ({
          ...r,
          id: r.id || uuidv4(),
          currentTheme: r.currentTheme || 'modern',
          data: {
            ...r.data,
            customStyles: {
              modern: { ...(r.data.customStyles?.modern || {}) },
              classic: { ...(r.data.customStyles?.classic || {}) },
              creative: { ...(r.data.customStyles?.creative || {}) },
            }
          }
        }));
      } catch (e) {
        console.error("Failed to parse saved resumes", e);
      }
    }
    return [getInitialResume()];
  });

  const [currentResumeId, setCurrentResumeId] = useState(null);
  const [selectedTheme, setSelectedTheme] = useState('modern');
  const [editingKey, setEditingKey] = useState(null);
  const [editForm, setEditForm] = useState({});

  // Set initial currentResumeId after resumes load
  useEffect(() => {
    if (resumes.length > 0 && !currentResumeId) {
      setCurrentResumeId(resumes[0].id);
    }
  }, [resumes, currentResumeId]);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('resumes', JSON.stringify(resumes));
  }, [resumes]);

  const currentResume = resumes.find(r => r.id === currentResumeId) || resumes[0];
  const formData = currentResume.data;

  // Sync selectedTheme with current resume
  useEffect(() => {
    if (currentResume?.currentTheme) {
      setSelectedTheme(currentResume.currentTheme);
    }
  }, [currentResumeId, currentResume]);

  const handleFormSubmit = (data) => {
    setResumes(prev => prev.map(r =>
      r.id === currentResumeId
        ? {
          ...r,
          data: {
            ...data,
            customStyles: {
              ...data.customStyles,
              [currentResume.currentTheme]: r.data.customStyles[currentResume.currentTheme] || {}
            }
          }
        }
        : r
    ));
  };

  const createNewResume = () => {
    const newResume = getInitialResume(selectedTheme);
    setResumes(prev => [...prev, newResume]);
    setCurrentResumeId(newResume.id);
  };

  const downloadPDF = () => {
    const element = document.getElementById('resume-preview');
    if (!element) return;
    html2pdf()
      .set({
        margin: [
          0.5, 0, 1.13, 0
        ],
        filename: `${formData.personal?.name || 'Resume'}.pdf`,
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
      })
      .from(element)
      .save();
  };

  const deleteResume = (id) => {
    if (resumes.length === 1) {
      alert("Cannot delete the last resume!");
      return;
    }
    const filtered = resumes.filter(r => r.id !== id);
    setResumes(filtered);
    if (currentResumeId === id) {
      setCurrentResumeId(filtered[0].id);
    }
  };

  const handleEditClick = (key) => {
    setEditingKey(key);
    setEditForm(formData.customStyles[currentResume.currentTheme]?.[key] || {});
  };

  const handleStyleChange = (field, value) => {
    setEditForm(prev => {
      const newForm = { ...prev };

      if (field === 'hoverColor') {
        newForm['&:hover'] = { ...(newForm['&:hover'] || {}), color: value || undefined };
      } else if (field === 'hoverBgColor') {
        newForm['&:hover'] = { ...(newForm['&:hover'] || {}), backgroundColor: value || undefined };
      } else if (field === 'hoverBorderColor') {
        newForm['&:hover'] = { ...(newForm['&:hover'] || {}), borderColor: value || undefined };
      } else if (field === 'borderRadius') {
        newForm.borderRadius = value || undefined;
      } else if (field === 'borderColor') {
        newForm.borderColor = value || undefined;
        if (value) newForm.border = `1px solid ${value}`;
        else delete newForm.border;
      } else if (field === 'oval') {
        newForm.oval = value;
      } else if (field === 'listStyleType') {
        newForm.listStyleType = value || undefined;
      } else {
        newForm[field] = value || undefined;
      }

      Object.keys(newForm).forEach(k => {
        if (
          newForm[k] === '' ||
          newForm[k] === undefined ||
          (typeof newForm[k] === 'object' && Object.keys(newForm[k]).length === 0)
        ) {
          delete newForm[k];
        }
      });

      return newForm;
    });
  };

  const saveStyles = () => {
    setResumes(prev => prev.map(r =>
      r.id === currentResumeId
        ? {
          ...r,
          data: {
            ...r.data,
            customStyles: {
              ...r.data.customStyles,
              [currentResume.currentTheme]: {
                ...(r.data.customStyles[currentResume.currentTheme] || {}),
                [editingKey]: editForm
              }
            }
          }
        }
        : r
    ));
    setEditingKey(null);
  };

  const handleThemeChange = (newTheme) => {
    setSelectedTheme(newTheme);
    setResumes(prev => prev.map(r =>
      r.id === currentResumeId
        ? { ...r, currentTheme: newTheme }
        : r
    ));
  };

  return (
    <>
      {/* Top Bar */}
      <Container maxWidth="lg" sx={{ py: 2 }}>
        <Paper elevation={2} sx={{ p: 2, borderRadius: 2 }}>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems="center" justifyContent="space-between">
            <Box sx={{ minWidth: 200 }}>
              <ThemeSelector selectedTheme={selectedTheme} setSelectedTheme={handleThemeChange} />
            </Box>
            <Button variant="outlined" onClick={createNewResume} sx={{ minWidth: 160 }}>
              New Resume
            </Button>
            <Button variant="contained" color="success" onClick={downloadPDF} sx={{ minWidth: 160 }}>
              Download as PDF
            </Button>
          </Stack>
        </Paper>
      </Container>

      {/* Sidebar */}
      <Grid
        container
        spacing={2}
        sx={{
          height: 'calc(100vh - 140px)',
          mt: 2
        }}
      >
        {/* Sidebar - My Resumes */}
        <Grid
          item
          xs={12}
          md={3}
          sx={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column'
          }}
        >
          <Paper
            elevation={3}
            sx={{
              p: 2,
              borderRadius: 2,
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
              cursor: 'default',
            }}
          >
            <Typography variant="h6" gutterBottom color="primary" fontWeight={600}>
              My Resumes
            </Typography>
            <Box sx={{
              flexGrow: 1,
              overflow: 'auto',
              mt: 1,
              '&::-webkit-scrollbar': { display: 'none' },
              scrollbarWidth: 'none',         
              '-ms-overflow-style': 'none',    
            }}>
              <List dense>
                {resumes.map((resume) => (
                  <ListItem
                    key={resume.id}
                    secondaryAction={
                      <IconButton
                        edge="end"
                        color="error"
                        onClick={(e) => { e.stopPropagation(); deleteResume(resume.id); }}
                        size="small"
                      >
                        <Delete fontSize="small" />
                      </IconButton>
                    }
                    selected={resume.id === currentResumeId}
                    onClick={() => setCurrentResumeId(resume.id)}
                    sx={{ borderRadius: 1, mb: 0.5, pr: 6 }}
                  >
                    <ListItemText
                      primary={resume.data.personal.name || 'Untitled Resume'}
                      primaryTypographyProps={{ noWrap: true, fontSize: '0.9rem' }}
                    />
                  </ListItem>
                ))}
              </List>
            </Box>
          </Paper>
        </Grid>

        {/* Edit Resume Form */}
        <Grid
          item
          xs={12}
          md={5}
          sx={{ height: '100%' }}
        >
          <Paper
            elevation={3}
            sx={{
              p: 3,
              borderRadius: 2,
              height: '100%',
              width: '640px',
              overflow: 'auto',
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            <Typography variant="h6" gutterBottom color="primary" fontWeight={600}>
              Edit Resume
            </Typography>
            <Box sx={{
              flexGrow: 1,
              overflow: 'auto',
              '&::-webkit-scrollbar': { display: 'none' },
              scrollbarWidth: 'none',
              '-ms-overflow-style': 'none'
            }}>
              <ResumeForm key={currentResumeId} onSubmit={handleFormSubmit} initialData={formData} />
            </Box>
          </Paper>
        </Grid>

        {/* Preview */}
        <Grid
          item
          xs={12}
          md={4}
          sx={{ height: '100%' }}
        >
          <Paper
            elevation={3}
            sx={{
              p: 1,
              borderRadius: 2,
              height: '100%',
              width: '630px',
              overflow: 'auto',
              // backgroundColor: '#fafafa',
              '&::-webkit-scrollbar': { display: 'none' },
              scrollbarWidth: 'none',
              '-ms-overflow-style': 'none'
            }}
          >
            <ResumePreview
              data={formData}
              themeKey={currentResume.currentTheme}
              customStyles={formData.customStyles[currentResume.currentTheme] || {}}
              handleEditClick={handleEditClick}
            />
          </Paper>
        </Grid>
      </Grid>

      {/* Style Editor Modal */}
      <Modal open={!!editingKey} onClose={() => setEditingKey(null)}>
        <Box sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: { xs: '90%', sm: 500 },
          maxHeight: '90vh',
          bgcolor: 'background.paper',
          borderRadius: 2,
          boxShadow: 24,
          p: 4,
          overflow: 'auto'
        }}>
          <Typography variant="h6" gutterBottom>
            Edit Styles for: <strong>{editingKey}</strong>
          </Typography>

          <Stack spacing={2.5} mt={2}>
            <TextField label="Font Size (e.g., 1.2rem)" value={editForm.fontSize || ''} onChange={(e) => handleStyleChange('fontSize', e.target.value)} fullWidth size="small" />
            <TextField label="Text Color (e.g., #1976d2)" value={editForm.color || ''} onChange={(e) => handleStyleChange('color', e.target.value)} fullWidth size="small" />
            <TextField label="Hover Text Color" value={editForm['&:hover']?.color || ''} onChange={(e) => handleStyleChange('hoverColor', e.target.value)} fullWidth size="small" helperText="Text color when mouse hovers" />
            <TextField label="Hover Background Color" value={editForm['&:hover']?.backgroundColor || ''} onChange={(e) => handleStyleChange('hoverBgColor', e.target.value)} fullWidth size="small" helperText="Background color on hover" />
            <TextField label="Border Radius (e.g., 8px or 9999px for pill)" value={editForm.borderRadius || ''} onChange={(e) => handleStyleChange('borderRadius', e.target.value)} fullWidth size="small" />
            <TextField label="Border Color" value={editForm.borderColor || ''} onChange={(e) => handleStyleChange('borderColor', e.target.value)} fullWidth size="small" />
            <TextField label="Hover Border Color" value={editForm['&:hover']?.borderColor || ''} onChange={(e) => handleStyleChange('hoverBorderColor', e.target.value)} fullWidth size="small" />

            <FormControl fullWidth size="small">
              <InputLabel>Oval / Pill Shape</InputLabel>
              <Select value={editForm.oval === true ? 'yes' : 'no'} label="Oval / Pill Shape" onChange={(e) => handleStyleChange('oval', e.target.value === 'yes')}>
                <MenuItem value="no">Off</MenuItem>
                <MenuItem value="yes">On</MenuItem>
              </Select>
            </FormControl>

            <TextField label="Font Family" value={editForm.fontFamily || ''} onChange={(e) => handleStyleChange('fontFamily', e.target.value)} fullWidth size="small" />
            <TextField label="Background Color" value={editForm.backgroundColor || ''} onChange={(e) => handleStyleChange('backgroundColor', e.target.value)} fullWidth size="small" />
            <FormControl fullWidth size="small">
              <InputLabel>Text Align</InputLabel>
              <Select value={editForm.textAlign || ''} onChange={(e) => handleStyleChange('textAlign', e.target.value)}>
                <MenuItem value="">Default</MenuItem>
                <MenuItem value="left">Left</MenuItem>
                <MenuItem value="center">Center</MenuItem>
                <MenuItem value="right">Right</MenuItem>
                <MenuItem value="justify">Justify</MenuItem>
              </Select>
            </FormControl>

            <FormControl fullWidth size="small">
              <InputLabel>Font Weight</InputLabel>
              <Select value={editForm.fontWeight || ''} onChange={(e) => handleStyleChange('fontWeight', e.target.value)}>
                <MenuItem value="">Normal</MenuItem>
                <MenuItem value="bold">Bold</MenuItem>
                <MenuItem value="500">Medium</MenuItem>
                <MenuItem value="600">Semi Bold</MenuItem>
                <MenuItem value="700">Bold</MenuItem>
                <MenuItem value="800">Extra Bold</MenuItem>
              </Select>
            </FormControl>

            <FormControl fullWidth size="small">
              <InputLabel>Font Style</InputLabel>
              <Select value={editForm.fontStyle || ''} onChange={(e) => handleStyleChange('fontStyle', e.target.value)}>
                <MenuItem value="">Normal</MenuItem>
                <MenuItem value="italic">Italic</MenuItem>
              </Select>
            </FormControl>

            <FormControl fullWidth size="small">
              <InputLabel>Text Decoration</InputLabel>
              <Select value={editForm.textDecoration || ''} onChange={(e) => handleStyleChange('textDecoration', e.target.value)}>
                <MenuItem value="">None</MenuItem>
                <MenuItem value="underline">Underline</MenuItem>
                <MenuItem value="line-through">Strikethrough</MenuItem>
                <MenuItem value="overline">Overline</MenuItem>
              </Select>
            </FormControl>

            <FormControl fullWidth size="small">
              <InputLabel>Bullet Style</InputLabel>
              <Select value={editForm.listStyleType || ''} onChange={(e) => handleStyleChange('listStyleType', e.target.value)}>
                <MenuItem value="">None</MenuItem>
                <MenuItem value="disc">Disc (default)</MenuItem>
                <MenuItem value="circle">Circle</MenuItem>
                <MenuItem value="square">Square</MenuItem>
                <MenuItem value="decimal">1. 2. 3.</MenuItem>
                <MenuItem value="lower-alpha">a. b. c.</MenuItem>
                <MenuItem value="upper-roman">I. II. III.</MenuItem>
                <MenuItem value="none">No Bullet</MenuItem>
              </Select>
            </FormControl>

            <TextField label="Margin (e.g., 8px 0)" value={editForm.margin || ''} onChange={(e) => handleStyleChange('margin', e.target.value)} fullWidth size="small" />
            <TextField label="Padding (e.g., 4px 8px)" value={editForm.padding || ''} onChange={(e) => handleStyleChange('padding', e.target.value)} fullWidth size="small" helperText="top right bottom left" />

            <Stack direction="row" spacing={2} mt={3}>
              <Button variant="contained" onClick={saveStyles} fullWidth>Save Styles</Button>
              <Button variant="outlined" onClick={() => setEditingKey(null)} fullWidth>Cancel</Button>
            </Stack>
          </Stack>
        </Box>
      </Modal>
    </>
  );
}

export default App;