import { Box } from "@mui/material";
import Sidebar from "../components/Sidebar";
import { Outlet } from "react-router-dom";

const Home: React.FC = () => {
  return (
    <Box display="flex" minHeight="100vh">
      <Sidebar />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 4,
          ml: "260px", // Match sidebar width
          backgroundColor: "#f5f5f5",
        }}
      >
        <Outlet />
      </Box>
    </Box>
  );
};

export default Home;
