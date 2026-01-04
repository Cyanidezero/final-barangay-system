import React, { useState } from 'react';
import './App.css'; 

export default function App() {
  const [activeTab, setActiveTab] = useState('residents');
  const [showModal, setShowModal] = useState(false);
  
  // --- MOCK DATA ---
  const [residents, setResidents] = useState([
    { id: 1, name: "Juan Dela Cruz", age: 34, gender: "Male", status: "Voter" },
    { id: 2, name: "Maria Clara", age: 28, gender: "Female", status: "Active" },
    { id: 3, name: "Jose Rizal", age: 40, gender: "Male", status: "Indigent" },
  ]);

  const [households, setHouseholds] = useState([
    { id: "H-101", number: "123", street: "Maharlika St.", members: 4 },
    { id: "H-102", number: "45-B", street: "Mabini Ave.", members: 6 },
  ]);

  const [complaints, setComplaints] = useState([
    { id: "C-001", type: "Noise Complaint", respondent: "Pedro Penduko", status: "Pending" },
    { id: "C-002", type: "Boundary Dispute", respondent: "Cardo Dalisay", status: "Resolved" },
  ]);

  // --- HANDLERS ---
  const handleAdd = () => {
    setShowModal(true);
  };

  const handleSave = () => {
    alert("Record Saved Successfully (Demo)!");
    setShowModal(false);
  };

  // --- HELPER TO GET MODAL TITLE ---
  const getModalTitle = () => {
    if (activeTab === 'households') return 'Add Household';
    if (activeTab === 'complaints') return 'Add Complaint';
    if (activeTab === 'residents') return 'Add Resident';
    return 'Add New Record';
  };

  return (
    <div className="app-container">
      {/* 1. TOP NAVIGATION */}
      <nav className="navbar">
        <div className="logo-section">
          <div className="logo-icon">S</div>
          <div>
            <h1>Brgy. Sikatuna</h1>
            <span>Management System</span>
          </div>
        </div>

        <div className="nav-links">
          <button className={activeTab === 'residents' ? 'active' : ''} onClick={() => setActiveTab('residents')}>Residents</button>
          <button className={activeTab === 'households' ? 'active' : ''} onClick={() => setActiveTab('households')}>Households</button>
          <button className={activeTab === 'complaints' ? 'active' : ''} onClick={() => setActiveTab('complaints')}>Complaints</button>
          <button className={activeTab === 'staff' ? 'active' : ''} onClick={() => setActiveTab('staff')}>Staff</button>
        </div>

        <button className="logout-btn">Log Out</button>
      </nav>

      {/* 2. MAIN CONTENT */}
      <main className="main-content">
        <div className="page-header">
          <div>
            <h2>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Records</h2>
            <p>Manage official barangay records.</p>
          </div>
          <button className="btn btn-primary" onClick={handleAdd}>+ Add New</button>
        </div>

        <div className="card">
          {/* RESIDENTS TABLE */}
          {activeTab === 'residents' && (
            <table className="data-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Age</th>
                  <th>Gender</th>
                  <th>Status</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {residents.map(r => (
                  <tr key={r.id}>
                    <td className="font-bold">{r.name}</td>
                    <td>{r.age}</td>
                    <td>{r.gender}</td>
                    <td><span className={`badge ${r.status.toLowerCase()}`}>{r.status}</span></td>
                    <td className="text-right">
                      <button className="btn-text">Edit</button>
                      <button className="btn-text delete">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {/* HOUSEHOLDS TABLE */}
          {activeTab === 'households' && (
            <table className="data-table">
              <thead>
                <tr>
                  <th>Household ID</th>
                  <th>House No.</th>
                  <th>Street Name</th>
                  <th>Total Members</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {households.map(h => (
                  <tr key={h.id}>
                    <td className="font-bold">{h.id}</td>
                    <td>{h.number}</td>
                    <td>{h.street}</td>
                    <td>{h.members}</td>
                    <td className="text-right">
                      <button className="btn-text">Edit</button>
                      <button className="btn-text delete">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {/* COMPLAINTS TABLE */}
          {activeTab === 'complaints' && (
            <table className="data-table">
              <thead>
                <tr>
                  <th>Case ID</th>
                  <th>Type</th>
                  <th>Respondent</th>
                  <th>Status</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {complaints.map(c => (
                  <tr key={c.id}>
                    <td>{c.id}</td>
                    <td className="font-bold">{c.type}</td>
                    <td>{c.respondent}</td>
                    <td><span className={`badge ${c.status.toLowerCase()}`}>{c.status}</span></td>
                    <td className="text-right">
                      <button className="btn-text">View</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          
           {/* EMPTY STATE */}
           {activeTab === 'staff' && (
            <div className="empty-state">
              <div style={{fontSize: '40px'}}>🚧</div>
              <p>No records found in database.</p>
            </div>
          )}
        </div>
      </main>

      {/* 3. MODAL (DYNAMIC BASED ON TAB) */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-box">
            <div className="modal-header">
              <h3>{getModalTitle()}</h3>
              <button onClick={() => setShowModal(false)}>×</button>
            </div>
            
            <div className="modal-body">
              
              {/* --- FORM A: RESIDENTS (Matches image_78106d.png) --- */}
              {activeTab === 'residents' && (
                <>
                  {/* Photo Section */}
                  <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '15px'}}>
                      <div style={{width: '60px', height: '60px', borderRadius: '50%', background: '#ccc', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '30px', marginBottom: '5px'}}>
                         👤
                      </div>
                      <button style={{fontSize: '11px', padding: '2px 8px', border: '1px solid #ccc', background: 'white', borderRadius: '4px', cursor: 'pointer'}}>Upload photo</button>
                  </div>

                  {/* Name Row */}
                  <div className="row">
                      <input type="text" placeholder="First name" style={{flex: 1}} />
                      <input type="text" placeholder="Middle name" style={{flex: 1}} />
                      <input type="text" placeholder="Last name" style={{flex: 1}} />
                  </div>

                  {/* Birthdate & Gender Row */}
                  <div className="row">
                      <div style={{flex: 1}}>
                           <label style={{fontSize: '11px', color: '#666', fontWeight: 'bold', marginLeft: '2px'}}>Birthdate</label>
                           <input type="text" placeholder="MM/DD/YY" style={{width: '100%'}} />
                      </div>
                      <div style={{flex: 1}}>
                           <label style={{fontSize: '11px', color: '#666', fontWeight: 'bold', marginLeft: '2px'}}>Gender</label>
                           <select style={{width: '100%', color: '#666'}}>
                              <option>Male</option>
                              <option>Female</option>
                           </select>
                      </div>
                  </div>

                  {/* Civil Status */}
                  <select style={{color: '#666', marginTop: '5px'}}>
                      <option value="" disabled selected>Civil Status</option>
                      <option>Single</option>
                      <option>Married</option>
                      <option>Widowed</option>
                      <option>Separated</option>
                  </select>

                  <input type="text" placeholder="Occupation" />
                  <input type="text" placeholder="Contact no." />

                  {/* Voter Checkboxes */}
                  <div style={{display: 'flex', alignItems: 'center', gap: '15px', marginTop: '5px'}}>
                      <span style={{fontSize: '14px', fontWeight: 'bold'}}>Is Voter:</span>
                      <label style={{display: 'flex', alignItems: 'center', gap: '5px', fontSize: '13px', cursor: 'pointer'}}>
                          <input type="checkbox" /> Yes
                      </label>
                      <label style={{display: 'flex', alignItems: 'center', gap: '5px', fontSize: '13px', cursor: 'pointer'}}>
                          <input type="checkbox" /> No
                      </label>
                  </div>
                </>
              )}

              {/* --- FORM B: HOUSEHOLDS (Matches image_780451.png) --- */}
              {activeTab === 'households' && (
                <>
                  <input type="text" placeholder="Household ID" />
                  <input type="text" placeholder="House number" />
                  <input type="text" placeholder="Street name" />
                  <div className="row" style={{alignItems: 'center'}}>
                    <span style={{fontSize: '14px', width: '100%'}}>Total family member:</span>
                    <input type="number" style={{width: '80px'}} defaultValue="1" />
                  </div>
                  <textarea 
                    placeholder="Household member names..." 
                    rows="4"
                    style={{padding: '10px', border: '1px solid #d1d5db', borderRadius: '6px', resize: 'none', fontFamily: 'inherit'}}
                  ></textarea>
                </>
              )}

              {/* --- FORM C: COMPLAINTS (Matches image_780bb1.png) --- */}
              {activeTab === 'complaints' && (
                <>
                  <input type="text" placeholder="Complaint ID" />
                  <input type="text" placeholder="Respondents Name" />
                  <input type="text" placeholder="Complaint type" />
                  <input 
                    type="text" 
                    placeholder="Date filed (MM/DD/YY)" 
                    onFocus={(e) => e.target.type = 'date'} 
                    onBlur={(e) => e.target.type = 'text'} 
                  />
                  <select style={{color: '#6b7280'}}>
                    <option value="" disabled selected>Status</option>
                    <option>Pending</option>
                    <option>Resolved</option>
                    <option>Dismissed</option>
                  </select>
                  <textarea 
                    placeholder="Incident details" 
                    rows="4"
                    style={{padding: '10px', border: '1px solid #d1d5db', borderRadius: '6px', resize: 'none', fontFamily: 'inherit'}}
                  ></textarea>
                </>
              )}

              {/* --- FORM D: GENERIC/STAFF --- */}
              {activeTab === 'staff' && (
                <>
                  <input type="text" placeholder="Full Name / ID" />
                  <input type="text" placeholder="Description / Details" />
                  <div className="row">
                    <input type="date" />
                    <select>
                      <option>Active</option>
                      <option>Inactive</option>
                    </select>
                  </div>
                </>
              )}

            </div>

            <div className="modal-footer">
              <button className="btn" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSave}>Save Record</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}