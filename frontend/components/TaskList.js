import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Checkbox,
  Chip,
  Tooltip,
  LinearProgress,
  Box,
  Typography,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

const PRIORITY_CONFIG = {
  high:   { color: 'error',   label: 'High',   progress: 100 },
  medium: { color: 'warning', label: 'Medium', progress: 60  },
  low:    { color: 'success', label: 'Low',    progress: 25  },
};

export default function TaskList({ tasks, onEdit, onDelete, onToggle }) {
  if (!tasks.length) {
    return (
      <Box sx={{ textAlign: 'center', py: 6 }}>
        <Typography variant="h6" color="text.secondary">
          No tasks yet. Click <strong>Add Task</strong> to get started!
        </Typography>
      </Box>
    );
  }

  return (
    <TableContainer component={Paper} elevation={3} sx={{ borderRadius: 2 }}>
      <Table>
        <TableHead>
          <TableRow sx={{ backgroundColor: '#1976d2' }}>
            <TableCell padding="checkbox" sx={{ color: '#fff' }}>Done</TableCell>
            <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Title</TableCell>
            <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Description</TableCell>
            <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Priority</TableCell>
            <TableCell align="center" sx={{ color: '#fff', fontWeight: 700 }}>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {tasks.map((task) => {
            const pCfg = PRIORITY_CONFIG[task.priority] || PRIORITY_CONFIG.medium;
            return (
              <TableRow
                key={task.id}
                sx={{
                  backgroundColor: task.completed ? '#f0fff4' : 'inherit',
                  '&:hover': { backgroundColor: task.completed ? '#e0f7ec' : '#f5f5f5' },
                  transition: 'background-color 0.2s',
                }}
              >
                <TableCell padding="checkbox">
                  <Checkbox
                    checked={task.completed}
                    onChange={() => onToggle(task.id, !task.completed)}
                    color="success"
                  />
                </TableCell>

                <TableCell>
                  <Typography
                    variant="body1"
                    sx={{
                      textDecoration: task.completed ? 'line-through' : 'none',
                      color: task.completed ? 'text.secondary' : 'text.primary',
                      fontWeight: 500,
                    }}
                  >
                    {task.title}
                  </Typography>
                </TableCell>

                <TableCell>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ textDecoration: task.completed ? 'line-through' : 'none' }}
                  >
                    {task.description || '—'}
                  </Typography>
                </TableCell>

                <TableCell sx={{ minWidth: 140 }}>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                    <Chip
                      label={pCfg.label}
                      color={pCfg.color}
                      size="small"
                      sx={{ fontWeight: 600, width: 'fit-content' }}
                    />
                    <LinearProgress
                      variant="determinate"
                      value={pCfg.progress}
                      color={pCfg.color}
                      sx={{ height: 6, borderRadius: 3, mt: 0.5 }}
                    />
                  </Box>
                </TableCell>

                <TableCell align="center">
                  <Tooltip title="Edit task">
                    <IconButton color="primary" onClick={() => onEdit(task)} size="small">
                      <EditIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Delete task">
                    <IconButton color="error" onClick={() => onDelete(task.id)} size="small">
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
