import React, { useContext } from 'react'
import "./index.css"
import Sidebar from './compontents/Sidebar'
import Player from './compontents/Player'
import { PlayerContext } from './context/ContextSong'
import Dispaly from './compontents/Dispaly'
function App() {
  const {audioRef,track} =useContext(PlayerContext)
  return (
    <div className="h-screen bg-black">
      <div className="h-[90%] flex">
        <Sidebar/>
        <Dispaly/>
      </div>
      <Player/>
<audio preload='auto' src={track.file} ref={audioRef}></audio>
    </div>
  )
}

export default App
