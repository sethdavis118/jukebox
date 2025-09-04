import db from "#db/client";

export async function createTrack(name, duration) {
  const SQL = `
   INSERT INTO tracks(name, duration_ms) 
   VALUES($1, $2)
    RETURNING *
    `;
  const result = await db.query(SQL, [name, duration]);
  return result.rows[0];
}

export async function getTracks() {
  const SQL = `
    SELECT *
    FROM tracks
    `;
  const { rows } = await db.query(SQL);
  return rows;
}

export async function getTrack(id) {
  const SQL = `
      SELECT *
      FROM tracks
      WHERE tracks.id = $1
  `;
  const { rows } = await db.query(SQL, [id]);
  return rows[0];
}

export async function getTracksById(id) {
  const sql = `
  SELECT DISTINCT tracks.*
  FROM
    playlists_tracks
    JOIN tracks ON playlists_tracks.track_id = tracks.id
    JOIN playlists ON playlists_tracks.playlist_id = playlists.id
  WHERE
    playlists.id = $1
  `;
  const { rows: tracks } = await db.query(sql, [id]);
  return tracks;
}

export async function checkTracksInPlaylist(track_id, playlist_id) {
  const sql = `
  SELECT tracks.*
  FROM
    playlists_tracks
    JOIN tracks ON playlists_tracks.track_id = tracks.id
    JOIN playlists ON playlists_tracks.playlist_id = playlists.id
  WHERE
    playlists.id = $2
    AND tracks.id = $1
  `;
  const { rows: tracks } = await db.query(sql, [track_id, playlist_id]);
  return tracks[0];
}
