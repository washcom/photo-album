import React from 'react';
import { Typography, AppBar, Toolbar, Container, Grid, CardMedia, CardContent, CardActions } from "@mui/material";
import PhotoCamera from "@mui/icons-material/PhotoCamera";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { ContainerDiv, StyledButton, StyledCard, StyledTypography } from './Styles'; // Import styles

const theme = createTheme();

const App = () => {
  const cards = [1, 2, 3, 4, 5, 6, 7, 8, 9];

  return (
    <ThemeProvider theme={theme}>
      {/* Fixed AppBar at the top */}
      <AppBar position="fixed">
        <Toolbar>
          <PhotoCamera />
          <Typography variant="h6">Photo Album</Typography>
        </Toolbar>
      </AppBar>

      <main>
        {/* Ensures content starts below fixed AppBar */}
        <ContainerDiv>
          <Container maxWidth="sm" sx={{ paddingTop: "80px" }}> 
            {/* Adjust paddingTop to avoid being overlapped by AppBar */}
            <StyledTypography variant="h2" align="center" gutterBottom>
              Photo Album
            </StyledTypography>
            <StyledTypography variant="h5" align="center" paragraph>
              Hello everyone, this is a photo album, and I am trying to make this sentence as long as possible so we can see how it looks on the screen.
            </StyledTypography>

            {/* Buttons */}
            <Grid container spacing={2} justifyContent="center">
              <Grid item>
                <StyledButton variant="contained" color="primary">
                  See my photos
                </StyledButton>
              </Grid>
              <Grid item>
                <StyledButton variant="outlined" color="primary">
                  Secondary action
                </StyledButton>
              </Grid>
            </Grid>

            {/* Cards should appear just below the buttons */}
            <Grid container justifyContent="center" spacing={2} sx={{ marginTop: "20px" }}>
              {cards.map((card) => (
                <Grid item key={card} xs={12} sm={6} md={4}>
                  <StyledCard>
                    <CardMedia
                      component="img"
                      height="200"
                      image={`https://picsum.photos/400/200?random=${Math.random()}`}
                      title="Random Image"
                    />
                    <CardContent>
                      <Typography variant="h5" gutterBottom>
                        Heading
                      </Typography>
                      <Typography>This is a media section you can use to describe the content.</Typography>
                    </CardContent>
                    <CardActions>
                      <StyledButton size="small" color="primary">View</StyledButton>
                      <StyledButton size="small" color="primary">Edit</StyledButton>
                    </CardActions>
                  </StyledCard>
                </Grid>
              ))}
            </Grid>
          </Container>
        </ContainerDiv>
      </main>
      <footer>
        <Typography variant='h6' align='center' gutterBottom>Footer</Typography>
        <Typography variant='subtitle1' align='center' color='textSecondary'>
          Something to give footer a purpose !!!!
        </Typography>
      </footer>
    </ThemeProvider>
  );
};

export default App;
