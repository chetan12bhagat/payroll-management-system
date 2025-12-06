import React, { useState } from 'react';
import {
    Search, Download, Calendar, List, ChevronLeft, ChevronRight
} from 'lucide-react';
import { attendanceRecords } from '../data/mockData';
import './Attendance.css';

const Attendance = () => {
    const [activeTab, setActiveTab] = useState('All');
    const [viewMode, setViewMode] = useState('table'); // 'table' or 'calendar'

    const tabs = ['All', 'Present', 'Absent', 'Late', 'On Leave'];

    return (
        <div className="attendance-page">
            {/* Tabs */}
            <div className="tabs-container">
                {tabs.map(tab => (
                    <button
                        key={tab}
                        className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
                        onClick={() => setActiveTab(tab)}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* Filters & Actions */}
            <div className="filters-bar">
                <div className="filters-left">
                    <div className="filter-group">
                        <span className="filter-label">Sort by:</span>
                        <select className="filter-select">
                            <option>Date</option>
                            <option>Name</option>
                        </select>
                    </div>

                    <div className="filter-group">
                        <input type="date" className="filter-select" />
                    </div>

                    <div className="filter-group">
                        <select className="filter-select">
                            <option>Department</option>
                            <option>Engineering</option>
                            <option>Design</option>
                        </select>
                    </div>
                </div>

                <div className="filters-right">
                    <div className="view-toggle">
                        <button
                            className={`toggle-btn ${viewMode === 'table' ? 'active' : ''}`}
                            onClick={() => setViewMode('table')}
                            title="Table View"
                        >
                            <List size={18} />
                        </button>
                        <button
                            className={`toggle-btn ${viewMode === 'calendar' ? 'active' : ''}`}
                            onClick={() => setViewMode('calendar')}
                            title="Calendar View"
                        >
                            <Calendar size={18} />
                        </button>
                    </div>

                    <button className="btn btn-outline">
                        <Download size={16} />
                        <span>Export</span>
                    </button>
                </div>
            </div>

            {/* Content */}
            {viewMode === 'table' ? (
                <div className="card table-card">
                    <div className="table-container">
                        <table>
                            <thead>
                                <tr>
                                    <th style={{ width: '40px' }}><input type="checkbox" /></th>
                                    <th>Employee</th>
                                    <th>Date</th>
                                    <th>Check-in</th>
                                    <th>Check-out</th>
                                    <th>Status</th>
                                    <th>Working Hours</th>
                                </tr>
                            </thead>
                            <tbody>
                                {attendanceRecords.map((record) => (
                                    <tr key={record.id}>
                                        <td><input type="checkbox" /></td>
                                        <td>
                                            <div className="flex items-center gap-2">
                                                <div className="avatar">{record.avatar}</div>
                                                <span className="font-medium">{record.employee}</span>
                                            </div>
                                        </td>
                                        <td>{record.date}</td>
                                        <td>{record.checkIn}</td>
                                        <td>{record.checkOut}</td>
                                        <td>
                                            <span className={`badge badge-${record.status === 'Present' ? 'success' :
                                                    record.status === 'Absent' ? 'danger' :
                                                        record.status === 'Late' ? 'warning' : 'info'
                                                }`}>
                                                {record.status}
                                            </span>
                                        </td>
                                        <td>{record.hours}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    <div className="pagination">
                        <span className="pagination-info">Showing 1-7 of 124 records</span>
                        <div className="pagination-controls">
                            <button className="btn-icon-sm" disabled><ChevronLeft size={16} /></button>
                            <button className="pagination-page active">1</button>
                            <button className="pagination-page">2</button>
                            <button className="btn-icon-sm"><ChevronRight size={16} /></button>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="card calendar-view">
                    <div className="calendar-placeholder">
                        <Calendar size={48} className="text-gray-500" />
                        <h3>Calendar View</h3>
                        <p className="text-gray-500">Monthly attendance calendar visualization would go here.</p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Attendance;
