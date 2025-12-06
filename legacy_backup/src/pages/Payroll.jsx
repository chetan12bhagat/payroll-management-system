import React, { useState } from 'react';
import {
    Search, Download, Play, MoreHorizontal, ChevronLeft, ChevronRight
} from 'lucide-react';
import { payrollRunsData } from '../data/mockData';
import './Payroll.css';

const Payroll = () => {
    const [activeTab, setActiveTab] = useState('All');

    const tabs = ['All', 'Draft', 'For Review', 'Generated', 'Locked'];

    return (
        <div className="payroll-page">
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
                            <option>Last Updated</option>
                            <option>Month</option>
                            <option>Total Cost</option>
                        </select>
                    </div>

                    <div className="filter-group">
                        <select className="filter-select">
                            <option>Department</option>
                            <option>Engineering</option>
                            <option>Design</option>
                        </select>
                    </div>

                    <a href="#" className="more-filters">More filters</a>
                </div>

                <div className="filters-right">
                    <div className="search-input-wrapper">
                        <Search size={16} className="search-icon-sm" />
                        <input type="text" placeholder="Search by month..." className="search-input-sm" />
                    </div>

                    <button className="btn btn-outline">
                        <Download size={16} />
                        <span>Export</span>
                    </button>

                    <button className="btn btn-primary">
                        <Play size={16} />
                        <span>Run Payroll</span>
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
                                <th>Payroll Run Name</th>
                                <th>Month</th>
                                <th>Last Activity</th>
                                <th>Total Employees</th>
                                <th>Total Cost</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {payrollRunsData.map((run) => (
                                <tr key={run.id}>
                                    <td><input type="checkbox" /></td>
                                    <td>
                                        <div className="flex flex-col">
                                            <span className="font-medium">{run.name}</span>
                                            <span className="text-sm text-gray-500">Created: {run.created}</span>
                                        </div>
                                    </td>
                                    <td>{run.month}</td>
                                    <td>{run.lastActivity}</td>
                                    <td>{run.employees}</td>
                                    <td className="font-medium">{run.cost}</td>
                                    <td>
                                        <span className={`badge badge-${run.status === 'Locked' ? 'info' :
                                                run.status === 'Draft' ? 'gray' : 'success'
                                            }`}>
                                            {run.status}
                                        </span>
                                    </td>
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
                    <span className="pagination-info">Showing 1-4 of 4 runs</span>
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

export default Payroll;
