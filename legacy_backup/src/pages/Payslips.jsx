import React, { useState } from 'react';
import {
    Search, Download, Eye, ChevronLeft, ChevronRight
} from 'lucide-react';
import { payslipsData } from '../data/mockData';
import './Payslips.css';

const Payslips = () => {
    const [activeTab, setActiveTab] = useState('All');

    const tabs = ['All', 'This Month', 'Last 3 Months', 'Year to Date'];

    return (
        <div className="payslips-page">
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
                            <option>Month</option>
                            <option>Employee</option>
                            <option>Salary</option>
                        </select>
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
                    <div className="search-input-wrapper">
                        <Search size={16} className="search-icon-sm" />
                        <input type="text" placeholder="Search by employee or month..." className="search-input-sm" />
                    </div>

                    <button className="btn btn-outline">
                        <Download size={16} />
                        <span>Export All</span>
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
                                <th>Month</th>
                                <th>Net Salary</th>
                                <th>Generated On</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {payslipsData.map((slip) => (
                                <tr key={slip.id}>
                                    <td><input type="checkbox" /></td>
                                    <td>
                                        <div className="flex items-center gap-2">
                                            <div className="avatar">{slip.avatar}</div>
                                            <span className="font-medium">{slip.employee}</span>
                                        </div>
                                    </td>
                                    <td>{slip.month}</td>
                                    <td className="font-medium">{slip.salary}</td>
                                    <td className="text-gray-500">{slip.generated}</td>
                                    <td>
                                        <span className={`badge badge-${slip.status === 'Downloaded' ? 'success' :
                                                slip.status === 'Sent' ? 'info' : 'gray'
                                            }`}>
                                            {slip.status}
                                        </span>
                                    </td>
                                    <td>
                                        <div className="flex items-center gap-2">
                                            <button className="btn-icon-sm" title="View">
                                                <Eye size={16} />
                                            </button>
                                            <button className="btn-icon-sm" title="Download">
                                                <Download size={16} />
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
                    <span className="pagination-info">Showing 1-6 of 6 payslips</span>
                    <div className="pagination-controls">
                        <button className="btn-icon-sm" disabled><ChevronLeft size={16} /></button>
                        <button className="pagination-page active">1</button>
                        <button className="btn-icon-sm" disabled><ChevronRight size={16} /></button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Payslips;
