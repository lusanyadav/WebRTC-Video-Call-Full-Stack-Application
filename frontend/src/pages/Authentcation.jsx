import React, { useState, useEffect, useContext } from "react";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import CssBaseline from "@mui/material/CssBaseline";
import TextField from "@mui/material/TextField";
import Link from "@mui/material/Link";
import Paper from "@mui/material/Paper";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import Typography from "@mui/material/Typography";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { Snackbar } from "@mui/material";
import AuthContext from "../contexts/AuthContext";

const defaultTheme = createTheme();

const Authentication = () => {
  const [fullname, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [messages, setMessages] = useState("");
  const [formState, setFormState] = useState(0);
  const [open, setOpen] = useState(false);
  const [bgImage, setBgImage] = useState("");

  useEffect(() => {
    const url = `url(https://picsum.photos/1920/1080?random=${Date.now()})`;
    setBgImage(url);
  }, []);

  const { handleLogin, handleRegister } = useContext(AuthContext);

  const handleAuth = async() => {
    try {
      if (formState === 0) {
        const result = await handleLogin(username, password);
        setMessages(result);
        setOpen(true);
        setError("");
        setFullName("");
        setUsername("");
        setPassword("");
      }
      if (formState === 1) {
        const result = await handleRegister(fullname, username, password);
        setMessages(result);
        setOpen(true);
        setError("");
        setFormState(0);
        setFullName("");
        setUsername("");
        setPassword("");
      }
    } catch (error) {
      console.log(error)
      setError(error);
    }
  }

  return (
    <ThemeProvider theme={defaultTheme}>
      <Grid container component="main" sx={{ height: "100vh" }}>
        <CssBaseline />

        {/* Left Image Section */}
        <Grid
          size={{ xs: false, sm: 4, md: 7 }}
          sx={{
            backgroundImage: bgImage,
            backgroundRepeat: "no-repeat",
            backgroundColor: (t) =>
              t.palette.mode === "light"
                ? t.palette.grey[50]
                : t.palette.grey[900],
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />

        {/* Right Form Section */}
        <Grid
          size={{ xs: 12, sm: 8, md: 5 }}
          component={Paper}
          elevation={6}
          square
        >
          <Box
            sx={{
              my: 8,
              mx: 4,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <Avatar sx={{ m: 1, bgcolor: "secondary.main" }}>
              <LockOutlinedIcon />
            </Avatar>

            <Box sx={{ mt: 2 }}>
              <Button
                variant={formState === 0 ? "contained" : ""}
                onClick={() => {
                  setFormState(0);
                  setFullName("");
                  setUsername("");
                  setPassword("");
                  setError("");
                }}
                sx={{ mr: 1 }}
              >
                Sign In
              </Button>
              <Button
                variant={formState === 1 ? "contained" : ""}
                onClick={() => {
                  setFormState(1);
                  setFullName("");
                  setUsername("");
                  setPassword("");
                  setError("");
                }}
              >
                Sign Up
              </Button>
            </Box>

            <Box component="form" noValidate sx={{ mt: 2 }}>
              {formState === 1 ? (
                <TextField
                  margin="normal"
                  required
                  fullWidth
                  label="Full Name"
                  id="fullname"
                  name="fullname"
                  autoFocus
                  value={fullname}
                  onChange={(e) => {
                    setFullName(e.target.value);
                  }}
                />
              ) : (
                <></>
              )}
              <TextField
                margin="normal"
                required
                fullWidth
                name="username"
                id="username"
                label="Username"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                }}
              />

              <TextField
                margin="normal"
                required
                fullWidth
                id="password"
                name="password"
                label="Password"
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                }}
              />
              <p style={{color:"red"}}>{error }</p>
              <Button fullWidth variant="contained" sx={{ mt: 3, mb: 2 }}
              onClick={handleAuth}>
                {formState === 0 ? "Log in" : "Register"}
              </Button>
            </Box>
          </Box>
        </Grid>
      </Grid>
      <Snackbar
        open={open}
        autoHideDuration={3000}
        message={messages}
        onClose={() => {
          setOpen(false);
        }}
      />
    </ThemeProvider>
  );
};

export default Authentication;
