import React from 'react';
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, Legend
} from 'recharts';
import { Download, Calendar, Filter } from 'lucide-react';
import { payrollTrendData, departmentData, departmentTableData } from '../data/mockData';
import './Reports.css';

const Reports = () => {
    return (
        <div className="reports-page">
            {/* Filters */}
            <div className="filters-bar">
                <div className="filters-left">
                    <div className="filter-group">
                        <Calendar size={18} className="text-gray-500" />
                        <select className="filter-select">
                            <option>This Year</option>
                            <option>Last Year</option>
                            <option>Last 6 Months</option>
                        </select>
                    </div>

                    <div className="filter-group">
                        <Filter size={18} className="text-gray-500" />
                        <select className="filter-select">
                            <option>All Departments</option>
                            <option>Engineering</option>
                            <option>Design</option>
                        </select>
                    </div>
                </div>

                <div className="filters-right">
                    <button className="btn btn-outline">
                        <Download size={16} />
                        <span>Export Report</span>
                    </button>
                </div>
            </div>

            {/* Summary Cards */}
            <div className="summary-grid">
                <div className="card summary-card">
                    <span className="summary-label">Total Annual Payroll</span>
                    <span className="summary-value">₹ 5.2 Cr</span>
                    <span className="summary-change increase">+12% vs last year</span>
                </div>
                <div className="card summary-card">
                    <span className="summary-label">Avg. Salary / Dept</span>
                    <span className="summary-value">₹ 56,000</span>
                    <span className="summary-change neutral">Stable</span>
                </div>
                <div className="card summary-card">
                    <span className="summary-label">Highest Cost Dept</span>
                    <span className="summary-value">Engineering</span>
                    <span className="summary-change">45% of total cost</span>
                </div>
            </div>

            {/* Charts Row */}
            <div className="charts-row">
                <div className="card chart-card">
                    <div className="card-header">
                        <h3>Payroll Cost Over Time</h3>
                    </div>
                    <div className="chart-container">
                        <ResponsiveContainer width="100%" height={300}>
                            <LineChart data={payrollTrendData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} tickFormatter={(value) => `₹${value / 100000}L`} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
                                    formatter={(value) => [`₹${value.toLocaleString()}`, 'Cost']}
                                />
                                <Line type="monotone" dataKey="cost" stroke="#6C63FF" strokeWidth={3} dot={{ r: 4, fill: '#6C63FF', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="card chart-card">
                    <div className="card-header">
                        <h3>Department Distribution</h3>
                    </div>
                    <div className="chart-container">
                        <ResponsiveContainer width="100%" height={300}>
                            <PieChart>
                                <Pie
                                    data={departmentData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {departmentData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }} />
                                <Legend iconType="circle" layout="vertical" verticalAlign="middle" align="right" />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Detailed Table */}
            <div className="card table-card">
                <div className="card-header">
                    <h3>Payroll Breakdown by Department</h3>
                </div>
                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Department</th>
                                <th>Employees</th>
                                <th>Total Cost</th>
                                <th>Average Salary</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {departmentTableData.map((dept) => (
                                <tr key={dept.id}>
                                    <td className="font-medium">{dept.dept}</td>
                                    <td>{dept.employees}</td>
                                    <td>{dept.cost}</td>
                                    <td>{dept.avg}</td>
                                    <td>
                                        <button className="btn btn-outline btn-sm">View Details</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Reports;
