
import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";
import car from "../assets/car.jpg";



function Home() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: "100vh",
    width: "100%",
    backgroundImage: `url(${car})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        backgroundRepeat: "no-repeat",
      }}
    >
      <AppBar position="static" sx={{ background: "transparent", boxShadow: "none" }}>
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          {/* <Typography variant="h6">YMO</Typography> */}
          {/* Logo */}
                  <Box sx={{ textAlign : "right", mb: 2 }}>
                    <img
                      src="https://yourmechaniconline.com/wp-content/uploads/2023/04/LOGOWITHTEXT.png"
                      alt="YMO Logo"
                      style={{ width: "100px" }}
                    />
                  </Box>
          <Box>
            <Button color="inherit" onClick={() => navigate("/signup")}>
              Signup
            </Button>
            <Button color="inherit" onClick={() => navigate("/login")}>
              Login
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      <Box
        sx={{
          height: "80%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Typography variant="h3" color="white">
          Welcome to Your Mechanic Online 🚗
        </Typography>
      </Box>
      
    </Box>
    
  );
}

export default Home;
