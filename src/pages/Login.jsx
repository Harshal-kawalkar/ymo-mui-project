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

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [openSnackbar, setOpenSnackbar] = useState(false);

  const handleLogin = () => {
    setError("");

    if (!email || !password) {
      setError("All fields are required!");
      return;
    }

    const storedUser = JSON.parse(localStorage.getItem("userCredentials"));

    if (!storedUser) {
      setError("No user found. Please signup first.");
      return;
    }

    if (email === storedUser.email && password === storedUser.password) {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userEmail", email);

      setOpenSnackbar(true);

      setTimeout(() => {
        navigate("/dashboard");
      }, 1500);
    } else {
      setError("Invalid Email or Password ❌");
    }
  };

  return (
    <Box
      sx={{
        height: "100vh",
        width: "100%",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1503376780353-7e6692767b70')",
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
        <Box sx={{ textAlign: "center", mb: 2 }}>
          <img
            src="https://yourmechaniconline.com/wp-content/uploads/2023/04/LOGOWITHTEXT.png"
            alt="YMO Logo"
            style={{ width: "180px" }}
          />
        </Box>

        <Typography variant="h5" align="center" fontWeight="bold" gutterBottom>
          Login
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

        <Button
          fullWidth
          variant="contained"
          onClick={handleLogin}
          sx={{
            mt: 2,
            backgroundColor: "#ff5722",
            "&:hover": { backgroundColor: "#e64a19" },
          }}
        >
          Login
        </Button>
      </Paper>

      {/* Success Popup */}
      <Snackbar
        open={openSnackbar}
        autoHideDuration={1500}
        message="Login Successful 🎉"
      />
    </Box>
  );
};

export default Login;
