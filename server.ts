import express from 'express';
import { createServer as createViteServer } from 'vite';
import { Server } from 'socket.io';
import http from 'http';
import Database from 'better-sqlite3';
import path from 'path';

const app = express();
const server = http.createServer(app);
const io = new Server(server);
const PORT = 3000;

app.use(express.json());

// --- Database Setup ---
const db = new Database('safecampus.db');

db.exec(`
  CREATE TABLE IF NOT EXISTS Users (
    user_id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    role TEXT,
    institution_id INTEGER,
    email TEXT
  );

  CREATE TABLE IF NOT EXISTS Institutions (
    institution_id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    location TEXT,
    preparedness_score INTEGER
  );

  CREATE TABLE IF NOT EXISTS Disasters (
    disaster_id INTEGER PRIMARY KEY AUTOINCREMENT,
    type TEXT,
    location TEXT,
    lat REAL,
    lng REAL,
    severity TEXT,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS Alerts (
    alert_id INTEGER PRIMARY KEY AUTOINCREMENT,
    disaster_id INTEGER,
    severity TEXT,
    message TEXT,
    region TEXT,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS ChatMessages (
    message_id INTEGER PRIMARY KEY AUTOINCREMENT,
    sender_id INTEGER,
    sender_name TEXT,
    receiver_id INTEGER,
    content TEXT,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

// Seed Data
const seedData = () => {
  const instCount = db.prepare('SELECT COUNT(*) as count FROM Institutions').get() as { count: number };
  if (instCount.count === 0) {
    db.prepare('INSERT INTO Institutions (name, location, preparedness_score) VALUES (?, ?, ?)').run('Delhi Public School', 'Sector 12, RK Puram', 92);
    db.prepare('INSERT INTO Institutions (name, location, preparedness_score) VALUES (?, ?, ?)').run('Kendriya Vidyalaya', 'Mumbai', 85);
    
    db.prepare('INSERT INTO Users (name, role, institution_id, email) VALUES (?, ?, ?, ?)').run('Cmdr. Sharma', 'Government', null, 'sharma@ndma.gov.in');
    db.prepare('INSERT INTO Users (name, role, institution_id, email) VALUES (?, ?, ?, ?)').run('Principal Singh', 'Institution', 1, 'principal@dps.edu.in');

    const insertDisaster = db.prepare('INSERT INTO Disasters (type, location, lat, lng, severity) VALUES (?, ?, ?, ?, ?)');
    insertDisaster.run('Cyclone', 'Coastal Odisha', 20.2961, 85.8245, 'CRITICAL');
    insertDisaster.run('Flood', 'Assam Valley', 26.2006, 92.9376, 'WARNING');
    insertDisaster.run('Heatwave', 'Rajasthan', 27.0238, 74.2179, 'ADVISORY');

    const insertAlert = db.prepare('INSERT INTO Alerts (disaster_id, severity, message, region) VALUES (?, ?, ?, ?)');
    insertAlert.run(1, 'CRITICAL', 'Severe Cyclone Warning. Immediate Evacuation.', 'Coastal Odisha');
    insertAlert.run(2, 'WARNING', 'Flash Flood Alert. Move to higher ground.', 'Assam Valley');
    insertAlert.run(3, 'ADVISORY', 'Heatwave Advisory. Limit outdoor activities.', 'Rajasthan');

    const insertChat = db.prepare('INSERT INTO ChatMessages (sender_id, sender_name, content) VALUES (?, ?, ?)');
    insertChat.run(1, 'NDRF Control Room', 'Please confirm the status of your evacuation drill scheduled for today.');
    insertChat.run(2, 'Delhi Public School', 'Drill completed successfully at 14:15. All 2,450 students evacuated to safe zones within 3 minutes and 45 seconds.');
  }
};
seedData();

// --- API Routes ---

app.get('/api/stats', (req, res) => {
  const activeAlerts = db.prepare('SELECT COUNT(*) as count FROM Alerts').get() as { count: number };
  const activeDisasters = db.prepare('SELECT COUNT(*) as count FROM Disasters WHERE severity IN (\'CRITICAL\', \'WARNING\')').get() as { count: number };
  const institutions = db.prepare('SELECT COUNT(*) as count FROM Institutions').get() as { count: number };
  
  res.json({
    activeAlerts: activeAlerts.count,
    activeDisasters: activeDisasters.count,
    participatingInstitutions: 12450 + institutions.count, // Simulated large number
  });
});

app.get('/api/alerts', (req, res) => {
  const alerts = db.prepare('SELECT * FROM Alerts ORDER BY timestamp DESC LIMIT 10').all();
  res.json(alerts);
});

app.get('/api/disasters', (req, res) => {
  const disasters = db.prepare('SELECT * FROM Disasters ORDER BY timestamp DESC').all();
  res.json(disasters);
});

app.get('/api/chat', (req, res) => {
  const messages = db.prepare('SELECT * FROM ChatMessages ORDER BY timestamp ASC').all();
  res.json(messages);
});

app.post('/api/chat', (req, res) => {
  const { sender_id, sender_name, content } = req.body;
  const result = db.prepare('INSERT INTO ChatMessages (sender_id, sender_name, content) VALUES (?, ?, ?)').run(sender_id, sender_name, content);
  const newMessage = db.prepare('SELECT * FROM ChatMessages WHERE message_id = ?').get(result.lastInsertRowid);
  
  io.emit('chat_message', newMessage);
  res.json(newMessage);
});

app.post('/api/alerts', (req, res) => {
  const { disaster_id, severity, message, region } = req.body;
  const result = db.prepare('INSERT INTO Alerts (disaster_id, severity, message, region) VALUES (?, ?, ?, ?)').run(disaster_id || null, severity, message, region);
  const newAlert = db.prepare('SELECT * FROM Alerts WHERE alert_id = ?').get(result.lastInsertRowid);
  
  io.emit('new_alert', newAlert);
  res.json(newAlert);
});

// --- Socket.io ---
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);
  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

// --- Vite Integration ---
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  server.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
