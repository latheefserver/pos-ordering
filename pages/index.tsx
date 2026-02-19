import { useApp } from '../context/AppContext';
import LoginPage from '../components/LoginPage';
import HomePage from '../components/HomePage';

export default function Page() {
  const { isLoggedIn } = useApp();
  return isLoggedIn ? <HomePage /> : <LoginPage />;
}
