import { useAuthStore } from '@/store/useAuthStore';

const csrHomePage = () => {
  const {logout} = useAuthStore();
    const handleLogout = () => {
      logout();
    }
  return (
    <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-2 rounded">
      Logout
    </button>
  )
}

export default csrHomePage