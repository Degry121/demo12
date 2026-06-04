import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

export default function Login({ setUser }) {
	const [form, setForm] = useState({ login: '', password: '' })
	const [error, setError] = useState('')
	const navigate = useNavigate()

	async function submit(e) {
		e.preventDefault()
		try {
			const { data } = await axios.post('http://localhost:3001/api/login', form)
			setUser(data)
			navigate(data.role === 'admin' ? '/admin' : '/dashboard')
		} catch {
			setError('Неверный логин или пароль')
		}
	}

	return (
		<section className='card small'>
			<h1>Вход</h1>
			<form onSubmit={submit}>
				<input
					placeholder='Логин'
					onChange={e => setForm({ ...form, login: e.target.value })}
					required
				/>
				<input
					type='password'
					placeholder='Пароль'
					onChange={e => setForm({ ...form, password: e.target.value })}
					required
				/>
				{error && <p className='error'>{error}</p>}
				<button>Войти</button>
			</form>
			<Link className='link-btn' to='/register'>
				Еще не зарегистрированы? Регистрация
			</Link>
		</section>
	)
}
