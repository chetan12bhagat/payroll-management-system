import React, { useState } from 'react';
import { Save, Upload } from 'lucide-react';
import './Settings.css';

const Settings = () => {
    const [activeSection, setActiveSection] = useState('Company Profile');

    const sections = ['Company Profile', 'Tax & PF Settings', 'Leave Policies', 'Role & Permissions'];

    return (
        <div className="settings-page">
            <div className="settings-layout">
                {/* Sidebar */}
                <div className="settings-sidebar">
                    {sections.map(section => (
                        <button
                            key={section}
                            className={`settings-nav-item ${activeSection === section ? 'active' : ''}`}
                            onClick={() => setActiveSection(section)}
                        >
                            {section}
                        </button>
                    ))}
                </div>

                {/* Content Area */}
                <div className="settings-content card">
                    <div className="settings-header">
                        <h2>{activeSection}</h2>
                        <p className="text-gray-500">Manage your {activeSection.toLowerCase()} details here.</p>
                    </div>

                    <div className="settings-form">
                        {activeSection === 'Company Profile' && (
                            <>
                                <div className="form-group full-width">
                                    <label>Company Logo</label>
                                    <div className="logo-upload">
                                        <div className="logo-preview">P</div>
                                        <button className="btn btn-outline">
                                            <Upload size={16} />
                                            <span>Upload New</span>
                                        </button>
                                    </div>
                                </div>

                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Company Name</label>
                                        <input type="text" className="input" defaultValue="PayrollPro Inc." />
                                    </div>
                                    <div className="form-group">
                                        <label>Website</label>
                                        <input type="text" className="input" defaultValue="www.payrollpro.com" />
                                    </div>
                                </div>

                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Email Address</label>
                                        <input type="email" className="input" defaultValue="admin@payrollpro.com" />
                                    </div>
                                    <div className="form-group">
                                        <label>Phone Number</label>
                                        <input type="text" className="input" defaultValue="+91 98765 43210" />
                                    </div>
                                </div>

                                <div className="form-group full-width">
                                    <label>Address</label>
                                    <textarea className="input" rows="3" defaultValue="123, Tech Park, Bangalore, India"></textarea>
                                </div>
                            </>
                        )}

                        {activeSection === 'Tax & PF Settings' && (
                            <>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Default PF Contribution (%)</label>
                                        <input type="number" className="input" defaultValue="12" />
                                    </div>
                                    <div className="form-group">
                                        <label>Professional Tax (Monthly)</label>
                                        <input type="number" className="input" defaultValue="200" />
                                    </div>
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>TDS Deduction Threshold (Annual)</label>
                                        <input type="number" className="input" defaultValue="500000" />
                                    </div>
                                    <div className="form-group">
                                        <label>HRA Exemption Limit (%)</label>
                                        <input type="number" className="input" defaultValue="40" />
                                    </div>
                                </div>
                            </>
                        )}

                        {/* Placeholder for other sections */}
                        {(activeSection === 'Leave Policies' || activeSection === 'Role & Permissions') && (
                            <div className="placeholder-content">
                                <p>Configuration options for {activeSection} will appear here.</p>
                            </div>
                        )}
                    </div>

                    <div className="settings-actions">
                        <button className="btn btn-outline">Cancel</button>
                        <button className="btn btn-primary">
                            <Save size={16} />
                            <span>Save Changes</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Settings;
