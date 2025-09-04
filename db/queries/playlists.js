import db from "#db/client";

export async function createPlaylist(name, description) {
  const SQL = `
    INSERT INTO playlists (name, description)
    VALUES($1, $2) 
    RETURNING *
    `;
  const result = await db.query(SQL, [name, description]);
  return result.rows[0];
}

export async function getPlaylists() {
  const SQL = `
    SELECT *
    FROM playlists
    `;
  const { rows } = await db.query(SQL);
  return rows;
}

export async function getPlaylist(id) {
  const SQL = `
      SELECT *
      FROM playlists
      WHERE playlists.id = $1
  `;
  const { rows } = await db.query(SQL, [id]);
  return rows[0];
}
