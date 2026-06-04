import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

export default function NewRequest({ user }) {
	const [form, setForm] = useState({
		course: 'Основы алгоритмизации и программирования',
		payType: 'Наличными',
		date: '',
	})
	const navigate = useNavigate()

	function change(e) {
		setForm({ ...form, [e.target.name]: e.target.value })
	}

	async function submit(e) {
		e.preventDefault()
		await axios.post('http://localhost:3001/api/requests', {
			...form,
			userId: user.id,
		})
		navigate('/dashboard') // Возвращаем в личный кабинет
	}

	return (
		<section className='card small'>
			<Link className='link-btn left' to='/dashboard'>
				Назад
			</Link>
			<h1>Новая заявка</h1>
			<form onSubmit={submit}>
				<select name='course' onChange={change}>
					<option>Основы алгоритмизации и программирования</option>
					<option>Основы веб-дизайна</option>
					<option>Основы проектирования баз данных</option>
				</select>
				<input
					name='date'
					placeholder='ДД.ММ.ГГГГ'
					pattern='[0-9]{2}\.[0-9]{2}\.[0-9]{4}'
					onChange={change}
					required/>
				<select name='payType' onChange={change}>
					<option>Наличными</option>
					<option>Перевод по номеру телефона</option>
				</select>
				<button>Отправить</button>
			</form>
		</section>
	)
}
