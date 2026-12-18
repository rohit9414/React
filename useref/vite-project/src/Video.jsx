import {useRef} from 'react'
function Video(){
     const videoRef=useRef(null);// videoRef take the control of video
     function handleStop(){
      videoRef.current.play();// play used to paly the video.
     }
     function handlePause(){
          videoRef.current.pause();
     }
     function handleRestart(){
          videoRef.current.currentTime=0;
          videoRef.current.play();
     }

     return(
          <>
          <video ref={videoRef} src="nature viseo.mp4" style={{height:"300px",width:"600px"}} ></video>
          <div>
          <button onClick={handleStop}>Start</button>
          <button onClick={handlePause}>Pause</button>
          <button onClick={handleRestart}>Restart</button>
          </div>
          </>
          
     )
}
export default Video;