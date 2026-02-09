import { useEffect, useState } from 'react'
import { createPost, deletePost, getPosts, updatePost } from '../api/api'

const emptyForm = { title: '', body: '' }

const fallbackPosts = [
  { id: 1, title: 'Локальный пост #1', body: 'Это тестовый пост, созданный локально при недоступности сервера.' },
  { id: 2, title: 'Локальный пост #2', body: 'HTTP-запрос к удалённому API не удался, поэтому показаны локальные данные.' },
]

const PostsManager = ({ user }) => {
  const [posts, setPosts] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const init = async () => {
      setLoading(true)
      setError('')
      try {
        const res = await getPosts()
        setPosts(res.data)
      } catch (e) {
        // Если удалённый тестовый API недоступен, показываем локальные данные,
        // чтобы функциональность постов продолжала работать.
        setPosts(fallbackPosts)
        setError('Удалённый сервер постов сейчас недоступен, показаны локальные тестовые данные.')
      } finally {
        setLoading(false)
      }
    }
    init()
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.title || !form.body) {
      setError('Заполните заголовок и текст поста')
      return
    }

    setSubmitting(true)
    setError('')

    try {
      if (editingId) {
        // Пытаемся обновить пост на сервере
        const res = await updatePost(editingId, {
          ...form,
          userId: user?.email || 1,
        })

        setPosts((prev) => prev.map((p) => (p.id === editingId ? { ...p, ...res.data } : p)))
      } else {
        // Пытаемся создать пост на сервере
        const res = await createPost({
          ...form,
          userId: user?.email || 1,
        })

        setPosts((prev) => [res.data, ...prev])
      }

      setForm(emptyForm)
      setEditingId(null)
    } catch (e) {
      // Если сервер недоступен, все равно обновляем локальное состояние,
      // чтобы приложение продолжало полноценно работать.
      if (editingId) {
        setPosts((prev) =>
          prev.map((p) => (p.id === editingId ? { ...p, title: form.title, body: form.body } : p)),
        )
      } else {
        const localId = Date.now()
        setPosts((prev) => [{ id: localId, title: form.title, body: form.body }, ...prev])
      }
      setForm(emptyForm)
      setEditingId(null)
      setError('Сервер недоступен, изменения сохранены только локально.')
    } finally {
      setSubmitting(false)
    }
  }

  const startEdit = (post) => {
    setEditingId(post.id)
    setForm({
      title: post.title,
      body: post.body,
    })
  }

  const cancelEdit = () => {
    setEditingId(null)
    setForm(emptyForm)
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Удалить этот пост?')) return

    setSubmitting(true)
    setError('')
    try {
      await deletePost(id)
      setPosts((prev) => prev.filter((p) => p.id !== id))
    } catch (e) {
      // Даже если сервер не ответил, удаляем пост локально,
      // чтобы интерфейс не ломался.
      setPosts((prev) => prev.filter((p) => p.id !== id))
      setError('Сервер недоступен, пост удалён только локально.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="card posts-card">
      <h2>Ваши посты</h2>

      <form className="posts-form" onSubmit={handleSubmit}>
        <div className="field">
          <span>Заголовок</span>
          <input
            className="input"
            name="title"
            placeholder="Например: Мой первый пост"
            value={form.title}
            onChange={handleChange}
          />
        </div>
        <div className="field">
          <span>Текст</span>
          <textarea
            className="input posts-textarea"
            name="body"
            rows={3}
            placeholder="Краткий текст поста..."
            value={form.body}
            onChange={handleChange}
          />
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <div className="posts-actions">
          <button type="submit" className="btn-primary" disabled={submitting}>
            {submitting ? 'Сохранение...' : editingId ? 'Сохранить изменения' : 'Создать пост'}
          </button>
          {editingId && (
            <button type="button" className="btn-outlined" onClick={cancelEdit} disabled={submitting}>
              Отменить редактирование
            </button>
          )}
        </div>
      </form>

      <div className="posts-list-wrapper">
        {loading && <p className="muted">Загрузка постов...</p>}
        {!loading && posts.length === 0 && <p className="muted">Постов пока нет.</p>}

        <ul className="posts-list">
          {posts.map((post) => (
            <li key={post.id} className="posts-item">
              <div className="posts-item-main">
                <h3>{post.title}</h3>
                <p>{post.body}</p>
              </div>
              <div className="posts-item-actions">
                <button type="button" className="btn-secondary" onClick={() => startEdit(post)} disabled={submitting}>
                  Редактировать
                </button>
                <button
                  type="button"
                  className="btn-outlined"
                  onClick={() => handleDelete(post.id)}
                  disabled={submitting}
                >
                  Удалить
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default PostsManager

