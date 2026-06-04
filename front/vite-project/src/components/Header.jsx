import { Link, useNavigate } from 'react-router-dom'

export default function Header({ user, setUser }) {
	const navigate = useNavigate()

	function logout() {
		setUser(null)
		navigate('/')
	}

	return (
		<header>
			<Link className='logo' to='/'>
				Конференции.РФ
			</Link>

			{user && (
				<nav>
					{user.role === 'admin' ? (
						<Link to='/admin'>Админ</Link>
					) : (
						<>
							<Link to='/dashboard'>Заявки</Link>
							<Link to='/new'>Новая заявка</Link>
						</>
					)}
					<button className='logout' onClick={logout}>
						Выйти
					</button>
				</nav>
			)}
		</header>
	)
}
