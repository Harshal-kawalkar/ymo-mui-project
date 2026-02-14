import {
  AppBar,
  Toolbar,
  Box,
  Typography,
  Button,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import mechanic from "../assets/mechanic.jpg";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100%",
        backgroundImage: `url(${mechanic})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
      }}
    >
      <AppBar position="static" sx={{ background: "rgba(0,0,0,0.7)" }}>
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          
          {/* Logo */}
          <Box>
            <img
              src="https://yourmechaniconline.com/wp-content/uploads/2023/04/LOGOWITHTEXT.png"
              alt="YMO Logo"
              style={{ height: "45px" }}
            />
          </Box>

          <Button color="inherit" onClick={() => navigate("/login")}>
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      <Box
        sx={{
          minHeight: "80vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {/* <Typography
          variant="h3"
          color="white"
          sx={{
            fontWeight: "bold",
            textAlign: "center",
          }}
        >
          Welcome to Your Mechanic  - Online 🚗
        </Typography> */}
      </Box>
    </Box>
  );
}

export default Dashboard;
