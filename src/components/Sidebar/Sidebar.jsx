import React from 'react'
import './Sidebar.css'

const Sidebar = ({closeSidebar}) => {
  return (
    <div className="menu-bar">
        <span className="material-symbols-outlined" onClick={closeSidebar} id="closeMenu">close</span>
        <div className="feature-bar scroll">
            <div className="feature-label">
                <span className="material-symbols-outlined">article_person</span><span id="feature-">Feed</span>
            </div>
            <div className="feature-label">
                <span className="material-symbols-outlined">search</span><span id="feature-">Search</span>
            </div>
            <div className="feature-label">
                <span className="material-symbols-outlined">shopping_bag</span><span id="feature-">Shop</span>
            </div>
            <div className="feature-label">
                <span className="material-symbols-outlined">group</span><span id="feature-">Group</span>
            </div>
            <div className="feature-label">
                <span className="material-symbols-outlined">movie</span><span id="feature-">Video</span>
            </div>
            <div className="feature-label">
                <span className="material-symbols-outlined">video_library</span><span id="feature-">Clips</span>
            </div>
            <div className="feature-label">
                <span className="material-symbols-outlined">robot</span><span id="feature-">AI</span>
            </div>
            <div className="feature-label">
                <span className="material-symbols-outlined">cake</span><span id="feature-">Birthday</span>
            </div>
            <div className="feature-label">
                <span className="material-symbols-outlined">sports_esports</span><span id="feature-">Games</span>
            </div>
            <div className="feature-label">
                <span className="material-symbols-outlined">ads_click</span><span id="feature-">Ad Manager</span>
            </div>
            <div className="feature-label">
                <span className="material-symbols-outlined">help</span><span id="feature-">Help And Support</span>
            </div>
            <div className="feature-label">
                <span className="material-symbols-outlined">settings</span><span id="feature-">Settings and Privacy</span>
            </div>
        </div>
        <div className="account-bar">
            <div className="account-container">
                <div className="menu-icon-container">
                    <div className="menu-profile-icon"></div>
                </div>
                <div className="account-">
                    Ray Marcus
                </div>
            </div>
            <div className="account-options">
                <div className="account-option">
                    <span className="material-symbols-outlined">wallet</span><span className="account-option-label">E-Wallet</span>
                </div>
                <div className="account-option">
                    <span className="material-symbols-outlined">qr_code_2</span><span className="account-option-label">QR Code</span>
                </div>
                <div className="account-option">
                    <span className="material-symbols-outlined">settings_applications</span><span className="account-option-label">Account Options</span>
                </div>
            </div>
            <div className="log-out-option">
                <span className="material-symbols-outlined">logout</span><span className="account-option-label">Log Out</span>
            </div>
        </div>
    </div>
  )
}

export default Sidebar