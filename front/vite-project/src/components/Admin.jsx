import { useState, useEffect } from 'react'
import axios from 'axios'

export default function Admin() {
	const [zayavki, setZayavki] = useState([])

	useEffect(() => {
		axios
			.get('http://localhost:3001/api/requests')
			.then(res => setZayavki(res.data))
	}, [])

	async function updateStatus(id, status) {
		const { data } = await axios.patch(
			`http://localhost:3001/api/requests/${id}`,
			{ status },
		)
		setZayavki(
			zayavki.map(z => (z.id === id ? { ...z, status: data.status } : z)),
		)
	}

	return (
		<section className='container wide'>
			<h1>Админ панель</h1>
			<div className='table-wrap'>
				<table>
					<thead>
						<tr>
							<th>ФИО</th>
							<th>Помещение</th>
							<th>Дата</th>
							<th>Оплата</th>
							<th>Статус</th>
							<th>Действия</th>
						</tr>
					</thead>
					<tbody>
						{zayavki.map(z => (
							<tr key={z.id}>
								<td>{z.fio}</td>
								<td>{z.room}</td>
								<td>{z.date}</td>
								<td>{z.pay_type}</td>
								<td>{z.status}</td>
								<td>
									<button
										onClick={() => updateStatus(z.id, 'Мероприятие назначено')}
									>
										Назначить
									</button>
									<button
										onClick={() => updateStatus(z.id, 'Мероприятие завершено')}
									>
										Завершить
									</button>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</section>
	)
}
