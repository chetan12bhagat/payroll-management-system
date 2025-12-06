import React, { useState } from 'react';
import {
    Search, Download, Plus, MoreHorizontal, Check, X, ChevronLeft, ChevronRight
} from 'lucide-react';
import { leaveRequests } from '../data/mockData';
import './Leaves.css';

const Leaves = () => {
    const [activeTab, setActiveTab] = useState('All Requests');

    const tabs = ['All Requests', 'Pending', 'Approved', 'Rejected'];

    return (
        <div className="leaves-page">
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
                            <option>Employee</option>
                            <option>Status</option>
                        </select>
                    </div>

                    <div className="filter-group">
                        <select className="filter-select">
                            <option>Leave Type</option>
                            <option>Sick Leave</option>
                            <option>Casual Leave</option>
                            <option>Earned Leave</option>
                        </select>
                    </div>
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
                        <span>Apply Leave</span>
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
                                <th>Leave Type</th>
                                <th>Date Range</th>
                                <th>Total Days</th>
                                <th>Status</th>
                                <th>Approver</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {leaveRequests.map((req) => (
                                <tr key={req.id}>
                                    <td><input type="checkbox" /></td>
                                    <td>
                                        <div className="flex items-center gap-2">
                                            <div className="avatar">{req.avatar}</div>
                                            <span className="font-medium">{req.employee}</span>
                                        </div>
                                    </td>
                                    <td>{req.type}</td>
                                    <td>{req.dates}</td>
                                    <td>{req.days}</td>
                                    <td>
                                        <span className={`badge badge-${req.status === 'Approved' ? 'success' :
                                                req.status === 'Rejected' ? 'danger' : 'warning'
                                            }`}>
                                            {req.status}
                                        </span>
                                    </td>
                                    <td>{req.approver}</td>
                                    <td>
                                        <div className="flex items-center gap-2">
                                            {req.status === 'Pending' && (
                                                <>
                                                    <button className="btn-icon-sm text-success" title="Approve">
                                                        <Check size={16} />
                                                    </button>
                                                    <button className="btn-icon-sm text-danger" title="Reject">
                                                        <X size={16} />
                                                    </button>
                                                </>
                                            )}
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
                    <span className="pagination-info">Showing 1-5 of 5 requests</span>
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

export default Leaves;
