import React from 'react'
import { ToastContainer, toast } from 'react-toastify';

function PatientForm() {
    const handleSubmit = (e) => {
        e.preventDefault()
        const formData = new FormData(e.target)
        const data = Object.fromEntries(formData.entries())
        console.log(data)
        toast.success("Patient added successfully!")
    }
  return (
    <div style={{ paddingBlock: "1rem", paddingInline: "2rem", gap: "1rem" ,display: "flex", flexDirection: "column"}}>
        <h2>Patient Form</h2>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem", paddingBlock: "1.5rem", paddingInline: "2rem", border: "1px solid #ccc", borderRadius: "4px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                <label htmlFor="name">Name:</label>
                <input  type="text" id="name" name="name" required  style={{ borderRadius: "1px",height:"1.5rem" }}/>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                <label htmlFor="email">Email:</label>
                <input type="email" id="email" name="email" required style={{ borderRadius: "1.5px" }} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                <label htmlFor="phone">Phone:</label>
                <input type="tel" id="phone" name="phone" required style={{ borderRadius: "1px" ,height:"1.5rem"}} />
            </div>
            <button type="submit" className='button'>Submit</button>
            <ToastContainer />
        </form>
    </div>
  )
}

export default PatientForm