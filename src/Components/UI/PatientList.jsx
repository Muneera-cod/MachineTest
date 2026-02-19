import React from 'react'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
function PatientList() {

    const [patients, setPatients] = React.useState([])
    const [searchTerm, setSearchTerm] = React.useState("")
   const [isLoading, setIsLoading] = React.useState(true)
   const [error, setError] = React.useState(null)

   const navigate = useNavigate()

    useEffect(() => {
    const fetchData = async () => {
         try {
            setIsLoading(true)      
      const response = await fetch('https://jsonplaceholder.typicode.com/users')
      const data = await response.json()
      setPatients(data)
    } catch (error) {
      setError(error)
    } finally {
      setIsLoading(false)
    }
    }
    fetchData()
  }, [])

  const searchFunction = (e) => {
    const query = e.target.value.toLowerCase();
   
    if (query.trim() === "") {
      setSearchTerm(patients);
    } else {
       const filteredPatients = patients.filter(patient =>
      patient.name.toLowerCase().includes(query)
    );
      setSearchTerm(filteredPatients);
    } 
    console.log(patients);
    console.log(query);
  }


  return (
    <div className='outer-box'  style={{ paddingBlock: "1rem",paddingInline:"2rem",display: "flex", flexDirection: "column", gap: "1rem" }}>
      <h2 className="read-the-docs">Patient List</h2>
      
        
        <div className='header'>
          <div className='searchbox'>
                <input type="text" placeholder="Search patients..." onChange={searchFunction} />
                <button onClick={searchFunction}>Search</button>
              </div>
              <button className='button' onClick={() => navigate('/addPatient')}>Add Patient</button>
        </div>
                
     
        {isLoading && <p>Loading...</p>}
        <ul className="read-the-docs">
          {searchTerm.length !== 0 ? searchTerm.map(patient => (
            <li style={{ display: "flex", alignItems: "center", justifyContent: "space-between"}} key={patient.id}>{patient.name} <p style={{cursor: "pointer", color: "blue",paddingInline: "0.5rem"}} onClick={() => navigate(`/patientsData/${patient.id}`)}>View</p></li>
          )) : patients.map(patient => (
            <li style={{ display: "flex", alignItems: "center", justifyContent: "space-between"}} key={patient.id}>{patient.name} <p style={{cursor: "pointer", color: "blue",paddingInline: "0.5rem"}} onClick={() => navigate(`/patientsData/${patient.id}`)}>View</p></li>
          ))}
        </ul>
    </div>
  )
}

export default PatientList