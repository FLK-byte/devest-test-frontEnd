import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Box,
  Paper,
  Typography,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Checkbox,
  Button,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  CircularProgress,
  Alert,
  Chip,
  Grid,
  Card,
  CardContent,
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  ArrowBack as ArrowBackIcon,
  CheckCircle as CheckCircleIcon,
  RadioButtonUnchecked as RadioButtonUncheckedIcon,
} from '@mui/icons-material';
import { axiosApi } from '../../../services';

export const TasksFragment = () => {
  const navigate = useNavigate();
  const { projectId } = useParams<{ projectId: string }>();
  const [project, setProject] = useState<any>(null);
  const [tasks, setTasks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [editingTask, setEditingTask] = useState<any>(null);
  const [taskForm, setTaskForm] = useState({ title: '' });

  useEffect(() => {
    const token = localStorage.getItem('auth_token');
    if (!token) navigate('/login');
    else fetchProjectAndTasks();
  }, [navigate, projectId]);

  const fetchProjectAndTasks = async () => {
    try {
      const projectResponse = await axiosApi.get(`/projects/${projectId}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('auth_token')}`,
        },
      });
      setProject(projectResponse.data.data);

      const tasksResponse = await axiosApi.get(`/projects/${projectId}/tasks`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('auth_token')}`,
        },
      });
      console.log(tasksResponse)
      setTasks(tasksResponse.data.tasks);
    } catch (err) {
      setError('Erro ao carregar tarefas');
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    navigate('/projects');
  };

  const handleOpenDialog = (task: any = null) => {
    if (task) {
      setEditingTask(task);
      setTaskForm({ title: task.title });
    } else {
      setEditingTask(null);
      setTaskForm({ title: '' });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingTask(null);
    setTaskForm({ title: '' });
  };

  const handleSaveTask = async () => {
    try {
      if (editingTask) {
        await axiosApi.put(`/tasks/tasks/${editingTask.id}`, taskForm, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('auth_token')}`,
          },
        });
      } else {
        await axiosApi.post(`/tasks/projects/${projectId}/tasks`, {...taskForm}, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('auth_token')}`,
          },
        });
      }
      fetchProjectAndTasks();
      handleCloseDialog();
    } catch (err) {
      setError('Erro ao salvar tarefa');
    }
  };

  const handleDeleteTask = async (taskId: string) => {
    try {
      await axiosApi.delete(`/tasks/tasks/${taskId}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('auth_token')}`,
        },
      });
      fetchProjectAndTasks();
    } catch (err) {
      setError('Erro ao excluir tarefa');
    }
  };

  const handleToggleComplete = async (task: any) => {
    try {
        await axiosApi.put(`/tasks/tasks/${task.id}`, {
            completed: !task.completed,
            title: task.title,
        }, {
            headers: {
              Authorization: `Bearer ${localStorage.getItem('auth_token')}`,
            },
          });
      fetchProjectAndTasks();
    } catch (err) {
        console.log(err)
      setError('Erro ao atualizar tarefa');
    }
  };

  const calculateStats = () => {
    const total = tasks?.length;
    const completed = tasks.filter(task => task.completed).length;
    const pending = total - completed;
    return { total, completed, pending };
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  const stats = calculateStats();

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <Paper sx={{ p: 3, mb: 4, borderRadius: 0 }}>
        <Grid container justifyContent="space-between" alignItems="center">
          <Grid>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <IconButton onClick={handleBack}>
                <ArrowBackIcon />
              </IconButton>
              <Box>
                <Typography variant="h4" color="primary">
                  {project?.name || 'Projeto'}
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  {project?.description || 'Sem descrição'}
                </Typography>
              </Box>
            </Box>
          </Grid>
          <Grid>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => handleOpenDialog()}
            >
              Nova Tarefa
            </Button>
          </Grid>
        </Grid>
      </Paper>

      {/* Conteúdo */}
      <Box sx={{ px: 4 }}>
        {error && (
          <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>
            {error}
          </Alert>
        )}

        {/* Estatísticas */}
        <Grid container spacing={2} sx={{ mb: 4 }}>
          <Grid>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <Typography variant="h6" color="text.secondary">
                  Total
                </Typography>
                <Typography variant="h3" color="primary">
                  {stats.total}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <Typography variant="h6" color="text.secondary">
                  Concluídas
                </Typography>
                <Typography variant="h3" color="success.main">
                  {stats.completed}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <Typography variant="h6" color="text.secondary">
                  Pendentes
                </Typography>
                <Typography variant="h3" color="warning.main">
                  {stats.pending}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Box sx={{ mb: 4 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="h5">
              Tarefas ({tasks.length})
            </Typography>
            {stats.completed > 0 && (
              <Chip
                label={`${Math.round((stats.completed / stats.total) * 100)}% concluído`}
                color="success"
                variant="outlined"
              />
            )}
          </Box>

          {tasks.length === 0 ? (
            <Paper sx={{ p: 4, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <CheckCircleIcon sx={{ fontSize: 60, color: '#ccc', mb: 2 }} />
              <Typography variant="h6" color="textSecondary">
                Nenhuma tarefa
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Crie sua primeira tarefa para este projeto
              </Typography>
            </Paper>
          ) : (
            <List sx={{ bgcolor: 'background.paper', borderRadius: 2 }}>
              {tasks.map((task: any) => (
                <ListItem
                  key={task.id}
                  divider
                  sx={{
                    textDecoration: task.completed ? 'line-through' : 'none',
                    opacity: task.completed ? 0.7 : 1,
                  }}
                >
                  <Checkbox
                    checked={task.completed}
                    onChange={() => handleToggleComplete(task)}
                    icon={<RadioButtonUncheckedIcon />}
                    checkedIcon={<CheckCircleIcon color="success" />}
                  />
                  <ListItemText
                    primary={task.title}
                    secondary={new Date(task.createdAt).toLocaleDateString('pt-BR')}
                    primaryTypographyProps={{
                      color: task.completed ? 'text.secondary' : 'text.primary',
                      variant: 'body1',
                    }}
                  />
                    <IconButton
                      edge="end"
                      onClick={() => handleOpenDialog(task)}
                      size="small"
                      sx={{ mr: 1 }}
                    >
                      <EditIcon />
                    </IconButton>
                    <IconButton
                      edge="end"
                      onClick={() => handleDeleteTask(task.id)}
                      size="small"
                      color="error"
                    >
                      <DeleteIcon />
                    </IconButton>
                </ListItem>
              ))}
            </List>
          )}
        </Box>
      </Box>

      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>
          {editingTask ? 'Editar Tarefa' : 'Nova Tarefa'}
        </DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Título da tarefa"
            fullWidth
            value={taskForm.title}
            onChange={(e) => setTaskForm({ title: e.target.value })}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancelar</Button>
          <Button 
            onClick={handleSaveTask} 
            variant="contained"
            disabled={!taskForm.title.trim()}
          >
            {editingTask ? 'Salvar' : 'Criar'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};