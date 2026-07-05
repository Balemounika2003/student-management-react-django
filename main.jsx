const COURSE_CHOICES = [
  ['BCA', 'BCA'],
  ['BSC_CS', 'B.Sc Computer Science'],
  ['BTECH_CSE', 'B.Tech CSE'],
  ['BTECH_IT', 'B.Tech IT'],
  ['MCA', 'MCA'],
  ['MSC_CS', 'M.Sc Computer Science'],
  ['OTHER', 'Other'],
]

const YEAR_CHOICES = [
  [1, '1st Year'],
  [2, '2nd Year'],
  [3, '3rd Year'],
  [4, '4th Year'],
]

export default function StudentForm({ form, errors, onChange, onSubmit, submitLabel, loading }) {
  const fieldError = (field) =>
    errors[field] ? <div className="text-danger small">{Array.isArray(errors[field]) ? errors[field][0] : errors[field]}</div> : null

  return (
    <form onSubmit={onSubmit}>
      <div className="mb-3">
        <label className="form-label">Name</label>
        <input type="text" name="name" className="form-control" placeholder="Enter full name"
          value={form.name} onChange={onChange} required />
        {fieldError('name')}
      </div>

      <div className="mb-3">
        <label className="form-label">Roll Number</label>
        <input type="text" name="roll_no" className="form-control" placeholder="Enter roll number"
          value={form.roll_no} onChange={onChange} required />
        {fieldError('roll_no')}
      </div>

      <div className="mb-3">
        <label className="form-label">Email</label>
        <input type="email" name="email" className="form-control" placeholder="Enter email"
          value={form.email} onChange={onChange} required />
        {fieldError('email')}
      </div>

      <div className="mb-3">
        <label className="form-label">Phone</label>
        <input type="text" name="phone" className="form-control" placeholder="Enter phone number"
          value={form.phone} onChange={(e) => onChange({ target: { name: 'phone', value: e.target.value.replace(/[^0-9]/g, '') } })}
          required />
        {fieldError('phone')}
      </div>

      <div className="mb-3">
        <label className="form-label">Course</label>
        <select name="course" className="form-select" value={form.course} onChange={onChange} required>
          <option value="">-- Select Course --</option>
          {COURSE_CHOICES.map(([value, label]) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
        {fieldError('course')}
      </div>

      <div className="mb-3">
        <label className="form-label">Year</label>
        <select name="year" className="form-select" value={form.year} onChange={onChange} required>
          <option value="">-- Select Year --</option>
          {YEAR_CHOICES.map(([value, label]) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
        {fieldError('year')}
      </div>

      <div className="mb-3">
        <label className="form-label">Address</label>
        <textarea name="address" className="form-control" rows="3" placeholder="Enter address"
          value={form.address} onChange={onChange}></textarea>
        {fieldError('address')}
      </div>

      <div className="d-flex gap-2">
        <button type="submit" className="btn btn-primary flex-fill" disabled={loading}>
          <i className="bi bi-check-circle"></i> {loading ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  )
}
