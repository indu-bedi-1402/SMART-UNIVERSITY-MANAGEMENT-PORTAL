// ============================================================
// University Analytics Database — In-Memory JavaScript DB
// ============================================================

const UniversityDB = (() => {

  // ── Helper Utilities ──────────────────────────────────────
  const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const pick = arr => arr[rand(0, arr.length - 1)];

  // ── Seed Data ─────────────────────────────────────────────
  const firstNames = [
    'Aarav','Vivaan','Aditya','Vihaan','Arjun','Sai','Reyansh','Ayaan','Krishna','Ishaan',
    'Ananya','Diya','Myra','Sara','Aadhya','Isha','Kavya','Riya','Priya','Sneha',
    'Rahul','Rohit','Amit','Suresh','Rajesh','Pooja','Neha','Meena','Sunita','Deepak',
    'Mohit','Nikhil','Ankita','Shruti','Tanvi','Harsh','Gaurav','Siddharth','Manish','Nisha',
    'Vikram','Akash','Preeti','Swati','Divya','Kunal','Ritika','Tanya','Varun','Sakshi',
    'Bhavesh','Chirag','Dhruv','Ekta','Falak','Gauri','Hemant','Isha','Jatin','Karan',
    'Lavanya','Mayank','Naman','Omkar','Pallavi','Raghav','Sahil','Trisha','Uday','Vandana'
  ];

  const lastNames = [
    'Sharma','Verma','Patel','Gupta','Singh','Kumar','Joshi','Yadav','Reddy','Nair',
    'Mishra','Chauhan','Agarwal','Jain','Mehta','Bose','Das','Pandey','Srivastava','Iyer',
    'Chopra','Kapoor','Malhotra','Saxena','Tiwari','Banerjee','Mukherjee','Chatterjee','Ghosh','Sen',
    'Thakur','Rajput','Dubey','Shukla','Trivedi','Bhatt','Kulkarni','Deshmukh','Patil','Pawar'
  ];

  const cities = [
    { name: 'Mumbai', state: 'Maharashtra', distance: 15, area: 'urban' },
    { name: 'Pune', state: 'Maharashtra', distance: 150, area: 'urban' },
    { name: 'Nagpur', state: 'Maharashtra', distance: 820, area: 'urban' },
    { name: 'Delhi', state: 'Delhi', distance: 1400, area: 'urban' },
    { name: 'Jaipur', state: 'Rajasthan', distance: 1150, area: 'urban' },
    { name: 'Lucknow', state: 'Uttar Pradesh', distance: 1350, area: 'urban' },
    { name: 'Bhopal', state: 'Madhya Pradesh', distance: 780, area: 'urban' },
    { name: 'Ahmedabad', state: 'Gujarat', distance: 530, area: 'urban' },
    { name: 'Hyderabad', state: 'Telangana', distance: 710, area: 'urban' },
    { name: 'Chennai', state: 'Tamil Nadu', distance: 1340, area: 'urban' },
    { name: 'Kolkata', state: 'West Bengal', distance: 2050, area: 'urban' },
    { name: 'Bangalore', state: 'Karnataka', distance: 980, area: 'urban' },
    { name: 'Indore', state: 'Madhya Pradesh', distance: 590, area: 'urban' },
    { name: 'Patna', state: 'Bihar', distance: 1680, area: 'urban' },
    { name: 'Chandigarh', state: 'Punjab', distance: 1600, area: 'urban' },
    { name: 'Wardha', state: 'Maharashtra', distance: 750, area: 'rural' },
    { name: 'Baramati', state: 'Maharashtra', distance: 200, area: 'rural' },
    { name: 'Satara', state: 'Maharashtra', distance: 260, area: 'rural' },
    { name: 'Sangli', state: 'Maharashtra', distance: 380, area: 'rural' },
    { name: 'Latur', state: 'Maharashtra', distance: 450, area: 'rural' },
    { name: 'Amravati', state: 'Maharashtra', distance: 680, area: 'rural' },
    { name: 'Jalgaon', state: 'Maharashtra', distance: 420, area: 'rural' },
    { name: 'Ratnagiri', state: 'Maharashtra', distance: 330, area: 'rural' },
    { name: 'Solapur', state: 'Maharashtra', distance: 400, area: 'rural' },
    { name: 'Akola', state: 'Maharashtra', distance: 600, area: 'rural' },
    { name: 'Dhule', state: 'Maharashtra', distance: 330, area: 'rural' },
    { name: 'Aurangabad', state: 'Maharashtra', distance: 340, area: 'urban' },
    { name: 'Varanasi', state: 'Uttar Pradesh', distance: 1560, area: 'rural' },
    { name: 'Jodhpur', state: 'Rajasthan', distance: 1200, area: 'rural' },
    { name: 'Madurai', state: 'Tamil Nadu', distance: 1550, area: 'rural' },
  ];

  // ── Courses ───────────────────────────────────────────────
  const courses = [
    { course_id: 'CS101', course_name: 'B.Tech Computer Science',   department: 'Engineering',   duration_years: 4, total_seats: 60, fee_per_year: 125000 },
    { course_id: 'EC102', course_name: 'B.Tech Electronics',        department: 'Engineering',   duration_years: 4, total_seats: 60, fee_per_year: 120000 },
    { course_id: 'ME103', course_name: 'B.Tech Mechanical',         department: 'Engineering',   duration_years: 4, total_seats: 45, fee_per_year: 115000 },
    { course_id: 'CE104', course_name: 'B.Tech Civil',              department: 'Engineering',   duration_years: 4, total_seats: 45, fee_per_year: 110000 },
    { course_id: 'BA201', course_name: 'BBA',                       department: 'Management',    duration_years: 3, total_seats: 40, fee_per_year: 85000  },
    { course_id: 'BC202', course_name: 'B.Com',                     department: 'Commerce',      duration_years: 3, total_seats: 50, fee_per_year: 55000  },
    { course_id: 'BS301', course_name: 'B.Sc Physics',              department: 'Science',       duration_years: 3, total_seats: 35, fee_per_year: 45000  },
    { course_id: 'BS302', course_name: 'B.Sc Chemistry',            department: 'Science',       duration_years: 3, total_seats: 35, fee_per_year: 45000  },
    { course_id: 'BS303', course_name: 'B.Sc Mathematics',          department: 'Science',       duration_years: 3, total_seats: 30, fee_per_year: 42000  },
    { course_id: 'BL401', course_name: 'BA English Literature',     department: 'Arts',          duration_years: 3, total_seats: 40, fee_per_year: 38000  },
    { course_id: 'BL402', course_name: 'BA Political Science',      department: 'Arts',          duration_years: 3, total_seats: 35, fee_per_year: 38000  },
    { course_id: 'AI501', course_name: 'B.Tech AI & Data Science',  department: 'Engineering',   duration_years: 4, total_seats: 40, fee_per_year: 140000 },
  ];

  // ── Generate Students ─────────────────────────────────────
  const students = [];
  const fees = [];
  const attendance = [];
  const applications = [];
  const admissionYears = [2022, 2023, 2024, 2025];
  const genders = ['Male', 'Female'];
  const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];

  // We'll keep track of enrollment per course
  const enrollmentCount = {};
  courses.forEach(c => { enrollmentCount[c.course_id] = 0; });

  // Build a weighted course list to make some courses more popular
  const weightedCourses = [];
  const courseWeights = {
    'CS101': 8, 'AI501': 7, 'EC102': 5, 'BA201': 5, 'BC202': 4,
    'ME103': 3, 'CE104': 2, 'BS301': 2, 'BS302': 2, 'BS303': 2,
    'BL401': 2, 'BL402': 1
  };
  courses.forEach(c => {
    const w = courseWeights[c.course_id] || 1;
    for (let i = 0; i < w; i++) weightedCourses.push(c.course_id);
  });

  const TOTAL_STUDENTS = 220;

  for (let i = 1; i <= TOTAL_STUDENTS; i++) {
    const firstName = pick(firstNames);
    const lastName = pick(lastNames);
    const gender = pick(genders);
    const city = pick(cities);
    const admissionYear = pick(admissionYears);
    const courseId = pick(weightedCourses);
    const course = courses.find(c => c.course_id === courseId);

    enrollmentCount[courseId]++;

    // Student record
    const student = {
      student_id: i,
      roll_number: `UNI${admissionYear}${String(i).padStart(4, '0')}`,
      name: `${firstName} ${lastName}`,
      gender: gender,
      dob: `${rand(1998, 2006)}-${String(rand(1,12)).padStart(2,'0')}-${String(rand(1,28)).padStart(2,'0')}`,
      city: city.name,
      state: city.state,
      distance_km: city.distance + rand(-20, 50),
      area_type: city.area,
      admission_year: admissionYear,
      course_id: courseId,
      course_name: course.course_name,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@university.edu`,
      phone: `9${rand(100000000, 999999999)}`
    };
    students.push(student);

    // Fee record
    const totalFee = course.fee_per_year * course.duration_years;
    const hasScholarship = Math.random() < 0.30; // 30% get scholarship
    const scholarshipPercent = hasScholarship ? pick([10, 15, 20, 25, 30, 40, 50, 75, 100]) : 0;
    const scholarshipAmount = Math.round(totalFee * scholarshipPercent / 100);
    const netFee = totalFee - scholarshipAmount;

    // Payment: 60% fully paid, 25% partial, 15% unpaid
    let paidAmount, paymentStatus;
    const payRoll = Math.random();
    if (payRoll < 0.60) {
      paidAmount = netFee;
      paymentStatus = 'paid';
    } else if (payRoll < 0.85) {
      paidAmount = Math.round(netFee * (rand(30, 80) / 100));
      paymentStatus = 'partial';
    } else {
      paidAmount = 0;
      paymentStatus = 'unpaid';
    }

    fees.push({
      fee_id: i,
      student_id: i,
      student_name: student.name,
      course_id: courseId,
      course_name: course.course_name,
      total_fee: totalFee,
      scholarship_percent: scholarshipPercent,
      scholarship_amount: scholarshipAmount,
      net_fee: netFee,
      paid_amount: paidAmount,
      due_amount: netFee - paidAmount,
      payment_status: paymentStatus
    });

    // Attendance (6 months)
    const attendanceMonths = months.slice(0, 6);
    attendanceMonths.forEach(month => {
      const totalClasses = rand(22, 28);
      const attendedClasses = rand(Math.floor(totalClasses * 0.4), totalClasses);
      attendance.push({
        student_id: i,
        student_name: student.name,
        course_id: courseId,
        month: month,
        total_classes: totalClasses,
        attended_classes: attendedClasses,
        percentage: Math.round((attendedClasses / totalClasses) * 100)
      });
    });

    // Application record
    const appStatuses = ['approved', 'approved', 'approved', 'pending', 'rejected'];
    applications.push({
      application_id: i,
      student_id: i,
      student_name: student.name,
      course_applied: course.course_name,
      course_id: courseId,
      application_date: `${admissionYear}-${String(rand(1,6)).padStart(2,'0')}-${String(rand(1,28)).padStart(2,'0')}`,
      status: pick(appStatuses)
    });
  }

  // Update enrolled_count on courses
  courses.forEach(c => {
    c.enrolled_count = enrollmentCount[c.course_id] || 0;
  });


  // ── Public API ────────────────────────────────────────────
  return {
    students,
    fees,
    courses,
    attendance,
    applications,

    // ─── Convenience Query Methods ──────────────────────────

    // FEES
    getUnpaidStudents() {
      return this.fees.filter(f => f.payment_status !== 'paid');
    },
    getFullyUnpaid() {
      return this.fees.filter(f => f.payment_status === 'unpaid');
    },
    getPartiallyPaid() {
      return this.fees.filter(f => f.payment_status === 'partial');
    },
    getMaxScholarship() {
      return this.fees.reduce((max, f) => f.scholarship_amount > max.scholarship_amount ? f : max, this.fees[0]);
    },
    getMinScholarship() {
      const withScholarship = this.fees.filter(f => f.scholarship_amount > 0);
      if (withScholarship.length === 0) return null;
      return withScholarship.reduce((min, f) => f.scholarship_amount < min.scholarship_amount ? f : min, withScholarship[0]);
    },
    getScholarshipStats() {
      const scholars = this.fees.filter(f => f.scholarship_amount > 0);
      const total = scholars.reduce((s, f) => s + f.scholarship_amount, 0);
      return {
        count: scholars.length,
        total_amount: total,
        average: scholars.length > 0 ? Math.round(total / scholars.length) : 0,
        max: this.getMaxScholarship(),
        min: this.getMinScholarship()
      };
    },
    getTotalFeeCollection() {
      const totalCollected = this.fees.reduce((s, f) => s + f.paid_amount, 0);
      const totalDue = this.fees.reduce((s, f) => s + f.due_amount, 0);
      const totalScholarship = this.fees.reduce((s, f) => s + f.scholarship_amount, 0);
      return { collected: totalCollected, due: totalDue, scholarship: totalScholarship };
    },
    getFeeStatusBreakdown() {
      const paid = this.fees.filter(f => f.payment_status === 'paid').length;
      const partial = this.fees.filter(f => f.payment_status === 'partial').length;
      const unpaid = this.fees.filter(f => f.payment_status === 'unpaid').length;
      return { paid, partial, unpaid, total: this.fees.length };
    },

    // STUDENTS / DEMOGRAPHICS
    getStudentsByDistance(minKm) {
      return this.students.filter(s => s.distance_km > minKm);
    },
    getUrbanRuralRatio() {
      const urban = this.students.filter(s => s.area_type === 'urban').length;
      const rural = this.students.filter(s => s.area_type === 'rural').length;
      const total = this.students.length;
      return {
        urban_count: urban,
        rural_count: rural,
        urban_percent: Math.round((urban / total) * 100 * 10) / 10,
        rural_percent: Math.round((rural / total) * 100 * 10) / 10,
        total
      };
    },
    getGenderRatio() {
      const male = this.students.filter(s => s.gender === 'Male').length;
      const female = this.students.filter(s => s.gender === 'Female').length;
      return {
        male, female, total: this.students.length,
        male_percent: Math.round((male / this.students.length) * 100 * 10) / 10,
        female_percent: Math.round((female / this.students.length) * 100 * 10) / 10
      };
    },
    getStateWiseCount() {
      const map = {};
      this.students.forEach(s => { map[s.state] = (map[s.state] || 0) + 1; });
      return Object.entries(map).sort((a, b) => b[1] - a[1]).map(([state, count]) => ({ state, count }));
    },
    getYearWiseAdmissions() {
      const map = {};
      this.students.forEach(s => { map[s.admission_year] = (map[s.admission_year] || 0) + 1; });
      return Object.entries(map).sort((a, b) => a[0] - b[0]).map(([year, count]) => ({ year: parseInt(year), count }));
    },

    // COURSES
    getCoursesByDemand() {
      return [...this.courses].sort((a, b) => b.enrolled_count - a.enrolled_count);
    },
    getMostDemandCourses(n = 5) {
      return this.getCoursesByDemand().slice(0, n);
    },
    getLeastDemandCourses(n = 5) {
      return this.getCoursesByDemand().reverse().slice(0, n);
    },
    getCourseWiseEnrollment() {
      return this.courses.map(c => ({
        course_name: c.course_name,
        department: c.department,
        enrolled: c.enrolled_count,
        total_seats: c.total_seats,
        fill_percent: Math.round((c.enrolled_count / c.total_seats) * 100)
      }));
    },

    // ATTENDANCE
    getLowAttendanceStudents(threshold = 60) {
      const avgMap = {};
      this.attendance.forEach(a => {
        if (!avgMap[a.student_id]) avgMap[a.student_id] = { total: 0, count: 0, name: a.student_name, course: a.course_id };
        avgMap[a.student_id].total += a.percentage;
        avgMap[a.student_id].count++;
      });
      const result = [];
      Object.entries(avgMap).forEach(([id, data]) => {
        const avg = Math.round(data.total / data.count);
        if (avg < threshold) {
          result.push({ student_id: parseInt(id), name: data.name, course: data.course, avg_attendance: avg });
        }
      });
      return result.sort((a, b) => a.avg_attendance - b.avg_attendance);
    },
    getAverageAttendance() {
      const total = this.attendance.reduce((s, a) => s + a.percentage, 0);
      return Math.round(total / this.attendance.length);
    },
    getMonthWiseAttendance() {
      const map = {};
      this.attendance.forEach(a => {
        if (!map[a.month]) map[a.month] = { total: 0, count: 0 };
        map[a.month].total += a.percentage;
        map[a.month].count++;
      });
      return Object.entries(map).map(([month, data]) => ({
        month,
        avg_attendance: Math.round(data.total / data.count)
      }));
    },

    // APPLICATIONS
    getApplicationStats() {
      const approved = this.applications.filter(a => a.status === 'approved').length;
      const pending = this.applications.filter(a => a.status === 'pending').length;
      const rejected = this.applications.filter(a => a.status === 'rejected').length;
      return { approved, pending, rejected, total: this.applications.length };
    },
    getCourseWiseApplications() {
      const map = {};
      this.applications.forEach(a => {
        if (!map[a.course_applied]) map[a.course_applied] = { total: 0, approved: 0, pending: 0, rejected: 0 };
        map[a.course_applied].total++;
        map[a.course_applied][a.status]++;
      });
      return Object.entries(map)
        .sort((a, b) => b[1].total - a[1].total)
        .map(([course, stats]) => ({ course, ...stats }));
    },

    // SUMMARY
    getSummary() {
      return {
        total_students: this.students.length,
        total_courses: this.courses.length,
        total_departments: [...new Set(this.courses.map(c => c.department))].length,
        fee_collection: this.getTotalFeeCollection(),
        fee_status: this.getFeeStatusBreakdown(),
        urban_rural: this.getUrbanRuralRatio(),
        gender: this.getGenderRatio(),
        avg_attendance: this.getAverageAttendance(),
        application_stats: this.getApplicationStats()
      };
    }
  };
})();
