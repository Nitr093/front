'use client';
import { useState } from 'react';

export default function ContactForm({ postUrl }) {

    const initialForm = {
        nombre: '',
        email: '',
        telefono: '',
        mensaje: ''
    }

    const [sending, setSending] = useState(false);
    const [msg, setMsg] = useState('');
    const [formData, setFormData] = useState(initialForm);

    const handleChange = e => {
        const { name, value } = e.target;
        setFormData(oldData => ({
            ...oldData,
            [name]: value //forma dinamica
        }));
    }

    const handleSubmit = async e => {
        e.preventDefault();
        setMsg('');
        setSending(true)


        const rawResponse = await fetch(postUrl, {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });

        const response = await rawResponse.json();
        console.log(response)
        setSending(false);
        setMsg(response.message);
        if (response.error === false) {
            setFormData(initialForm)
        }
    }


    return (
        <>
            <form action="/contacto" method="post" className="formulario" onSubmit={handleSubmit}>
                <p>
                    <label htmlFor="nombre">Nombre</label>
                    <input type="text" className="form-control" id="formGroupExampleInput" name='nombre'
                        placeholder="Aquí escriba su nombre" value={formData.nombre} onChange={handleChange} />
                </p>
                <p>
                    <label htmlFor="email">Mail</label>
                    <input type="text" className="form-control" id="formGroupExampleInput"
                        placeholder="Con este mail nos contactaremos" name='email'
                        value={formData.email} onChange={handleChange} />
                </p>
                <p>
                    <label htmlFor="telefono">Teléfono</label>
                    <input type="text" className="form-control" id="formGroupExampleInput"
                        placeholder="Con este telefono nos pondremos en contacto" name='telefono'
                        value={formData.telefono} onChange={handleChange} />
                </p>
                <div className="divTextarea">
                    <label htmlFor="text">Mensaje</label>
                    <textarea className="form-control" placeholder="Escriba su mensaje" name='mensaje'
                        id="floatingTextarea2" value={formData.mensaje} onChange={handleChange}></textarea>
                </div>
                <p>
                    <input className="btn btn-primary mt-3" type="submit" value="Enviar" />
                </p>
            </form>
            {sending ? <p className="text-danger">Enviando... <i className="fa-solid fa-spinner fa-spin-pulse fa-spin-reverse"></i></p> : null}
            {msg ? <p className="text-success">{msg} <i className="fa-solid fa-check"></i></p> : null}

        </>
    )
};