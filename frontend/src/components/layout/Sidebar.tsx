import { Home, Building2, Users, Briefcase, FileText } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { cn } from '../../lib/utils';

const navigation = [
    { name: '總覽', href: '/', icon: Home },
    { name: '不動產管理', href: '/properties', icon: Building2 },
    { name: '租約管理', href: '/leases', icon: FileText },
    { name: '房客管理', href: '/tenants', icon: Users },
    { name: '仲介管理', href: '/agents', icon: Briefcase },
];

export function Sidebar() {
    return (
        <div className="flex h-full w-64 flex-col bg-slate-900 text-white">
            <div className="flex h-16 items-center px-6">
                <Building2 className="h-8 w-8 text-blue-500" />
                <span className="ml-3 text-lg font-bold">不動產系統</span>
            </div>
            <nav className="flex-1 space-y-1 px-3 py-4">
                {navigation.map((item) => (
                    <NavLink
                        key={item.name}
                        to={item.href}
                        className={({ isActive }) =>
                            cn(
                                'group flex items-center rounded-md px-3 py-2 text-sm font-medium transition-colors',
                                isActive
                                    ? 'bg-slate-800 text-white'
                                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                            )
                        }
                    >
                        <item.icon className="mr-3 h-5 w-5 flex-shrink-0" />
                        {item.name}
                    </NavLink>
                ))}
            </nav>
        </div>
    );
}
