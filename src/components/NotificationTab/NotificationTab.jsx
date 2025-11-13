import React from 'react'
import './NotificationTab.css'
import { notificationData } from '../../data/notifications'

const NotificationTab = () => {
  return (
    <div className="notification-tab tab">
        <h3>Notifications</h3>
        <div className="notifications-content scroll" id="notificationTab">
          {notificationData.map((n) => {
            return(
              <div className="notification">
                <div className="icon-container">
                    {n.notificationType === "user-account" ? <div class="notification-profile-icon"></div> : <div class="notification-icon">
                                <span class="material-symbols-outlined">{n.notificationType}</span>
                            </div>}
                </div>
                <div className="notification-label">
                    <span id="notification-name">{n.notificationName}</span>
                    <span id="notification-description">{n.notificationDescription}</span>
                    <span id="notification-time">{n.notificationTime}</span>
                </div>
            </div>
            )
          })}
        </div>
    </div>
  )
}

export default NotificationTab