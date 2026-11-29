import React, { useState, useRef, useEffect } from 'react'
import './Player.css'
import { useNavigate, useLocation } from 'react-router-dom'
import back_arrow_icon from '../../assets/back_arrow_icon.png'

const Player = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const videoRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(1)
  const [showControls, setShowControls] = useState(true)

  // Get video data from location state or use default
  const videoData = location.state || {
    title: "Sample Movie",
    description: "A sample movie description",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
  }

  useEffect(() => {
    const video = videoRef.current
    if (video) {
      const updateTime = () => setCurrentTime(video.currentTime)
      const updateDuration = () => setDuration(video.duration)
      
      video.addEventListener('timeupdate', updateTime)
      video.addEventListener('loadedmetadata', updateDuration)
      
      return () => {
        video.removeEventListener('timeupdate', updateTime)
        video.removeEventListener('loadedmetadata', updateDuration)
      }
    }
  }, [])

  const togglePlay = () => {
    const video = videoRef.current
    if (video) {
      if (isPlaying) {
        video.pause()
      } else {
        video.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const handleSeek = (e) => {
    const video = videoRef.current
    const rect = e.currentTarget.getBoundingClientRect()
    const pos = (e.clientX - rect.left) / rect.width
    const newTime = pos * duration
    video.currentTime = newTime
    setCurrentTime(newTime)
  }

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value)
    setVolume(newVolume)
    if (videoRef.current) {
      videoRef.current.volume = newVolume
    }
  }

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, '0')}`
  }

  const toggleFullscreen = () => {
    const video = videoRef.current
    if (video) {
      if (video.requestFullscreen) {
        video.requestFullscreen()
      }
    }
  }

  return (
    <div className="player">
      <div className="player-header">
        <img 
          src={back_arrow_icon} 
          alt="Back" 
          className="back-btn"
          onClick={() => navigate(-1)}
        />
        <h3>{videoData.title}</h3>
      </div>

      <div 
        className="video-container"
        onMouseMove={() => setShowControls(true)}
        onMouseLeave={() => setShowControls(false)}
      >
        <video
          ref={videoRef}
          className="video-player"
          src={videoData.videoUrl}
          poster={videoData.poster}
          onClick={togglePlay}
        />

        {showControls && (
          <div className="video-controls">
            <div className="progress-container" onClick={handleSeek}>
              <div 
                className="progress-bar"
                style={{ width: `${(currentTime / duration) * 100}%` }}
              />
            </div>

            <div className="controls-row">
              <div className="left-controls">
                <button className="control-btn" onClick={togglePlay}>
                  {isPlaying ? '⏸️' : '▶️'}
                </button>
                <div className="time-display">
                  {formatTime(currentTime)} / {formatTime(duration)}
                </div>
              </div>

              <div className="right-controls">
                <div className="volume-control">
                  <span>🔊</span>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.1"
                    value={volume}
                    onChange={handleVolumeChange}
                    className="volume-slider"
                  />
                </div>
                <button className="control-btn" onClick={toggleFullscreen}>
                  ⛶
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="video-info">
        <h2>{videoData.title}</h2>
        <p>{videoData.description}</p>
      </div>
    </div>
  )
}

export default Player
