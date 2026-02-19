import React from 'react'
import { useParams } from 'react-router-dom'
import { useEffect } from 'react'

function PatientData() {
  const { id } = useParams()
  const [patient, setPatient] = React.useState({})
  const [isLoading, setIsLoading] = React.useState(true)
  const [error, setError] = React.useState(null)

  useEffect(() => {
      const fetchData = async () => {
           try {
              setIsLoading(true)      
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
        const data = await response.json()
        setPatient(data)
      } catch (error) {
        setError(error)
      } finally {
        setIsLoading(false)
      }
      }
      fetchData()
    }, [id])
  return (
    <div style={{ paddingBlock: "1rem",paddingInline:"2rem",display: "flex", flexDirection: "column", gap: "1rem" }}>
      <h2>Patient Data</h2>
      {isLoading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>Error fetching patient data</p>}
      {patient && (
        <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          <h3>{patient.name}</h3>
          <p>Email: {patient.email}</p>
          <p>Phone: {patient.phone}</p>
        </div>
      )}
    </div>
  )
}

export default PatientData