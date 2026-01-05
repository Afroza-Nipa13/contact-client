import axios from 'axios';
import React, { useState } from 'react';

const Form = ({onContactAdded}) => {
    const [formData, setFormData]=useState({
        name:"",
        email:"",
        phone:"",
        message: ""
    })
    const [error, setError]=useState({})
    const [loading, setLoading]= useState(false)
//   validate  
   const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name required';
    if (!formData.email.match(/^\S+@\S+\.\S+$/)) newErrors.email = 'Valid email required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone required';
    return newErrors;
  };
    const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setError(validationErrors);
      return;
    }
    
    setLoading(true);
    try {
      const response = await axios.post(`${import.meta.env.VITE_API_URL}/api/contacts`, formData);
      onContactAdded(response.data);
      setFormData({ name: '', email: '', phone: '', message: '' });
      setError({});
      alert('Contact added!');
    } catch (error) {
      alert('Error adding contact');
    } finally {
      setLoading(false);
    }
  };
     const handleChange = (e) => {
        const updatedFormData = {...formData, [e.target.name]: e.target.value}
        setFormData(updatedFormData)
     }

     const isSubmitDisabled=Object.keys(validate()).length > 0 || loading;
    return (
         <div className="max-w-md mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Add Contact</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <input
            type="text"
            name="name"
            placeholder="Name *"
            value={formData.name}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
          {error.name && <p className="text-red-500 text-sm">{error.name}</p>}
        </div>
        
        <div>
          <input
            type="email"
            name="email"
            placeholder="Email *"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
          {error.email && <p className="text-red-500 text-sm">{error.email}</p>}
        </div>
        
        <div>
          <input
            type="tel"
            name="phone"
            placeholder="Phone *"
            value={formData.phone}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
          {error.phone && <p className="text-red-500 text-sm">{error.phone}</p>}
        </div>
        
        <div>
          <textarea
            name="message"
            placeholder="Message (optional)"
            value={formData.message}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            rows="3"
          />
        </div>
        
        <button
          type="submit"
          disabled={isSubmitDisabled}
          className={`w-full p-2 rounded ${
            isSubmitDisabled ? 'bg-gray-400' : 'bg-gray-500 hover:bg-gray-600 text-white'
          }`}
        >
          {loading ? 'Adding...' : 'Add Contact'}
        </button>
      </form>
    </div>
    );
};

export default Form;