import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'

export default function Dashboard({ user }) {
	const [zayavki, setZayavki] = useState([])

	useEffect(() => {
		if (user?.id) {
			// Запрашиваем заявки конкретного юзера
			axios
				.get(`http://localhost:3001/api/users/${user.id}/requests`)
				.then(res => setZayavki(res.data))
		}
	}, [user])

	return (
		<section className='container'>
			<div className='top'>
				<h1>Мои заявки</h1>
				<Link className='btn' to='/new'>
					Новая заявка
				</Link>
			</div>

			{zayavki.map(z => (
				<article className='request-card' key={z.id}>
					<div>
						<b>{z.course}</b>
						<p>
							{z.date} - {z.pay_type}
						</p>
					</div>
					<b className='status'>{z.status}</b>
				</article>
			))}
		</section>
	)
}
