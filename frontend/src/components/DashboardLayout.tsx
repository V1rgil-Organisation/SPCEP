import { ReactNode } from 'react';
import { NavLink } from 'react-router-dom'

const SIDEBAR_ITEMS = [
    { label: 'Dashboard', href: '/' },
    { label: 'Périphériques', href: '/installations' },
    { label: 'Scénarios', href: '/scenarios' },
    { label: 'Mesures serveur', href: '/server-metrics' },
    { label: 'Historique', href: '/history' },
    { label: 'Paramètres', href: '/settings' },
];

export default function DashboardLayout({ children }: { children: ReactNode;}) {

    return (<div className='min-h-screen text-white pb-20 lg:pb-0 bg-black'>
        <aside className='fixed h-screen hidden lg:block w-60 border-r border-white/10 p-4'>
            <h4 className='text-center py-2'>SPCEP</h4>
            <nav className='space-y-2'>
                {SIDEBAR_ITEMS.map(({ label, href }) => (<NavLink
                    className={({ isActive }) => `w-full justify-start hover:text-white px-4 py-2 text-sm inline-flex ${isActive ? 'text-white' : 'text-slate-400'}`}
                    to={href}
                >{label}</NavLink>))}
            </nav>
        </aside>
        <main className='flex-1 px-4 lg:px-8 py-6  lg:ml-60'>
            {children}
        </main>
        <nav className='lg:hidden fixed bottom-0 left-0 right-0 py-2 px-8 gap-4 flex justify-between bg-dark border-t border-white/10'>
            {SIDEBAR_ITEMS.map(({ label, href }) => (<NavLink
                className={({ isActive }) => `flex items-center justify-center text-xs py-2 ${isActive ? 'text-white' : 'text-slate-400'}`}
                to={href}
            >
                <span className='text-[10px]'>{label}</span>
            </NavLink>))}
        </nav>
    </div>);
}