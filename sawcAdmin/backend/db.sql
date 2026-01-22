create database sawc;
use sawc;
CREATE TABLE admin(id BIGINT AUTO_INCREMENT PRIMARY KEY,email VARCHAR(150) NOT NULL UNIQUE, password VARCHAR(255) NOT NULL );
INSERT INTO admin(email,password) values('admin@gmail.com','admin123');
CREATE TABLE volunteers (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  role VARCHAR(50) NOT NULL,
  title VARCHAR(20) NOT NULL,
  firstName VARCHAR(100) NOT NULL,
  lastName VARCHAR(100) NOT NULL,

  email VARCHAR(150) NOT NULL UNIQUE,
  phone VARCHAR(20),
  password VARCHAR(255) NOT NULL,

  country VARCHAR(100) NOT NULL,
  state VARCHAR(100) NOT NULL,
  city VARCHAR(100) NOT NULL,
  postalCode VARCHAR(20),
  address TEXT,

  skills TEXT,
  availability VARCHAR(100),
  workAreas VARCHAR(255),

  website VARCHAR(255),
  facebook VARCHAR(255),
  instagram VARCHAR(255),

  avatar VARCHAR(255),
  gallery JSON,

  linkedGroup BOOLEAN DEFAULT FALSE,

  status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',

  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
CREATE TABLE ngos (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,

  -- USER INFO
  title VARCHAR(10),
  firstName VARCHAR(100) NOT NULL,
  lastName VARCHAR(100) NOT NULL,
  position VARCHAR(150),
  email VARCHAR(150) NOT NULL UNIQUE,

  -- NGO INFO
  ngoName VARCHAR(255) NOT NULL,
  ngoEmail VARCHAR(150) NOT NULL,
  phone VARCHAR(20),

  country VARCHAR(100),
  state VARCHAR(100),
  city VARCHAR(100),
  address TEXT,
  postalAddress TEXT,
  street VARCHAR(255),
  website VARCHAR(255),

  -- CATEGORIES & ACTIVITIES
  categories JSON,
  activities JSON,
  activityDetails TEXT,
  geographicArea VARCHAR(255),
  memberCount INT,
  staffCount INT,

  -- SOCIAL
  facebook VARCHAR(255),
  twitter VARCHAR(255),
  youtube VARCHAR(255),
  myspace VARCHAR(255),
  flickr VARCHAR(255),
  instagram VARCHAR(255),
  comments TEXT,

  -- AUTH
  password VARCHAR(255),

  -- FILES
  logo VARCHAR(255),
  banner VARCHAR(255),
  images JSON,

  status ENUM('pending','approved','rejected') DEFAULT 'pending',

  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO ngos (
  title, firstName, lastName, position, email,
  ngoName, ngoEmail, phone,
  country, state, city, address, postalAddress, street, website,
  categories, activities, activityDetails,
  geographicArea, memberCount, staffCount,
  facebook, twitter, youtube, myspace, flickr, instagram, comments,
  password, logo, banner, images, status
) VALUES

(
  'Ms','Anita','Sharma','Founder','anita@sawc.org',
  'Paws Care Foundation','contact@pawscare.org','9876543210',
  'India','Maharashtra','Mumbai','Andheri West','PO Box 101','Link Road','https://pawscare.org',
  '["Rescue","Shelter"]','["Sterilization","Adoption"]','Animal rescue & adoption',
  'Mumbai Region',25,12,
  'fb.com/pawscare',NULL,NULL,NULL,NULL,'@pawscare','Active NGO',
  '$2b$10$hash1','logo1.png','banner1.png','["img1.png","img2.png"]','approved'
),

(
  'Mr','Rahul','Mehta','Coordinator','rahul@helpdogs.in',
  'Help Dogs India','info@helpdogs.in','9123456789',
  'India','Delhi','Delhi','Karol Bagh','PO 222','Main Street','https://helpdogs.in',
  '["Medical","Rescue"]','["Treatment"]','Street dog medical help',
  'Delhi NCR',18,9,
  NULL,NULL,NULL,NULL,NULL,'@helpdogs','Medical focus',
  '$2b$10$hash2','logo2.png','banner2.png','["img3.png"]','pending'
),

(
  'Ms','Pooja','Verma','Trustee','pooja@animalhope.org',
  'Animal Hope','admin@animalhope.org','9988776655',
  'India','Karnataka','Bengaluru','Whitefield',NULL,'ITPL Road','https://animalhope.org',
  '["Shelter"]','["Rehabilitation"]','Long term care',
  'Bangalore',30,15,
  NULL,NULL,NULL,NULL,NULL,'@animalhope','Rehab based',
  '$2b$10$hash3','logo3.png','banner3.png','["img4.png","img5.png"]','approved'
),

(
  'Mr','Sandeep','Rao','Manager','sandeep@rescueall.org',
  'Rescue All','contact@rescueall.org','9001122334',
  'India','Telangana','Hyderabad','Banjara Hills',NULL,'Road 12','https://rescueall.org',
  '["Rescue"]','["Emergency"]','24x7 emergency rescue',
  'Hyderabad',12,6,
  NULL,NULL,NULL,NULL,NULL,'@rescueall','Emergency NGO',
  '$2b$10$hash4','logo4.png','banner4.png','["img6.png"]','rejected'
),

(
  'Ms','Neha','Kapoor','Director','neha@furfriends.org',
  'Fur Friends','hello@furfriends.org','9011223344',
  'India','Punjab','Chandigarh','Sector 22',NULL,'Market Road','https://furfriends.org',
  '["Awareness"]','["Education"]','Animal welfare awareness',
  'Chandigarh',20,8,
  NULL,NULL,NULL,NULL,NULL,'@furfriends','Awareness campaigns',
  '$2b$10$hash5','logo5.png','banner5.png','[]','approved'
),

(
  'Mr','Arjun','Patel','Secretary','arjun@strayanimal.org',
  'Stray Animal Care','support@strayanimal.org','8899001122',
  'India','Gujarat','Ahmedabad','Navrangpura',NULL,'CG Road','https://strayanimal.org',
  '["Feeding"]','["Community Care"]','Daily feeding drives',
  'Ahmedabad',10,4,
  NULL,NULL,NULL,NULL,NULL,'@strayanimal','Community based',
  '$2b$10$hash6','logo6.png','banner6.png','["img7.png"]','pending'
);
INSERT INTO volunteers (
  role, title, firstName, lastName, email, phone, postalCode,
  country, state, city, address,
  skills, availability, workAreas,
  website, facebook, instagram,
  avatar, gallery,
  linkedGroup, password, status
) VALUES

(
  'Volunteer','Ms','Riya','Malhotra','riya@gmail.com','9870001111','400001',
  'India','Maharashtra','Mumbai','Bandra West',
  'Animal handling','Weekends','Mumbai',
  NULL,NULL,'@riya_vol',
  'riya.png','["g1.png","g2.png"]',
  0,'$2b$10$vhash1','approved'
),

(
  'Intern','Mr','Kunal','Joshi','kunal@gmail.com','9988112233','110001',
  'India','Delhi','Delhi','CP',
  'Social media','Weekdays','Delhi',
  NULL,NULL,'@kunal_help',
  'kunal.png','[]',
  1,'$2b$10$vhash2','pending'
),

(
  'Volunteer','Ms','Sneha','Iyer','sneha@gmail.com','8899112233','560001',
  'India','Karnataka','Bengaluru','Indiranagar',
  'Rescue coordination','Flexible','Bangalore',
  NULL,NULL,'@sneha_cares',
  'sneha.png','["g3.png"]',
  0,'$2b$10$vhash3','approved'
),

(
  'Volunteer','Mr','Aman','Singh','aman@gmail.com','9000001122','500001',
  'India','Telangana','Hyderabad','Madhapur',
  'Driving & rescue','Nights','Hyderabad',
  NULL,NULL,'@aman_rescue',
  'aman.png','[]',
  1,'$2b$10$vhash4','rejected'
),

(
  'Intern','Ms','Pallavi','Desai','pallavi@gmail.com','9123450000','380001',
  'India','Gujarat','Ahmedabad','Paldi',
  'Content writing','Remote','Ahmedabad',
  NULL,NULL,'@pallavi_animals',
  'pallavi.png','["g4.png"]',
  0,'$2b$10$vhash5','approved'
),

(
  'Volunteer','Mr','Rohit','Kumar','rohit@gmail.com','9011222333','160001',
  'India','Punjab','Chandigarh','Sector 15',
  'Fundraising','Weekends','Chandigarh',
  NULL,NULL,'@rohit_help',
  'rohit.png','[]',
  0,'$2b$10$vhash6','pending'
);
update volunteers set status='pending' where id=1;


