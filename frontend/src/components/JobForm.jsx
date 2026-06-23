import React, { useState } from 'react';
import {
  Card,
  CardContent,
  TextField,
  Button,
  Box,
  Typography,
  Alert,
  CircularProgress,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import { todoService } from '../services/jobApplicationService';

export default function TodoForm({ onSuccess }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    dueDate: '',
    priority: 'Medium',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      setError('Title is required');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await todoService.createTodo({
        ...formData,
        completed: false,
      });
      setFormData({
        title: '',
        description: '',
        dueDate: '',
        priority: 'Medium',
      });
      onSuccess();
    } catch (err) {
      setError(err.message || 'Failed to create todo');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card sx={{ mb: 4, boxShadow: 3, borderRadius: 2 }}>
      <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
        <Typography variant="h5" component="h2" sx={{ mb: 3, fontWeight: 'bold', fontSize: { xs: '1.25rem', sm: '1.5rem' } }}>
          ➕ Add New Todo
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <TextField
            label="Todo Title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g., Buy groceries"
            fullWidth
            variant="outlined"
            required
          />

          <TextField
            label="Description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Add more details..."
            fullWidth
            variant="outlined"
            multiline
            rows={3}
          />

          <TextField
            label="Due Date"
            name="dueDate"
            type="date"
            value={formData.dueDate}
            onChange={handleChange}
            fullWidth
            variant="outlined"
            InputLabelProps={{ shrink: true }}
            inputProps={{
              style: { fontSize: '16px', paddingTop: '12px', paddingBottom: '12px' },
            }}
            sx={{
              '& input[type="date"]': {
                fontSize: '16px',
                paddingTop: '12px',
                paddingBottom: '12px',
              },
              '& label': {
                transform: 'translate(14px, -9px) scale(0.75)',
              },
            }}
          />

          <FormControl fullWidth>
            <InputLabel>Priority</InputLabel>
            <Select
              name="priority"
              value={formData.priority}
              label="Priority"
              onChange={handleChange}
            >
              <MenuItem value="Low">Low</MenuItem>
              <MenuItem value="Medium">Medium</MenuItem>
              <MenuItem value="High">High</MenuItem>
            </Select>
          </FormControl>

          <Button
            type="submit"
            variant="contained"
            color="primary"
            size="large"
            disabled={loading}
            sx={{ py: 1.5, fontWeight: 'bold', fontSize: { xs: '0.9rem', sm: '1rem' }, minHeight: { xs: '44px', sm: '48px' } }}
          >
            {loading ? <CircularProgress size={24} /> : 'Add Todo'}
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}
