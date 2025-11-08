import React from 'react'
import './Main.css'

const Main = () => {
  return (
    <div className='main'>
      <div class="search-bar">
            <div class="title-container">
                <h1>Hai!!</h1>
            </div>
            <div class="input-container">
                <div class="input-box">
                    <div class="attach">
                        <span class="material-symbols-outlined">link</span>
                    </div>
                    <div class="input-div">
                        <input />
                    </div>
                    <div class="send">
                        <span class="material-symbols-outlined">arrow_forward</span>
                    </div>
                </div>
                <div class="microphone">
                    <span class="material-symbols-outlined">mic</span>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Main