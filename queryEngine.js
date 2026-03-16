// ============================================================
// University Analytics — Natural Language Query Engine
// ============================================================

const QueryEngine = (() => {

  // Pattern definitions: each entry has keywords, a handler, and chart config
  const patterns = [

    // ── FEE QUERIES ─────────────────────────────────────────
    {
      keywords: ['not paid', 'unpaid', 'haven\'t paid', 'havent paid', 'pending fee', 'fee defaulter', 'not paid full', 'due fee'],
      handler() {
        const unpaid = UniversityDB.getUnpaidStudents();
        const fullyUnpaid = UniversityDB.getFullyUnpaid();
        const partial = UniversityDB.getPartiallyPaid();
        const breakdown = UniversityDB.getFeeStatusBreakdown();
        return {
          text: `📊 **Fee Payment Status:**\n\n` +
                `• **${unpaid.length}** students have NOT paid full fees\n` +
                `• **${fullyUnpaid.length}** students have paid ₹0 (fully unpaid)\n` +
                `• **${partial.length}** students have partially paid\n` +
                `• **${breakdown.paid}** students have fully paid\n\n` +
                `Out of **${breakdown.total}** total students.`,
          chart: {
            type: 'doughnut',
            title: 'Fee Payment Status',
            labels: ['Fully Paid', 'Partially Paid', 'Unpaid'],
            data: [breakdown.paid, breakdown.partial, breakdown.unpaid],
            colors: ['#22c55e', '#f59e0b', '#ef4444']
          }
        };
      }
    },

    {
      keywords: ['maximum scholarship', 'max scholarship', 'highest scholarship', 'biggest scholarship', 'top scholarship'],
      handler() {
        const stats = UniversityDB.getScholarshipStats();
        const max = stats.max;
        return {
          text: `🏆 **Maximum Scholarship:**\n\n` +
                `• Student: **${max.student_name}**\n` +
                `• Course: **${max.course_name}**\n` +
                `• Scholarship: **₹${max.scholarship_amount.toLocaleString('en-IN')}** (${max.scholarship_percent}%)\n` +
                `• Total Fee: ₹${max.total_fee.toLocaleString('en-IN')}\n\n` +
                `📈 **Overall Scholarship Stats:**\n` +
                `• ${stats.count} students received scholarships\n` +
                `• Total distributed: ₹${stats.total_amount.toLocaleString('en-IN')}\n` +
                `• Average scholarship: ₹${stats.average.toLocaleString('en-IN')}`,
          chart: null
        };
      }
    },

    {
      keywords: ['minimum scholarship', 'min scholarship', 'lowest scholarship', 'smallest scholarship'],
      handler() {
        const stats = UniversityDB.getScholarshipStats();
        const min = stats.min;
        if (!min) return { text: 'No scholarships have been awarded.', chart: null };
        return {
          text: `📉 **Minimum Scholarship:**\n\n` +
                `• Student: **${min.student_name}**\n` +
                `• Course: **${min.course_name}**\n` +
                `• Scholarship: **₹${min.scholarship_amount.toLocaleString('en-IN')}** (${min.scholarship_percent}%)\n` +
                `• Total Fee: ₹${min.total_fee.toLocaleString('en-IN')}`,
          chart: null
        };
      }
    },

    {
      keywords: ['fee collection', 'total fees collected', 'fees collected', 'revenue', 'fee revenue'],
      handler() {
        const stats = UniversityDB.getTotalFeeCollection();
        return {
          text: `💰 **Fee Collection Summary:**\n\n` +
                `• Total Collected: **₹${stats.collected.toLocaleString('en-IN')}**\n` +
                `• Total Due: **₹${stats.due.toLocaleString('en-IN')}**\n` +
                `• Total Scholarship Given: **₹${stats.scholarship.toLocaleString('en-IN')}**`,
          chart: {
            type: 'bar',
            title: 'Fee Collection Overview (₹)',
            labels: ['Collected', 'Due', 'Scholarship'],
            data: [stats.collected, stats.due, stats.scholarship],
            colors: ['#22c55e', '#ef4444', '#8b5cf6']
          }
        };
      }
    },

    {
      keywords: ['scholarship stats', 'scholarship summary', 'scholarship overview', 'how many scholarship'],
      handler() {
        const stats = UniversityDB.getScholarshipStats();
        return {
          text: `🎓 **Scholarship Overview:**\n\n` +
                `• Students with scholarship: **${stats.count}** out of ${UniversityDB.students.length}\n` +
                `• Total amount distributed: **₹${stats.total_amount.toLocaleString('en-IN')}**\n` +
                `• Average scholarship: **₹${stats.average.toLocaleString('en-IN')}**\n` +
                `• Maximum: ₹${stats.max.scholarship_amount.toLocaleString('en-IN')} (${stats.max.student_name})\n` +
                `• Minimum: ₹${stats.min.scholarship_amount.toLocaleString('en-IN')} (${stats.min.student_name})`,
          chart: null
        };
      }
    },

    // ── STUDENT / DISTANCE QUERIES ──────────────────────────
    {
      keywords: ['come from far', 'far away', 'long distance', 'distant student', 'outstation', 'far students'],
      handler() {
        const thresholds = [
          { km: 500, label: '> 500 km' },
          { km: 100, label: '> 100 km' },
          { km: 1000, label: '> 1000 km' }
        ];
        const results = thresholds.map(t => ({
          label: t.label,
          count: UniversityDB.getStudentsByDistance(t.km).length
        }));
        const far100 = UniversityDB.getStudentsByDistance(100);
        return {
          text: `🗺️ **Students from Far:**\n\n` +
                `• More than 100 km away: **${results[1].count}** students\n` +
                `• More than 500 km away: **${results[0].count}** students\n` +
                `• More than 1000 km away: **${results[2].count}** students\n\n` +
                `Out of **${UniversityDB.students.length}** total students.`,
          chart: {
            type: 'bar',
            title: 'Students by Distance from Campus',
            labels: ['> 100 km', '> 500 km', '> 1000 km'],
            data: [results[1].count, results[0].count, results[2].count],
            colors: ['#3b82f6', '#8b5cf6', '#ec4899']
          }
        };
      }
    },

    {
      keywords: ['urban vs rural', 'urban rural', 'rural urban', 'urban and rural', 'urban or rural', 'city village'],
      handler() {
        const data = UniversityDB.getUrbanRuralRatio();
        return {
          text: `🏙️ **Urban vs Rural Students:**\n\n` +
                `• Urban: **${data.urban_count}** students (**${data.urban_percent}%**)\n` +
                `• Rural: **${data.rural_count}** students (**${data.rural_percent}%**)\n` +
                `• Total: **${data.total}** students`,
          chart: {
            type: 'pie',
            title: 'Urban vs Rural Distribution',
            labels: ['Urban', 'Rural'],
            data: [data.urban_count, data.rural_count],
            colors: ['#6366f1', '#f97316']
          }
        };
      }
    },

    {
      keywords: ['gender ratio', 'male female', 'boys girls', 'gender distribution', 'male vs female'],
      handler() {
        const data = UniversityDB.getGenderRatio();
        return {
          text: `👫 **Gender Distribution:**\n\n` +
                `• Male: **${data.male}** (${data.male_percent}%)\n` +
                `• Female: **${data.female}** (${data.female_percent}%)\n` +
                `• Total: **${data.total}**`,
          chart: {
            type: 'pie',
            title: 'Gender Distribution',
            labels: ['Male', 'Female'],
            data: [data.male, data.female],
            colors: ['#3b82f6', '#ec4899']
          }
        };
      }
    },

    {
      keywords: ['state wise', 'state-wise', 'which state', 'students from state', 'state distribution'],
      handler() {
        const data = UniversityDB.getStateWiseCount();
        return {
          text: `📍 **State-wise Student Distribution:**\n\n` +
                data.map((d, i) => `${i + 1}. **${d.state}** — ${d.count} students`).join('\n'),
          chart: {
            type: 'bar',
            title: 'Students by State',
            labels: data.map(d => d.state),
            data: data.map(d => d.count),
            colors: data.map(() => `hsl(${rand(200, 280)}, 70%, 55%)`)
          }
        };
      }
    },

    {
      keywords: ['year wise admission', 'yearwise', 'admission trend', 'admission year', 'yearly admission'],
      handler() {
        const data = UniversityDB.getYearWiseAdmissions();
        return {
          text: `📅 **Year-wise Admissions:**\n\n` +
                data.map(d => `• **${d.year}** — ${d.count} students`).join('\n'),
          chart: {
            type: 'bar',
            title: 'Year-wise Admissions',
            labels: data.map(d => String(d.year)),
            data: data.map(d => d.count),
            colors: ['#6366f1', '#8b5cf6', '#a855f7', '#c084fc']
          }
        };
      }
    },

    // ── COURSE QUERIES ──────────────────────────────────────
    {
      keywords: ['most demand', 'most popular', 'top course', 'highest enrollment', 'highest demand', 'popular course'],
      handler() {
        const data = UniversityDB.getMostDemandCourses(5);
        return {
          text: `🔥 **Top 5 Most In-demand Courses:**\n\n` +
                data.map((d, i) => `${i + 1}. **${d.course_name}** — ${d.enrolled_count} enrolled (${d.total_seats} seats)`).join('\n'),
          chart: {
            type: 'bar',
            title: 'Top 5 Courses by Enrollment',
            labels: data.map(d => d.course_name.replace('B.Tech ', '').replace('B.Sc ', '').replace('BA ', '')),
            data: data.map(d => d.enrolled_count),
            colors: ['#f43f5e', '#f97316', '#eab308', '#22c55e', '#06b6d4']
          }
        };
      }
    },

    {
      keywords: ['least demand', 'least popular', 'lowest enrollment', 'lowest demand', 'unpopular course'],
      handler() {
        const data = UniversityDB.getLeastDemandCourses(5);
        return {
          text: `📉 **Top 5 Least In-demand Courses:**\n\n` +
                data.map((d, i) => `${i + 1}. **${d.course_name}** — ${d.enrolled_count} enrolled (${d.total_seats} seats)`).join('\n'),
          chart: {
            type: 'bar',
            title: 'Bottom 5 Courses by Enrollment',
            labels: data.map(d => d.course_name.replace('B.Tech ', '').replace('B.Sc ', '').replace('BA ', '')),
            data: data.map(d => d.enrolled_count),
            colors: ['#94a3b8', '#a1a1aa', '#9ca3af', '#a8a29e', '#b8b8b8']
          }
        };
      }
    },

    {
      keywords: ['course enrollment', 'enrollment stats', 'all course', 'course wise enrollment', 'seat fill'],
      handler() {
        const data = UniversityDB.getCourseWiseEnrollment();
        return {
          text: `📚 **Course Enrollment Overview:**\n\n` +
                data.map(d => `• **${d.course_name}** — ${d.enrolled}/${d.total_seats} seats (${d.fill_percent}% filled)`).join('\n'),
          chart: {
            type: 'bar',
            title: 'Course Enrollment vs Total Seats',
            labels: data.map(d => d.course_name.replace('B.Tech ', '').replace('B.Sc ', '').replace('BA ', '')),
            data: data.map(d => d.enrolled),
            colors: data.map(d => d.fill_percent > 80 ? '#ef4444' : d.fill_percent > 50 ? '#f59e0b' : '#22c55e')
          }
        };
      }
    },

    // ── ATTENDANCE QUERIES ──────────────────────────────────
    {
      keywords: ['low attendance', 'poor attendance', 'less attendance', 'absent', 'attendance problem', 'bunking'],
      handler() {
        const data = UniversityDB.getLowAttendanceStudents(60);
        return {
          text: `⚠️ **Students with Low Attendance (< 60%):**\n\n` +
                `Found **${data.length}** students with average attendance below 60%.\n\n` +
                data.slice(0, 10).map((d, i) => `${i + 1}. **${d.name}** — ${d.avg_attendance}% avg`).join('\n') +
                (data.length > 10 ? `\n\n...and ${data.length - 10} more.` : ''),
          chart: {
            type: 'bar',
            title: `Low Attendance Students (Top 10)`,
            labels: data.slice(0, 10).map(d => d.name.split(' ')[0]),
            data: data.slice(0, 10).map(d => d.avg_attendance),
            colors: data.slice(0, 10).map(d => d.avg_attendance < 40 ? '#ef4444' : '#f59e0b')
          }
        };
      }
    },

    {
      keywords: ['average attendance', 'overall attendance', 'attendance rate', 'attendance percentage'],
      handler() {
        const avg = UniversityDB.getAverageAttendance();
        const monthData = UniversityDB.getMonthWiseAttendance();
        return {
          text: `📊 **Attendance Overview:**\n\n` +
                `• Overall average attendance: **${avg}%**\n\n` +
                `**Month-wise breakdown:**\n` +
                monthData.map(d => `• ${d.month}: **${d.avg_attendance}%**`).join('\n'),
          chart: {
            type: 'bar',
            title: 'Month-wise Average Attendance',
            labels: monthData.map(d => d.month.substring(0, 3)),
            data: monthData.map(d => d.avg_attendance),
            colors: monthData.map(d => d.avg_attendance > 75 ? '#22c55e' : d.avg_attendance > 60 ? '#f59e0b' : '#ef4444')
          }
        };
      }
    },

    // ── APPLICATION QUERIES ─────────────────────────────────
    {
      keywords: ['application status', 'application stats', 'application overview', 'pending application', 'approved application', 'rejected application'],
      handler() {
        const data = UniversityDB.getApplicationStats();
        return {
          text: `📝 **Application Status:**\n\n` +
                `• Approved: **${data.approved}**\n` +
                `• Pending: **${data.pending}**\n` +
                `• Rejected: **${data.rejected}**\n` +
                `• Total: **${data.total}**`,
          chart: {
            type: 'doughnut',
            title: 'Application Status Breakdown',
            labels: ['Approved', 'Pending', 'Rejected'],
            data: [data.approved, data.pending, data.rejected],
            colors: ['#22c55e', '#f59e0b', '#ef4444']
          }
        };
      }
    },

    {
      keywords: ['course wise application', 'application by course', 'course application'],
      handler() {
        const data = UniversityDB.getCourseWiseApplications();
        return {
          text: `📋 **Course-wise Applications:**\n\n` +
                data.map(d => `• **${d.course}** — ${d.total} total (✅${d.approved} | ⏳${d.pending} | ❌${d.rejected})`).join('\n'),
          chart: {
            type: 'bar',
            title: 'Applications by Course',
            labels: data.map(d => d.course.replace('B.Tech ', '').replace('B.Sc ', '').replace('BA ', '')),
            data: data.map(d => d.total),
            colors: data.map(() => `hsl(${rand(180, 300)}, 65%, 55%)`)
          }
        };
      }
    },

    // ── GENERAL / SUMMARY ───────────────────────────────────
    {
      keywords: ['total student', 'how many student', 'student count', 'number of student'],
      handler() {
        const summary = UniversityDB.getSummary();
        return {
          text: `👨‍🎓 **Total Students: ${summary.total_students}**\n\n` +
                `• Across **${summary.total_courses}** courses in **${summary.total_departments}** departments\n` +
                `• Male: ${summary.gender.male} | Female: ${summary.gender.female}\n` +
                `• Urban: ${summary.urban_rural.urban_count} | Rural: ${summary.urban_rural.rural_count}`,
          chart: null
        };
      }
    },

    {
      keywords: ['summary', 'overview', 'dashboard', 'report', 'overall', 'university stats'],
      handler() {
        const s = UniversityDB.getSummary();
        return {
          text: `🏫 **University Dashboard Summary:**\n\n` +
                `👨‍🎓 **Students:** ${s.total_students} total | Male: ${s.gender.male} | Female: ${s.gender.female}\n` +
                `📚 **Courses:** ${s.total_courses} across ${s.total_departments} departments\n` +
                `🏙️ **Demographics:** Urban ${s.urban_rural.urban_percent}% | Rural ${s.urban_rural.rural_percent}%\n` +
                `💰 **Fees:** Collected ₹${s.fee_collection.collected.toLocaleString('en-IN')} | Due ₹${s.fee_collection.due.toLocaleString('en-IN')}\n` +
                `📊 **Payment:** Paid ${s.fee_status.paid} | Partial ${s.fee_status.partial} | Unpaid ${s.fee_status.unpaid}\n` +
                `📝 **Applications:** Approved ${s.application_stats.approved} | Pending ${s.application_stats.pending} | Rejected ${s.application_stats.rejected}\n` +
                `📅 **Avg Attendance:** ${s.avg_attendance}%`,
          chart: {
            type: 'doughnut',
            title: 'Student Demographics',
            labels: ['Urban', 'Rural', 'Male', 'Female'],
            data: [s.urban_rural.urban_count, s.urban_rural.rural_count, s.gender.male, s.gender.female],
            colors: ['#6366f1', '#f97316', '#3b82f6', '#ec4899']
          }
        };
      }
    },

    {
      keywords: ['total course', 'how many course', 'course count', 'list course', 'all courses'],
      handler() {
        const courses = UniversityDB.courses;
        return {
          text: `📚 **Total Courses: ${courses.length}**\n\n` +
                courses.map(c => `• **${c.course_name}** (${c.department}) — ${c.duration_years} years | Fee: ₹${c.fee_per_year.toLocaleString('en-IN')}/year`).join('\n'),
          chart: null
        };
      }
    },

    {
      keywords: ['help', 'what can you', 'capabilities', 'what do you know', 'kya kar sakte'],
      handler() {
        return {
          text: `🤖 **I can answer questions about:**\n\n` +
                `💰 **Fees & Scholarships** — unpaid fees, max/min scholarship, fee collection\n` +
                `👨‍🎓 **Students** — total count, urban/rural %, gender ratio, distance, state-wise\n` +
                `📚 **Courses** — most/least demand, enrollment, seat availability\n` +
                `📅 **Attendance** — low attendance, average, month-wise trends\n` +
                `📝 **Applications** — approved/pending/rejected, course-wise\n` +
                `📊 **Overall** — summary, dashboard, overview\n\n` +
                `Try asking me something like:\n` +
                `• "How many students have not paid full fees?"\n` +
                `• "What's the maximum scholarship given?"\n` +
                `• "Which courses are in most demand?"`,
          chart: null
        };
      }
    }
  ];


  // ── Query Processor ───────────────────────────────────────
  function processQuery(input) {
    const q = input.toLowerCase().trim();

    // Try each pattern
    for (const pattern of patterns) {
      for (const keyword of pattern.keywords) {
        if (q.includes(keyword)) {
          return pattern.handler();
        }
      }
    }

    // Fallback: no match
    return {
      text: `🤔 I'm not sure I understood that question. Here are some things you can ask me:\n\n` +
            `• "How many students have not paid full fees?"\n` +
            `• "What's the maximum scholarship given?"\n` +
            `• "How many students come from far?"\n` +
            `• "% of urban vs rural students"\n` +
            `• "Which courses are in most demand?"\n` +
            `• "Show me the attendance overview"\n` +
            `• "University summary"\n\n` +
            `Type **"help"** for a full list of capabilities.`,
      chart: null
    };
  }

  return { processQuery };
})();
