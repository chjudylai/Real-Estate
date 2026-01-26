import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';

export function MainLayout() {
    return (
        <div className="flex h-screen bg-gray-50">
            <Sidebar />
            <main className="flex-1 overflow-auto">
                <div className="mx-auto max-w-7xl px-8 py-8">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
