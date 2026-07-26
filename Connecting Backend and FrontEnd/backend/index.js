import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.send("Server is ready...");
});

app.get("/api/apps", (req, res) => {
  const apps = [
    {
      id: 1,
      title: "WhatsApp",
      content:
        "A messaging app for chatting, voice calls, video calls, and sharing media.",
    },
    {
      id: 2,
      title: "Instagram",
      content:
        "A social media platform for sharing photos, videos, stories, and reels.",
    },
    {
      id: 3,
      title: "Spotify",
      content:
        "A music streaming app with millions of songs, podcasts, and playlists.",
    },
    {
      id: 4,
      title: "Google Maps",
      content:
        "A navigation app that provides maps, directions, live traffic, and nearby places.",
    },
    {
      id: 5,
      title: "Notion",
      content:
        "A productivity app for taking notes, managing tasks, and organizing projects.",
    },
  ];
  res.send(apps);
});

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`server is ready at ${port}`);
});
