import React from 'react'
import './PlayVideo.css'
import video from '../../assets/video.mp4'
import like from '../../assets/like.png'
import share from '../../assets/share.png'
import dislike from '../../assets/dislike.png'
import save from '../../assets/save.png'
const PlayVideo = () => {
  return (
    <div className='play-vide'>
      <video src={video} controls autoPlay muted />
      <h2>I'm learning React</h2>
      <div className="play-vide-info">
        <p>15k views &bull; 2 days ago</p>
        <div>
          <span><img src={like} alt="like icon"/>125</span>
          <span><img src={dislike} alt="dislike icon"/>125</span>
          <span><img src={share} alt="share icon"/>125</span>
          <span><img src={save} alt="save icon"/>125</span>
        </div>
      </div>
    </div>
  )
}

export default PlayVideo
