import React from 'react'
import './MenuTab.css'
import { apps } from '../../data/apps.js'

const MenuTab = () => {
  return (
    <div className='menu-tab'>
      <h3>Apps</h3>
      <div className="apps-content scroll">
        {apps.map((app) => {
          return(
          <div className="app" style={{backgroundColor: `${app.color}`}}>
            <span className="material-symbols-outlined">{app.app_icon}</span><span class="app-name">{app.app_name}</span>
          </div>
          )
        })}
      </div>
    </div>
  )
}

export default MenuTab