import React, { useContext, useEffect, useState } from "react";
import AuthContext from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import { IconButton, Container } from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";

const HistoryComponent = () => {
  const { getHistoryOfUser } = useContext(AuthContext);
  const [meetings, setMeetings] = useState([]);
  const routeTo = useNavigate();

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const history = await getHistoryOfUser();
        setMeetings(history);
      } catch (error) {
        console.log(error);
      }
    };
    fetchHistory();
  }, []);

  let formateDate = (dateString) => {
    const date = new Date(dateString);
    const day = date.getDate().toString().padStart(2, "0");
    const month = (date.getMonth() + 1).toString().padStart(2, "0");
    const year = date.getFullYear();

    return `${day}/${month}/${year}`;
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 2 }}>
      <IconButton
        onClick={() => {
          routeTo("/home");
        }}
        sx={{ mb: 2 }}
      >
        <HomeIcon />
      </IconButton>

      {/* Added a responsive container for the cards */}
      <div className="historyContainer">
        {meetings.length > 0 ? (
          meetings.map((e, index) => {
            return (
              <Card
                key={index}
                variant="outlined"
                sx={{ borderRadius: "10px" }}
              >
                <CardContent>
                  <Typography
                    gutterBottom
                    sx={{ color: "text.secondary", fontSize: 14 }}
                  >
                    Code: <b>{e.meetingCode}</b>
                  </Typography>
                  <Typography sx={{ color: "text.primary", fontWeight: 500 }}>
                    Date: {formateDate(e.date)}
                  </Typography>
                </CardContent>
              </Card>
            );
          })
        ) : (
          <Typography>No history available</Typography>
        )}
      </div>
    </Container>
  );
};

export default HistoryComponent;