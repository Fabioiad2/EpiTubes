import { Component } from 'react'
import './App.css'
import { Card, Col, Container, Row, Spinner } from 'react-bootstrap'
import DetailVideo from './components/DetailVideo'

class App extends Component {
  state = {
    videos:[],
    selectedVideo: null,
    detailVideo:null,
    comments:[],
    isLoading:false
  }

 baseUrl = 'http://localhost:3001/'
 endpointVideo = 'videos/'
 endpointComments = 'comments/'
  getVideos = async (url, isDetail)=> {
    try{
      this.setState(prev=>({...prev, isLoading:true}))
     const response = await fetch(url)
     if(!response.ok){
      throw new Error()
     }
     const data = await response.json()
     if(!isDetail){
       this.setState(prev=> ({...prev, videos: data}))
       console.log(this.state.videos)
       return
     }
     this.setState(prev=>({...prev, detailVideo:data}))
    }catch(err){
      console.error(err)
    }
    finally{
      this.setState(prev=>({...prev, isLoading:false}))
    }
 }

 getComment = async(id) =>{
  try{
      this.setState(prev=>({...prev, isLoading:true}))
      const response = await fetch(`${this.baseUrl}${this.endpointComments}?videoId=${id}`)
      const data = await response.json()
      this.setState(prev=>({...prev, comments:data}))
      console.log(this.state.comments,"comments")
  }catch(err){
    console.error(err)
  }
  finally{
          this.setState(prev=>({...prev, isLoading:false}))
  }
 }

 onSelectVideo = (id)=>{
    this.setState(prev=> ({
      ...prev, selectedVideo: id
    }))
    this.getVideos(`${this.baseUrl}${this.endpointVideo}${id}`, true)
    this.getComment(id)
 }


  componentDidMount(){
    this.getVideos(`${this.baseUrl}${this.endpointVideo}`, false)
  }

  render(){
    const {videos, detailVideo, comments, isLoading} = this.state
  return (
    <>
    {isLoading && <Spinner/>}

      <Container>
       {detailVideo && <DetailVideo comments={comments} video={detailVideo}/>} 
          <Row> 
                {videos && videos.map(v=>{
                  return <Col onClick={()=>{
                    this.onSelectVideo(v.id)
                  }} sm={12} md={6} lg={4}  key={v.id}>
                      <Card>
                    <img src={v.cover} alt="" />
                      <h4>{v.title}</h4>
                  </Card>
                  </Col> 
                })}
          </Row>
      </Container>
    </>
  )}
}

export default App
