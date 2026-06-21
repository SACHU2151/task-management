import { useState, useEffect, useCallback } from 'react';
import Head from 'next/head';
import {
  Container,
  Box,
  Typography,
  Button,
  Snackbar,
  Alert,
  CircularProgress,
  Stack,
  ToggleButtonGroup,
  ToggleButton,
  Divider,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PendingActionsIcon from '@mui/icons-material/PendingActions';
import ListAltIcon from '@mui/icons-material/ListAlt';

import TaskList from '../components/TaskList';
import TaskModal from '../components/TaskModal';
import { getAllTasks, createTask, updateTask, deleteTask, toggleTask } from '../services/taskService';

const SNACK_INIT = { open: false, message: '', severity: 'success' };

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [snack, setSnack] = useState(SNACK_INIT);
  const [filter, setFilter] = useState('all');

  const showSnack = (message, severity = 'success') =>
    setSnack({ open: true, message, severity });

  const fetchTasks = useCallback(async () => {
    try {
      const data = await getAllTasks();
      setTasks(data);
    } catch {
      showSnack('Failed to load tasks. Is the backend running?', 'error');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleOpenAdd = () => {
    setEditingTask(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (task) => {
    setEditingTask(task);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setEditingTask(null);
  };

  const handleSubmit = async (formData) => {
    try {
      if (editingTask) {
        const updated = await updateTask(editingTask.id, formData);
        setTasks((prev) => prev.map((t) => (t.id === editingTask.id ? updated : t)));
        showSnack('Task updated successfully!', 'success');
      } else {
        const created = await createTask(formData);
        setTasks((prev) => [...prev, created]);
        showSnack('Task created successfully!', 'success');
      }
      handleCloseModal();
    } catch {
      showSnack('Operation failed. Please try again.', 'error');
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
      showSnack('Task deleted.', 'info');
    } catch {
      showSnack('Failed to delete task.', 'error');
    }
  };

  const handleToggle = async (id, completed) => {
    try {
      const updated = await toggleTask(id, completed);
      setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
      showSnack(completed ? 'Task marked as completed!' : 'Task marked as pending.', 'success');
    } catch {
      showSnack('Failed to update task status.', 'error');
    }
  };

  const filteredTasks = tasks.filter((t) => {
    if (filter === 'completed') return t.completed;
    if (filter === 'pending') return !t.completed;
    return true;
  });

  const completedCount = tasks.filter((t) => t.completed).length;
  const pendingCount = tasks.filter((t) => !t.completed).length;

  return (
    <>
      <Head>
        <title>Task Manager</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      {/* Bootstrap Navbar */}
      <nav className="navbar app-navbar">
        <div className="container-fluid">
          <span className="navbar-brand">📋 Task Manager</span>
          <span className="navbar-text">Stay organized, stay productive</span>
        </div>
      </nav>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        {/* Stats Row using Bootstrap cards */}
        <div className="row g-3 mb-4">
          <div className="col-12 col-sm-4">
            <div className="card stat-card text-center p-3" style={{ borderLeft: '4px solid #1976d2' }}>
              <ListAltIcon sx={{ color: '#1976d2', fontSize: 32, mx: 'auto', mb: 0.5 }} />
              <div className="display-6 fw-bold text-primary">{tasks.length}</div>
              <div className="text-muted small">Total Tasks</div>
            </div>
          </div>
          <div className="col-12 col-sm-4">
            <div className="card stat-card text-center p-3" style={{ borderLeft: '4px solid #2e7d32' }}>
              <CheckCircleIcon sx={{ color: '#2e7d32', fontSize: 32, mx: 'auto', mb: 0.5 }} />
              <div className="display-6 fw-bold" style={{ color: '#2e7d32' }}>{completedCount}</div>
              <div className="text-muted small">Completed</div>
            </div>
          </div>
          <div className="col-12 col-sm-4">
            <div className="card stat-card text-center p-3" style={{ borderLeft: '4px solid #ed6c02' }}>
              <PendingActionsIcon sx={{ color: '#ed6c02', fontSize: 32, mx: 'auto', mb: 0.5 }} />
              <div className="display-6 fw-bold" style={{ color: '#ed6c02' }}>{pendingCount}</div>
              <div className="text-muted small">Pending</div>
            </div>
          </div>
        </div>

        {/* Toolbar */}
        <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ xs: 'stretch', sm: 'center' }} gap={2} mb={3}>
          <ToggleButtonGroup
            value={filter}
            exclusive
            onChange={(_, val) => val && setFilter(val)}
            size="small"
          >
            <ToggleButton value="all" className="filter-btn">All ({tasks.length})</ToggleButton>
            <ToggleButton value="pending" className="filter-btn">Pending ({pendingCount})</ToggleButton>
            <ToggleButton value="completed" className="filter-btn">Completed ({completedCount})</ToggleButton>
          </ToggleButtonGroup>

          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleOpenAdd}
            size="large"
            sx={{ borderRadius: 2, fontWeight: 700 }}
          >
            Add Task
          </Button>
        </Stack>

        <Divider sx={{ mb: 3 }} />

        {/* Task Table */}
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
            <CircularProgress size={48} />
          </Box>
        ) : (
          <div className="task-table-wrapper">
            <TaskList
              tasks={filteredTasks}
              onEdit={handleOpenEdit}
              onDelete={handleDelete}
              onToggle={handleToggle}
            />
          </div>
        )}
      </Container>

      {/* Add/Edit Modal */}
      <TaskModal
        open={modalOpen}
        task={editingTask}
        onSubmit={handleSubmit}
        onClose={handleCloseModal}
      />

      {/* MUI Snackbar for feedback */}
      <Snackbar
        open={snack.open}
        autoHideDuration={3500}
        onClose={() => setSnack(SNACK_INIT)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert
          onClose={() => setSnack(SNACK_INIT)}
          severity={snack.severity}
          variant="filled"
          sx={{ width: '100%', borderRadius: 2 }}
        >
          {snack.message}
        </Alert>
      </Snackbar>
    </>
  );
}
