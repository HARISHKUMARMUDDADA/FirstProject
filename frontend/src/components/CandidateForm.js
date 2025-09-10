 import React, { useState, useEffect } from 'react';
import axios from 'axios';

function CandidateForm({ candidate, onFormSubmit }) {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phoneNumber: '',
        currentStatus: '',
        resumeLink: ''
    });

    useEffect(() => {
        if (candidate) {
            setFormData(candidate);
        } else {
            setFormData({
                name: '',
                email: '',
                phoneNumber: '',
                currentStatus: '',
                resumeLink: ''
            });
        }
    }, [candidate]);

    const handleChange = (e) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log('Submitting form data:', formData);

        try {
            if (candidate) {
                await axios.put(`http://localhost:8080/api/candidates/${candidate.id}`, formData, {
                    headers: { 'Content-Type': 'application/json' }
                });
            } else {
                await axios.post('http://localhost:8080/api/candidates', formData, {
                    headers: { 'Content-Type': 'application/json' }
                });
            }
                 

            console.log('Form submission successful');
            onFormSubmit();
            setFormData({
                name: '',
                email: '',
                phoneNumber: '',
                currentStatus: '',
                resumeLink: ''
            });
        } catch (error) {
            console.error('Axios POST/PUT Error:', error.response || error);
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
            <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
            <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
            <input type="text" name="phoneNumber" placeholder="Phone Number" value={formData.phoneNumber} onChange={handleChange} />
            <input type="text" name="currentStatus" placeholder="Current Status" value={formData.currentStatus} onChange={handleChange} />
            <input type="url" name="resumeLink" placeholder="Resume Link" value={formData.resumeLink} onChange={handleChange} />
            {/* <button type="submit">{candidate ? 'Update' : 'Add'}</button> */}
           {<div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginBottom: '20px' }}>
    <button
        type="submit"
        style={{
            padding: '7px 14px',
            fontSize: '14px',
            fontWeight: 'bold',
            backgroundColor: '#4a7e52ff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
        }}
    >
        {candidate ? 'Update' : 'Add'}
    </button>
</div>}

        </form>
    );
}

export default CandidateForm;
