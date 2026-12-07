import { Component } from "react";
import { Button, Form, FormControl, FormGroup, FormLabel, Row } from "react-bootstrap";

class ModalForm extends Component{
    render(){
        const {form, takeFormValue, onSubmitEdit} = this.props
        return <Form>
         <Row className='mb-3'>
              <FormGroup>
                  <FormLabel>
                      title
                  </FormLabel>
                  <FormControl onChange={(e)=>takeFormValue(e)} name="title" value={form.title}></FormControl>
              </FormGroup>
               <FormGroup>
                  <FormLabel>
                      Description
                  </FormLabel>
                  <FormControl onChange={(e)=>takeFormValue(e)} name="description" value={form.description}></FormControl>
              </FormGroup>
               <FormGroup>
                  <FormLabel>
                      cover
                  </FormLabel>
                  <FormControl onChange={(e)=>takeFormValue(e)} name="cover" value={form.cover}></FormControl>
              </FormGroup>
               <FormGroup>
                  <FormLabel>
                      link
                  </FormLabel>
                  <FormControl onChange={(e)=>takeFormValue(e)} name="link" value={form.link}></FormControl>
              </FormGroup>
              <Button onClick={onSubmitEdit}>Modifica</Button>
         </Row>
      </Form>

    }
}
export default ModalForm