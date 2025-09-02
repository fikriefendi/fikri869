"use client"

import { useState } from "react"
import YouTube from "react-youtube"

const VidioPlayer = ({ youtubeId }) => {
    const [isOpen, setIsOpen] = useState(true)
    const handleVideoPlayer = () => {
        setIsOpen((prevState) => !prevState)
    }
    const option = {
        width: "300",
        height: "250"
    }

    const Player = () => {
        return (
            <div className="fixed bottom-2 right-2">
                <button onClick={handleVideoPlayer}
                    className=" rounded text-white float-right bg-gray-400 px-3 mb-2">X</button>
                <YouTube videoId={youtubeId}
                    onReady={(event) => event.target.pauseVideo()}
                    opts={option} />
            </div>
        )
    }

    const ButtonOpenPlayer = () => {
        return(
        <button onClick={handleVideoPlayer} 
        className=" rounded fixed bottom-5 right-5 w-32 bg-gray-400 font-semibold text-white text-lg hover:bg-yellow-400 transition-all shadow-xl">
        Tonton Trailer</button>
        )
    }


    return isOpen ? <Player /> : <ButtonOpenPlayer />


}

export default VidioPlayer