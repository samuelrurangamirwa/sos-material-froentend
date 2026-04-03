import { useEffect, useState } from 'react'
import './App.css'

const API_URL = 'http://localhost:3000'

const initialForm = {
  fullname: '',
  username: '',
  age: '',
  gender: '',
}

function getRecordId(record) {
  return record?.id ?? record?._id ?? record?.userId ?? null
}

function normalizeRecords(payload) {
  if (Array.isArray(payload)) {
    return payload
  }

  if (Array.isArray(payload?.data)) {
    return payload.data
  }

  if (Array.isArray(payload?.users)) {
    return payload.users
  }

  return []
}

function App() {
  const [form, setForm] = useState(initialForm)
  const [users, setUsers] = useState([])
  const [editingId, setEditingId] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  async function fetchUsers() {
    setError('')
    setIsLoading(true)

    try {
      const response = await fetch(`${API_URL}/users`)

      if (!response.ok) {
        throw new Error('Failed to load records from the endpoint.')
      }

      const data = await response.json()
      setUsers(normalizeRecords(data))
    } catch (fetchError) {
      setError(fetchError.message || 'Unable to load users.')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  function handleChange(event) {
    const { name, value } = event.target

    setForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }))
  }

  function resetForm() {
    setForm(initialForm)
    setEditingId(null)
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setSuccessMessage('')
    setIsSubmitting(true)

    const method = editingId ? 'PUT' : 'POST'
    const targetUrl = editingId ? `${API_URL}/user/${editingId}` : `${API_URL}/user`

    try {
      const response = await fetch(targetUrl, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      })

      if (!response.ok) {
        throw new Error(`Failed to ${editingId ? 'update' : 'create'} record.`)
      }

      await response.json().catch(() => null)

      setSuccessMessage(
        editingId ? 'Record updated successfully.' : 'Record created successfully.',
      )
      
      resetForm()
      await fetchUsers()
    } catch (submitError) {
      setError(submitError.message || 'Unable to submit the form.')
    } finally {
      setIsSubmitting(false)
    }
  }

  function handleEdit(user) {
    setEditingId(getRecordId(user))
    setForm({
      fullname: user.fullname ?? '',
      username: user.username ?? '',
      age: String(user.age ?? ''),
      gender: user.gender ?? '',
    })
    setError('')
    setSuccessMessage('')
  }

  async function handleDelete(user) {
    const id = getRecordId(user)

    if (!id) {
      setError('This record cannot be deleted because it has no id.')
      return
    }

    setError('')
    setSuccessMessage('')

    try {
      const response = await fetch(`${API_URL}/user/${id}`, {
        method: 'DELETE',
      })

      if (!response.ok) {
        throw new Error('Failed to delete record.')
      }

      setSuccessMessage('Record deleted successfully.')

      if (editingId === id) {
        resetForm()
      }

      await fetchUsers()
    } catch (deleteError) {
      setError(deleteError.message || 'Unable to delete this record.')
    }
  }

  return (
    <main className="app-shell">
      <section className="hero">
        <div>
          <p className="eyebrow">SOS Material Frontend</p>
          <h1>Student Records Manager</h1>
          <p className="hero-copy">
            Create, retrieve, update, and delete student records from your backend
            endpoint.
          </p>
        </div>
        <button className="secondary-button" type="button" onClick={fetchUsers}>
          Refresh Data
        </button>
      </section>

      <section className="content-grid">
        <article className="panel">
          <div className="panel-header">
            <div>
              <p className="panel-kicker">{editingId ? 'Update mode' : 'New record'}</p>
              <h2>{editingId ? 'Edit Student' : 'Add Student'}</h2>
            </div>
          </div>

          <form className="student-form" onSubmit={handleSubmit}>
            <label>
              <span>Full Name</span>
              <input
                name="fullname"
                type="text"
                value={form.fullname}
                onChange={handleChange}
                placeholder="Enter full name"
                required
              />
            </label>

            <label>
              <span>Username</span>
              <input
                name="username"
                type="text"
                value={form.username}
                onChange={handleChange}
                placeholder="Enter username"
                required
              />
            </label>

            <label>
              <span>Age</span>
              <input
                name="age"
                type="number"
                min="1"
                value={form.age}
                onChange={handleChange}
                placeholder="Enter age"
                required
              />
            </label>

            <label>
              <span>Gender</span>
              <input
                name="gender"
                type="text"
                value={form.gender}
                onChange={handleChange}
                placeholder="Enter gender"
                required
              />
            </label>

            <div className="form-actions">
              <button className="primary-button" type="submit" disabled={isSubmitting}>
                {isSubmitting
                  ? 'Saving...'
                  : editingId
                    ? 'Update Record'
                    : 'Create Record'}
              </button>

              {editingId ? (
                <button
                  className="ghost-button"
                  type="button"
                  onClick={resetForm}
                  disabled={isSubmitting}
                >
                  Cancel Edit
                </button>
              ) : null}
            </div>
          </form>

          {error ? <p className="status-message error">{error}</p> : null}
          {successMessage ? <p className="status-message success">{successMessage}</p> : null}
        </article>

        <article className="panel">
          <div className="panel-header">
            <div>
              <p className="panel-kicker">Endpoint records</p>
              <h2>Stored Students</h2>
            </div>
            <span className="count-badge">{users.length}</span>
          </div>

          {isLoading ? <p className="empty-state">Loading records...</p> : null}

          {!isLoading && !users.length ? (
            <p className="empty-state">
              No records were returned from <code>{API_URL}</code>.
            </p>
          ) : null}

          {!isLoading && users.length ? (
            <div className="records-list">
              {users.map((user, index) => {
                const id = getRecordId(user)

                return (
                  <div className="record-card" key={id ?? `${user.username}-${index}`}>
                    <div className="record-main">
                      <h3>{user.fullname || 'Unnamed student'}</h3>
                      <p>@{user.username || 'unknown-user'}</p>
                    </div>

                    <dl className="record-meta">
                      <div>
                        <dt>Age</dt>
                        <dd>{user.age ?? 'N/A'}</dd>
                      </div>
                      <div>
                        <dt>Gender</dt>
                        <dd>{user.gender ?? 'N/A'}</dd>
                      </div>
                      <div>
                        <dt>Id</dt>
                        <dd>{id ?? 'Missing id'}</dd>
                      </div>
                    </dl>

                    <div className="record-actions">
                      <button className="secondary-button" type="button" onClick={() => handleEdit(user)}>
                        Edit
                      </button>
                      <button className="danger-button" type="button" onClick={() => handleDelete(user)}>
                        Delete
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          ) : null}
        </article>
      </section>
    </main>
  )
}

export default App
