import React from 'react'
import Navbar from './Navbar'
import { albumsData } from '../assets/assets'
import AlbumItem from './AlbumItem'
import { songsData } from '../assets/assets'
import SongItem from './SongItem'
function Displayhome() {
    return (
        <div>
            <Navbar />
            <div className="mb-4">
                <h1 className='capitalize text-2xl my-5 font-bold' >featured charts</h1>
                <div className="flex overflow-auto ">
                    {albumsData.map((item, index) => (
                        <AlbumItem key={index} name={item.name} id={item.id} desc={item.desc} image={item.image} />
                    ))}
                </div>

            </div>
            <div className="mb-4">
                <h1 className='capitalize text-2xl my-5 font-bold' >today's biggest hits</h1>
                <div className="flex overflow-auto ">
                    {songsData.map((item, index)=>(
                        <SongItem key={index} name={item.name} image={item.image} id={item.id} desc={item.desc}  />
                    ))}
                </div>

            </div>
        </div>
    )
}

export default Displayhome
