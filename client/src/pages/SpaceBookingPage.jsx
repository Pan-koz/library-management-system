import { useState } from 'react';

export default function SpaceBookingPage() {
  const [form, setForm] = useState({
    spaceId: '',
    date: '',
    startTime: '',
    endTime: '',
  });
  const [message, setMessage] = useState('');

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setMessage('Booking form completed. Backend submission will be connected in the next module.');
  }

  return (
    <div className="row justify-content-center">
      <div className="col-md-7 col-lg-6">
        <h1 className="mb-4">Book a Study Space</h1>
        {message && <div className="alert alert-success">{message}</div>}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Study space</label>
            <select className="form-select" name="spaceId"
              value={form.spaceId} onChange={handleChange} required>
              <option value="">Select a study space</option>
              <option value="1">Room A (4 seats)</option>
              <option value="2">Room B (6 seats)</option>
              <option value="3">Room C (8 seats)</option>
            </select>
          </div>
          <div className="mb-3">
            <label className="form-label">Date</label>
            <input className="form-control" type="date" name="date"
              value={form.date} onChange={handleChange} required />
          </div>
          <div className="mb-3">
            <label className="form-label">Start time</label>
            <input className="form-control" type="time" name="startTime"
              value={form.startTime} onChange={handleChange} required />
          </div>
          <div className="mb-3">
            <label className="form-label">End time</label>
            <input className="form-control" type="time" name="endTime"
              value={form.endTime} onChange={handleChange}
              min={form.startTime || undefined} required />
          </div>
          <button className="btn btn-primary" type="submit">Request Booking</button>
        </form>
      </div>
    </div>
  );
}
