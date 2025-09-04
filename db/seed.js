import db from "#db/client";
import { faker } from "@faker-js/faker";
import { createPlaylist } from "./queries/playlists.js";
import { createTrack } from "./queries/tracks.js";
import { createPlaylists_Tracks } from "./queries/playlists_tracks.js";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  // TODO
  for (let i = 0; i < 10; i++) {
    const playlist = await createPlaylist(
      faker.commerce.productName(),
      faker.commerce.productDescription()
    );
  }

  for (let i = 0; i < 20; i++) {
    const track = await createTrack(
      faker.word.words({ min: 1, max: 5 }),
      faker.number.int({ min: 60000, max: 600000 })
    );
  }

  // Thanks to Alex for coming up with the while-loop idea.
  // Makes sure we don't have duplicates, violating the UNIQUE in the schema.
  let number = 0;
  while (number < 15) {
    try {
      const playlists_tracks = await createPlaylists_TracksSeed();
      number++;
    } catch (error) {
      continue;
    }
  }
}
