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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  DialogContentText,
} from "@mui/material";
import { useState, useEffect } from "react";
import HowToVoteIcon from "@mui/icons-material/HowToVote";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

interface VoteRecord {
  id: number;
  electionType: string;
  constituency: string;
  party: string;
  date: string;
  status: string;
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
  const [openConfirmDialog, setOpenConfirmDialog] = useState(false);
  const [pendingVote, setPendingVote] = useState<any>(null);

  // Lok Sabha State
  const [lokConstituency, setLokConstituency] = useState("");
  const [lokParty, setLokParty] = useState("");

  // Vidhan Sabha State
  const [vidhanConstituency, setVidhanConstituency] = useState("");
  const [vidhanParty, setVidhanParty] = useState("");

  // University State
  const [university, setUniversity] = useState("");
  const [uniCandidate, setUniCandidate] = useState("");

  // Track submitted votes
  const [submittedVotes, setSubmittedVotes] = useState<VoteRecord[]>([]);
  const [hasVotedLokSabha, setHasVotedLokSabha] = useState(false);
  const [hasVotedVidhanSabha, setHasVotedVidhanSabha] = useState(false);
  const [hasVotedUniversity, setHasVotedUniversity] = useState(false);

  // Load votes from localStorage on mount
  useEffect(() => {
    const savedVotes = localStorage.getItem("userVotes");
    if (savedVotes) {
      const votes: VoteRecord[] = JSON.parse(savedVotes);
      setSubmittedVotes(votes);

      // Check which elections user has already voted in
      votes.forEach((vote) => {
        if (vote.electionType === "Lok Sabha Election")
          setHasVotedLokSabha(true);
        if (vote.electionType === "Vidhan Sabha Election")
          setHasVotedVidhanSabha(true);
        if (vote.electionType === "University Election")
          setHasVotedUniversity(true);
      });
    }
  }, []);

  const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const handleOpenConfirmDialog = (
    electionType: string,
    constituency: string,
    party: string
  ) => {
    setPendingVote({ electionType, constituency, party });
    setOpenConfirmDialog(true);
  };

  const handleConfirmVote = () => {
    if (!pendingVote) return;

    const newVote: VoteRecord = {
      id: Date.now(),
      electionType: pendingVote.electionType,
      constituency: pendingVote.constituency,
      party: pendingVote.party,
      date: new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      status: "Verified",
    };

    const updatedVotes = [...submittedVotes, newVote];
    setSubmittedVotes(updatedVotes);
    localStorage.setItem("userVotes", JSON.stringify(updatedVotes));

    // Mark this election as voted
    if (pendingVote.electionType === "Lok Sabha Election") {
      setHasVotedLokSabha(true);
      setLokConstituency("");
      setLokParty("");
    } else if (pendingVote.electionType === "Vidhan Sabha Election") {
      setHasVotedVidhanSabha(true);
      setVidhanConstituency("");
      setVidhanParty("");
    } else if (pendingVote.electionType === "University Election") {
      setHasVotedUniversity(true);
      setUniversity("");
      setUniCandidate("");
    }

    setOpenConfirmDialog(false);
    setOpenSnackbar(true);
    setPendingVote(null);
  };

  const handleCancelVote = () => {
    setOpenConfirmDialog(false);
    setPendingVote(null);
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
          {hasVotedLokSabha ? (
            <Box sx={{ maxWidth: 600, mx: "auto", textAlign: "center", py: 4 }}>
              <CheckCircleIcon
                sx={{ fontSize: 80, color: "success.main", mb: 2 }}
              />
              <Typography variant="h6" fontWeight="bold" mb={1}>
                Vote Already Cast
              </Typography>
              <Typography variant="body2" color="text.secondary">
                You have already voted in the Lok Sabha Election. You can only
                vote once per election.
              </Typography>
            </Box>
          ) : (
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
                  <MenuItem value="Bharatiya Janata Party (BJP)">
                    Bharatiya Janata Party (BJP)
                  </MenuItem>
                  <MenuItem value="Indian National Congress (INC)">
                    Indian National Congress (INC)
                  </MenuItem>
                  <MenuItem value="Aam Aadmi Party (AAP)">
                    Aam Aadmi Party (AAP)
                  </MenuItem>
                  <MenuItem value="Independent Candidate">
                    Independent Candidate
                  </MenuItem>
                </TextField>
              </CardContent>

              <CardActions sx={{ p: 2, pt: 0 }}>
                <Button
                  fullWidth
                  variant="contained"
                  size="large"
                  disabled={!lokConstituency || !lokParty}
                  onClick={() =>
                    handleOpenConfirmDialog(
                      "Lok Sabha Election",
                      lokConstituency,
                      lokParty
                    )
                  }
                >
                  Submit Vote
                </Button>
              </CardActions>
            </Card>
          )}
        </TabPanel>

        {/* Vidhan Sabha Tab */}
        <TabPanel value={tabValue} index={1}>
          {hasVotedVidhanSabha ? (
            <Box sx={{ maxWidth: 600, mx: "auto", textAlign: "center", py: 4 }}>
              <CheckCircleIcon
                sx={{ fontSize: 80, color: "success.main", mb: 2 }}
              />
              <Typography variant="h6" fontWeight="bold" mb={1}>
                Vote Already Cast
              </Typography>
              <Typography variant="body2" color="text.secondary">
                You have already voted in the Vidhan Sabha Election. You can
                only vote once per election.
              </Typography>
            </Box>
          ) : (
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
                  <MenuItem value="Darbhanga Rural">Darbhanga Rural</MenuItem>
                  <MenuItem value="Darbhanga City">Darbhanga City</MenuItem>
                  <MenuItem value="Patna Central">Patna Central</MenuItem>
                  <MenuItem value="Patna West">Patna West</MenuItem>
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
                  <MenuItem value="Bharatiya Janata Party (BJP)">
                    Bharatiya Janata Party (BJP)
                  </MenuItem>
                  <MenuItem value="Rashtriya Janata Dal (RJD)">
                    Rashtriya Janata Dal (RJD)
                  </MenuItem>
                  <MenuItem value="Janata Dal (United)">
                    Janata Dal (United)
                  </MenuItem>
                  <MenuItem value="Independent Candidate">
                    Independent Candidate
                  </MenuItem>
                </TextField>
              </CardContent>

              <CardActions sx={{ p: 2, pt: 0 }}>
                <Button
                  fullWidth
                  variant="contained"
                  size="large"
                  disabled={!vidhanConstituency || !vidhanParty}
                  onClick={() =>
                    handleOpenConfirmDialog(
                      "Vidhan Sabha Election",
                      vidhanConstituency,
                      vidhanParty
                    )
                  }
                >
                  Submit Vote
                </Button>
              </CardActions>
            </Card>
          )}
        </TabPanel>

        {/* University Tab */}
        <TabPanel value={tabValue} index={2}>
          {hasVotedUniversity ? (
            <Box sx={{ maxWidth: 600, mx: "auto", textAlign: "center", py: 4 }}>
              <CheckCircleIcon
                sx={{ fontSize: 80, color: "success.main", mb: 2 }}
              />
              <Typography variant="h6" fontWeight="bold" mb={1}>
                Vote Already Cast
              </Typography>
              <Typography variant="body2" color="text.secondary">
                You have already voted in the University Election. You can only
                vote once per election.
              </Typography>
            </Box>
          ) : (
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
                  <MenuItem value="Delhi University">Delhi University</MenuItem>
                  <MenuItem value="Jawaharlal Nehru University">
                    Jawaharlal Nehru University
                  </MenuItem>
                  <MenuItem value="Banaras Hindu University">
                    Banaras Hindu University
                  </MenuItem>
                  <MenuItem value="Aligarh Muslim University">
                    Aligarh Muslim University
                  </MenuItem>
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
                  <MenuItem value="Rahul Sharma - President">
                    Rahul Sharma - President
                  </MenuItem>
                  <MenuItem value="Priya Singh - President">
                    Priya Singh - President
                  </MenuItem>
                  <MenuItem value="Amit Kumar - President">
                    Amit Kumar - President
                  </MenuItem>
                  <MenuItem value="NOTA (None of the Above)">
                    NOTA (None of the Above)
                  </MenuItem>
                </TextField>
              </CardContent>

              <CardActions sx={{ p: 2, pt: 0 }}>
                <Button
                  fullWidth
                  variant="contained"
                  size="large"
                  disabled={!university || !uniCandidate}
                  onClick={() =>
                    handleOpenConfirmDialog(
                      "University Election",
                      university,
                      uniCandidate
                    )
                  }
                >
                  Submit Vote
                </Button>
              </CardActions>
            </Card>
          )}
        </TabPanel>
      </Paper>

      {/* Confirmation Dialog */}
      <Dialog
        open={openConfirmDialog}
        onClose={handleCancelVote}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          <Box display="flex" alignItems="center">
            <HowToVoteIcon sx={{ mr: 1, color: "primary.main" }} />
            Confirm Your Vote
          </Box>
        </DialogTitle>
        <DialogContent>
          <DialogContentText>
            <Typography variant="body1" mb={2}>
              Please confirm your vote details:
            </Typography>
            <Box sx={{ bgcolor: "grey.100", p: 2, borderRadius: 1, mb: 2 }}>
              <Typography variant="body2" color="text.secondary" mb={1}>
                <strong>Election:</strong> {pendingVote?.electionType}
              </Typography>
              <Typography variant="body2" color="text.secondary" mb={1}>
                <strong>Constituency:</strong> {pendingVote?.constituency}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                <strong>Voting For:</strong> {pendingVote?.party}
              </Typography>
            </Box>
            <Alert severity="warning">
              Once submitted, you cannot change or revote in this election.
              Please verify your choice carefully.
            </Alert>
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={handleCancelVote} color="inherit">
            Cancel
          </Button>
          <Button onClick={handleConfirmVote} variant="contained" autoFocus>
            Confirm & Submit Vote
          </Button>
        </DialogActions>
      </Dialog>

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
