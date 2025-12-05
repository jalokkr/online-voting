import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  Avatar,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import HowToVoteIcon from "@mui/icons-material/HowToVote";

const Login: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Paper
        elevation={10}
        sx={{
          width: 420,
          p: 4,
          borderRadius: 3,
        }}
      >
        {/* Logo and Title */}
        <Box display="flex" flexDirection="column" alignItems="center" mb={3}>
          <Avatar
            sx={{
              bgcolor: "primary.main",
              width: 70,
              height: 70,
              mb: 2,
            }}
          >
            <HowToVoteIcon sx={{ fontSize: 40 }} />
          </Avatar>
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            Online Voting Portal
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Secure & Transparent Democracy
          </Typography>
        </Box>

        {/* Form Fields */}
        <TextField
          fullWidth
          label="Voter ID"
          margin="normal"
          variant="outlined"
        />
        <TextField
          fullWidth
          label="Password"
          type="password"
          margin="normal"
          variant="outlined"
        />

        {/* Forgot Password Link */}
        {/* <Box display="flex" justifyContent="flex-end" mt={1}>
          <Link href="#" underline="hover" variant="body2">
            Forgot password?
          </Link>
        </Box> */}

        {/* Login Button */}
        <Button
          fullWidth
          variant="contained"
          size="large"
          sx={{
            mt: 3,
            py: 1.5,
            fontWeight: "bold",
            color: "#000",
            background:
              "linear-gradient(180deg, #FF9933 0%, #FFFFFF 50%, #138808 100%)",
            boxShadow: "0 4px 10px rgba(0,0,0,0.25)",
            "&:hover": {
              background:
                "linear-gradient(180deg, #e68a2e 0%, #f2f2f2 50%, #107307 100%)",
              boxShadow: "0 6px 14px rgba(0,0,0,0.35)",
            },
          }}
          onClick={() => navigate("/home/vote")}
        >
          Login to Vote
        </Button>

        {/* Register Link */}
        {/* <Box mt={3} textAlign="center">
          <Typography variant="body2" color="text.secondary">
            New voter?{" "}
            <Link href="#" underline="hover" fontWeight="bold">
              Register here
            </Link>
          </Typography>
        </Box> */}

        {/* Security Badge */}
        {/* <Box
          mt={3}
          pt={2}
          borderTop={1}
          borderColor="divider"
          display="flex"
          justifyContent="center"
          alignItems="center"
        >
          <LockOutlinedIcon
            sx={{ fontSize: 18, color: "success.main", mr: 1 }}
          />
          <Typography variant="caption" color="text.secondary">
            Secured with 256-bit encryption
          </Typography>
        </Box> */}
      </Paper>
    </Box>
  );
};

export default Login;
