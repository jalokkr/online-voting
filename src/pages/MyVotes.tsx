import {
  Box,
  Typography,
  Paper,
  Card,
  CardContent,
  Chip,
  Divider,
} from "@mui/material";
import { useEffect, useState } from "react";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import HowToVoteIcon from "@mui/icons-material/HowToVote";

interface VoteRecord {
  id: number;
  electionType: string;
  constituency: string;
  party: string;
  date: string;
  status: string;
}

const MyVotes: React.FC = () => {
  const [votes, setVotes] = useState<VoteRecord[]>([]);

  // Load votes from localStorage
  useEffect(() => {
    const savedVotes = localStorage.getItem("userVotes");
    if (savedVotes) {
      setVotes(JSON.parse(savedVotes));
    }
  }, []);

  return (
    <Box>
      <Typography variant="h4" fontWeight="bold" mb={1}>
        My Voting History
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={3}>
        View all your previous votes and their verification status
      </Typography>

      {votes.length === 0 ? (
        <Paper sx={{ p: 4, textAlign: "center" }}>
          <HowToVoteIcon
            sx={{ fontSize: 60, color: "text.secondary", mb: 2 }}
          />
          <Typography variant="h6" color="text.secondary">
            No votes cast yet
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Your voting history will appear here once you cast your first vote
          </Typography>
        </Paper>
      ) : (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
          {votes.map((vote) => (
            <Card elevation={2} key={vote.id}>
              <CardContent>
                <Box
                  display="flex"
                  justifyContent="space-between"
                  alignItems="flex-start"
                  mb={2}
                >
                  <Box display="flex" alignItems="center">
                    <HowToVoteIcon sx={{ color: "primary.main", mr: 1 }} />
                    <Typography variant="h6" fontWeight="bold">
                      {vote.electionType}
                    </Typography>
                  </Box>
                  <Chip
                    icon={<CheckCircleIcon />}
                    label={vote.status}
                    color="success"
                    size="small"
                  />
                </Box>

                <Divider sx={{ mb: 2 }} />

                <Box display="flex" alignItems="center" mb={1.5}>
                  <LocationOnIcon
                    sx={{ fontSize: 20, color: "text.secondary", mr: 1 }}
                  />
                  <Box>
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      display="block"
                    >
                      Constituency
                    </Typography>
                    <Typography variant="body1" fontWeight={500}>
                      {vote.constituency}
                    </Typography>
                  </Box>
                </Box>

                <Box display="flex" alignItems="center" mb={1.5}>
                  <HowToVoteIcon
                    sx={{ fontSize: 20, color: "text.secondary", mr: 1 }}
                  />
                  <Box>
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      display="block"
                    >
                      Voted For
                    </Typography>
                    <Typography variant="body1" fontWeight={500}>
                      {vote.party}
                    </Typography>
                  </Box>
                </Box>

                <Box display="flex" alignItems="center">
                  <CalendarTodayIcon
                    sx={{ fontSize: 20, color: "text.secondary", mr: 1 }}
                  />
                  <Box>
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      display="block"
                    >
                      Date
                    </Typography>
                    <Typography variant="body1" fontWeight={500}>
                      {vote.date}
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>
      )}
    </Box>
  );
};

export default MyVotes;
