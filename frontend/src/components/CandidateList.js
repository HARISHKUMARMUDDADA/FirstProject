 import React, { useState, useEffect } from 'react';
import axios from 'axios';
import CandidateForm from './CandidateForm';
import './CandidatesList.css';

function CandidateList() {
    const [candidates, setCandidates] = useState([]);
    const [editingCandidate, setEditingCandidate] = useState(null);

    const fetchCandidates = async () => {
        try {
            const response = await axios.get('http://localhost:8080/api/candidates');
            console.log('Fetched candidates:', response.data);
            setCandidates(response.data);
        } catch (error) {
            console.error('Axios GET Error:', error);
        }
    };

    useEffect(() => {
        fetchCandidates();
    }, []);

    const handleDelete = async (id) => {
        try {
            await axios.delete(`http://localhost:8080/api/candidates/${id}`);
            fetchCandidates();
        } catch (error) {
            console.error('Axios DELETE Error:', error);
        }
    };

    const handleEdit = (candidate) => {
        setEditingCandidate(candidate);
    };

    const handleFormSubmit = () => {
        console.log('Form submitted. Refreshing candidate list...');
        setEditingCandidate(null);
        fetchCandidates();
    };

    return (
        <div className="candidate-list-container">
            <h1 className="candidate-list-title">Candidate List</h1>

            <CandidateForm
                key={editingCandidate ? editingCandidate.id : 'new'}
                candidate={editingCandidate}
                onFormSubmit={handleFormSubmit}
            />

            <table className="candidate-table">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Status</th>
                        <th>Resume Link</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {candidates.map(c => (
                        <tr key={c.id}>
                            <td>{c.name}</td>
                            <td>{c.email}</td>
                            <td>{c.phoneNumber}</td>
                            <td>{c.currentStatus}</td>
                            <td><a href={c.resumeLink} target="_blank" rel="noreferrer">View</a></td>
                            <td>
                                <button className="edit-btn" onClick={() => handleEdit(c)}>Edit</button>
                                <button className="delete-btn" onClick={() => handleDelete(c.id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default CandidateList;
