import React, { useState } from 'react'
import './Navbar.css'
import Sidebar from '../Sidebar/Sidebar';

const Navbar = () => {

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(prev => !prev);
  }

  return (
    <div className='navbar'>
        {isSidebarOpen && <Sidebar closeSidebar={toggleSidebar} />}
        <div className="nav-left">
            <span className="material-symbols-outlined" onClick={toggleSidebar} id="menu">menu</span>
        </div>
        <div className="nav-right">
            <div className="nav-buttons">
                <span className="material-symbols-outlined" id="appIcon">apps</span>
                <span className="material-symbols-outlined" id="notifcationIcon">notifications</span>
            </div>
            <div className="profile-picture">
                <div className="profile-pic"></div>
            </div>
        </div>
    </div>
  )
}

export default Navbar