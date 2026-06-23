import React, { useState } from 'react';
import {
  Container,
  Box,
  Typography,
  AppBar,
  Toolbar,
  Paper,
  Button,
  CircularProgress,
  Chip,
} from '@mui/material';
import TodoForm from './components/JobForm';
import TodosList from './components/JobsList';
import './App.css';

function App() {
  const [refreshKey, setRefreshKey] = useState(0);
  const [apiStatus, setApiStatus] = useState(null);
  const [loadingHealth, setLoadingHealth] = useState(false);

  const handleTodoAdded = () => {
    setRefreshKey((prev) => prev + 1);
  };

  const checkApiHealth = async () => {
    setLoadingHealth(true);
    try {
      const res = await fetch('http://localhost:8080/api/health');
      const data = await res.json();
      setApiStatus({ success: true, data });
      setTimeout(() => setApiStatus(null), 3000);
    } catch (err) {
      setApiStatus({ success: false, error: err.message });
      setTimeout(() => setApiStatus(null), 3000);
    } finally {
      setLoadingHealth(false);
    }
  };

  return (
    <Box sx={{ backgroundColor: '#f0f2f5', minHeight: '100vh' }}>
      {/* Header */}
      <AppBar position="static" sx={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
        <Toolbar sx={{ display: 'flex', justifyContent: 'space-between', gap: 1, flexWrap: { xs: 'wrap', sm: 'nowrap' } }}>
          <Typography variant="h5" sx={{ flexGrow: 1, fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: 1, fontSize: { xs: '1.1rem', sm: '1.5rem' } }}>
            ✓ Todo Tracker
          </Typography>
          <Button
            color="inherit"
            onClick={checkApiHealth}
            disabled={loadingHealth}
            sx={{ display: 'flex', alignItems: 'center', gap: 1, fontSize: { xs: '0.75rem', sm: '1rem' }, padding: { xs: '4px 8px', sm: '6px 12px' } }}
          >
            {loadingHealth ? <CircularProgress size={20} color="inherit" /> : '🔗'}
            <span sx={{ display: { xs: 'none', sm: 'inline' } }}>Backend Status</span>
          </Button>
          {apiStatus && (
            <Chip
              label={apiStatus.success ? '✓ Connected' : '✗ Error'}
              color={apiStatus.success ? 'success' : 'error'}
              sx={{ ml: 1, fontSize: { xs: '0.65rem', sm: '0.875rem' } }}
            />
          )}
        </Toolbar>
      </AppBar>

      {/* Main Content */}
      <Container maxWidth="lg" sx={{ py: { xs: 2, sm: 4 }, px: { xs: 1.5, sm: 2 } }}>
        {/* Hero Section */}
        <Paper
          elevation={0}
          sx={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            p: { xs: 2.5, sm: 4 },
            borderRadius: 2,
            mb: 4,
            textAlign: 'center',
          }}
        >
          <Typography variant="h2" sx={{ fontWeight: 'bold', mb: 1, fontSize: { xs: '1.75rem', sm: '2.5rem' } }}>
            📋 Todo Tracker
          </Typography>
          <Typography variant="h6" sx={{ opacity: 0.9, fontSize: { xs: '0.95rem', sm: '1.25rem' } }}>
            Stay organized and get things done
          </Typography>
        </Paper>

        {/* Form Section */}
        <Box sx={{ mb: 4 }}>
          <TodoForm onSuccess={handleTodoAdded} />
        </Box>

        {/* Todos List Section */}
        <Box>
          <TodosList refresh={refreshKey} />
        </Box>
      </Container>
    </Box>
  );
}

export default App;
