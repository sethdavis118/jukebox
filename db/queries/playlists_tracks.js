import db from "#db/client";

export async function createPlaylists_TracksSeed() {
  const SQL = `
    INSERT INTO playlists_tracks (playlist_id, track_id)
    VALUES((SELECT id FROM playlists ORDER BY RANDOM() LIMIT 1),
(SELECT id FROM tracks ORDER BY RANDOM() LIMIT 1)) 
    RETURNING *
    `;
  const result = await db.query(SQL);
  return result.rows;
}

export async function createPlaylists_Tracks(playlist_id, track_id) {
  const SQL = `
    INSERT INTO playlists_tracks(playlist_id, track_id)
    VALUES ($1, $2)
    RETURNING *
    `;
  const { rows } = await db.query(SQL, [playlist_id, track_id]);
  return rows[0];
}

// export async function checkPlaylist(playlist_id, track_id) {
//     const SQL = `
//     SELECT *
//     FROM playlists`
// }
