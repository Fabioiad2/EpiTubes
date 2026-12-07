import { Component } from "react";

class DetailVideo extends Component{
    render(){
        const {video, comments} = this.props
        return <>
       <iframe width="560" height="315" src={video.link} title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
        <h1>{video.title}</h1>
        <p>{video.description}</p>
        <p>{video.likes}Like</p>
        <hr />
        <h4>Commenti:</h4>
        {comments && comments.map(c=>{
            return <div key={c.id}>
                <p>{c.text}</p>
            </div>
        })}
        </>
    }
}
export default DetailVideo