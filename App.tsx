
import React, { useState } from 'react';
import LeftNav from './components/LeftNav';
import ChatPanel from './components/ChatPanel';
import RightPanel from './components/RightPanel';
import { UserType } from './types';

type Page = 'user' | 'admin' | 'vendor';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('user');
  const [isLeftNavVisible, setIsLeftNavVisible] = useState(true);
  const [isRightPanelVisible, setIsRightPanelVisible] = useState(true);
  
  const userTypeMap: { [key in Page]: UserType } = {
      user: UserType.USER,
      admin: UserType.ADMIN,
      vendor: UserType.VENDOR,
  };
  
  const currentUserType = userTypeMap[currentPage];

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-gradient-to-br from-gray-900 via-black to-teal-900 text-gray-100 font-sans">
      {/* Background Shapes for Holographic Effect */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 bg-teal-500/10 rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-green-500/10 rounded-full filter blur-3xl animate-pulse animation-delay-4000"></div>
      </div>
      
      <main className="relative z-10 flex h-full w-full p-2 sm:p-4 gap-2 sm:gap-4">
        {/* Left Nav */}
        <div className={`transition-all duration-300 ${isLeftNavVisible ? 'w-16 sm:w-64' : 'w-0'} overflow-hidden`}>
           <LeftNav 
             currentPage={currentPage} 
             onNavigate={setCurrentPage}
             userType={currentUserType}
           />
        </div>

        {/* Center Chat Panel */}
        <div className="flex-1 flex flex-col h-full min-w-0">
           <ChatPanel 
             key={currentUserType} // Add key to force re-mount and re-initialize chat
             userType={currentUserType}
             isLeftNavVisible={isLeftNavVisible}
             setIsLeftNavVisible={setIsLeftNavVisible}
             isRightPanelVisible={isRightPanelVisible}
             setIsRightPanelVisible={setIsRightPanelVisible}
           />
        </div>

        {/* Right Panel */}
        <div className={`transition-all duration-300 ${isRightPanelVisible ? 'w-16 sm:w-64' : 'w-0'} overflow-hidden hidden md:block`}>
          <RightPanel userType={currentUserType} />
        </div>
      </main>
    </div>
  );
};

export default App;
