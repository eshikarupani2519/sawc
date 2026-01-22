import db from '../db.js';
export const createVolunteer = async (req, res) => {
  try {
    const {
      role,
      title,
      firstName,
      lastName,
      email,
      phone,
      password,
      country,
      state,
      city,
      postalCode,
      address,
      skills,
      availability,
      workAreas,
      website,
      facebook,
      instagram,
    } = req.body;

    const hashedPassword =  password;

    const avatar =
      req.files?.avatar?.[0]?.filename || null;

    const gallery =
      req.files?.gallery
        ? req.files.gallery.map(file => file.filename)
        : [];
const linkedGroupVal=req.body.linkedGroup === 'true' || req.body.linkedGroup === true ? 1 : 0;
console.log(req);
    const sql = `
      INSERT INTO volunteers (
        role, title, firstName, lastName,
        email, phone, password,
        country, state, city, postalCode, address,
        skills, availability, workAreas,
        website, facebook, instagram,
        avatar, gallery, linkedGroup
      )
      VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
    `;

    await db.execute(sql, [
      role,
      title,
      firstName,
      lastName,
      email,
      phone,
      hashedPassword,
      country,
      state,
      city,
      postalCode,
      address,
      skills,
      availability,
      workAreas,
      website,
      facebook,
      instagram,
      avatar,
      JSON.stringify(gallery),
      linkedGroupVal
    ]);

    res.status(201).json({ message: 'Volunteer registered' });

  } catch (err) {
    res.status(500).json({ message: 'Error', error: err.message });
  }
};
export const getVolunteers = async (req, res) => {
  const [rows] = await db.execute(
    'SELECT * FROM volunteers ORDER BY createdAt DESC'
  );

  rows.forEach(v => {

      if (Array.isArray(v.gallery)) {
      } else if (typeof v.gallery === 'string') {
        if (v.gallery.trim().startsWith('[')) {
          v.gallery = JSON.parse(v.gallery);
        } else {
          v.gallery = v.gallery.split(',');
        }
      } else {
        v.gallery = [];
      }

    });


  res.json(rows);
};
export const getVolunteerById = async (req, res) => {
  const { id } = req.params;

  const [rows] = await db.execute(
    'SELECT * FROM volunteers WHERE id=?',
    [id]
  );
  
  if (!rows.length) {
    return res.status(404).json({ message: 'Volunteer not found' });
  }
const v = rows[0];

    if (Array.isArray(v.gallery)) {
    } else if (typeof v.gallery === 'string') {
      if (v.gallery.trim().startsWith('[')) {
        v.gallery = JSON.parse(v.gallery);
      } else {
        v.gallery = v.gallery.split(',');
      }
    } else {
      v.gallery = [];
    }

  res.json(rows[0]);
};
export const updateVolunteer = async (req, res) => {
  const { id } = req.params;
Object.keys(req.body).forEach(key => {
  if (req.body[key] === undefined) {
    req.body[key] = null;
  }
});

  const {
    role, title, firstName, lastName,
    phone, postalCode, address,
    skills, availability, workAreas,
    website, facebook, instagram, 
  } = req.body;

  const avatar = req.files?.avatar?.[0]?.filename??null;
  const gallery = req.files?.gallery
    ? req.files.gallery.map(f => f.filename)
    : null;
  const linkedGroupVal = req.body.linkedGroup === 'true' || req.body.linkedGroup === true ? 1 : 0;
  const sql = `
    UPDATE volunteers SET
      role=?, title=?, firstName=?, lastName=?,
      phone=?, postalCode=?, address=?,
      skills=?, availability=?, workAreas=?,
      website=?, facebook=?, instagram=?,
      linkedGroup=?,
      avatar=COALESCE(?, avatar),
      gallery=COALESCE(?, gallery)
    WHERE id=?
  `;

  await db.execute(sql, [
    role, title, firstName, lastName,
    phone, postalCode, address,
    skills, availability, workAreas,
    website, facebook, instagram,
    linkedGroupVal,
    avatar,
    gallery ? JSON.stringify(gallery) : null,
    id
  ]);

  res.json({ message: 'Volunteer updated' });
};
export const updateVolunteerStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  await db.execute(
    'UPDATE volunteers SET status=? WHERE id=?',
    [status, id]
  );

  res.json({ message: `Volunteer ${status}` });
};
export const deleteVolunteer = async (req, res) => {
  const { id } = req.params;

  await db.execute(
    'DELETE FROM volunteers WHERE id=?',
    [id]
  );

  res.json({ message: 'Volunteer deleted' });
};
