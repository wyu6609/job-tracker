import React, { useEffect, useState } from 'react';
import {
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  Box,
  Typography,
  CircularProgress,
  Alert,
  Checkbox,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Chip,
} from '@mui/material';
import { todoService } from '../services/jobApplicationService';

const priorityColors = {
  Low: 'success',
  Medium: 'warning',
  High: 'error',
};

export default function TodosList({ refresh }) {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedTodo, setSelectedTodo] = useState(null);

  useEffect(() => {
    loadTodos();
  }, [refresh]);

  const loadTodos = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await todoService.getAllTodos();
      setTodos(data);
    } catch (err) {
      setError(err.message || 'Failed to load todos');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleComplete = async (todo) => {
    try {
      await todoService.toggleTodo(todo.id);
      loadTodos();
    } catch (err) {
      setError(err.message || 'Failed to toggle todo');
    }
  };

  const handleDeleteClick = (todo) => {
    setSelectedTodo(todo);
    setOpenDialog(true);
  };

  const handleConfirmDelete = async () => {
    try {
      await todoService.deleteTodo(selectedTodo.id);
      setOpenDialog(false);
      setSelectedTodo(null);
      loadTodos();
    } catch (err) {
      setError(err.message || 'Failed to delete todo');
      setOpenDialog(false);
    }
  };

  if (loading && todos.length === 0) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 5 }}>
        <CircularProgress />
      </Box>
    );
  }

  const completedCount = todos.filter((t) => t.completed).length;
  const totalCount = todos.length;

  if (todos.length === 0) {
    return (
      <Card sx={{ boxShadow: 3, textAlign: 'center', py: 5 }}>
        <CardContent>
          <Typography variant="h6" color="textSecondary">
            📝 No todos yet. Add one to get started!
          </Typography>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Card sx={{ boxShadow: 3, borderRadius: 2 }}>
        <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, gap: 1, flexWrap: 'wrap' }}>
            <Typography variant="h5" component="h2" sx={{ fontWeight: 'bold', fontSize: { xs: '1.25rem', sm: '1.5rem' } }}>
              ✓ Your Todos ({totalCount})
            </Typography>
            <Chip label={`${completedCount} completed`} color={completedCount === totalCount ? 'success' : 'primary'} size="small" sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' } }} />
          </Box>

          <TableContainer sx={{ overflowX: 'auto', borderRadius: 1 }}>
            <Table size="small">
              <TableHead>
                <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                  <TableCell sx={{ width: '5%', fontSize: { xs: '0.75rem', sm: '0.875rem' } }}></TableCell>
                  <TableCell sx={{ fontWeight: 'bold', fontSize: { xs: '0.75rem', sm: '0.875rem' } }}>Title</TableCell>
                  <TableCell sx={{ fontWeight: 'bold', fontSize: { xs: '0.75rem', sm: '0.875rem' }, display: { xs: 'none', sm: 'table-cell' } }}>Description</TableCell>
                  <TableCell sx={{ fontWeight: 'bold', fontSize: { xs: '0.75rem', sm: '0.875rem' } }}>Priority</TableCell>
                  <TableCell sx={{ fontWeight: 'bold', fontSize: { xs: '0.75rem', sm: '0.875rem' }, display: { xs: 'none', md: 'table-cell' } }}>Due Date</TableCell>
                  <TableCell sx={{ fontWeight: 'bold', fontSize: { xs: '0.75rem', sm: '0.875rem' }, textAlign: 'center' }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {todos.map((todo) => (
                  <TableRow
                    key={todo.id}
                    hover
                    sx={{
                      backgroundColor: todo.completed ? '#f9f9f9' : 'inherit',
                    }}
                  >
                    <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' } }}>
                      <Checkbox
                        checked={todo.completed}
                        onChange={() => handleToggleComplete(todo)}
                        size="small"
                      />
                    </TableCell>
                    <TableCell
                      sx={{
                        fontWeight: 500,
                        textDecoration: todo.completed ? 'line-through' : 'none',
                        color: todo.completed ? '#999' : 'inherit',
                        fontSize: { xs: '0.75rem', sm: '0.875rem' },
                        maxWidth: { xs: '100px', sm: 'none' },
                        wordBreak: 'break-word',
                      }}
                    >
                      {todo.title}
                    </TableCell>
                    <TableCell
                      sx={{
                        textDecoration: todo.completed ? 'line-through' : 'none',
                        color: todo.completed ? '#999' : 'inherit',
                        fontSize: { xs: '0.75rem', sm: '0.875rem' },
                        display: { xs: 'none', sm: 'table-cell' },
                      }}
                    >
                      {todo.description || '-'}
                    </TableCell>
                    <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' } }}>
                      <Chip
                        label={todo.priority}
                        color={priorityColors[todo.priority]}
                        size="small"
                        sx={{ fontSize: { xs: '0.65rem', sm: '0.75rem' } }}
                      />
                    </TableCell>
                    <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' }, display: { xs: 'none', md: 'table-cell' } }}>{todo.dueDate || '-'}</TableCell>
                    <TableCell sx={{ textAlign: 'center', fontSize: { xs: '0.75rem', sm: '0.875rem' } }}>
                      <Button
                        variant="outlined"
                        color="error"
                        size="small"
                        onClick={() => handleDeleteClick(todo)}
                        sx={{ fontSize: { xs: '0.65rem', sm: '0.75rem' }, padding: { xs: '4px 8px', sm: '6px 12px' } }}
                      >
                        Delete
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle>Delete Todo?</DialogTitle>
        <DialogContent>
          Are you sure you want to delete "{selectedTodo?.title}"?
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button onClick={handleConfirmDelete} color="error" variant="contained">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
