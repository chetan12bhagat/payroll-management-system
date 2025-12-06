export const kpiData = [
    { title: "Total Employees", value: "124", change: "+4 this month", type: "neutral" },
    { title: "Payroll Cost", value: "₹ 42,50,000", change: "+12% vs last month", type: "increase" },
    { title: "Pending Leaves", value: "8", change: "Needs Attention", type: "warning" },
    { title: "Payroll Status", value: "Ready", sub: "For Jan 2025", type: "success" },
];

export const payrollTrendData = [
    { name: 'Aug', cost: 3800000 },
    { name: 'Sep', cost: 3950000 },
    { name: 'Oct', cost: 3900000 },
    { name: 'Nov', cost: 4100000 },
    { name: 'Dec', cost: 4250000 },
    { name: 'Jan', cost: 4250000 },
];

export const attendanceData = [
    { name: 'Mon', present: 118, absent: 4, late: 2 },
    { name: 'Tue', present: 120, absent: 2, late: 2 },
    { name: 'Wed', present: 115, absent: 6, late: 3 },
    { name: 'Thu', present: 121, absent: 2, late: 1 },
    { name: 'Fri', present: 119, absent: 3, late: 2 },
];

export const recentActivities = [
    { id: 1, type: 'Payslip', employee: 'Arjun Mehta', date: 'Today, 10:30 AM', status: 'Generated' },
    { id: 2, type: 'Leave', employee: 'Priya Sharma', date: 'Yesterday, 4:15 PM', status: 'Pending' },
    { id: 3, type: 'Onboarding', employee: 'Rohan Gupta', date: 'Dec 4, 2025', status: 'Completed' },
    { id: 4, type: 'Payroll', employee: 'System', date: 'Dec 1, 2025', status: 'Draft' },
    { id: 5, type: 'Payslip', employee: 'Kavita Singh', date: 'Nov 30, 2025', status: 'Sent' },
];

export const employeesData = [
    { id: 1, name: 'Arjun Mehta', designation: 'Senior Developer', dept: 'Engineering', date: 'Jan 15, 2023', status: 'Active', salary: '₹ 1,20,000', avatar: 'AM' },
    { id: 2, name: 'Priya Sharma', designation: 'Product Designer', dept: 'Design', date: 'Mar 10, 2023', status: 'Active', salary: '₹ 95,000', avatar: 'PS' },
    { id: 3, name: 'Rohan Gupta', designation: 'Marketing Manager', dept: 'Marketing', date: 'Jun 01, 2024', status: 'Probation', salary: '₹ 85,000', avatar: 'RG' },
    { id: 4, name: 'Kavita Singh', designation: 'HR Specialist', dept: 'Human Resources', date: 'Nov 20, 2022', status: 'Active', salary: '₹ 70,000', avatar: 'KS' },
    { id: 5, name: 'Vikram Malhotra', designation: 'Sales Executive', dept: 'Sales', date: 'Feb 12, 2024', status: 'Inactive', salary: '₹ 60,000', avatar: 'VM' },
    { id: 6, name: 'Neha Kapoor', designation: 'Frontend Dev', dept: 'Engineering', date: 'Jul 05, 2023', status: 'Active', salary: '₹ 1,05,000', avatar: 'NK' },
    { id: 7, name: 'Suresh Reddy', designation: 'QA Engineer', dept: 'Engineering', date: 'Aug 18, 2023', status: 'Active', salary: '₹ 80,000', avatar: 'SR' },
];

export const payrollRunsData = [
    { id: 1, name: 'January 2025 Payroll', created: 'Jan 25, 2025', month: 'January 2025', lastActivity: 'Jan 28, 10:30 AM', employees: 124, cost: '₹ 42,50,000', status: 'Draft' },
    { id: 2, name: 'December 2024 Payroll', created: 'Dec 25, 2024', month: 'December 2024', lastActivity: 'Dec 31, 05:00 PM', employees: 122, cost: '₹ 41,20,000', status: 'Locked' },
    { id: 3, name: 'November 2024 Payroll', created: 'Nov 25, 2024', month: 'November 2024', lastActivity: 'Nov 30, 04:30 PM', employees: 120, cost: '₹ 40,80,000', status: 'Locked' },
    { id: 4, name: 'October 2024 Payroll', created: 'Oct 25, 2024', month: 'October 2024', lastActivity: 'Oct 31, 02:15 PM', employees: 118, cost: '₹ 39,50,000', status: 'Locked' },
];

export const attendanceRecords = [
    { id: 1, employee: 'Arjun Mehta', avatar: 'AM', date: 'Dec 05, 2025', checkIn: '09:30 AM', checkOut: '06:30 PM', status: 'Present', hours: '9h 0m' },
    { id: 2, employee: 'Priya Sharma', avatar: 'PS', date: 'Dec 05, 2025', checkIn: '09:45 AM', checkOut: '06:15 PM', status: 'Present', hours: '8h 30m' },
    { id: 3, employee: 'Rohan Gupta', avatar: 'RG', date: 'Dec 05, 2025', checkIn: '10:15 AM', checkOut: '-', status: 'Late', hours: '-' },
    { id: 4, employee: 'Kavita Singh', avatar: 'KS', date: 'Dec 05, 2025', checkIn: '-', checkOut: '-', status: 'Absent', hours: '0h 0m' },
    { id: 5, employee: 'Vikram Malhotra', avatar: 'VM', date: 'Dec 05, 2025', checkIn: '-', checkOut: '-', status: 'On Leave', hours: '0h 0m' },
    { id: 6, employee: 'Neha Kapoor', avatar: 'NK', date: 'Dec 05, 2025', checkIn: '09:00 AM', checkOut: '06:00 PM', status: 'Present', hours: '9h 0m' },
    { id: 7, employee: 'Suresh Reddy', avatar: 'SR', date: 'Dec 05, 2025', checkIn: '09:15 AM', checkOut: '06:45 PM', status: 'Present', hours: '9h 30m' },
];

export const leaveRequests = [
    { id: 1, employee: 'Priya Sharma', avatar: 'PS', type: 'Sick Leave', dates: 'Dec 10 - Dec 12', days: '3 days', status: 'Pending', approver: 'Arjun Mehta' },
    { id: 2, employee: 'Rohan Gupta', avatar: 'RG', type: 'Casual Leave', dates: 'Dec 15', days: '1 day', status: 'Approved', approver: 'Arjun Mehta' },
    { id: 3, employee: 'Vikram Malhotra', avatar: 'VM', type: 'Earned Leave', dates: 'Dec 20 - Dec 28', days: '9 days', status: 'Rejected', approver: 'Kavita Singh' },
    { id: 4, employee: 'Neha Kapoor', avatar: 'NK', type: 'Sick Leave', dates: 'Dec 01', days: '1 day', status: 'Approved', approver: 'Arjun Mehta' },
    { id: 5, employee: 'Suresh Reddy', avatar: 'SR', type: 'Casual Leave', dates: 'Dec 24 - Dec 26', days: '3 days', status: 'Pending', approver: 'Kavita Singh' },
];

export const payslipsData = [
    { id: 1, employee: 'Arjun Mehta', avatar: 'AM', month: 'December 2024', salary: '₹ 1,20,000', generated: 'Dec 31, 2024', status: 'Generated' },
    { id: 2, employee: 'Priya Sharma', avatar: 'PS', month: 'December 2024', salary: '₹ 95,000', generated: 'Dec 31, 2024', status: 'Sent' },
    { id: 3, employee: 'Rohan Gupta', avatar: 'RG', month: 'December 2024', salary: '₹ 85,000', generated: 'Dec 31, 2024', status: 'Downloaded' },
    { id: 4, employee: 'Kavita Singh', avatar: 'KS', month: 'December 2024', salary: '₹ 70,000', generated: 'Dec 31, 2024', status: 'Sent' },
    { id: 5, employee: 'Neha Kapoor', avatar: 'NK', month: 'December 2024', salary: '₹ 1,05,000', generated: 'Dec 31, 2024', status: 'Generated' },
    { id: 6, employee: 'Arjun Mehta', avatar: 'AM', month: 'November 2024', salary: '₹ 1,20,000', generated: 'Nov 30, 2024', status: 'Downloaded' },
];

export const departmentData = [
    { name: 'Engineering', value: 45, color: '#6C63FF' },
    { name: 'Design', value: 20, color: '#10B981' },
    { name: 'Marketing', value: 15, color: '#F59E0B' },
    { name: 'Sales', value: 10, color: '#EF4444' },
    { name: 'HR', value: 10, color: '#3B82F6' },
];

export const departmentTableData = [
    { id: 1, dept: 'Engineering', employees: 45, cost: '₹ 22,50,000', avg: '₹ 50,000' },
    { id: 2, dept: 'Design', employees: 20, cost: '₹ 12,00,000', avg: '₹ 60,000' },
    { id: 3, dept: 'Marketing', employees: 15, cost: '₹ 8,25,000', avg: '₹ 55,000' },
    { id: 4, dept: 'Sales', employees: 10, cost: '₹ 6,00,000', avg: '₹ 60,000' },
    { id: 5, dept: 'Human Resources', employees: 10, cost: '₹ 5,50,000', avg: '₹ 55,000' },
];
