import React, { useState } from 'react'
import './Navbar.css'
import Sidebar from '../Sidebar/Sidebar';
import MenuTab from '../MenuTab/MenuTab';

const Navbar = () => {

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(prev => !prev);
  }

  const toggleMenuTab = () => {
    setIsMenuOpen(prev => !prev);
  }

  return (
    <div className='navbar'>
        {isMenuOpen && <MenuTab />}
        {isSidebarOpen && <Sidebar closeSidebar={toggleSidebar} />}
        <div className="nav-left">
            <span className="material-symbols-outlined" onClick={toggleSidebar} id="menu">menu</span>
        </div>
        <div className="nav-right">
            <div className="nav-buttons">
                <span className="material-symbols-outlined" id="appIcon" onClick={toggleMenuTab}>apps</span>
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