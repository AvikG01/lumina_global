const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;
const secretKey = process.env.JWT_SECRET || 'coursify-super-secret-key-2024';

app.use(cors());
app.use(express.json());

// Persistent JSON file fallback store
const DATA_DIR = path.join(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

function generateId() {
  const timestamp = Math.floor(Date.now() / 1000).toString(16);
  const random = 'xxxxxxxxxxxxxxxx'.replace(/[x]/g, () => (Math.random() * 16 | 0).toString(16));
  return timestamp + random;
}

const defaultData = {
  admins: [
    {
      _id: generateId(),
      username: 'admin@coursify.com',
      password: 'password123'
    }
  ],
  users: [
    {
      _id: generateId(),
      username: 'user@coursify.com',
      password: 'password123',
      purchasedCourses: []
    }
  ],
  courses: [
    {
      _id: generateId(),
      title: 'Full Stack MERN Development Bootcamp',
      description: 'Master MongoDB, Express, React, and Node.js with real-world industry capstone projects.',
      price: '4999',
      imageLink: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&auto=format&fit=crop&q=60',
      published: true
    },
    {
      _id: generateId(),
      title: 'Modern UI/UX Design System with Material UI',
      description: 'Design intuitive, accessible, and high-converting web applications with MUI and Figma.',
      price: '3499',
      imageLink: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&auto=format&fit=crop&q=60',
      published: true
    },
    {
      _id: generateId(),
      title: 'Advanced AI & Machine Learning Foundations',
      description: 'Deep dive into Python, neural networks, LLM integrations, and modern predictive analytics.',
      price: '6499',
      imageLink: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?w=800&auto=format&fit=crop&q=60',
      published: true
    }
  ]
};

function readDb() {
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify(defaultData, null, 2), 'utf8');
    return defaultData;
  }
  try {
    const raw = fs.readFileSync(DB_FILE, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    console.error('Error reading db.json, resetting to default:', err);
    fs.writeFileSync(DB_FILE, JSON.stringify(defaultData, null, 2), 'utf8');
    return defaultData;
  }
}

function writeDb(data) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf8');
  } catch (err) {
    console.error('Error writing to db.json:', err);
  }
}

// Ensure database file initialized
readDb();

// Authentication Middlewares
function adminAuthentication(req, res, next) {
  const authHeader = req.headers['authorization'];
  if (!authHeader) {
    return res.status(403).json({ message: 'Admin token not found' });
  }

  const token = authHeader.startsWith('Bearer ') ? authHeader.split(' ')[1] : authHeader;

  jwt.verify(token, secretKey, (err, decoded) => {
    if (err) {
      return res.status(403).json({ message: 'Invalid admin token' });
    }
    req.admin = decoded;
    next();
  });
}

function userAuthentication(req, res, next) {
  const authHeader = req.headers['authorization'];
  if (!authHeader) {
    return res.status(403).json({ message: 'User token not found' });
  }

  const token = authHeader.startsWith('Bearer ') ? authHeader.split(' ')[1] : authHeader;

  jwt.verify(token, secretKey, (err, decoded) => {
    if (err) {
      return res.status(403).json({ message: 'Invalid user token' });
    }
    req.user = decoded;
    next();
  });
}

// Health check
app.get('/', (req, res) => {
  res.json({ status: 'ok', service: 'Coursify Backend API', version: '1.0.0' });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// ========================
// ADMIN ROUTES
// ========================

// Admin Signup
app.post('/admin/signup', async (req, res) => {
  const username = req.body.username || req.headers.username;
  const password = req.body.password || req.headers.password;

  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required' });
  }

  const db = readDb();
  const existing = db.admins.find(a => a.username.toLowerCase() === username.toLowerCase());
  if (existing) {
    return res.status(403).json({ message: 'Admin already exists' });
  }

  const newAdmin = {
    _id: generateId(),
    username,
    password
  };
  db.admins.push(newAdmin);
  writeDb(db);

  const token = jwt.sign({ username, role: 'admin' }, secretKey, { expiresIn: '7d' });
  res.status(200).json({ message: 'admin created successfully', token });
});

// Admin Login (supports both headers and body for compatibility)
app.post('/admin/login', async (req, res) => {
  const username = req.headers.username || req.body.username;
  const password = req.headers.password || req.body.password;

  if (!username || !password) {
    return res.status(403).json({ message: 'Invalid username or password' });
  }

  const db = readDb();
  const admin = db.admins.find(
    a => a.username.toLowerCase() === username.toLowerCase() && a.password === password
  );

  if (admin) {
    const token = jwt.sign({ username: admin.username, role: 'admin' }, secretKey, { expiresIn: '7d' });
    res.status(200).json({ message: 'Logged in successfully', token });
  } else {
    res.status(403).json({ message: 'Invalid credentials' });
  }
});

// Admin Create Course
app.post('/admin/courses', adminAuthentication, async (req, res) => {
  const { title, description, price, imageLink, published } = req.body;
  const db = readDb();

  const newCourse = {
    _id: generateId(),
    title: title || 'Untitled Course',
    description: description || '',
    price: price || '0',
    imageLink: imageLink || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800',
    published: published !== undefined ? published : true
  };

  db.courses.push(newCourse);
  writeDb(db);

  res.status(201).json({ message: 'Course created successfully', courseId: newCourse._id });
});

// Admin Get All Courses (Frontend expects { courses: [...] })
app.get('/admin/courses', adminAuthentication, async (req, res) => {
  const db = readDb();
  res.status(200).json({ courses: db.courses });
});

// Admin Get Single Course by ID
app.get('/admin/courses/:id', adminAuthentication, async (req, res) => {
  const db = readDb();
  const course = db.courses.find(c => c._id === req.params.id);
  if (!course) {
    return res.status(404).json({ message: 'Course not found' });
  }
  res.status(200).json(course);
});

// Admin Update Course
app.put('/admin/courses/:id', adminAuthentication, async (req, res) => {
  const db = readDb();
  const index = db.courses.findIndex(c => c._id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: 'Course not found' });
  }

  db.courses[index] = {
    ...db.courses[index],
    ...req.body,
    _id: db.courses[index]._id // preserve ID
  };
  writeDb(db);

  res.status(200).json({ message: 'Course updated successfully', course: db.courses[index] });
});

// Admin Delete Course
app.delete('/admin/courses/:id', adminAuthentication, async (req, res) => {
  const db = readDb();
  const initialLength = db.courses.length;
  db.courses = db.courses.filter(c => c._id !== req.params.id);

  if (db.courses.length === initialLength) {
    return res.status(404).json({ message: 'Course not found' });
  }

  writeDb(db);
  res.status(200).json({ message: 'Course deleted successfully' });
});

// ========================
// USER ROUTES
// ========================

// User Signup
app.post('/users/signup', async (req, res) => {
  const username = req.body.username || req.headers.username;
  const password = req.body.password || req.headers.password;

  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required' });
  }

  const db = readDb();
  const existing = db.users.find(u => u.username.toLowerCase() === username.toLowerCase());
  if (existing) {
    return res.status(403).json({ message: 'User already exists' });
  }

  const newUser = {
    _id: generateId(),
    username,
    password,
    purchasedCourses: []
  };
  db.users.push(newUser);
  writeDb(db);

  const token = jwt.sign({ username, role: 'user' }, secretKey, { expiresIn: '7d' });
  res.status(200).json({ message: 'User created successfully', token });
});

// User Login (supports headers and body)
app.post('/users/login', async (req, res) => {
  const username = req.headers.username || req.body.username;
  const password = req.headers.password || req.body.password;

  if (!username || !password) {
    return res.status(403).json({ message: 'Invalid username or password' });
  }

  const db = readDb();
  const user = db.users.find(
    u => u.username.toLowerCase() === username.toLowerCase() && u.password === password
  );

  if (user) {
    const token = jwt.sign({ username: user.username, role: 'user' }, secretKey, { expiresIn: '7d' });
    res.status(200).json({ message: 'Logged in successfully', token });
  } else {
    res.status(403).json({ message: 'Invalid credentials' });
  }
});

// User Get All Courses (Frontend expects { courses: [...], purchasedCourses: [id1, id2, ...] })
app.get('/users/courses', userAuthentication, async (req, res) => {
  const db = readDb();
  const user = db.users.find(u => u.username.toLowerCase() === req.user.username.toLowerCase());
  const purchasedIds = user ? (user.purchasedCourses || []) : [];

  res.status(200).json({
    courses: db.courses,
    purchasedCourses: purchasedIds
  });
});

// User Buy Course
app.post('/users/courses/:courseId', userAuthentication, async (req, res) => {
  const db = readDb();
  const userIndex = db.users.findIndex(u => u.username.toLowerCase() === req.user.username.toLowerCase());
  if (userIndex === -1) {
    return res.status(404).json({ message: 'User not found' });
  }

  const courseId = req.params.courseId;
  const course = db.courses.find(c => c._id === courseId);
  if (!course) {
    return res.status(404).json({ message: 'Course not found' });
  }

  if (!db.users[userIndex].purchasedCourses) {
    db.users[userIndex].purchasedCourses = [];
  }

  if (db.users[userIndex].purchasedCourses.includes(courseId)) {
    return res.status(400).json({ message: 'Course is already Purchased' });
  }

  db.users[userIndex].purchasedCourses.push(courseId);
  writeDb(db);

  res.status(200).json({ message: 'Course purchased successfully', courseId });
});

// User Get Single Course
app.get('/users/courses/:courseId', userAuthentication, async (req, res) => {
  const db = readDb();
  const course = db.courses.find(c => c._id === req.params.courseId);
  if (!course) {
    return res.status(404).json({ message: 'Course not found' });
  }
  res.status(200).json(course);
});

// User Get Purchased Courses (Frontend expects { purchasedCourses: [ courseObj1, courseObj2, ... ] })
app.get('/users/purchasedCourses', userAuthentication, async (req, res) => {
  const db = readDb();
  const user = db.users.find(u => u.username.toLowerCase() === req.user.username.toLowerCase());
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  const purchasedIds = user.purchasedCourses || [];
  const purchasedCourseObjects = db.courses.filter(c => purchasedIds.includes(c._id));

  res.status(200).json({ purchasedCourses: purchasedCourseObjects });
});

app.listen(PORT, () => {
  console.log(`Coursify Backend Server running on http://localhost:${PORT}`);
});
