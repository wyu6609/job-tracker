import React, { useState } from 'react';
import {
  Container,
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Alert
} from '@mui/material';
import './App.css';

function App() {
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState(null);
  const [error, setError] = useState(null);

  const checkApiHealth = async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('http://localhost:8080/api/health');
      if (!res.ok) {
        throw new Error('API request failed');
      }
      const data = await res.json();
      setResponse(data);
    } catch (err) {
      setError(err.message || 'Failed to connect to backend');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '100vh',
          gap: 3
        }}
      >
        <Box textAlign="center">
          <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 'bold' }}>
            Job Application Tracker
          </Typography>
          <Typography variant="h5" color="textSecondary" gutterBottom>
            Frontend connected to backend
          </Typography>
        </Box>

        <Button
          variant="contained"
          color="primary"
          size="large"
          onClick={checkApiHealth}
          disabled={loading}
          sx={{ minWidth: '250px', py: 1.5 }}
        >
          {loading ? <CircularProgress size={24} /> : 'Check API Health'}
        </Button>

        {error && (
          <Alert severity="error" sx={{ width: '100%' }}>
            {error}
          </Alert>
        )}

        {response && (
          <Card sx={{ width: '100%' }}>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                API Response:
              </Typography>
              <pre style={{ backgroundColor: '#f5f5f5', padding: '12px', borderRadius: '4px' }}>
                {JSON.stringify(response, null, 2)}
              </pre>
            </CardContent>
          </Card>
        )}
      </Box>
    </Container>
  );
}

export default App;
