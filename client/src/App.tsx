import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { useEffect } from 'react';
import './App.css';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import LandPage from './components/LandPage';
import { useAuthStore } from './store/useUserStore';
import { api } from './lib/api';
import Test from './components/Test';
import { socket } from './lib/socket';

const useAuth = () => useAuthStore();

const AuthLayout = ({ isPublic = false }) => {
	const { user } = useAuth();
	if (isPublic) return !user ? <Outlet /> : <Navigate to="/dashboard" replace />;
	return user ? <Outlet /> : <Navigate to="/login" replace />;
};

function App() {
	const { isCheckingAuth, setAuth } = useAuth();

	useEffect(() => {
		const authCheck = async () => {
			try {
				const response = await api.get('/auth/check');
				setAuth(response.data.user);
				if (socket.disconnected) socket.connect();
			} catch {
				setAuth(null);
			}
		};
		authCheck();
	}, [setAuth]);

	if (isCheckingAuth) return (
		<div className="h-screen bg-[#0a0a0a] flex items-center justify-center text-white font-bold tracking-widest">
			Loading...
		</div>
	);

	return (
		<Router>
			<Routes>
				<Route element={<AuthLayout isPublic={true} />}>
					<Route path="/" element={<LandPage />} />
					<Route path="/login" element={<Login />} />
					<Route path="/signup" element={<Signup />} />
				</Route>

				<Route element={<AuthLayout isPublic={false} />}>
					<Route path="/dashboard" element={<Dashboard />} />
					<Route path="/test" element={<Test />} />
				</Route>
			</Routes>
		</Router>
	);
}

export default App;