import db from '../db.js';
export const createNgo =async (req, res) => {
  try {
    const {
      title,
      firstName,
      lastName,
      position,
      email,

      ngoName,
      ngoEmail,
      phone,
      country,
      state,
      city,
      address,
      postalAddress,
      street,
      website,

      categories,
      activities,
      activityDetails,
      geographicArea,
      memberCount,
      staffCount,

      facebook,
      twitter,
      youtube,
      myspace,
      flickr,
      instagram,
      comments,

      password
    } = req.body;
    const logo =
      req.files?.logo ? req.files.logo[0].filename : null;

    const banner =
      req.files?.banner ? req.files.banner[0].filename : null;

    const images =
  req.files?.images
    ? JSON.stringify(req.files.images.map(f => f.filename))
    : null;

const memberCountVal =
  memberCount === '' || memberCount === undefined ? null : Number(memberCount);

const staffCountVal =
  staffCount === '' || staffCount === undefined ? null : Number(staffCount);

    const sql = `
      INSERT INTO ngos (
        title, firstName, lastName, position, email,
  ngoName, ngoEmail, phone,
  country, state, city, address, postalAddress, street, website,
  categories, activities, activityDetails,
  geographicArea, memberCount, staffCount,
  facebook, twitter, youtube, myspace, flickr, instagram, comments,
  password, logo, banner, images
      ) VALUES (
        ?,?,?,?,?,?,?,?,?,?,
        ?,?,?,?,?,?,?,?,?,?,
        ?,?,?,?,?,?,?,?,?,?,
        ?,?
      )
    `;

    const values = [
      title,
      firstName,
      lastName,
      position,
      email,

      ngoName,
      ngoEmail,
      phone,
      country,
      state,
      city,

      address,
      postalAddress,
      street,
      website,

      categories,       
      activities,       
      activityDetails,
      geographicArea,
      memberCountVal,
      staffCountVal,

      facebook,
      twitter,
      youtube,
      myspace,
      flickr,
      instagram,
      comments,
      password,

      logo,
      banner,
      images
    ];

    const [result] = await db.execute(sql, values);
    return res.status(201).json({
      success: true,
      message: 'NGO created successfully',
      ngoId: result.insertId
    });

  } catch (error) {
    // console.error('Create NGO Exception:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

export const getNgos = async (req, res) => {
  const [rows] = await db.execute(
    'SELECT * FROM ngos ORDER BY createdAt DESC'
  );

  rows.forEach(ngo => {

    if (typeof ngo.categories === 'string') {
      if (ngo.categories.trim().startsWith('[')) {
        ngo.categories = JSON.parse(ngo.categories);
      } else {
        ngo.categories = ngo.categories.split(',').map(v => v.trim());
      }
    } else if (!Array.isArray(ngo.categories)) {
      ngo.categories = [];
    }

    if (typeof ngo.activities === 'string') {
      if (ngo.activities.trim().startsWith('[')) {
        ngo.activities = JSON.parse(ngo.activities);
      } else {
        ngo.activities = ngo.activities.split(',').map(v => v.trim());
      }
    } else if (!Array.isArray(ngo.activities)) {
      ngo.activities = [];
    }

    if (typeof ngo.images === 'string') {
      if (ngo.images.trim().startsWith('[')) {
        ngo.images = JSON.parse(ngo.images);
      } else {
        ngo.images = ngo.images.split(',').map(v => v.trim());
      }
    } else if (!Array.isArray(ngo.images)) {
      ngo.images = [];
    }

  });

  res.json(rows);
};

export const getNgoById = async (req, res) => {
  const { id } = req.params;

  const [rows] = await db.execute(
    'SELECT * FROM ngos WHERE id=?',
    [id]
  );

  if (!rows.length) {
    return res.status(404).json({ message: 'NGO not found' });
  }

  const ngo = rows[0];

  if (typeof ngo.categories === 'string') {
    if (ngo.categories.trim().startsWith('[')) {
      ngo.categories = JSON.parse(ngo.categories);
    } else {
      ngo.categories = ngo.categories.split(',').map(v => v.trim());
    }
  } else if (!Array.isArray(ngo.categories)) {
    ngo.categories = [];
  }

  if (typeof ngo.activities === 'string') {
    if (ngo.activities.trim().startsWith('[')) {
      ngo.activities = JSON.parse(ngo.activities);
    } else {
      ngo.activities = ngo.activities.split(',').map(v => v.trim());
    }
  } else if (!Array.isArray(ngo.activities)) {
    ngo.activities = [];
  }

  if (typeof ngo.images === 'string') {
    if (ngo.images.trim().startsWith('[')) {
      ngo.images = JSON.parse(ngo.images);
    } else {
      ngo.images = ngo.images.split(',').map(v => v.trim());
    }
  } else if (!Array.isArray(ngo.images)) {
    ngo.images = [];
  }

  res.json(ngo);
};

export const updateNgo = async (req, res) => {
  const { id } = req.params;

Object.keys(req.body).forEach(key => {
  if (
    req.body[key] === undefined ||
    (req.body[key] === '' &&
     key !== 'categories' &&
     key !== 'activities')
  ) {
    req.body[key] = null;
  }
});

const logo = req.files?.logo ? req.files.logo[0].filename : null;
const banner = req.files?.banner ? req.files.banner[0].filename : null;


const images = req.files?.images
  ? JSON.stringify(req.files.images.map(f => f.filename)) 
  : null;


console.log(req.body)
const {
  facebook = null,
  twitter = null,
  youtube = null,
  myspace = null,
  flickr = null,
  instagram = null,
  comments = null
} = req.body;

  const {
    title, firstName, lastName, position,
    ngoName, ngoEmail, phone,
    country, state, city, address, postalAddress, street, website,
    categories, activities, activityDetails,
    geographicArea, memberCount, staffCount,

  } = req.body;

const normalizeArray = (val) => {
  if (Array.isArray(val)) {
    return val.filter(v => v !== 'false' && v !== false);
  }

  if (typeof val === 'string') {
    return val
      .split(',')
      .map(v => v.trim())
      .filter(v => v !== 'false');
  }

  return [];
};

const fixedCategories = normalizeArray(categories);
const fixedActivities = normalizeArray(activities);


  const sql = `
    UPDATE ngos SET
      title=?, firstName=?, lastName=?, position=?,
      ngoName=?, ngoEmail=?, phone=?,
      country=?, state=?, city=?, address=?, postalAddress=?, street=?, website=?,
      categories=?, activities=?, activityDetails=?,
      geographicArea=?, memberCount=?, staffCount=?,
      facebook=?, twitter=?, youtube=?, myspace=?, flickr=?, instagram=?, comments=?,
      logo=COALESCE(?, logo),
      banner=COALESCE(?, banner),
      images=COALESCE(?, images)
    WHERE id=?
  `;

  await db.execute(sql, [
    title, firstName, lastName, position,
    ngoName, ngoEmail, phone,
    country, state, city, address, postalAddress, street, website,
    JSON.stringify(fixedCategories),
    JSON.stringify(fixedActivities),
    activityDetails,
    geographicArea, memberCount, staffCount,
    facebook, twitter, youtube, myspace, flickr, instagram, comments,
    logo,
    banner,
    images ? JSON.stringify(images) : null,
    id
  ]);

  res.json({ message: 'NGO updated successfully' });
};

export const updateNgoStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  await db.execute(
    'UPDATE ngos SET status=? WHERE id=?',
    [status, id]
  );

  res.json({ message: `NGO ${status}` });
};

export const deleteNgo = async (req, res) => {
  const { id } = req.params;

  await db.execute(
    'DELETE FROM ngos WHERE id=?',
    [id]
  );

  res.json({ message: 'NGO deleted successfully' });
};
