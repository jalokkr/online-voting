import {
  Box,
  Typography,
  Paper,
  Avatar,
  Divider,
  Chip,
  Card,
  CardContent,
} from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import BadgeIcon from "@mui/icons-material/Badge";
import CakeIcon from "@mui/icons-material/Cake";
import VerifiedIcon from "@mui/icons-material/Verified";

const Profile: React.FC = () => {
  const user = {
    name: "Demo User",
    voterId: "BHR123456789",
    email: "demo@email.com",
    phone: "+91 9876543210",
    dateOfBirth: "15 Jan 1995",
    gender: "Male",
    address: "123 Main Street, Darbhanga",
    city: "Darbhanga",
    state: "Bihar",
    pincode: "846004",
    country: "India",
    isVerified: true,
    registrationDate: "10 Mar 2020",
  };

  return (
    <Box>
      <Typography variant="h4" fontWeight="bold" mb={1}>
        My Profile
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={3}>
        View and manage your voter information
      </Typography>

      <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
        {/* Profile Header Card */}
        <Card elevation={3}>
          <CardContent>
            <Box
              display="flex"
              alignItems="center"
              flexDirection={{ xs: "column", sm: "row" }}
            >
              <Avatar
                sx={{
                  width: 100,
                  height: 100,
                  bgcolor: "primary.main",
                  fontSize: 40,
                  mb: { xs: 2, sm: 0 },
                  mr: { xs: 0, sm: 3 },
                }}
              >
                {user.name.charAt(0)}
              </Avatar>

              <Box flex={1} textAlign={{ xs: "center", sm: "left" }}>
                <Box
                  display="flex"
                  alignItems="center"
                  justifyContent={{ xs: "center", sm: "flex-start" }}
                  mb={1}
                >
                  <Typography variant="h5" fontWeight="bold" mr={1}>
                    {user.name}
                  </Typography>

                  {user.isVerified && (
                    <Chip
                      icon={<VerifiedIcon />}
                      label="Verified"
                      color="success"
                      size="small"
                    />
                  )}
                </Box>

                <Typography variant="body2" color="text.secondary" mb={0.5}>
                  Voter ID: <strong>{user.voterId}</strong>
                </Typography>

                <Typography variant="body2" color="text.secondary">
                  Registered since: {user.registrationDate}
                </Typography>
              </Box>
            </Box>
          </CardContent>
        </Card>

        {/* Information Cards Container */}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            gap: 3,
          }}
        >
          {/* Personal Information */}
          <Paper elevation={2} sx={{ p: 3, flex: 1 }}>
            <Typography variant="h6" fontWeight="bold" mb={2}>
              Personal Information
            </Typography>
            <Divider sx={{ mb: 2 }} />

            <Box display="flex" alignItems="center" mb={2}>
              <PersonIcon sx={{ color: "primary.main", mr: 2 }} />
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Full Name
                </Typography>
                <Typography variant="body1" fontWeight={500}>
                  {user.name}
                </Typography>
              </Box>
            </Box>

            <Box display="flex" alignItems="center" mb={2}>
              <BadgeIcon sx={{ color: "primary.main", mr: 2 }} />
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Voter ID
                </Typography>
                <Typography variant="body1" fontWeight={500}>
                  {user.voterId}
                </Typography>
              </Box>
            </Box>

            <Box display="flex" alignItems="center" mb={2}>
              <CakeIcon sx={{ color: "primary.main", mr: 2 }} />
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Date of Birth
                </Typography>
                <Typography variant="body1" fontWeight={500}>
                  {user.dateOfBirth}
                </Typography>
              </Box>
            </Box>

            <Box display="flex" alignItems="center">
              <PersonIcon sx={{ color: "primary.main", mr: 2 }} />
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Gender
                </Typography>
                <Typography variant="body1" fontWeight={500}>
                  {user.gender}
                </Typography>
              </Box>
            </Box>
          </Paper>

          {/* Contact Information */}
          <Paper elevation={2} sx={{ p: 3, flex: 1 }}>
            <Typography variant="h6" fontWeight="bold" mb={2}>
              Contact Information
            </Typography>
            <Divider sx={{ mb: 2 }} />

            <Box display="flex" alignItems="center" mb={2}>
              <EmailIcon sx={{ color: "primary.main", mr: 2 }} />
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Email Address
                </Typography>
                <Typography variant="body1" fontWeight={500}>
                  {user.email}
                </Typography>
              </Box>
            </Box>

            <Box display="flex" alignItems="center" mb={2}>
              <PhoneIcon sx={{ color: "primary.main", mr: 2 }} />
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Phone Number
                </Typography>
                <Typography variant="body1" fontWeight={500}>
                  {user.phone}
                </Typography>
              </Box>
            </Box>

            <Box display="flex" alignItems="flex-start">
              <LocationOnIcon sx={{ color: "primary.main", mr: 2, mt: 0.5 }} />
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Address
                </Typography>
                <Typography variant="body1" fontWeight={500}>
                  {user.address}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {user.city}, {user.state} - {user.pincode}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {user.country}
                </Typography>
              </Box>
            </Box>
          </Paper>
        </Box>
      </Box>
    </Box>
  );
};

export default Profile;
