import { createContext, useEffect, useRef, useState } from "react";
import { songsData } from "../assets/assets";

export const PlayerContext = createContext();

const PlayerContextProvider = ({ children }) => {
    const audioRef = useRef(null);
    const seekBg = useRef(null);
    const SeekBar = useRef(null);

    const [track, setTrack] = useState(songsData[0]);
    const [playStatus, setPlayStatus] = useState(false);

    const [time, setTime] = useState({
        currentTime: { second: 0, minute: 0 },
        TotalTime: { second: 0, minute: 0 }
    });

    const play = () => {
        if (!audioRef.current) return;
        audioRef.current.play();
        setPlayStatus(true);
    };

    const pause = () => {
        if (!audioRef.current) return;
        audioRef.current.pause();
        setPlayStatus(false);
    };
 const  PlayWithId=async (id)=>{
    await setTrack(songsData[id])
    await audioRef.current.play()
    setPlayStatus(true)
 }
 const previous=async()=>{
    if(track.id>0)
    {
        await setTrack(songsData[track.id-1]);
        await audioRef.current.play();
        setPlayStatus(true)
    }
 }
 const next=async()=>{
    if(track.id<songsData.length -1)
    {
        await setTrack(songsData[track.id+1]);
        await audioRef.current.play();
        setPlayStatus(true)
    }
 }
    useEffect(() => {
        if (!audioRef.current) return;

        const audio = audioRef.current;

        audio.ontimeupdate = () => {
            setTime({
                currentTime: {
                    second: Math.floor(audio.currentTime % 60),
                    minute: Math.floor(audio.currentTime / 60)
                },
                TotalTime: {
                    second: Math.floor(audio.duration % 60) || 0,
                    minute: Math.floor(audio.duration / 60) || 0
                }
            });
        };

        SeekBar.current.style.width=(Math.floor(audioRef.current.currentTime/audioRef.current.duration*100))+"%"

    }, []);
    const seeksong=async (e)=>{
            audioRef.current.currentTime=((e.nativeEvent.offsetX /seekBg.current.offsetWidth)*audioRef.current.duration)
    }
    useEffect(() => {
        setTimeout(() => {
            SeekBar.current.style.width = (Math.floor(audioRef.current.currentTime / audioRef.current.duration*100)) + "%"

        }, 1000)
    })
    const contextValue = {
        audioRef,
        seekBg,
        SeekBar,
        track,
        setTrack,
        time,
        playStatus,
        play,
        pause,
        PlayWithId,
        next,
        previous,seeksong
    };

    return (
        <PlayerContext.Provider value={contextValue}>
            {children}
        </PlayerContext.Provider>
    );
};

export default PlayerContextProvider;