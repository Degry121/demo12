import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

export default function Register() {
	const [form, setForm] = useState({})
	const [error, setError] = useState('')
	const navigate = useNavigate()

	function change(e) {
		setForm({ ...form, [e.target.name]: e.target.value })
	}

	async function submit(e) {
		e.preventDefault()
		try {
			await axios.post('http://localhost:3001/api/register', form)
			navigate('/')
		} catch (err) {
			setError(err.response?.data?.message || 'Ошибка регистрации')
		}
	}

	return (
		<section className='card small'>
			<h1>Регистрация</h1>
			<form onSubmit={submit}>
				<input
					name='login'
					placeholder='Логин'
					pattern='[A-Za-z0-9]{6,}'
					title='Только латинские буквы и цифры, минимум 6 символов'
					onChange={change}
					required
				/>
				<input
					name='password'
					type='password'
					placeholder='Пароль'
					minLength='8'
					title='Пароль должен содержать минимум 8 символов'
					onChange={change}
					required
				/>
				<input
					name='fio'
					placeholder='ФИО'
					pattern='[А-Яа-яЁё ]+'
					title='Только кириллица и пробелы'
					onChange={change}
					required
				/>
				<input
					name='phone'
					placeholder='8(900)123-45-67'
					pattern='8\([0-9]{3}\)[0-9]{3}-[0-9]{2}-[0-9]{2}'
					title='Формат: 8(900)123-45-67'
					onChange={change}
					required
				/>
				<input
					name='email'
					type='email'
					placeholder='Email'
					onChange={change}
					required
				/>

				{error && <p className='error'>{error}</p>}
				<button>Зарегистрироваться</button>
			</form>
			<Link className='link-btn' to='/'>
				Назад ко входу
			</Link>
		</section>
	)
}
