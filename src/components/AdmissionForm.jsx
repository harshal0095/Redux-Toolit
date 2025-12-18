import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addStudentAsync, updateStudentAsync } from '../features/studentSlice';
import './AdmissionForm.css';

function AdmissionForm({ editingStudent, onEditComplete }) {
  const dispatch = useDispatch();
  const { loading } = useSelector(state => state.students);

  const [formData, setFormData] = useState({
    name: '',
    course: '',
    email: '',
    mobileNumber: '',
    admissionDate: '',
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingStudent && editingStudent.id) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFormData(editingStudent);
    } else {
      setFormData({
        name: '',
        course: '',
        email: '',
        mobileNumber: '',
        admissionDate: '',
      });
    }
  }, [editingStudent]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    if (!formData.course) {
      newErrors.course = 'Please select a course';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.mobileNumber.trim()) {
      newErrors.mobileNumber = 'Mobile number is required';
    } else if (!/^\d{10}$/.test(formData.mobileNumber.replace(/\D/g, ''))) {
      newErrors.mobileNumber = 'Mobile number must be 10 digits';
    }

    if (!formData.admissionDate) {
      newErrors.admissionDate = 'Admission date is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    if (editingStudent && editingStudent.id) {
      dispatch(updateStudentAsync({ ...formData, id: editingStudent.id }));
    } else {
      dispatch(addStudentAsync(formData));
    }

    resetForm();
  };

  const resetForm = () => {
    setFormData({
      name: '',
      course: '',
      email: '',
      mobileNumber: '',
      admissionDate: '',
    });
    setErrors({});
    if (onEditComplete) onEditComplete();
  };

  const handleCancel = () => {
    resetForm();
    if (onEditComplete) onEditComplete();
  };

  return (
    <div className="form-container">
      <div className="form-card">
        <h2 className="form-title">
          {editingStudent && editingStudent.id ? 'Edit Student' : 'Add New Student'}
        </h2>

        <form onSubmit={handleSubmit} className="admission-form">
          <div className="form-group">
            <label htmlFor="name">Full Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter student name"
              className={errors.name ? 'input-error' : ''}
              disabled={loading}
            />
            {errors.name && <span className="error-text">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="course">Course *</label>
            <select
              id="course"
              name="course"
              value={formData.course}
              onChange={handleChange}
              className={errors.course ? 'input-error' : ''}
              disabled={loading}
            >
              <option value="">Select a course</option>
              <option value="B.Tech - Computer Science">B.Tech - Computer Science</option>
              <option value="B.Tech - Mechanical">B.Tech - Mechanical</option>
              <option value="B.Tech - Electronics">B.Tech - Electronics</option>
              <option value="B.A - Economics">B.A - Economics</option>
              <option value="B.Sc - Physics">B.Sc - Physics</option>
              <option value="BBA - Management">BBA - Management</option>
              <option value="BCA - Management">BCA - Management</option>
            </select>
            {errors.course && <span className="error-text">{errors.course}</span>}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="student@example.com"
                className={errors.email ? 'input-error' : ''}
                disabled={loading}
              />
              {errors.email && <span className="error-text">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="mobileNumber">Mobile Number *</label>
              <input
                type="tel"
                id="mobileNumber"
                name="mobileNumber"
                value={formData.mobileNumber}
                onChange={handleChange}
                placeholder="Enter 10-digit mobile number"
                className={errors.mobileNumber ? 'input-error' : ''}
                disabled={loading}
              />
              {errors.mobileNumber && <span className="error-text">{errors.mobileNumber}</span>}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="admissionDate">Admission Date *</label>
            <input
              type="date"
              id="admissionDate"
              name="admissionDate"
              value={formData.admissionDate}
              onChange={handleChange}
              className={errors.admissionDate ? 'input-error' : ''}
              disabled={loading}
            />
            {errors.admissionDate && <span className="error-text">{errors.admissionDate}</span>}
          </div>

          <div className="form-actions">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner"></span>
                  {editingStudent?.id ? 'Updating...' : 'Adding...'}
                </>
              ) : (
                editingStudent?.id ? 'Update Student' : 'Add Student'
              )}
            </button>
            {editingStudent?.id && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleCancel}
                disabled={loading}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

export default AdmissionForm;
