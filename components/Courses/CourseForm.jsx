'use client';

import { useState } from 'react';

export default function CourseForm({ course, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    name: course?.name || '',
    code: course?.code || '',
    description: course?.description || '',
    instructor: course?.instructor || '',
    credits: course?.credits || 3,
    schedule: course?.schedule || '',
    maxCapacity: course?.maxCapacity || 30,
    status: course?.status || 'active'
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) newErrors.name = 'Course name is required';
    if (!formData.code.trim()) newErrors.code = 'Course code is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.instructor.trim()) newErrors.instructor = 'Instructor is required';
    if (!formData.schedule.trim()) newErrors.schedule = 'Schedule is required';
    if (formData.credits < 1 || formData.credits > 6) newErrors.credits = 'Credits must be between 1-6';
    if (formData.maxCapacity < 1 || formData.maxCapacity > 100) newErrors.maxCapacity = 'Capacity must be between 1-100';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    
    try {
      await onSubmit({
        ...formData,
        enrolledStudents: course?.enrolledStudents || 0
      });
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? parseInt(value) || 0 : value,
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  return (
    <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
        <div className="modal-content border-0 shadow-lg">
          <div className="modal-header bg-primary text-white border-0">
            <h5 className="modal-title d-flex align-items-center">
              <i className="bi bi-book-half me-2"></i>
              {course ? 'Edit Course' : 'Add New Course'}
            </h5>
            <button 
              type="button" 
              className="btn-close btn-close-white" 
              onClick={onCancel}
              disabled={isSubmitting}
            ></button>
          </div>
          
          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              <div className="row">
                <div className="col-md-8 mb-3">
                  <label htmlFor="name" className="form-label">
                    Course Name <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter course name"
                  />
                  {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                </div>
                
                <div className="col-md-4 mb-3">
                  <label htmlFor="code" className="form-label">
                    Course Code <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    className={`form-control ${errors.code ? 'is-invalid' : ''}`}
                    id="code"
                    name="code"
                    value={formData.code}
                    onChange={handleChange}
                    placeholder="CS101"
                  />
                  {errors.code && <div className="invalid-feedback">{errors.code}</div>}
                </div>
              </div>

              <div className="mb-3">
                <label htmlFor="description" className="form-label">
                  Description <span className="text-danger">*</span>
                </label>
                <textarea
                  className={`form-control ${errors.description ? 'is-invalid' : ''}`}
                  id="description"
                  name="description"
                  rows={3}
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Enter course description"
                ></textarea>
                {errors.description && <div className="invalid-feedback">{errors.description}</div>}
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label htmlFor="instructor" className="form-label">
                    Instructor <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    className={`form-control ${errors.instructor ? 'is-invalid' : ''}`}
                    id="instructor"
                    name="instructor"
                    value={formData.instructor}
                    onChange={handleChange}
                    placeholder="Dr. John Smith"
                  />
                  {errors.instructor && <div className="invalid-feedback">{errors.instructor}</div>}
                </div>
                
                <div className="col-md-6 mb-3">
                  <label htmlFor="schedule" className="form-label">
                    Schedule <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    className={`form-control ${errors.schedule ? 'is-invalid' : ''}`}
                    id="schedule"
                    name="schedule"
                    value={formData.schedule}
                    onChange={handleChange}
                    placeholder="MWF 9:00-10:00 AM"
                  />
                  {errors.schedule && <div className="invalid-feedback">{errors.schedule}</div>}
                </div>
              </div>

              <div className="row">
                <div className="col-md-4 mb-3">
                  <label htmlFor="credits" className="form-label">
                    Credits <span className="text-danger">*</span>
                  </label>
                  <input
                    type="number"
                    className={`form-control ${errors.credits ? 'is-invalid' : ''}`}
                    id="credits"
                    name="credits"
                    value={formData.credits}
                    onChange={handleChange}
                    min="1"
                    max="6"
                  />
                  {errors.credits && <div className="invalid-feedback">{errors.credits}</div>}
                </div>
                
                <div className="col-md-4 mb-3">
                  <label htmlFor="maxCapacity" className="form-label">
                    Max Capacity <span className="text-danger">*</span>
                  </label>
                  <input
                    type="number"
                    className={`form-control ${errors.maxCapacity ? 'is-invalid' : ''}`}
                    id="maxCapacity"
                    name="maxCapacity"
                    value={formData.maxCapacity}
                    onChange={handleChange}
                    min="1"
                    max="100"
                  />
                  {errors.maxCapacity && <div className="invalid-feedback">{errors.maxCapacity}</div>}
                </div>
                
                <div className="col-md-4 mb-3">
                  <label htmlFor="status" className="form-label">Status</label>
                  <select
                    className="form-select"
                    id="status"
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="modal-footer border-0 bg-light">
              <button 
                type="button" 
                className="btn btn-outline-secondary" 
                onClick={onCancel}
                disabled={isSubmitting}
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="btn btn-primary"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    {course ? 'Updating...' : 'Adding...'}
                  </>
                ) : (
                  <>
                    <i className="bi bi-check-lg me-2"></i>
                    {course ? 'Update Course' : 'Add Course'}
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}