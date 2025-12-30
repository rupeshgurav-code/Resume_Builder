// const express = require('express');
// const mysql = require('mysql2');
// const bodyParser = require('body-parser');
// const PDFDocument = require('pdfkit');
// const cors = require('cors');

// const app = express();
// app.use(cors());
// app.use(bodyParser.json());

// // MySQL connection
// const db = mysql.createConnection({
//   host: 'localhost',
//   user: 'root',
//   database: 'resume_db'
// });

// db.connect(err => {
//   if (err) throw err;
//   console.log('Connected to MySQL');
// });

// app.post('/api/resume', (req, res) => {
//   const data = req.body;
//   const sql = 'INSERT INTO resumes SET ?';
//   db.query(sql, data, (err, result) => {
//     if (err) return res.status(500).send('Error saving resume');
//     res.send({ message: 'Resume saved', id: result.insertId });
//   });
// });

// // Generate and stream PDF
// app.get('/api/resume/:id/pdf', (req, res) => {
//   const id = req.params.id;
//   db.query('SELECT * FROM resumes WHERE id = ?', [id], (err, results) => {
//     if (err || results.length === 0) return res.status(404).send('Resume not found');

//     const resume = results[0];
//     const doc = new PDFDocument();
//     res.setHeader('Content-Type', 'application/pdf');
//     res.setHeader('Content-Disposition', 'attachment; filename=resume.pdf');
//     doc.pipe(res);

//     doc.fontSize(20).text(resume.name, { align: 'center' });
//     doc.moveDown();
//     doc.fontSize(12).text(`Email: ${resume.email}`);
//     doc.text(`Phone: ${resume.phone}`);
//     doc.text(`LinkedIn: ${resume.linkedin}`);
//     doc.moveDown();
//     doc.text(`Education: ${resume.education}`);
//     doc.moveDown();
//     doc.text(`Experience: ${resume.experience}`);
//     doc.moveDown();
//     doc.text(`Skills: ${resume.skills}`);
//     doc.moveDown();
//     doc.text(`Projects: ${resume.projects}`);

//     doc.end();
//   });
// });

// app.listen(5000, () => console.log('Server running on port 5000'));
// Load a real font file (place a .ttf in your project folder)


const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const PDFDocument = require('pdfkit');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// MySQL connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'resume_db'
});

db.connect(err => {
  if (err) throw err;
  console.log('Connected to MySQL');
});

app.post('/api/resume', (req, res) => {
  const data = req.body;
  const sql = 'INSERT INTO resumes SET ?';
  db.query(sql, data, (err, result) => {
    if (err) return res.status(500).send('Error saving resume');
    res.send({ message: 'Resume saved', id: result.insertId });
  });
});

// Generate and stream PDF
app.get('/api/resume/:id/pdf', (req, res) => {
  const id = req.params.id;
  db.query('SELECT * FROM resumes WHERE id = ?', [id], (err, results) => {
    if (err || results.length === 0) return res.status(404).send('Resume not found');

    const resume = results[0];
    const doc = new PDFDocument();
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename=resume.pdf');
    doc.pipe(res);

    // Set solid black color for all text to avoid faint appearance
    doc.fillColor('black');

    // Name in bold and larger size
doc.font('fonts/Arial.ttf').fontSize(20).text(resume.name, { align: 'center' });
    doc.moveDown();

    // Contact info in regular font
    doc.font('Helvetica').fontSize(12).text(`Email: ${resume.email}`);
    doc.text(`Phone: ${resume.phone}`);
    doc.text(`LinkedIn: ${resume.linkedin}`);
    doc.moveDown();

    // Sections with bold headers and wrapped text (width: 400 ensures text wraps within page)
    doc.font('Helvetica-Bold').text('Education:', { underline: true });
    doc.font('Helvetica').text(resume.education, { width: 400, align: 'left' });
    doc.moveDown();

    doc.font('Helvetica-Bold').text('Experience:', { underline: true });
    doc.font('Helvetica').text(resume.experience, { width: 400, align: 'left' });
    doc.moveDown();

    doc.font('Helvetica-Bold').text('Skills:', { underline: true });
    doc.font('Helvetica').text(resume.skills, { width: 400, align: 'left' });
    doc.moveDown();

    doc.font('Helvetica-Bold').text('Projects:', { underline: true });
    doc.font('Helvetica').text(resume.projects, { width: 400, align: 'left' });

    doc.end();
  });
});

app.listen(5000, () => console.log('Server running on port 5000'));
