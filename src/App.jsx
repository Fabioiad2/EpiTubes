import { Component } from 'react'
import './App.css'
import { Button, Card, Col, Container, Form, FormControl, FormGroup, FormLabel, Row, Spinner } from 'react-bootstrap'
import DetailVideo from './components/DetailVideo'
import ModalForm from './components/ModalForm'

class App extends Component {
  state = {
    videos:[],
    selectedVideo: null,
    detailVideo:null,
    comments:[],
    isLoading:false,
    form:{title:"",description:"",likes:0,cover:'',link:''},
    onEditId: 0,
    showModal: false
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

 onDelete = async (id)=>{
  try{
    this.setState(prev=>({
      ...prev, isLoading:true
    }))
      const response = await fetch(`${this.baseUrl}${this.endpointVideo}${id}`,{
    method:'DELETE',
    headers:{
      'Content-Type':'Application/json'
    }
  })
  if(!response.ok){
    throw new Error()
  }
this.getVideos(`${this.baseUrl}${this.endpointVideo}`, false)
  }catch(err){
    console.error(err)
  }
  finally{
    this.setState(prev=>({
      ...prev, isLoading:false
    }))
  }


 }

 onEdit = async(id)=>{
  this.setState(prev=>({...prev, onEditId:id, showModal:true}))
  const response = await fetch(`${this.baseUrl}${this.endpointVideo}${id}`)
  const data = await response.json()
  this.setState(prev=>({...prev, form:data}))

 }

takeFormValue = (e) => {
  const { name, value } = e.target;
  this.setState((prev) => ({
    ...prev,
    form: {
      ...prev.form,
      [name]: value
    }
  }));
  console.log(this.state.form)
};

onSubmitEdit = async(e)=>{
  e.preventDefault()
  try{
    const response = await fetch(`${this.baseUrl}${this.endpointVideo}${this.state.onEditId}`,{
      method:'PATCH',
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify(this.state.form)
    })
    if(!response.ok){
      throw new Error()
    }
     this.setState(prev=>({...prev, showModal:false}))
     this.getVideos(`${this.baseUrl}${this.endpointVideo}`, false)
  }catch(err){
    console.error(err)
  }
}


  componentDidMount(){
    this.getVideos(`${this.baseUrl}${this.endpointVideo}`, false)
  }

  render(){
    const {videos, detailVideo, comments, isLoading, form, showModal} = this.state
    const {onDelete, onEdit, takeFormValue, onSubmitEdit} = this
  return (
    <>
    {isLoading && <Spinner/>}

    <ModalForm show={showModal} onClose={()=>this.setState(prev=>({...prev, showModal:false}))} onSubmitEdit={onSubmitEdit} takeFormValue={takeFormValue} form={form}/>

      <Container>
       {detailVideo && <DetailVideo  comments={comments} video={detailVideo}/>} 
          <Row> 
                {videos && videos.map(v=>{
                  return <Col onClick={()=>{
                    this.onSelectVideo(v.id)
                  }} sm={12} md={6} lg={4}  key={v.id}>
                      <Card>
                    <img src={v.cover} alt="" />
                      <h4>{v.title}</h4>
                      <Row className='p-1'>
                      <Button onClick={()=>onDelete(v.id)} className='btn-danger w-50'>Elimina</Button>
                      <Button onClick={()=>this.onEdit(v.id)} className='btn-warning w-50'>Modifica</Button>
                      </Row>
                  </Card>
                  </Col> 
                })}
          </Row>
      </Container>
    </>
  )}
}

export default App
