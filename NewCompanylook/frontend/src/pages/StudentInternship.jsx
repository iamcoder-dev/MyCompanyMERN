// import { useState } from 'react';
// import axios from 'axios';
// import '../components/css/Home.css';

// function Student() {
//   const [formData, setFormData] = useState({
//     fullName: '',
//     email: '',
//     phone: '',
//     college: '',
//     course: '',
//     position: '',
//     coverLetter: '',
//     resume: null
//   });
//   const [loading, setLoading] = useState(false);

//   const handleChange = e => {
//     if (e.target.name === 'resume') {
//       setFormData({ ...formData, resume: e.target.files[0] });
//     } else {
//       setFormData({ ...formData, [e.target.name]: e.target.value });
//     }
//   };

//   const handleSubmit = async e => {
//     e.preventDefault();
//     if (!formData.fullName || !formData.email || !formData.phone) {
//       alert('Full Name, Email and Phone are required.');
//       return;
//     }

//     const data = new FormData();
//     Object.keys(formData).forEach(key => {
//       data.append(key, formData[key]);
//     });

//     try {
//       setLoading(true);
//       const res = await axios.post('http://localhost:5000/api/students', data, {
//         headers: { 'Content-Type': 'multipart/form-data' }
//       });
//       alert(res.data.message);
//       setFormData({
//         fullName: '',
//         email: '',
//         phone: '',
//         college: '',
//         course: '',
//         position: '',
//         coverLetter: '',
//         resume: null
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
//       <h2>Student / Internship Form</h2>
//       <form onSubmit={handleSubmit} encType="multipart/form-data">
//         <input name="fullName" placeholder="Full Name" value={formData.fullName} onChange={handleChange} required />
//         <input name="email" type="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
//         <input name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} required />
//         <input name="college" placeholder="College / University" value={formData.college} onChange={handleChange} />
//         <input name="course" placeholder="Course / Stream" value={formData.course} onChange={handleChange} />
//         <input name="position" placeholder="Position Applying For" value={formData.position} onChange={handleChange} />
//         <textarea name="coverLetter" placeholder="Cover Letter / Message" value={formData.coverLetter} onChange={handleChange} />
//         <input type="file" name="resume" accept=".pdf,.doc,.docx" onChange={handleChange} />
//         <button type="submit" disabled={loading}>{loading ? 'Submitting...' : 'Submit'}</button>
//       </form>
//     </div>
//   );
// }

// export default Student;





import { useState } from 'react';
import axios from 'axios';

import '../components/css/Home.css';
import { 
  FaUser, 
  FaEnvelope, 
  FaPhone, 
  FaGraduationCap, 
  FaBook, 
  FaBriefcase, 
  FaFileAlt, 
  FaPaperPlane,
  FaCloudUploadAlt
} from 'react-icons/fa';
// import Hero from '../components/Hero';

function Student() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    college: '',
    course: '',
    position: '',
    coverLetter: '',
    resume: null
  });
  const [loading, setLoading] = useState(false);
  const [fileName, setFileName] = useState('');

  const handleChange = e => {
    if (e.target.name === 'resume') {
      setFormData({ ...formData, resume: e.target.files[0] });
      setFileName(e.target.files[0]?.name || '');
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.phone) {
      alert('Full Name, Email and Phone are required.');
      return;
    }

    const data = new FormData();
    Object.keys(formData).forEach(key => {
      data.append(key, formData[key]);
    });

    try {
      setLoading(true);
      const res = await axios.post('http://localhost:5000/api/students', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      alert(res.data.message);
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        college: '',
        course: '',
        position: '',
        coverLetter: '',
        resume: null
      });
      setFileName('');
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


    <div className="form-container student-form-container">
      <div className="form-content">
        <div className="form-header">
          <h2>Student / Internship Application</h2>
          <p>Kickstart your career with us. Fill out the form below to apply for internships or entry-level positions.</p>
        </div>
        
        <form onSubmit={handleSubmit} encType="multipart/form-data" className="client-form">
          <div className="form-row">
            <div className="input-group">
              <div className="input-icon">
                <FaUser />
              </div>
              <input 
                name="fullName" 
                placeholder="Full Name" 
                value={formData.fullName} 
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
                <FaGraduationCap />
              </div>
              <input 
                name="college" 
                placeholder="College / University" 
                value={formData.college} 
                onChange={handleChange} 
                className="form-input"
              />
            </div>
          </div>
          
          <div className="form-row">
            <div className="input-group">
              <div className="input-icon">
                <FaBook />
              </div>
              <input 
                name="course" 
                placeholder="Course / Stream" 
                value={formData.course} 
                onChange={handleChange} 
                className="form-input"
              />
            </div>
            
            <div className="input-group">
              <div className="input-icon">
                <FaBriefcase />
              </div>
              <input 
                name="position" 
                placeholder="Position Applying For" 
                value={formData.position} 
                onChange={handleChange} 
                className="form-input"
              />
            </div>
          </div>
          
          <div className="input-group full-width">
            <div className="input-icon">
              <FaFileAlt />
            </div>
            <textarea 
              name="coverLetter" 
              placeholder="Cover Letter / Why are you interested in this position?" 
              value={formData.coverLetter} 
              onChange={handleChange} 
              className="form-input textarea"
              rows="4"
            />
          </div>
          
          <div className="input-group full-width file-upload-group">
            <div className="input-icon">
              <FaCloudUploadAlt />
            </div>
            <div className="file-upload-wrapper">
              <label htmlFor="resume-upload" className="file-upload-label">
                {fileName || 'Upload Resume (PDF, DOC, DOCX)'}
              </label>
              <input 
                id="resume-upload"
                type="file" 
                name="resume" 
                accept=".pdf,.doc,.docx" 
                onChange={handleChange} 
                className="file-input"
              />
              <div className="file-requirements">
                Max file size: 5MB. Accepted formats: PDF, DOC, DOCX
              </div>
            </div>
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
                Submit Application
              </>
            )}
          </button>
        </form>
      </div>
    </div>
    </>
  );
}

export default Student;
