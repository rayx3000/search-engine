import React from 'react'
import './Main.css'

const Main = () => {
  return (
    <div className='main'>
      <div className="search-bar">
            <div className="title-container">
                <h1>Hai!!</h1>
            </div>
            <div className="input-container">
                <div className="input-box">
                    <div className="attach">
                        <span className="material-symbols-outlined">link</span>
                    </div>
                    <div className="input-div">
                        <input />
                    </div>
                    <div className="send">
                        <span className="material-symbols-outlined">arrow_forward</span>
                    </div>
                </div>
                <div className="microphone">
                    <span className="material-symbols-outlined">mic</span>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Main