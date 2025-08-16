
import React from 'react';
import { UserType } from '../types';
import { UserIcon, AdminIcon, NewChatIcon, PickupIcon, DashboardIcon, CampaignIcon, UsersIcon, VendorIcon, HistoryIcon } from './icons';
import { AI_NAME } from '../constants';

type Page = 'user' | 'admin' | 'vendor';

interface LeftNavProps {
  userType: UserType;
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

const NavButton = ({ icon, label, onClick, isActive = false }: { icon: React.ReactNode; label: string; onClick?: () => void, isActive?: boolean }) => (
  <button onClick={onClick} className={`w-full flex items-center space-x-3 p-3 rounded-lg text-gray-300 hover:bg-teal-500/20 hover:text-white transition-all duration-200 ${isActive ? 'bg-teal-500/20 text-white' : ''}`}>
    <div className="w-6 h-6">{icon}</div>
    <span className="font-medium hidden sm:inline">{label}</span>
  </button>
);

const HistoryItem = ({ label }: { label: string }) => (
    <a href="#" className="block truncate text-sm p-2 mx-1 rounded-md text-gray-400 hover:bg-white/10 hover:text-gray-200 transition-colors">
        {label}
    </a>
);

const LeftNav: React.FC<LeftNavProps> = ({ userType, currentPage, onNavigate }) => {
  
  return (
    <div className="h-full bg-black/20 backdrop-blur-lg border border-white/10 rounded-2xl p-4 flex flex-col text-white">
      <div className="flex items-center space-x-2 pb-6 border-b border-white/10">
        <div className="w-10 h-10 bg-gradient-to-br from-teal-400 to-green-500 rounded-full flex items-center justify-center font-bold text-lg shadow-lg">
          C
        </div>
        <h1 className="text-2xl font-bold tracking-wider hidden sm:inline">{AI_NAME}</h1>
      </div>
      
      <nav className="flex-grow mt-6 space-y-2 overflow-y-auto">
        <NavButton icon={<NewChatIcon />} label="New Chat" />

        {userType === UserType.USER && (
          <>
            <p className="text-xs text-gray-400 uppercase pt-4 pb-2 px-3 hidden sm:block">User Tools</p>
            <NavButton icon={<PickupIcon />} label="Request Pickup" />
          </>
        )}
        
        {userType === UserType.ADMIN && (
          <>
            <p className="text-xs text-gray-400 uppercase pt-4 pb-2 px-3 hidden sm:block">Admin Panel</p>
            <NavButton icon={<DashboardIcon />} label="Dashboard" />
            <NavButton icon={<UsersIcon />} label="Manage Users" />
            <NavButton icon={<CampaignIcon />} label="Campaigns" />
          </>
        )}

        {userType === UserType.VENDOR && (
            <>
                <p className="text-xs text-gray-400 uppercase pt-4 pb-2 px-3 hidden sm:block">Vendor Tools</p>
                <NavButton icon={<PickupIcon />} label="Available Jobs" />
                <NavButton icon={<DashboardIcon />} label="My Earnings" />
            </>
        )}

        <div className="pt-4 hidden sm:block">
            <p className="text-xs text-gray-400 uppercase pb-2 px-3 flex items-center gap-2"><HistoryIcon/> <span>Chat History</span></p>
            <div className="max-h-32 overflow-y-auto space-y-1">
                <HistoryItem label="Recycling plastic bottles" />
                <HistoryItem label="How to start with crypto" />
                <HistoryItem label="Vendor request in downtown" />
                <HistoryItem label="Glass recycling tips" />
            </div>
        </div>

      </nav>

      <div className="mt-auto pt-4">
        <div className="w-full p-1 bg-gray-700/50 rounded-full flex items-center text-xs sm:text-sm">
            <button
              onClick={() => onNavigate('user')}
              className={`flex-1 flex justify-center items-center gap-2 p-2 rounded-full transition-all duration-300 ${currentPage === 'user' ? 'bg-teal-500 shadow-lg' : 'text-gray-400'}`}
            >
              <UserIcon /> <span className="hidden sm:inline">User</span>
            </button>
            <button
              onClick={() => onNavigate('vendor')}
              className={`flex-1 flex justify-center items-center gap-2 p-2 rounded-full transition-all duration-300 ${currentPage === 'vendor' ? 'bg-green-500 shadow-lg' : 'text-gray-400'}`}
            >
              <VendorIcon /> <span className="hidden sm:inline">Vendor</span>
            </button>
            <button
              onClick={() => onNavigate('admin')}
              className={`flex-1 flex justify-center items-center gap-2 p-2 rounded-full transition-all duration-300 ${currentPage === 'admin' ? 'bg-indigo-500 shadow-lg' : 'text-gray-400'}`}
            >
              <AdminIcon /> <span className="hidden sm:inline">Admin</span>
            </button>
        </div>
      </div>
    </div>
  );
};

export default LeftNav;
