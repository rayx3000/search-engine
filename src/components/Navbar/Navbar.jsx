import React from 'react'
import './Navbar.css'

const Navbar = () => {
  return (
    <div className='navbar'>
        <div class="nav-left">
            <span class="material-symbols-outlined" id="menu">menu</span>
        </div>
        <div class="nav-right">
            <div class="nav-buttons">
                <span class="material-symbols-outlined" id="appIcon">apps</span>
                <span class="material-symbols-outlined" id="notifcationIcon">notifications</span>
            </div>
            <div class="profile-picture">
                <div class="profile-pic"></div>
            </div>
        </div>
    </div>
  )
}

export default Navbar