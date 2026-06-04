import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Header from './components/Header.jsx'
import Login from './components/Login.jsx'
import Register from './components/Register.jsx'
import Dashboard from './components/Dashboard.jsx'
import NewRequest from './components/NewRequest.jsx'
import Admin from './components/Admin.jsx'
import './App.css'

export default function App() {
	const [user, setUser] = useState(null)

	return (
		<BrowserRouter>
			<Header user={user} setUser={setUser} />
			<main>
				<Routes>
					<Route path='/' element={<Login setUser={setUser} />} />
					<Route path='/register' element={<Register setUser={setUser} />} />
					<Route path='/dashboard' element={<Dashboard user={user} />} />
					<Route path='/new' element={<NewRequest user={user} />} />
					<Route path='/admin' element={<Admin />} />
				</Routes>
			</main>
		</BrowserRouter>
	)
}
