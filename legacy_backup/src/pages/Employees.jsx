import React, { useState } from 'react';
import {
    Search, Filter, Download, Plus, MoreHorizontal, ChevronLeft, ChevronRight
} from 'lucide-react';
import { employeesData } from '../data/mockData';
import './Employees.css';

const Employees = () => {
    const [activeTab, setActiveTab] = useState('All Employees');

    const tabs = ['All Employees', 'Active', 'Inactive', 'New Joinees', 'Probation'];

    return (
        <div className="employees-page">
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
                            <option>Name</option>
                            <option>Date of Joining</option>
                            <option>Department</option>
                        </select>
                    </div>

                    <div className="filter-group">
                        <select className="filter-select">
                            <option>Department</option>
                            <option>Engineering</option>
                            <option>Design</option>
                            <option>Marketing</option>
                        </select>
                    </div>

                    <a href="#" className="more-filters">More filters</a>
                </div>

                <div className="filters-right">
                    <div className="search-input-wrapper">
                        <Search size={16} className="search-icon-sm" />
                        <input type="text" placeholder="Search employees..." className="search-input-sm" />
                    </div>

                    <button className="btn btn-outline">
                        <Download size={16} />
                        <span>Export</span>
                    </button>

                    <button className="btn btn-primary">
                        <Plus size={16} />
                        <span>New Employee</span>
                    </button>
                </div>
            </div>

            {/* Table */}
            <div className="card table-card">
                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th style={{ width: '40px' }}><input type="checkbox" /></th>
                                <th>Employee</th>
                                <th>Department</th>
                                <th>Date of Joining</th>
                                <th>Status</th>
                                <th>Net Salary</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {employeesData.map((emp) => (
                                <tr key={emp.id}>
                                    <td><input type="checkbox" /></td>
                                    <td>
                                        <div className="flex items-center gap-2">
                                            <div className="avatar">{emp.avatar}</div>
                                            <div className="flex flex-col">
                                                <span className="font-medium">{emp.name}</span>
                                                <span className="text-sm text-gray-500">{emp.designation}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td>{emp.dept}</td>
                                    <td>{emp.date}</td>
                                    <td>
                                        <span className={`badge badge-${emp.status === 'Active' ? 'success' :
                                                emp.status === 'Inactive' ? 'gray' : 'warning'
                                            }`}>
                                            {emp.status}
                                        </span>
                                    </td>
                                    <td className="text-gray-500">{emp.salary}</td>
                                    <td>
                                        <div className="flex items-center gap-2">
                                            <button className="btn btn-outline btn-sm">View</button>
                                            <button className="btn-icon-sm">
                                                <MoreHorizontal size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="pagination">
                    <span className="pagination-info">Showing 1-7 of 124 employees</span>
                    <div className="pagination-controls">
                        <button className="btn-icon-sm" disabled><ChevronLeft size={16} /></button>
                        <button className="pagination-page active">1</button>
                        <button className="pagination-page">2</button>
                        <button className="pagination-page">3</button>
                        <span className="pagination-dots">...</span>
                        <button className="pagination-page">12</button>
                        <button className="btn-icon-sm"><ChevronRight size={16} /></button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Employees;
