
import React from 'react';
import { UserType } from '../types';
import { MapIcon, MemoryIcon, AnalyticsIcon, BroadcastIcon, PickupIcon, UserIcon } from './icons';

interface RightPanelProps {
  userType: UserType;
}

const ToolCard = ({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) => (
    <div className="bg-white/5 border border-white/10 rounded-xl p-3">
        <div className="flex items-center space-x-2 mb-2">
            <div className="w-6 h-6 text-teal-400">{icon}</div>
            <h3 className="font-semibold text-sm hidden sm:inline">{title}</h3>
        </div>
        <div className="text-xs text-gray-400 hidden sm:block">
            {children}
        </div>
    </div>
);

const JobCard = ({ user, distance, items }: { user: string; distance: string; items: string }) => (
    <div className="bg-white/5 border border-white/10 rounded-xl p-3 text-xs space-y-2 hover:border-green-400/50 transition-colors">
        <div className="flex justify-between items-center font-semibold">
            <span className="flex items-center gap-1"><UserIcon /> {user}</span>
            <span>{distance}</span>
        </div>
        <p className="text-gray-400">Items: <span className="text-gray-200 font-medium">{items}</span></p>
        <button className="w-full bg-green-500/20 hover:bg-green-500/40 p-2 rounded-md font-bold text-green-300 transition-all">
            Accept Job
        </button>
    </div>
);

const RightPanel: React.FC<RightPanelProps> = ({ userType }) => {
  return (
    <div className="h-full bg-black/20 backdrop-blur-lg border border-white/10 rounded-2xl p-4 flex flex-col text-white space-y-4">
      {userType === UserType.USER && (
        <>
            <ToolCard icon={<MapIcon />} title="Vendor Map">
                <p>View nearby recycling vendors. This is a mock-up. A real implementation would require a mapping API.</p>
                <div className="mt-2 w-full h-24 bg-teal-900/50 rounded-md flex items-center justify-center">
                    <MapIcon className="w-10 h-10 text-teal-500 opacity-50" />
                </div>
            </ToolCard>
            <ToolCard icon={<MemoryIcon />} title="Conversation Memory">
                <p>View, export, or clear your chat history.</p>
                <div className="flex space-x-2 mt-2">
                    <button className="text-xs flex-1 bg-teal-500/20 hover:bg-teal-500/40 p-1 rounded">Export</button>
                    <button className="text-xs flex-1 bg-red-500/20 hover:bg-red-500/40 p-1 rounded">Clear</button>
                </div>
            </ToolCard>
        </>
      )}
      {userType === UserType.ADMIN && (
        <>
            <ToolCard icon={<AnalyticsIcon />} title="Platform Analytics">
                <p>Real-time metrics on pickups, vendors, and token claims.</p>
                 <div className="mt-2 w-full h-24 bg-indigo-900/50 rounded-md flex items-center justify-center">
                    <AnalyticsIcon className="w-10 h-10 text-indigo-500 opacity-50" />
                </div>
            </ToolCard>
            <ToolCard icon={<BroadcastIcon />} title="Broadcast Message">
                <p>Send emergency broadcasts or campaign announcements.</p>
                <button className="text-xs w-full mt-2 bg-indigo-500/20 hover:bg-indigo-500/40 p-2 rounded">New Broadcast</button>
            </ToolCard>
        </>
      )}
      {userType === UserType.VENDOR && (
          <div className="h-full flex flex-col">
              <div className="flex items-center space-x-2 mb-2 p-1">
                  <div className="w-6 h-6 text-green-400"><PickupIcon /></div>
                  <h3 className="font-semibold text-sm hidden sm:inline">Available Jobs</h3>
              </div>
              <div className="flex-1 space-y-2 overflow-y-auto hidden sm:block">
                  <JobCard user="User #A4F8" distance="1.2km away" items="Plastic Bottles, Cans" />
                  <JobCard user="User #C9B2" distance="3.5km away" items="Cardboard, Glass" />
                  <JobCard user="User #E1D5" distance="5.1km away" items="Electronics" />
              </div>
          </div>
      )}
    </div>
  );
};

export default RightPanel;