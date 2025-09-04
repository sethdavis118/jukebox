import express from "express";
const app = express();
export default app;
import tracksRoutes from "#api/tracks";
import playlistsRoutes from "#api/playlists";

app.use(express.json());

app.use("/tracks", tracksRoutes);

app.use("/playlists", playlistsRoutes);
