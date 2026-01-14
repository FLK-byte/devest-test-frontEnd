import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Paper,
  Typography,
  Card,
  CardContent,
  CardActions,
  Button,
  IconButton,
  CircularProgress,
  Alert,
  Chip,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Task as TaskIcon,
  Logout as LogoutIcon,
} from '@mui/icons-material';
import { axiosApi } from '../../../services';

export const HomeFragment = () => {
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [editingProject, setEditingProject] = useState<any>(null);
  const [projectForm, setProjectForm] = useState({ name: '', description: '' });

  useEffect(() => {
    const token = localStorage.getItem('auth_token');
    if (!token) navigate('/login');
    else fetchProjects();
  }, [navigate]);

  const fetchProjects = async () => {
    try {
      const {data} = await axiosApi.get('/projects', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('auth_token')}`,
        },
      });
      setProjects(data.data);
    } catch (err) {
      setError('Erro ao carregar projetos');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_data');
    navigate('/');
  };

  const handleOpenDialog = (project: any = null) => {
    if (project) {
      setEditingProject(project);
      setProjectForm({ name: project.name, description: project.description || '' });
    } else {
      setEditingProject(null);
      setProjectForm({ name: '', description: '' });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingProject(null);
    setProjectForm({ name: '', description: '' });
  };

  const handleSaveProject = async () => {
    try {
      if (editingProject) {
        await axiosApi.put(`/projects/${editingProject.id}`, projectForm, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('auth_token')}`,
            },
        });
      } else {
        await axiosApi.post('/projects', projectForm, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('auth_token')}`,
            },
        });
      }
      fetchProjects();
      handleCloseDialog();
    } catch (err) {
      setError('Erro ao salvar projeto');
    }
  };

  const handleDeleteProject = async (projectId: string) => {
    try {
      await axiosApi.delete(`/projects/${projectId}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('auth_token')}`,
        },
      });
      fetchProjects();
    } catch (err) {
      setError('Erro ao excluir projeto');
    }
  };

  const handleViewTasks = (projectId: string) => {
    navigate(`/projects/${projectId}/tasks`);
  };

  const calculateCompletedTasks = (project: any) => {
    if (!project.tasks) return 0;
    return project.tasks.filter((task: any) => task.completed).length;
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <Paper sx={{ p: 3, mb: 4, borderRadius: 0 }}>
        <Grid container justifyContent="space-between" alignItems="center">
          <Grid>
            <Typography variant="h4" color="primary">
              Meus Projetos
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Gerencie seus projetos
            </Typography>
          </Grid>
          <Grid>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => handleOpenDialog()}
              sx={{ mr: 2 }}
            >
              Novo Projeto
            </Button>
            <IconButton onClick={handleLogout}>
              <LogoutIcon />
            </IconButton>
          </Grid>
        </Grid>
      </Paper>

      <Box sx={{ px: 4 }}>
        {error && (
          <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>
            {error}
          </Alert>
        )}

        <Box sx={{ mb: 4 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="h5">
              Projetos ({projects.length})
            </Typography>
          </Box>

          <Box
            sx={{
              display: 'flex',
              overflowX: 'auto',
              gap: 3,
              pb: 2,
            }}
          >
            {projects.length === 0 ? (
              <Paper sx={{ p: 4, minWidth: 300, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <TaskIcon sx={{ fontSize: 60, color: '#ccc', mb: 2 }} />
                <Typography variant="h6" color="textSecondary">
                  Nenhum projeto
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Crie seu primeiro projeto
                </Typography>
              </Paper>
            ) : (
              projects.map((project: any) => (
                <Card key={project.id} sx={{ minWidth: 320, maxWidth: 320 }}>
                  <CardContent>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                      <Typography variant="h6" color="primary">
                        {project.name}
                      </Typography>
                      <Chip
                        label={`${calculateCompletedTasks(project)}/${project.tasks?.length || 0}`}
                        size="small"
                        color="primary"
                        variant="outlined"
                      />
                    </Box>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{
                        mb: 2,
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        display: '-webkit-box',
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: 'vertical',
                      }}
                    >
                      {project.description || 'Sem descrição'}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Criado em: {new Date(project.createdAt).toLocaleDateString('pt-BR')}
                    </Typography>
                  </CardContent>
                  <CardActions>
                    <Button
                      size="small"
                      startIcon={<TaskIcon />}
                      onClick={() => handleViewTasks(project.id)}
                    >
                      Tarefas
                    </Button>
                    <Box sx={{ flexGrow: 1 }} />
                    <IconButton
                      size="small"
                      onClick={() => handleOpenDialog(project)}
                    >
                      <EditIcon />
                    </IconButton>
                    <IconButton
                      size="small"
                      onClick={() => handleDeleteProject(project.id)}
                      color="error"
                    >
                      <DeleteIcon />
                    </IconButton>
                  </CardActions>
                </Card>
              ))
            )}
          </Box>
        </Box>
      </Box>

      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>
          {editingProject ? 'Editar Projeto' : 'Novo Projeto'}
        </DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Nome"
            fullWidth
            value={projectForm.name}
            onChange={(e) => setProjectForm({ ...projectForm, name: e.target.value })}
            sx={{ mb: 2 }}
          />
          <TextField
            margin="dense"
            label="Descrição"
            fullWidth
            multiline
            rows={4}
            value={projectForm.description}
            onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancelar</Button>
          <Button 
            onClick={handleSaveProject} 
            variant="contained"
            disabled={!projectForm.name.trim()}
          >
            {editingProject ? 'Salvar' : 'Criar'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};