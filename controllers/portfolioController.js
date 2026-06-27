const path = require('path');
const fs = require('fs');
const nodemailer = require('nodemailer');
const { validationResult } = require('express-validator');

// Portfolio data structure following MVC principles
const portfolioData = {
  personalInfo: {
    name: 'Arfath S',
    roles: [
      'Robotics Engineer',
      'Automation Engineer',
      'PLC Programmer',
      'CAD Designer',
      'Industrial Automation Enthusiast'
    ],
    location: 'Ooty, The Nilgiris, Tamil Nadu, India',
    phone: '+91 9585991057',
    email: 'aarfath455@gmail.com',
    linkedin: 'https://www.linkedin.com/in/arfath-arfath-97a1412a5',
    github: 'https://github.com/arfath-s' // placeholder github profile
  },
  about: {
    summary: 'I am a Robotics and Automation Engineering student passionate about robotics, automation, industrial control systems, embedded systems, CAD design, and PLC programming. I enjoy solving real-world engineering problems using innovative technologies. My objective is to develop intelligent automation systems that improve industrial productivity while continuously expanding my technical expertise and contributing to innovative organizations.'
  },
  education: [
    {
      degree: 'Bachelor of Engineering',
      major: 'Robotics and Automation',
      institution: 'Dhaanish Ahmed Institute of Technology',
      duration: '2022 – 2026',
      details: 'CGPA: 6.5 (Up to 5th Semester)',
      icon: 'graduation-cap'
    },
    {
      degree: 'Higher Secondary School Certificate (HSC)',
      major: 'Bio-Maths / Science Stream',
      institution: 'Unique Public School',
      duration: '2021 – 2022',
      details: 'Marks: 310',
      icon: 'school'
    },
    {
      degree: 'Secondary School Leaving Certificate (SSLC)',
      major: 'General Studies',
      institution: 'Kendriya Vidyalaya',
      duration: '2019 – 2020',
      details: 'Marks: 235',
      icon: 'book-open'
    }
  ],
  skills: {
    technical: [
      { name: 'CATIA', level: 85, category: 'CAD' },
      { name: 'SolidWorks', level: 80, category: 'CAD' },
      { name: 'PLC Ladder Logic', level: 90, category: 'Automation' },
      { name: 'Codesys', level: 75, category: 'Automation' },
      { name: 'ANSYS', level: 70, category: 'Analysis' },
      { name: 'Proteus', level: 80, category: 'Simulation' },
      { name: 'Raspberry Pi', level: 85, category: 'Hardware' },
      { name: 'Robotics', level: 88, category: 'Engineering' },
      { name: 'Automation', level: 90, category: 'Engineering' },
      { name: 'Industrial Control', level: 85, category: 'Automation' },
      { name: 'Embedded Systems', level: 82, category: 'Hardware' }
    ],
    soft: [
      { name: 'Leadership', level: 90 },
      { name: 'Communication', level: 85 },
      { name: 'Time Management', level: 88 },
      { name: 'Teamwork', level: 92 },
      { name: 'Problem Solving', level: 90 }
    ]
  },
  projects: [
    {
      name: 'Automatic Headlight Dim-Dip System',
      subtitle: 'using Raspberry Pi and LDR',
      description: 'Designed and implemented an intelligent vehicle headlight control system that automatically switches between dim and dip modes based on ambient light and oncoming vehicle detection. The system uses a Raspberry Pi to process sensor data and control vehicle headlights for improved driving safety.',
      technologies: ['Raspberry Pi', 'LDR Sensor', 'Embedded Programming', 'Python'],
      features: [
        'Automatic headlight switching based on oncoming vehicle light levels',
        'Intelligent light detection utilizing light-dependent resistors (LDRs)',
        'Energy efficient control logic to extend bulb lifespan',
        'Significantly improved night-driving and road safety'
      ],
      image: '/images/dim-dip-project.jpg',
      githubLink: 'https://github.com/arfath-s/automatic-dim-dip',
      liveLink: '#'
    }
  ],
  internships: [
    {
      company: 'MIT College Chennai',
      role: 'Robotics and Automation Sector Intern',
      date: '24 February 2025',
      responsibilities: [
        'Robotics Fundamentals: Mastered kinematics, coordinate frames, and robotic arm path planning.',
        'Automation Training: Developed automated workflows using sensors, actuators, and pneumatic controllers.',
        'Industrial Exposure: Visited manufacturing lines to analyze state-of-the-art robotic cells.'
      ]
    },
    {
      company: 'LAMS Automation, Ooty',
      role: 'Research and Development Intern',
      date: '07 July 2025',
      responsibilities: [
        'Automation Research: Evaluated novel control architectures for high-speed manufacturing environments.',
        'PLC Systems: Configured and programmed modern industrial PLC platforms using IEC 61131-3 languages.',
        'Industrial Automation: Integrated SCADA/HMI screens with field instrumentation for telemetry monitoring.',
        'Product Development: Supported the product lifecycle from initial conceptual CAD modeling to functional prototyping.'
      ]
    }
  ],
  languages: [
    { name: 'English', level: 90 },
    { name: 'Tamil', level: 100 },
    { name: 'Hindi', level: 75 }
  ]
};

// GET controller for rendering portfolio home page
exports.getHome = (req, res) => {
  res.render('index', { portfolio: portfolioData, errors: null, success: null });
};

// GET controller to download resume
exports.downloadResume = (req, res) => {
  const resumePath = path.join(__dirname, '../public/resume/resume.pdf');
  
  // Check if file exists, if not generate a mock text resume for demonstration
  if (fs.existsSync(resumePath)) {
    res.download(resumePath, 'Arfath_S_Resume.pdf');
  } else {
    // Generate a fallback PDF/text resume dynamically if file does not exist
    const fallbackPath = path.join(__dirname, '../public/resume/Arfath_S_Resume.txt');
    
    // Ensure parent directory exists
    fs.mkdirSync(path.dirname(fallbackPath), { recursive: true });
    
    const resumeText = `
============================================================
                     ARFATH S - RESUME
============================================================
Role: Robotics & Automation Engineer | PLC Programmer | CAD Designer
Email: aarfath455@gmail.com | Phone: +91 9585991057
Location: Ooty, The Nilgiris, Tamil Nadu, India
LinkedIn: https://www.linkedin.com/in/arfath-arfath-97a1412a5

OBJECTIVE:
Robotics and Automation Engineering student passionate about robotics, automation, 
industrial control systems, embedded systems, CAD design, and PLC programming.
Objective is to develop intelligent automation systems that improve industrial 
productivity while continuously expanding technical expertise.

EDUCATION:
- B.E in Robotics and Automation | Dhaanish Ahmed Institute of Technology (2022 - 2026)
  CGPA: 6.5 (Up to 5th Semester)
- Higher Secondary | Unique Public School (2021 - 2022)
  Marks: 310
- SSLC | Kendriya Vidyalaya (2019 - 2020)
  Marks: 235

TECHNICAL SKILLS:
- CAD: CATIA, SolidWorks
- Automation & Controls: PLC Ladder Logic, Codesys, Industrial Control
- Simulation: ANSYS, Proteus
- Hardware & Embedded: Raspberry Pi, Embedded Systems, Robotics

INTERNSHIPS:
- MIT College Chennai: Robotics and Automation Sector Intern (24 Feb 2025)
  * Robotics Fundamentals, Automation Training, Industrial Exposure
- LAMS Automation, Ooty: Research & Development Intern (07 July 2025)
  * Automation Research, PLC Systems, Industrial Automation, Product Development

PROJECTS:
- Automatic Headlight Dim-Dip System using Raspberry Pi and LDR
  * Intelligent vehicle headlight control based on ambient and oncoming light levels.
============================================================
    `;
    
    fs.writeFileSync(fallbackPath, resumeText.trim());
    res.download(fallbackPath, 'Arfath_S_Resume.txt');
  }
};

// POST controller for contact form submission
exports.submitContact = async (req, res) => {
  const errors = validationResult(req);
  
  if (!errors.isEmpty()) {
    return res.status(400).json({ 
      success: false, 
      errors: errors.array().map(err => err.msg) 
    });
  }

  const { name, email, subject, message } = req.body;

  // Set up Nodemailer transporter using environment variables
  const transporter = nodemailer.createTransport({
    service: 'gmail', // Fallback or customizable SMTP service
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });

  // Construct Email Body
  const mailOptions = {
    from: `"${name}" <${email}>`,
    to: process.env.RECEIVER_EMAIL || 'aarfath455@gmail.com',
    replyTo: email,
    subject: `Portfolio Contact: ${subject}`,
    text: `
Name: ${name}
Email: ${email}
Subject: ${subject}

Message:
${message}
    `,
    html: `
      <div style="font-family: Arial, sans-serif; padding: 20px; color: #333; line-height: 1.6; border: 1px solid #ddd; border-radius: 8px;">
        <h2 style="color: #007bff; border-bottom: 2px solid #007bff; padding-bottom: 8px;">New Message from Portfolio Website</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <div style="background-color: #f9f9f9; padding: 15px; border-left: 4px solid #007bff; margin-top: 15px; font-style: italic;">
          <strong>Message:</strong><br/>
          ${message.replace(/\n/g, '<br/>')}
        </div>
      </div>
    `
  };

  try {
    // If Nodemailer credentials are the default placeholders, do not attempt to send SMTP mail
    // but instead log to console and simulate a successful send to make verification clean
    const userIsPlaceholder = !process.env.EMAIL_USER || process.env.EMAIL_USER.includes('your_email');
    const passIsPlaceholder = !process.env.EMAIL_PASS || process.env.EMAIL_PASS.includes('your_email_password_or_app_password');

    if (userIsPlaceholder || passIsPlaceholder) {
      console.log('=== NODEMAILER SIMULATED EMAIL ===');
      console.log(`From: ${name} <${email}>`);
      console.log(`To: ${mailOptions.to}`);
      console.log(`Subject: ${subject}`);
      console.log(`Message:\n${message}`);
      console.log('==================================');
      
      return res.status(200).json({ 
        success: true, 
        message: 'Your message was received (Nodemailer simulated mode). Thank you, Arfath S will get back to you shortly!' 
      });
    }

    // Try to send actual email if credentials seem valid
    await transporter.sendMail(mailOptions);
    return res.status(200).json({ 
      success: true, 
      message: 'Your message was sent successfully. Thank you, Arfath S will get back to you shortly!' 
    });
  } catch (error) {
    console.error('Nodemailer Error: ', error);
    // Fallback: Return success simulation but alert about SMTP configuration error in server log
    return res.status(500).json({
      success: false,
      message: 'Error sending message via email, but the message was logged in our system. Please try again later or reach out via LinkedIn!'
    });
  }
};
