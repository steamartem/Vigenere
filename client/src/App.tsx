import React, { useState } from 'react';
import { AppBar, Toolbar, Typography, Container, Grid, TextField, IconButton, Paper, Stack, Tooltip, Alert } from '@mui/material';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import LockIcon from '@mui/icons-material/Lock';
import { decodeMessage, encodeMessage } from './api';
import './App.css';

const App: React.FC = () => {
  const [topText, setTopText] = useState('');
  const [bottomText, setBottomText] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState<'encode' | 'decode' | null>(null);
  const [error, setError] = useState<string | null>(null);
  const disabled = password.trim() === '';

  const doEncode = async () => {
    setError(null);
    if (disabled || !topText) return;
    try {
      setLoading('encode');
      const { result } = await encodeMessage({ password, message: topText });
      setBottomText(result);
    } catch (e: any) {
      setError(e?.response?.data?.error || 'Encode failed');
    } finally {
      setLoading(null);
    }
  };

  const doDecode = async () => {
    setError(null);
    if (disabled || !bottomText) return;
    try {
      setLoading('decode');
      const { result } = await decodeMessage({ password, message: bottomText });
      setTopText(result);
    } catch (e: any) {
      setError(e?.response?.data?.error || 'Decode failed');
    } finally {
      setLoading(null);
    }
  };

  return (
    <>
      <AppBar position="sticky">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>Vigenere Demo</Typography>
        </Toolbar>
      </AppBar>
      <Container maxWidth="md" sx={{ mt: 3 }}>
        <Stack spacing={2}>
          {error && <Alert severity="error">{error}</Alert>}

          <Paper sx={{ p: 2 }}>
            <Typography variant="subtitle2" gutterBottom>Decoded message</Typography>
            <TextField
              fullWidth
              multiline
              minRows={5}
              value={topText}
              onChange={(e) => setTopText(e.target.value)}
              placeholder="Type your plain text here..."
            />
          </Paper>

          <Grid container alignItems="center" spacing={1} justifyContent="center">
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                InputProps={{ startAdornment: <LockIcon sx={{ mr: 1 }} /> as any }}
                helperText="Required for both encode/decode"
              />
            </Grid>
            <Grid item>
              <Tooltip title={disabled ? 'Enter password' : (loading === 'encode' ? 'Encoding...' : 'Encode ↓')}>
                <span>
                  <IconButton onClick={doEncode} disabled={disabled || loading === 'decode'} aria-label="Encode">
                    <ArrowDownwardIcon />
                  </IconButton>
                </span>
              </Tooltip>
              <Tooltip title={disabled ? 'Enter password' : (loading === 'decode' ? 'Decoding...' : 'Decode ↑')}>
                <span>
                  <IconButton onClick={doDecode} disabled={disabled || loading === 'encode'} aria-label="Decode">
                    <ArrowUpwardIcon />
                  </IconButton>
                </span>
              </Tooltip>
            </Grid>
          </Grid>

          <Paper sx={{ p: 2 }}>
            <Typography variant="subtitle2" gutterBottom>Encoded message</Typography>
            <TextField
              fullWidth
              multiline
              minRows={5}
              value={bottomText}
              onChange={(e) => setBottomText(e.target.value)}
              placeholder="Encoded text will appear here..."
            />
          </Paper>
        </Stack>
      </Container>
    </>
  );
};

export default App;
