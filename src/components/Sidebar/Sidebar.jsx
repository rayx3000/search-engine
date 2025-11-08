import React from 'react'

const Sidebar = () => {
  return (
    <div>
        <span class="material-symbols-outlined" id="closeMenu">close</span>
        <div class="feature-bar scroll">
            <div class="feature-label">
                <span class="material-symbols-outlined">article_person</span><span id="feature-name">Feed</span>
            </div>
            <div class="feature-label">
                <span class="material-symbols-outlined">search</span><span id="feature-name">Search</span>
            </div>
            <div class="feature-label">
                <span class="material-symbols-outlined">shopping_bag</span><span id="feature-name">Shop</span>
            </div>
            <div class="feature-label">
                <span class="material-symbols-outlined">group</span><span id="feature-name">Group</span>
            </div>
            <div class="feature-label">
                <span class="material-symbols-outlined">movie</span><span id="feature-name">Video</span>
            </div>
            <div class="feature-label">
                <span class="material-symbols-outlined">video_library</span><span id="feature-name">Clips</span>
            </div>
            <div class="feature-label">
                <span class="material-symbols-outlined">robot</span><span id="feature-name">AI</span>
            </div>
            <div class="feature-label">
                <span class="material-symbols-outlined">cake</span><span id="feature-name">Birthday</span>
            </div>
            <div class="feature-label">
                <span class="material-symbols-outlined">sports_esports</span><span id="feature-name">Games</span>
            </div>
            <div class="feature-label">
                <span class="material-symbols-outlined">ads_click</span><span id="feature-name">Ad Manager</span>
            </div>
            <div class="feature-label">
                <span class="material-symbols-outlined">help</span><span id="feature-name">Help And Support</span>
            </div>
            <div class="feature-label">
                <span class="material-symbols-outlined">settings</span><span id="feature-name">Settings and Privacy</span>
            </div>
        </div>
    </div>
  )
}

export default Sidebar