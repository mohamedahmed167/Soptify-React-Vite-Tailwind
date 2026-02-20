import React, { useContext } from 'react'
import Navbar from './Navbar'
import { useParams } from 'react-router-dom'
import { albumsData, assets, songsData } from '../assets/assets';
import { PlayerContext } from '../context/ContextSong';
function AlbumDetils() {
    const { id } = useParams();
    const albumDetils = albumsData[id]
    const {PlayWithId,next,previous}=useContext(PlayerContext)
    return (
        <div className=''>
            <Navbar />
            <div className="mt-10 flex gap-8 flex-col md:flex-row md:items-end  lg:items-center lg:flex-col ">
                <img className='rounded w-48 lg:mx-auto lg:w-150 ' src={albumDetils.image} alt="" />
                <div className="flex flex-col">
                    <p>playlis</p>
                    <h2 className='text-5xl font-bold mb-4 md-text-7xl'> {albumDetils.name}</h2>
                    <h4>{albumDetils.desc}</h4>
                    <p className='mt-4 flex space-x-1'>
                        <div className="flex justify-center items-center">
                            <img className='in-line-block w-5' src={assets.spotify_logo} alt="" />
                        </div>
                        <b>Spotify</b>
                        1,323,154 likes
                        <b>50 song</b>
                        ,about 2 hr 30 min
                    </p>

                </div>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-4 mt-10 mb-4 pl-2 text-[#a7a7a7]">
                <p><b className='mr-4'>#</b>Title</p>
                <p>Album</p>
                <p className='hiddend sm:block'>Date added</p>
                <img  className='mt-2 w-4' src={assets.clock_icon} alt="" />
            </div>
            <hr/>
            {songsData.map((item,index)=>(
                <div onClick={()=>PlayWithId(item.id)} key={index} className='grid grid-cols-3 sm:grid-cols-4 gap-2 cursor-pointer p-2 items-center text-[#a7a7a7] hover:bg-[#ffffff2b]' >
                    <p className='text-white'>
                        <b className='mr-4 text-[#a7a7a7]'>{index+1}</b>
                        <img className='inline w-10 mr-5' src={item.image}></img>
                        {item.name}
                    </p>
                    <p className='text-[15px] '>{albumDetils.name}</p>
                    <p className='text-[15px] hidden sm:block '>5 days ago</p>
                    <p className='text-[15px] flex items-center'>{item.duration}</p>
                </div>
            ))}
        </div>
    )
}

export default AlbumDetils
