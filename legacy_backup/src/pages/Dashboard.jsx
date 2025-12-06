import React from 'react';
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    BarChart, Bar, Legend
} from 'recharts';
import { Users, CreditCard, Calendar, Activity, MoreHorizontal, Download } from 'lucide-react';
import { kpiData, payrollTrendData, attendanceData, recentActivities } from '../data/mockData';
import './Dashboard.css';

const Dashboard = () => {
    return (
        <div className="dashboard">
            {/* KPI Cards */}
            <div className="kpi-grid">
                {kpiData.map((kpi, index) => (
                    <div className="card kpi-card" key={index}>
                        <div className="kpi-header">
                            <span className="kpi-title">{kpi.title}</span>
                            <div className={`kpi-icon-bg type-${kpi.type}`}>
                                {index === 0 && <Users size={18} />}
                                {index === 1 && <CreditCard size={18} />}
                                {index === 2 && <Calendar size={18} />}
                                {index === 3 && <Activity size={18} />}
                            </div>
                        </div>
                        <div className="kpi-value">{kpi.value}</div>
                        <div className={`kpi-change ${kpi.type}`}>
                            {kpi.sub || kpi.change}
                        </div>
                    </div>
                ))}
            </div>

            {/* Charts Row */}
            <div className="charts-row">
                <div className="card chart-card">
                    <div className="card-header">
                        <h3>Payroll Cost Trend</h3>
                        <button className="btn-icon"><MoreHorizontal size={20} /></button>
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
                        <h3>Attendance Summary</h3>
                        <select className="chart-select">
                            <option>This Week</option>
                            <option>Last Week</option>
                        </select>
                    </div>
                    <div className="chart-container">
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={attendanceData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
                                <Tooltip cursor={{ fill: '#F3F4F6' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }} />
                                <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
                                <Bar dataKey="present" name="Present" fill="#10B981" radius={[4, 4, 0, 0]} barSize={12} />
                                <Bar dataKey="absent" name="Absent" fill="#EF4444" radius={[4, 4, 0, 0]} barSize={12} />
                                <Bar dataKey="late" name="Late" fill="#F59E0B" radius={[4, 4, 0, 0]} barSize={12} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Recent Activity Table */}
            <div className="card table-card">
                <div className="card-header">
                    <h3>Recent Activities</h3>
                    <button className="btn btn-outline btn-sm">View All</button>
                </div>
                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Type</th>
                                <th>Employee</th>
                                <th>Date</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recentActivities.map((item) => (
                                <tr key={item.id}>
                                    <td>
                                        <span className="activity-type">{item.type}</span>
                                    </td>
                                    <td>
                                        <div className="flex items-center gap-2">
                                            <div className="avatar" style={{ width: '32px', height: '32px', fontSize: '12px' }}>
                                                {item.employee.charAt(0)}
                                            </div>
                                            <span className="font-medium">{item.employee}</span>
                                        </div>
                                    </td>
                                    <td className="text-gray-500">{item.date}</td>
                                    <td>
                                        <span className={`badge badge-${item.status === 'Generated' || item.status === 'Completed' ? 'success' :
                                                item.status === 'Pending' ? 'warning' :
                                                    item.status === 'Draft' ? 'gray' : 'info'
                                            }`}>
                                            {item.status}
                                        </span>
                                    </td>
                                    <td>
                                        <button className="btn-icon-sm">
                                            <MoreHorizontal size={16} />
                                        </button>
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

export default Dashboard;
