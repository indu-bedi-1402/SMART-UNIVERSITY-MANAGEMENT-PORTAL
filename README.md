# CampusIQ — University Analytics Portal 🎓

A modern, AI-powered university management portal with an intelligent chatbot for senior management. Track students, fees, courses, attendance, and applications with instant analytics and beautiful visualizations.

## 🚀 Features

- **💰 Fee Analytics** — Track fee payments, scholarships, and revenue collection
- **👨‍🎓 Student Demographics** — Analyze urban/rural distribution, gender ratio, and distance metrics
- **📚 Course Demand Analysis** — Identify popular and unpopular courses
- **📅 Attendance Tracking** — Monitor student attendance patterns and identify low performers
- **📝 Application Management** — Track approved, pending, and rejected applications
- **🤖 AI Chatbot** — Natural language queries with instant answers and charts
- **📊 Live Dashboard** — Real-time statistics and KPIs
- **📱 Responsive Design** — Works perfectly on desktop, tablet, and mobile
- **🌙 Dark Theme** — Modern, professional dark interface with smooth animations

## 📋 Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Charts**: Chart.js 4.4.1
- **Database**: In-memory JavaScript (UniversityDB)
- **Architecture**: Modular, IIFE pattern
- **Style**: Modern dark theme with glassmorphism effects

## 📁 Project Structure

```
├── index.html              # Main portal page
├── chatbot.html            # AI chatbot interface
├── style.css               # Portal styles
├── chatbot.css             # Chatbot styles
├── script.js               # Portal functionality
├── database.js             # In-memory database with 220+ students
├── queryEngine.js          # NLP query processor
├── chatbot-app.js          # Chatbot UI controller
└── README.md               # This file
```

## 🎯 Quick Start

### Option 1: Open in Browser (Fastest)
1. Navigate to the project folder
2. Double-click `index.html`
3. Click "Launch AI Chatbot" to explore analytics

### Option 2: Local Server
```bash
# Using Python 3
python -m http.server 8000

# Using Node.js
npx http-server

# Using Live Server (VS Code extension)
# Right-click index.html → Open with Live Server
```

Then open: `http://localhost:8000`

## 🤖 Using the AI Chatbot

### Example Queries
- "How many students have not paid full fees?"
- "What's the maximum scholarship given?"
- "Show me the gender ratio"
- "Which courses are in most demand?"
- "Urban vs rural students"
- "Show attendance overview"
- "University summary"
- "State-wise distribution"

### Features
✅ Natural language processing  
✅ Multiple query patterns  
✅ Interactive charts (pie, bar, doughnut)  
✅ Instant response with data visualization  
✅ Smart fallback suggestions  

## 📊 Database Overview

### Student Data (220+ Records)
- Name, Roll Number, Gender, DOB
- Course & Department
- Admission Year
- City, State, Distance from Campus
- Urban/Rural Classification

### Fee Management
- Total Fees & Scholarship Details
- Payment Status (Fully Paid, Partial, Unpaid)
- Individual Student Records

### Courses (12 Total)
- B.Tech Computer Science, Electronics, Mechanical, Civil, AI & Data Science
- BBA, B.Com
- B.Sc Physics, Chemistry, Mathematics
- BA English Literature, Political Science

### Additional Data
- Attendance Records (6 months)
- Application Status & History
- Department Information

## 🎨 Design Features

- **Glassmorphism UI** — Modern frosted glass effects
- **Gradient Colors** — Indigo → Purple → Pink palette
- **Smooth Animations** — Scroll effects, hover states
- **Dark Theme** — Easy on the eyes, professional look
- **Responsive Grid** — Adapts to all screen sizes
- **Interactive Charts** — Hover tooltips and animations

## 📱 Browser Support

✅ Chrome/Chromium (Latest)  
✅ Firefox (Latest)  
✅ Safari (Latest)  
✅ Edge (Latest)  
✅ Mobile Browsers (iOS Safari, Chrome Mobile)  

## 🔒 Data Privacy

- **Pure Frontend** — No server-side processing
- **No External API Calls** — All data stays local
- **In-Memory Database** — Data resets on page refresh
- **No Tracking** — No cookies or analytics

## 🛠️ Development Guide

### Adding New Queries

Edit `queryEngine.js` and add a pattern object:

```javascript
{
  keywords: ['keyword1', 'keyword2', 'phrase'],
  handler() {
    const data = UniversityDB.getYourData();
    return {
      text: `📊 **Your Response**\n\n• Data: ${data.value}`,
      chart: {
        type: 'bar',
        title: 'Chart Title',
        labels: ['Label1', 'Label2'],
        data: [value1, value2],
        colors: ['#6366f1', '#8b5cf6']
      }
    };
  }
}
```

### Modifying Database

Edit `database.js`:
- Change `TOTAL_STUDENTS` value (currently 220)
- Modify course list
- Adjust payment distribution percentages
- Update scholarship ranges

### Customizing Styles

Edit `style.css` and `chatbot.css`:
- Change CSS variables in `:root`
- Modify colors: `--accent`, `--success`, `--danger`
- Adjust spacing and typography
- Update animations and transitions

## 📈 Key Statistics

| Metric | Value |
|--------|-------|
| Total Students | 220 |
| Active Courses | 12 |
| Departments | 4 |
| Average Attendance | ~72% |
| Fee Collection Rate | ~60% |
| Scholarships Awarded | ~30% of students |

## 🎓 Main API Methods (UniversityDB)

```javascript
// Fee Analysis
UniversityDB.getFeeStatusBreakdown()
UniversityDB.getScholarshipStats()
UniversityDB.getTotalFeeCollection()

// Student Demographics
UniversityDB.getUrbanRuralRatio()
UniversityDB.getGenderRatio()
UniversityDB.getStateWiseCount()
UniversityDB.getStudentsByDistance(km)

// Courses
UniversityDB.getMostDemandCourses(n)
UniversityDB.getLeastDemandCourses(n)
UniversityDB.getCourseWiseEnrollment()

// Attendance
UniversityDB.getAverageAttendance()
UniversityDB.getLowAttendanceStudents(threshold)
UniversityDB.getMonthWiseAttendance()

// Applications
UniversityDB.getApplicationStats()
UniversityDB.getCourseWiseApplications()

// Summary
UniversityDB.getSummary()
```

## 🚀 Future Enhancements

- [ ] Backend integration (Node.js/Python)
- [ ] Database persistence (MongoDB/PostgreSQL)
- [ ] User authentication & authorization
- [ ] Advanced NLP with AI models
- [ ] Export reports (PDF/Excel)
- [ ] Real-time notifications
- [ ] Mobile app
- [ ] Multi-language support

## 📞 Features Checklist

- [x] Responsive design
- [x] AI chatbot with NLP
- [x] Interactive charts
- [x] Fee analytics
- [x] Student demographics
- [x] Course analytics
- [x] Attendance tracking
- [x] Application management
- [x] Live dashboard
- [x] Complaint system
- [x] Dark theme
- [x] Mobile support

## 📄 License

© 2026 CampusIQ - All rights reserved

---

**Built with ❤️ for University Management**

Need help? Open the chatbot and ask: *"help"* or *"what can you do?"*
"# SMART-UNIVERSITY-MANAGEMENT-PORTAL" 
"# SMART-UNIVERSITY-MANAGEMENT-PORTAL" 
"# SMART-UNIVERSITY-MANAGEMENT-PORTAL" 
