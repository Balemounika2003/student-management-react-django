import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import api from '../api/axios'

export default function StudentList() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [students, setStudents] = useState([])
  const [count, setCount] = useState(0)
  const [hasNext, setHasNext] = useState(false)
  const [hasPrev, setHasPrev] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const query = searchParams.get('query') || ''
  const searchBy = searchParams.get('search_by') || 'name'
  const page = parseInt(searchParams.get('page') || '1', 10)

  useEffect(() => {
    setLoading(true)
    api.get('/students/', { params: { query, search_by: searchBy, page } })
      .then((res) => {
        setStudents(res.data.results)
        setCount(res.data.count)
        setHasNext(!!res.data.next)
        setHasPrev(!!res.data.previous)
        setError('')
      })
      .catch(() => setError('Failed to load students.'))
      .finally(() => setLoading(false))
  }, [query, searchBy, page])

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    setSearchParams({
      query: formData.get('query') || '',
      search_by: formData.get('search_by') || 'name',
      page: '1',
    })
  }

  const goToPage = (newPage) => {
    setSearchParams({ query, search_by: searchBy, page: String(newPage) })
  }

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete ${name}? This cannot be undone.`)) return
    try {
      await api.delete(`/students/${id}/`)
      setStudents(students.filter((s) => s.id !== id))
      setCount(count - 1)
    } catch {
      alert('Failed to delete student.')
    }
  }

  const totalPages = Math.ceil(count / 10)

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
        <h2 className="mb-0"><i className="bi bi-people-fill"></i> All Students</h2>
        <div>
          <Link to="/students/add" className="btn btn-primary">
            <i className="bi bi-person-plus-fill"></i> Add Student
          </Link>
          <a href="http://127.0.0.1:8000/api/students/export-csv/" className="btn btn-outline-secondary ms-2" target="_blank" rel="noreferrer">
            <i className="bi bi-download"></i> Export CSV
          </a>
        </div>
      </div>

      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <form className="row g-2 align-items-center" onSubmit={handleSearchSubmit}>
            <div className="col-md-3">
              <select name="search_by" defaultValue={searchBy} className="form-select">
                <option value="name">Search by Name</option>
                <option value="roll_no">Search by Roll Number</option>
              </select>
            </div>
            <div className="col-md-6">
              <input type="text" name="query" defaultValue={query} className="form-control" placeholder="Type to search..." />
            </div>
            <div className="col-md-3 d-flex gap-2">
              <button type="submit" className="btn btn-primary flex-fill">
                <i className="bi bi-search"></i> Search
              </button>
              <Link to="/students" className="btn btn-outline-secondary">
                <i className="bi bi-x-circle"></i>
              </Link>
            </div>
          </form>
        </div>
      </div>

      {query && <p className="text-muted">Found {count} result(s) for "{query}"</p>}
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="card shadow-sm">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-primary">
              <tr>
                <th>Roll No</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Course</th>
                <th>Year</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="7" className="text-center py-4 text-muted">Loading...</td></tr>
              ) : students.length === 0 ? (
                <tr><td colSpan="7" className="text-center py-4 text-muted">No students found.</td></tr>
              ) : (
                students.map((s) => (
                  <tr key={s.id}>
                    <td>{s.roll_no}</td>
                    <td>
                      <Link to={`/students/${s.id}`} className="text-decoration-none">{s.name}</Link>
                    </td>
                    <td>{s.email}</td>
                    <td>{s.phone}</td>
                    <td>{s.course_display}</td>
                    <td>{s.year_display}</td>
                    <td className="text-center">
                      <Link to={`/students/edit/${s.id}`} className="btn btn-sm btn-warning">
                        <i className="bi bi-pencil-square"></i> Edit
                      </Link>{' '}
                      <button className="btn btn-sm btn-danger" onClick={() => handleDelete(s.id, s.name)}>
                        <i className="bi bi-trash-fill"></i> Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {totalPages > 1 && (
        <nav className="mt-4">
          <ul className="pagination justify-content-center">
            <li className={`page-item ${!hasPrev ? 'disabled' : ''}`}>
              <span className="page-link" onClick={() => hasPrev && goToPage(page - 1)}>Previous</span>
            </li>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
              <li key={num} className={`page-item ${page === num ? 'active' : ''}`}>
                <span className="page-link" onClick={() => goToPage(num)}>{num}</span>
              </li>
            ))}
            <li className={`page-item ${!hasNext ? 'disabled' : ''}`}>
              <span className="page-link" onClick={() => hasNext && goToPage(page + 1)}>Next</span>
            </li>
          </ul>
        </nav>
      )}
    </div>
  )
}
