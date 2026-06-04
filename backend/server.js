const express = require('express')
const cors = require('cors')
const { Pool } = require('pg')

const app = express()
app.use(cors())
app.use(express.json())

const pool = new Pool({
	user: 'postgres',
	password: '1234',
	host: 'localhost',
	port: 5432,
	database: 'postgres',
})

const q = (sql, params) => pool.query(sql, params)

app.post('/api/register', async (req, res) => {
	const { login, password, fio, phone, email } = req.body

	try {
		const user = await q(
			'INSERT INTO users (login,password,fio,phone,email) VALUES ($1,$2,$3,$4,$5) RETURNING *',
			[login, password, fio, phone, email],
		)
		res.json(user.rows[0])
	} catch {
		res.status(400).json({ message: 'Логин уже занят' })
	}
})

app.post('/api/login', async (req, res) => {
	const { login, password } = req.body

	const user = await q('SELECT * FROM users WHERE login=$1 and password=$2', [
		login,
		password,
	])

	if (!user.rows[0])
		return res.status(401).json({ message: 'Неверный логин или пароль' })

	res.json(user.rows[0])
})

app.get('/api/requests', async (req, res) => {
	const data = await q(
		'SELECT r.*, u.fio FROM requests r JOIN users u ON u.id = r.user_id ORDER BY r.id DESC',
	)
	res.json(data.rows) // Было user.rows
})

app.get('/api/users/:id/requests', async (req, res) => {
	const data = await q(
		'SELECT * FROM requests WHERE user_id=$1 ORDER BY id DESC',
		[req.params.id],
	)
	res.json(data.rows)
})

app.post('/api/requests', async (req, res) => {
	const { userId, course, date, payType } = req.body

	const data = await q(
		'INSERT INTO requests (user_id, course, date, pay_type) VALUES ($1,$2,$3,$4) RETURNING *',
		[userId, course, date, payType],
	)
	res.json(data.rows[0])
})

app.patch('/api/requests/:id', async (req, res) => {
	const data = await q(
		'UPDATE requests SET status=$1 WHERE id=$2 RETURNING *',
		[req.body.status, req.params.id],
	)
	res.json(data.rows[0])
})

app.listen(3001, () => console.log('API запущен: http://localhost:3001'))
