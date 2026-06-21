import { useState, useEffect } from 'react';
import {
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormControlLabel,
  Switch,
  Button,
  Box,
  Stack,
} from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import CancelIcon from '@mui/icons-material/Cancel';

const EMPTY_FORM = { title: '', description: '', completed: false, priority: 'medium' };

export default function TaskForm({ task, onSubmit, onCancel }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setForm(task ? { title: task.title, description: task.description || '', completed: task.completed, priority: task.priority || 'medium' } : EMPTY_FORM);
    setErrors({});
  }, [task]);

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const newErrors = {};
    if (!form.title.trim()) newErrors.title = 'Title is required';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validation = validate();
    if (Object.keys(validation).length) {
      setErrors(validation);
      return;
    }
    onSubmit(form);
  };

  return (
    <Box component="form" onSubmit={handleSubmit} noValidate>
      <Stack spacing={2.5}>
        <TextField
          label="Task Title"
          name="title"
          value={form.title}
          onChange={handleChange}
          error={!!errors.title}
          helperText={errors.title}
          required
          fullWidth
          autoFocus
          variant="outlined"
        />

        <TextField
          label="Description"
          name="description"
          value={form.description}
          onChange={handleChange}
          multiline
          rows={3}
          fullWidth
          variant="outlined"
          placeholder="Optional description..."
        />

        <FormControl fullWidth variant="outlined">
          <InputLabel>Priority</InputLabel>
          <Select name="priority" value={form.priority} onChange={handleChange} label="Priority">
            <MenuItem value="high">🔴 High</MenuItem>
            <MenuItem value="medium">🟡 Medium</MenuItem>
            <MenuItem value="low">🟢 Low</MenuItem>
          </Select>
        </FormControl>

        <FormControlLabel
          control={
            <Switch
              name="completed"
              checked={form.completed}
              onChange={handleChange}
              color="success"
            />
          }
          label="Mark as completed"
        />

        <Stack direction="row" spacing={2} justifyContent="flex-end">
          <Button variant="outlined" color="inherit" startIcon={<CancelIcon />} onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit" variant="contained" color="primary" startIcon={<SaveIcon />}>
            {task ? 'Update Task' : 'Add Task'}
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
}
