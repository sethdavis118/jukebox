import {
  getPlaylists,
  getPlaylist,
  createPlaylist,
} from "#db/queries/playlists";
import {
  getTracksById,
  getTrack,
  checkTracksInPlaylist,
} from "#db/queries/tracks";
import { createPlaylists_Tracks } from "#db/queries/playlists_tracks";
import express from "express";
const router = express.Router();
export default router;

router.get("/", async (req, res) => {
  const result = await getPlaylists();
  return res.send(result);
});

router.get("/:id", async (req, res) => {
  const { id } = req.params;
  if (!/^-?\d+(\.\d+)?$/.test(id) || id < 0) {
    return res.status(400).send("Invalid id.");
  }
  const result = await getPlaylist(id);
  if (!result) {
    return res.status(404).send("No folder found by that id.");
  }
  return res.send(result);
});

router.post("/", async (req, res) => {
  const { id } = req.params;
  if (!req.body) {
    return res.status(400).send("No input provided.");
  }
  const { name, description } = req.body;
  if (name === undefined || description === undefined) {
    return res.status(400).send("Invalid data provided.");
  }
  const result = await createPlaylist(name, description);
  return res.status(201).send(result);
});

router.get("/:id/tracks", async (req, res) => {
  const { id } = req.params;
  if (!/^-?\d+(\.\d+)?$/.test(id) || id < 0) {
    return res.status(400).send("Invalid id.");
  }
  const result = await getTracksById(id);
  if (!result[0]) {
    return res.status(404).send("No track found by that id.");
  }
  return res.send(result);
});

router.post("/:id/tracks", async (req, res) => {
  const { id } = req.params;
  if (!/^-?\d+(\.\d+)?$/.test(id) || id < 0) {
    return res.status(400).send("Invalid id.");
  }
  if (!req.body) {
    return res.status(400).send("No data provided.");
  }
  const { trackId } = req.body;
  if (!/^-?\d+(\.\d+)?$/.test(trackId) || trackId < 0) {
    return res.status(400).send("Invalid id.");
  }
  const playlistCheck = await getPlaylist(id);
  if (!playlistCheck) {
    return res.status(404).send("No folder found by that id.");
  }
  const trackCheck = await getTrack(trackId);
  if (!trackCheck) {
    return res.status(400).send("No folder found by that id.");
  }
  const trackExistsCheck = await checkTracksInPlaylist(trackId, id);
  if (trackExistsCheck) {
    return res.status(400).send("Track by that id already exists in playlist.");
  }
  if (!trackId) {
    return res.status(400).send("Invalid data provided.");
  }
  const result = await createPlaylists_Tracks(id, trackId);
  return res.status(201).send(result);
});
