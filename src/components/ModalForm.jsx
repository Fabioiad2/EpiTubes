import { Component } from "react";
import { Button, Form, FormControl, FormGroup, FormLabel, Modal, Row } from "react-bootstrap";

class ModalForm extends Component{
    render(){
        const {form, takeFormValue, onSubmitEdit, show, onClose} = this.props
        return (
            <Modal show={show} onHide={onClose} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Modifica video</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form onSubmit={(e) => onSubmitEdit(e)}>
                        <Row className='mb-3'>
                            <FormGroup>
                                <FormLabel>title</FormLabel>
                                <FormControl onChange={(e)=>takeFormValue(e)} name="title" value={form.title}></FormControl>
                            </FormGroup>
                            <FormGroup>
                                <FormLabel>Description</FormLabel>
                                <FormControl onChange={(e)=>takeFormValue(e)} name="description" value={form.description}></FormControl>
                            </FormGroup>
                            <FormGroup>
                                <FormLabel>cover</FormLabel>
                                <FormControl onChange={(e)=>takeFormValue(e)} name="cover" value={form.cover}></FormControl>
                            </FormGroup>
                            <FormGroup>
                                <FormLabel>link</FormLabel>
                                <FormControl onChange={(e)=>takeFormValue(e)} name="link" value={form.link}></FormControl>
                            </FormGroup>
                        </Row>
                        <Button variant="primary" type="submit">Modifica</Button>
                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={onClose}>Chiudi</Button>
                </Modal.Footer>
            </Modal>
        )
    }
}
export default ModalForm