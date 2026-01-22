import db from '../db.js';
const normalize = (val) => {
  return val === undefined || val === '' ? null : val;
};
export const createVolunteer = async (req, res) => {
  console.log(req.body);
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
      instagram
    } = req.body;

   

    const avatar =
      req.files?.avatar?.[0]?.filename || null;

    const gallery =
      req.files?.gallery
        ? req.files.gallery.map(file => file.filename)
        : [];
const linkedGroupVal=req.body.linkedGroup === 'true' || req.body.linkedGroup === true ? 1 : 0;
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
  normalize(role),
  normalize(title),
  normalize(firstName),
  normalize(lastName),
  normalize(email),
  normalize(phone),
  normalize(password),
  normalize(country),
  normalize(state),
  normalize(city),
  normalize(postalCode),
  normalize(address),
  normalize(skills),
  normalize(availability),
  normalize(workAreas),
  normalize(website),
  normalize(facebook),
  normalize(instagram),
  normalize(avatar),
  normalize(JSON.stringify(gallery)), // keep JSON stringified but normalized
  normalize(linkedGroupVal)
]);
    res.status(201).json({ message: 'Volunteer registered' });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: 'Error', error: err.message });
  }
};

// VOLUNTEER LOGIN
export const loginVolunteer = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Email and password required' });
  }

  try {
    const [rows] = await db.execute(
      'SELECT * FROM volunteers WHERE email = ? AND password = ?',
      [email.toLowerCase(), password]
    );

    if (!rows.length) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    const volunteer = rows[0];
    
    return res.status(200).json({
      success: true,
      message: 'Volunteer login successful',
     
    });

  } catch (error) {
    console.error('Volunteer Login error:', error);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
};
// export const getVolunteers = async (req, res) => {
//   const [rows] = await db.execute(
//     'SELECT * FROM volunteers ORDER BY createdAt DESC'
//   );

//   rows.forEach(v => {

//       if (Array.isArray(v.gallery)) {
//       } else if (typeof v.gallery === 'string') {
//         if (v.gallery.trim().startsWith('[')) {
//           v.gallery = JSON.parse(v.gallery);
//         } else {
//           v.gallery = v.gallery.split(',');
//         }
//       } else {
//         v.gallery = [];
//       }

//     });


//   res.json(rows);
// };
export const getVolunteerById = async (req, res) => {
  const { id } = req.params;
console.log(req.body);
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
// export const updateVolunteer = async (req, res) => {
//   const { id } = req.params;
// Object.keys(req.body).forEach(key => {
//   if (req.body[key] === undefined) {
//     req.body[key] = null;
//   }
// });

//   const {
//     role, title, firstName, lastName,
//     phone, postalCode, address,
//     skills, availability, workAreas,
//     website, facebook, instagram, 
//   } = req.body;

//   const avatar = req.files?.avatar?.[0]?.filename??null;
//   const gallery = req.files?.gallery
//     ? req.files.gallery.map(f => f.filename)
//     : null;
//   const linkedGroupVal = req.body.linkedGroup === 'true' || req.body.linkedGroup === true ? 1 : 0;
//   const sql = `
//     UPDATE volunteers SET
//       role=?, title=?, firstName=?, lastName=?,
//       phone=?, postalCode=?, address=?,
//       skills=?, availability=?, workAreas=?,
//       website=?, facebook=?, instagram=?,
//       linkedGroup=?,
//       avatar=COALESCE(?, avatar),
//       gallery=COALESCE(?, gallery)
//     WHERE id=?
//   `;

//   await db.execute(sql, [
//     role, title, firstName, lastName,
//     phone, postalCode, address,
//     skills, availability, workAreas,
//     website, facebook, instagram,
//     linkedGroupVal,
//     avatar,
//     gallery ? JSON.stringify(gallery) : null,
//     id
//   ]);

//   res.json({ message: 'Volunteer updated' });
// };
// export const updateVolunteerStatus = async (req, res) => {
//   const { id } = req.params;
//   const { status } = req.body;

//   await db.execute(
//     'UPDATE volunteers SET status=? WHERE id=?',
//     [status, id]
//   );

//   res.json({ message: `Volunteer ${status}` });
// };
// export const deleteVolunteer = async (req, res) => {
//   const { id } = req.params;

//   await db.execute(
//     'DELETE FROM volunteers WHERE id=?',
//     [id]
//   );

//   res.json({ message: 'Volunteer deleted' });
// };
