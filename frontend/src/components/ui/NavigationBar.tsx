import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { library } from '@fortawesome/fontawesome-svg-core'
import { fas } from '@fortawesome/free-solid-svg-icons'
import { far } from '@fortawesome/free-regular-svg-icons'
import { fab } from '@fortawesome/free-brands-svg-icons'
import { Link, useLocation } from 'react-router-dom'

library.add(fas, far, fab)

export const NavigationBar = () => {
    const location = useLocation();
    const isActive = (path: string) => location.pathname === path;

    return (
        <nav className="fixed bottom-0 left-0 w-full z-50 px-4 pb-[env(safe-area-inset-bottom)] pt-2 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl shadow-nav-glass transition-all duration-300">

            <div className="relative flex justify-between items-end w-full max-w-lg mx-auto h-15">

                <Link to="/app/home" className="nav-item group flex-1 flex flex-col items-center justify-center h-full pb-2 relative" data-href="SocialPage.php" data-id="home">
                    <div className={`icon-container text-2xl mb-1 transition-colors duration-300 ${isActive('/app/home') ? 'text-rose-600' : 'text-slate-400 group-hover:text-brand/70'}`}>
                        <FontAwesomeIcon icon={["fas", "house"]} />
                    </div>
                    <span className={`nav-label text-[10px] uppercase tracking-wider transition-all duration-300 ${isActive('/app/home') ? 'text-rose-600 opacity-100' : 'text-slate-400 opacity-70 group-hover:opacity-100'}`}>Home</span>
                </Link>

                <Link to="/app/notification" className="nav-item group flex-1 flex flex-col items-center justify-center h-full pb-2 relative" data-href="Notification.php" data-id="notification">
                    <div className={`icon-container text-2xl mb-1 transition-colors duration-300 ${isActive('/app/notification') ? 'text-rose-600' : 'text-slate-400 group-hover:text-brand/70'}`}>
                        <FontAwesomeIcon icon={["fas", "bell"]} />
                    </div>
                    <span className={`nav-label text-[10px] uppercase tracking-wider transition-all duration-300 ${isActive('/app/notification') ? 'text-rose-600 opacity-100' : 'text-slate-400 opacity-70 group-hover:opacity-100'}`}>Notification</span>
                </Link>

                <div className="relative -top-6 w-16 h-16 flex justify-center items-center rounded-full bg-rose-600 shadow-glow">
                    <Link to="/app/store" className="nav-item center-btn absolute w-14 h-14 text-white shadow-glow flex items-center justify-center text-2xl z-10 transition-transform duration-300" data-href="Store.php" data-id="store">
                        <FontAwesomeIcon icon={["fas", "store"]} color="white" />
                    </Link>
                    <div className="absolute -bottom-6 w-20 h-10 bg-white dark:bg-[#0f172a] opacity-0 md:opacity-0 rounded-t-full"></div>
                </div>

                <Link to="/app/history" className="nav-item group flex-1 flex flex-col items-center justify-center h-full pb-2 relative" data-href="OrderHistory.php" data-id="history">
                    <div className={`icon-container text-2xl mb-1 transition-colors duration-300 ${isActive('/app/history') ? 'text-rose-600' : 'text-slate-400 group-hover:text-brand/70'}`}>
                        <FontAwesomeIcon icon={["fas", "clock-rotate-left"]} />
                    </div>
                    <span className={`nav-label text-[10px] uppercase tracking-wider transition-all duration-300 ${isActive('/app/history') ? 'text-rose-600 opacity-100' : 'text-slate-400 opacity-70 group-hover:opacity-100'}`}>History</span>
                </Link>

                <Link to="/app/me" className="nav-item group flex-1 flex flex-col items-center justify-center h-full pb-2 relative" data-href="ProfileUser.php" data-id="me">
                    <div className={`icon-container text-2xl mb-1 transition-colors duration-300 ${isActive('/app/me') ? 'text-rose-600' : 'text-slate-400 group-hover:text-brand/70'}`}>
                        <FontAwesomeIcon icon={["fas", "user-astronaut"]} />
                        <span className="absolute top-0 right-[30%] w-2.5 h-2.5 bg-brand border-2 border-white dark:border-[#0f172a] rounded-full hidden group-[.has-noti]:block"></span>
                    </div>
                    <span className={`nav-label text-[10px] uppercase tracking-wider transition-all duration-300 ${isActive('/app/me') ? 'text-rose-600 opacity-100' : 'text-slate-400 opacity-70 group-hover:opacity-100'}`}>Me</span>
                </Link>
            </div>
        </nav>
    );
};


export default NavigationBar;