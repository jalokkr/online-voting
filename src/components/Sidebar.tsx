import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  Avatar,
  Typography,
  Divider,
} from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";
import HowToVoteIcon from "@mui/icons-material/HowToVote";
import HistoryIcon from "@mui/icons-material/History";
import PersonIcon from "@mui/icons-material/Person";
import LogoutIcon from "@mui/icons-material/Logout";

interface MenuItem {
  text: string;
  path: string;
  icon: any;
}

const menu: MenuItem[] = [
  { text: "Vote", path: "/home/vote", icon: <HowToVoteIcon /> },
  { text: "My Votes", path: "/home/my-votes", icon: <HistoryIcon /> },
  { text: "Profile", path: "/home/profile", icon: <PersonIcon /> },
];

const Sidebar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    navigate("/");
    localStorage.removeItem("userVotes");
  };

  return (
    <Drawer
      variant="permanent"
      sx={{
        "& .MuiDrawer-paper": {
          width: 260,
          boxSizing: "border-box",
          background:
            "linear-gradient(180deg, #FF9933 0%, #FFFFFF 50%, #138808 100%)",
          color: "#000",
        },
      }}
    >
      {/* Header */}
      <Box sx={{ p: 3, textAlign: "center" }}>
        <Avatar
          sx={{
            bgcolor: "white",
            color: "primary.main",
            width: 60,
            height: 60,
            margin: "0 auto",
            mb: 1.5,
          }}
        >
          <HowToVoteIcon sx={{ fontSize: 32 }} />
        </Avatar>
        <Typography variant="h6" fontWeight="bold">
          Voting Portal
        </Typography>
        <Typography variant="caption" sx={{ opacity: 0.9 }}>
          Democracy in Action
        </Typography>
      </Box>

      <Divider sx={{ bgcolor: "rgba(255,255,255,0.2)", my: 1 }} />

      {/* Menu Items */}
      <List sx={{ px: 2, flex: 1 }}>
        {menu.map((item) => (
          <ListItemButton
            key={item.text}
            onClick={() => navigate(item.path)}
            selected={location.pathname === item.path}
            sx={{
              borderRadius: 2,
              mb: 1,
              "&.Mui-selected": {
                bgcolor: "rgba(255, 255, 255, 0.25)",
                "&:hover": {
                  bgcolor: "rgba(255, 255, 255, 0.3)",
                },
              },
              "&:hover": {
                bgcolor: "rgba(255, 255, 255, 0.15)",
              },
            }}
          >
            <ListItemIcon sx={{ color: "white", minWidth: 40 }}>
              {item.icon}
            </ListItemIcon>
            <ListItemText
              primary={item.text}
              primaryTypographyProps={{ fontWeight: 500 }}
            />
          </ListItemButton>
        ))}
      </List>

      <Divider sx={{ bgcolor: "rgba(255,255,255,0.2)", my: 1 }} />

      {/* Logout Button */}
      <Box sx={{ p: 2 }}>
        <ListItemButton
          onClick={handleLogout}
          sx={{
            borderRadius: 2,
            "&:hover": {
              bgcolor: "rgba(255, 255, 255, 0.15)",
            },
          }}
        >
          <ListItemIcon sx={{ color: "white", minWidth: 40 }}>
            <LogoutIcon />
          </ListItemIcon>
          <ListItemText
            primary="Logout"
            primaryTypographyProps={{ fontWeight: 500, color: "white" }}
          />
        </ListItemButton>
      </Box>
    </Drawer>
  );
};

export default Sidebar;
