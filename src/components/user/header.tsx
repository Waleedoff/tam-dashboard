// src/components/user/Sidebar.tsx

import { FolderKanban, List,LogIn, PlusCircle, Projector } from 'lucide-react';
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { appRoutesObj } from 'src/app.paths';

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const [openAnnouncmentDropdown, setOpenAnnouncmentDropdown] = useState(false);

  const [openSprintDropdown, setOpenSprintDropdown] = useState(false);

  
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        className="fixed left-4 top-4 z-50 flex items-center justify-center rounded-md bg-tamPurple-tam p-2 text-white shadow-md md:hidden"
        onClick={() => setIsOpen(true)}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 z-40 flex h-full w-64 flex-col justify-between border-r border-white/10 bg-tamPurple-tam text-white shadow-xl transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } md:flex md:translate-x-0`}
      >
        <button className="absolute right-4 top-4 text-white md:hidden" onClick={() => setIsOpen(false)}>✕</button>

        {/* Sidebar Content */}
        <div className="p-6 pt-14 md:pt-6">
          <img loading="lazy" src="/assets/images/tam_logo.webp" alt="Tam Logo" className="mb-8 h-12 w-auto" />

          <nav className="space-y-2">
            {/* Login */}
            <button
              onClick={() => navigate(appRoutesObj.getLoginPath())}
              className={`flex w-full items-center gap-3 rounded-lg px-4 py-2 hover:bg-white hover:text-tamPurple-tam ${
                location.pathname === appRoutesObj.getLoginPath() ? 'bg-white text-tamPurple-tam' : ''
              }`}
            >
              <LogIn className="h-5 w-5" />
              <span>Login</span>
            </button>

            <button
            className='flex w-full items-center gap-3 rounded-lg px-4 py-2 hover:bg-white hover:text-tamPurple-tam'
              onClick={() => navigate(appRoutesObj.getProjectPath())}
    
            >
              <Projector className="h-5 w-5" />
              <span>Project</span>
            </button>

        

            {/* Project Dropdown */}
            <div>

              
 



{/* sprints */}

<button
                onClick={() => setOpenSprintDropdown(prev => !prev)}
                className="flex w-full items-center gap-3 rounded-lg px-4 py-2 text-left hover:bg-white hover:text-tamPurple-tam"
              >
                <FolderKanban className="h-5 w-5" />
                <span>Sprints</span>
                <span className="ml-auto">{openAnnouncmentDropdown ? '–' : '+'}</span>
              </button>


{openSprintDropdown && (
                <div className="ml-8 mt-1 flex flex-col space-y-1">
                  <button
                    onClick={() => navigate(appRoutesObj.getAnnouncmentPath())}
                    className="flex items-center gap-2 rounded-lg px-4 py-1 text-sm hover:bg-white hover:text-tamPurple-tam"
                  >
                    <PlusCircle className="h-4 w-4" />
                    <span>Create Sprint</span>
                  </button>

                  <button
                    onClick={() => navigate(appRoutesObj.getBasePath())}
                    className="flex items-center gap-2 rounded-lg px-4 py-1 text-sm hover:bg-white hover:text-tamPurple-tam"
                  >
                    <List className="h-4 w-4" />
                    <span>List Sprints</span>
                  </button>
                </div>



              )}


              {/* announcment  */}


              <button
                onClick={() => setOpenAnnouncmentDropdown(prev => !prev)}
                className="flex w-full items-center gap-3 rounded-lg px-4 py-2 text-left hover:bg-white hover:text-tamPurple-tam"
              >
                <FolderKanban className="h-5 w-5" />
                <span>Announcment</span>
                <span className="ml-auto">{openAnnouncmentDropdown ? '–' : '+'}</span>
              </button>

              {openAnnouncmentDropdown && (
                <div className="ml-8 mt-1 flex flex-col space-y-1">
                  <button
                    onClick={() => navigate(appRoutesObj.getAnnouncmentPath())}
                    className="flex items-center gap-2 rounded-lg px-4 py-1 text-sm hover:bg-white hover:text-tamPurple-tam"
                  >
                    <PlusCircle className="h-4 w-4" />
                    <span>Create Announcment</span>
                  </button>

                  <button
                    onClick={() => navigate(appRoutesObj.getBasePath())}
                    className="flex items-center gap-2 rounded-lg px-4 py-1 text-sm hover:bg-white hover:text-tamPurple-tam"
                  >
                    <List className="h-4 w-4" />
                    <span>List Announcment</span>
                  </button>
                </div>



              )}





            </div>
          </nav>
        </div>
      </aside>
    </>
  );
}
