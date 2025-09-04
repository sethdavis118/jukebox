import express from "express";
const router = express.Router();
export default router;

import { getTracks, getTrack } from "#db/queries/tracks";

router.get("/", async (req, res) => {
  const result = await getTracks();
  return res.send(result);
});

router.get("/:id", async (req, res) => {
  const { id } = req.params;
  if (!/^-?\d+(\.\d+)?$/.test(id) || id < 0) {
    return res.status(400).send("Invalid id.");
  }
  const result = await getTrack(id);
  if (!result) {
    return res.status(404).send("No track found by that id.");
  }
  return res.send(result);
});
