import {
  Box,
  Button,
  MenuItem,
  TextField,
  Typography,
  Paper,
  Tabs,
  Tab,
  Card,
  CardContent,
  CardActions,
  Alert,
  Snackbar,
} from "@mui/material";
import { useState } from "react";
import HowToVoteIcon from "@mui/icons-material/HowToVote";

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

const TabPanel = (props: TabPanelProps) => {
  const { children, value, index, ...other } = props;
  return (
    <div hidden={value !== index} {...other}>
      {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
    </div>
  );
};

const Vote: React.FC = () => {
  const [tabValue, setTabValue] = useState(0);
  const [openSnackbar, setOpenSnackbar] = useState(false);

  // Lok Sabha State
  const [lokConstituency, setLokConstituency] = useState("");
  const [lokParty, setLokParty] = useState("");

  // Vidhan Sabha State
  const [vidhanConstituency, setVidhanConstituency] = useState("");
  const [vidhanParty, setVidhanParty] = useState("");

  // University State
  const [university, setUniversity] = useState("");
  const [uniCandidate, setUniCandidate] = useState("");

  const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const handleSubmitVote = (electionType: string) => {
    console.log(`Vote submitted for ${electionType}`);
    setOpenSnackbar(true);
    // Reset forms
    if (electionType === "Lok Sabha") {
      setLokConstituency("");
      setLokParty("");
    } else if (electionType === "Vidhan Sabha") {
      setVidhanConstituency("");
      setVidhanParty("");
    } else {
      setUniversity("");
      setUniCandidate("");
    }
  };

  return (
    <Box>
      <Typography variant="h4" fontWeight="bold" mb={3}>
        Cast Your Vote
      </Typography>

      <Paper elevation={3} sx={{ borderRadius: 2 }}>
        <Tabs
          value={tabValue}
          onChange={handleTabChange}
          variant="fullWidth"
          sx={{
            borderBottom: 1,
            borderColor: "divider",
            "& .MuiTab-root": {
              fontWeight: 600,
              fontSize: "1rem",
            },
          }}
        >
          <Tab label="Lok Sabha Election" />
          <Tab label="Vidhan Sabha Election" />
          <Tab label="University Election" />
        </Tabs>

        {/* Lok Sabha Tab */}
        <TabPanel value={tabValue} index={0}>
          <Card sx={{ maxWidth: 600, mx: "auto" }}>
            <CardContent>
              <Box display="flex" alignItems="center" mb={3}>
                <HowToVoteIcon
                  sx={{ fontSize: 40, color: "primary.main", mr: 2 }}
                />
                <Box>
                  <Typography variant="h6" fontWeight="bold">
                    Lok Sabha Election 2024
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Parliamentary Election - National Level
                  </Typography>
                </Box>
              </Box>

              <TextField
                fullWidth
                select
                label="Select Your Constituency"
                margin="normal"
                value={lokConstituency}
                onChange={(e) => setLokConstituency(e.target.value)}
              >
                <MenuItem value="darbhanga">Darbhanga</MenuItem>
                <MenuItem value="patna">Patna Sahib</MenuItem>
                <MenuItem value="delhi">New Delhi</MenuItem>
                <MenuItem value="mumbai">Mumbai North</MenuItem>
              </TextField>

              <TextField
                fullWidth
                select
                label="Select Party / Candidate"
                margin="normal"
                value={lokParty}
                onChange={(e) => setLokParty(e.target.value)}
                disabled={!lokConstituency}
              >
                <MenuItem value="bjp">Bharatiya Janata Party (BJP)</MenuItem>
                <MenuItem value="inc">Indian National Congress (INC)</MenuItem>
                <MenuItem value="aap">Aam Aadmi Party (AAP)</MenuItem>
                <MenuItem value="ind">Independent Candidate</MenuItem>
              </TextField>
            </CardContent>

            <CardActions sx={{ p: 2, pt: 0 }}>
              <Button
                fullWidth
                variant="contained"
                size="large"
                disabled={!lokConstituency || !lokParty}
                onClick={() => handleSubmitVote("Lok Sabha")}
              >
                Submit Vote
              </Button>
            </CardActions>
          </Card>
        </TabPanel>

        {/* Vidhan Sabha Tab */}
        <TabPanel value={tabValue} index={1}>
          <Card sx={{ maxWidth: 600, mx: "auto" }}>
            <CardContent>
              <Box display="flex" alignItems="center" mb={3}>
                <HowToVoteIcon
                  sx={{ fontSize: 40, color: "primary.main", mr: 2 }}
                />
                <Box>
                  <Typography variant="h6" fontWeight="bold">
                    Vidhan Sabha Election 2024
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    State Legislative Assembly Election
                  </Typography>
                </Box>
              </Box>

              <TextField
                fullWidth
                select
                label="Select Your Constituency"
                margin="normal"
                value={vidhanConstituency}
                onChange={(e) => setVidhanConstituency(e.target.value)}
              >
                <MenuItem value="darbhanga-rural">Darbhanga Rural</MenuItem>
                <MenuItem value="darbhanga-city">Darbhanga City</MenuItem>
                <MenuItem value="patna-central">Patna Central</MenuItem>
                <MenuItem value="patna-west">Patna West</MenuItem>
              </TextField>

              <TextField
                fullWidth
                select
                label="Select Party / Candidate"
                margin="normal"
                value={vidhanParty}
                onChange={(e) => setVidhanParty(e.target.value)}
                disabled={!vidhanConstituency}
              >
                <MenuItem value="bjp">Bharatiya Janata Party (BJP)</MenuItem>
                <MenuItem value="rjd">Rashtriya Janata Dal (RJD)</MenuItem>
                <MenuItem value="jdu">Janata Dal (United)</MenuItem>
                <MenuItem value="ind">Independent Candidate</MenuItem>
              </TextField>
            </CardContent>

            <CardActions sx={{ p: 2, pt: 0 }}>
              <Button
                fullWidth
                variant="contained"
                size="large"
                disabled={!vidhanConstituency || !vidhanParty}
                onClick={() => handleSubmitVote("Vidhan Sabha")}
              >
                Submit Vote
              </Button>
            </CardActions>
          </Card>
        </TabPanel>

        {/* University Tab */}
        <TabPanel value={tabValue} index={2}>
          <Card sx={{ maxWidth: 600, mx: "auto" }}>
            <CardContent>
              <Box display="flex" alignItems="center" mb={3}>
                <HowToVoteIcon
                  sx={{ fontSize: 40, color: "primary.main", mr: 2 }}
                />
                <Box>
                  <Typography variant="h6" fontWeight="bold">
                    University Election 2024
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Student Union Elections
                  </Typography>
                </Box>
              </Box>

              <TextField
                fullWidth
                select
                label="Select Your University"
                margin="normal"
                value={university}
                onChange={(e) => setUniversity(e.target.value)}
              >
                <MenuItem value="du">Delhi University</MenuItem>
                <MenuItem value="jnu">Jawaharlal Nehru University</MenuItem>
                <MenuItem value="bhu">Banaras Hindu University</MenuItem>
                <MenuItem value="amu">Aligarh Muslim University</MenuItem>
              </TextField>

              <TextField
                fullWidth
                select
                label="Select Candidate"
                margin="normal"
                value={uniCandidate}
                onChange={(e) => setUniCandidate(e.target.value)}
                disabled={!university}
              >
                <MenuItem value="candidate1">Rahul Sharma - President</MenuItem>
                <MenuItem value="candidate2">Priya Singh - President</MenuItem>
                <MenuItem value="candidate3">Amit Kumar - President</MenuItem>
                <MenuItem value="nota">NOTA (None of the Above)</MenuItem>
              </TextField>
            </CardContent>

            <CardActions sx={{ p: 2, pt: 0 }}>
              <Button
                fullWidth
                variant="contained"
                size="large"
                disabled={!university || !uniCandidate}
                onClick={() => handleSubmitVote("University")}
              >
                Submit Vote
              </Button>
            </CardActions>
          </Card>
        </TabPanel>
      </Paper>

      <Snackbar
        open={openSnackbar}
        autoHideDuration={4000}
        onClose={() => setOpenSnackbar(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert severity="success" sx={{ width: "100%" }}>
          Your vote has been successfully recorded!
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Vote;
