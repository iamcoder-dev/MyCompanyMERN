// import { useState } from 'react';
// import axios from 'axios';
// import '../components/css/Home.css';

// function ClientForm() {
//   const [formData, setFormData] = useState({
//     nameOrCompany: '',
//     email: '',
//     phone: '',
//     serviceType: '',
//     budget: '',
//     timeline: '',
//     message: ''
//   });
//   const [loading, setLoading] = useState(false);

//   const handleChange = e => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async e => {
//     e.preventDefault();
//     if (!formData.nameOrCompany || !formData.email || !formData.phone || !formData.serviceType) {
//       alert('Name, Email, Phone, and Service Type are required.');
//       return;
//     }

//     try {
//       setLoading(true);
//       const res = await axios.post('http://localhost:5000/api/clients', formData);
//       alert(res.data.message);
//       setFormData({
//         nameOrCompany: '',
//         email: '',
//         phone: '',
//         serviceType: '',
//         budget: '',
//         timeline: '',
//         message: ''
//       });
//     } catch (err) {
//       console.error(err);
//       alert(err.response?.data?.message || 'Submission failed');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div>
//       <h2>Client / Project Inquiry Form</h2>
//       <form onSubmit={handleSubmit}>
//         <input name="nameOrCompany" placeholder="Full Name / Company" value={formData.nameOrCompany} onChange={handleChange} required />
//         <input name="email" type="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
//         <input name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} required />
//         <select name="serviceType" value={formData.serviceType} onChange={handleChange} required>
//           <option value="">Select Service</option>
//           <option value="Web Development">Web Development</option>
//           <option value="Mobile App">Mobile App</option>
//           <option value="Digital Marketing">Digital Marketing</option>
//         </select>
//         <input name="budget" placeholder="Project Budget (Optional)" value={formData.budget} onChange={handleChange} />
//         <input name="timeline" placeholder="Project Timeline (Optional)" value={formData.timeline} onChange={handleChange} />
//         <textarea name="message" placeholder="Project Details / Message" value={formData.message} onChange={handleChange} />
//         <button type="submit" disabled={loading}>{loading ? 'Submitting...' : 'Submit'}</button>
//       </form>
//     </div>
//   );
// }

// export default ClientForm;

import { useState } from 'react';
import axios from 'axios';
import '../components/css/Home.css';
import { FaUser, FaEnvelope, FaPhone, FaCode, FaMoneyBill, FaClock, FaComment, FaPaperPlane } from 'react-icons/fa';
// import Hero from '../components/Hero';

function ClientForm() {
  const [formData, setFormData] = useState({
    nameOrCompany: '',
    email: '',
    phone: '',
    serviceType: '',
    budget: '',
    timeline: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (!formData.nameOrCompany || !formData.email || !formData.phone || !formData.serviceType) {
      alert('Name, Email, Phone, and Service Type are required.');
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post('http://localhost:5000/api/clients', formData);
      alert(res.data.message);
      setFormData({
        nameOrCompany: '',
        email: '',
        phone: '',
        serviceType: '',
        budget: '',
        timeline: '',
        message: ''
      });
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Submission failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
{/* <Hero /> */}



    <div className="form-container">
      <div className="form-content">
        <div className="form-header">
          <h2>Client / Project Inquiry Form</h2>
          <p>Let's discuss your project needs. Fill out the form below and we'll get back to you soon.</p>
        </div>
        
        <form onSubmit={handleSubmit} className="client-form">
          <div className="form-row">
            <div className="input-group">
              <div className="input-icon">
                <FaUser />
              </div>
              <input 
                name="nameOrCompany" 
                placeholder="Full Name / Company" 
                value={formData.nameOrCompany} 
                onChange={handleChange} 
                required 
                className="form-input"
              />
            </div>
            
            <div className="input-group">
              <div className="input-icon">
                <FaEnvelope />
              </div>
              <input 
                name="email" 
                type="email" 
                placeholder="Email" 
                value={formData.email} 
                onChange={handleChange} 
                required 
                className="form-input"
              />
            </div>
          </div>
          
          <div className="form-row">
            <div className="input-group">
              <div className="input-icon">
                <FaPhone />
              </div>
              <input 
                name="phone" 
                placeholder="Phone" 
                value={formData.phone} 
                onChange={handleChange} 
                required 
                className="form-input"
              />
            </div>
            
            <div className="input-group">
              <div className="input-icon">
                <FaCode />
              </div>
              <select 
                name="serviceType" 
                value={formData.serviceType} 
                onChange={handleChange} 
                required 
                className="form-input"
              >
                <option value="">Select Service</option>
                <option value="Web Development">Web Development</option>
                <option value="Mobile App">Mobile App</option>
                <option value="Digital Marketing">Digital Marketing</option>
                <option value="UI/UX Design">UI/UX Design</option>
                <option value="Consultation">Consultation</option>
              </select>
            </div>
          </div>
          
          <div className="form-row">
            <div className="input-group">
              <div className="input-icon">
                <FaMoneyBill />
              </div>
              <input 
                name="budget" 
                placeholder="Project Budget (Optional)" 
                value={formData.budget} 
                onChange={handleChange} 
                className="form-input"
              />
            </div>
            
            <div className="input-group">
              <div className="input-icon">
                <FaClock />
              </div>
              <input 
                name="timeline" 
                placeholder="Project Timeline (Optional)" 
                value={formData.timeline} 
                onChange={handleChange} 
                className="form-input"
              />
            </div>
          </div>
          
          <div className="input-group full-width">
            <div className="input-icon">
              <FaComment />
            </div>
            <textarea 
              name="message" 
              placeholder="Project Details / Message" 
              value={formData.message} 
              onChange={handleChange} 
              className="form-input textarea"
              rows="4"
            />
          </div>
          
          <button 
            type="submit" 
            disabled={loading} 
            className="submit-btn"
          >
            {loading ? (
              'Submitting...'
            ) : (
              <>
                <FaPaperPlane className="btn-icon" />
                Submit Inquiry
              </>
            )}
          </button>
        </form>
      </div>
    </div>
    </>
  );
}

export default ClientForm;
