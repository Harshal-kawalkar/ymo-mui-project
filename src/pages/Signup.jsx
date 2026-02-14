import React, { useState } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  Paper,
  Alert,
  Snackbar,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [error, setError] = useState("");
  const [successOpen, setSuccessOpen] = useState(false);

  const handleSignup = () => {
    setError("");

    // Validation
    if (!email || !password || !confirmPassword) {
      setError("All fields are required!");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters!");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    const existingUser = JSON.parse(localStorage.getItem("userCredentials"));

    if (existingUser && existingUser.email === email) {
      setError("User already exists. Please login.");
      return;
    }

    // Save to localStorage
    const newUser = {
      email,
      password,
    };

    localStorage.setItem("userCredentials", JSON.stringify(newUser));

    setSuccessOpen(true);

    setTimeout(() => {
      navigate("/login");
    }, 1500);
  };

  return (
    <Box
      sx={{
        height: "100vh",
        width: "100%",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1493238792000-8113da705763')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Paper
        elevation={10}
        sx={{
          padding: 4,
          width: { xs: "90%", sm: 400 },
          borderRadius: 3,
          backdropFilter: "blur(10px)",
          backgroundColor: "rgba(255,255,255,0.9)",
        }}
      >
        <Typography
          variant="h5"
          align="center"
          fontWeight="bold"
          gutterBottom
        >
          Signup
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <TextField
          fullWidth
          label="Email"
          margin="normal"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <TextField
          fullWidth
          label="Password"
          type="password"
          margin="normal"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <TextField
          fullWidth
          label="Confirm Password"
          type="password"
          margin="normal"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        <Button
          fullWidth
          variant="contained"
          onClick={handleSignup}
          sx={{
            mt: 2,
            backgroundColor: "#ff5722",
            "&:hover": { backgroundColor: "#e64a19" },
          }}
        >
          Signup
        </Button>

        <Button
          fullWidth
          sx={{ mt: 1 }}
          onClick={() => navigate("/login")}
        >
          Already have an account? Login
        </Button>
      </Paper>

      <Snackbar
        open={successOpen}
        autoHideDuration={1500}
        message="Signup Successful 🎉"
      />
    </Box>
  );
};

export default Signup;
