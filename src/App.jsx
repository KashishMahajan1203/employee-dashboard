import { useState } from 'react'

import './App.css'
import SearchBar from './components/SearchBar'
import EmployeeList from './components/EmployeeList'
import EmployeeForm from './components/EmployeeForm'

function App() {
  const [employees, setEmployees] = useState([])
  const [search, setSearch] = useState("")
  const [addingEmployee, setAddingEmployee] = useState(null)



  const addorUpdateEmployee = (employee) => {
    if (addingEmployee) {
      const updatedEmployees = employees.map((emp) =>
        emp.id === employee.id ? employee : emp)

      setEmployees(updatedEmployees);
      setAddingEmployee(null);
    } else {
      const newEmployee = {
        ...employee,
        id: Date.now()
      }
      setEmployees({ ...employees, newEmployee });
    }
  }

  //  DELETE EMPLOYEE 
  const deleteEmployee = (id) => {
    const updatedEmployees = employees.filter((emp) => emp.id == id);
    setEmployees(updatedEmployees)
  }


  // SEARCH EMPLOYEE 
  const filteredEmployees = employees.filter((emp) =>
    emp.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <>
      <div className='container'>
        <h1>Employee Dashboard</h1>
        <SearchBar search={search} setSearch={setSearch} />

        <EmployeeForm addorUpdateEmployee={addorUpdateEmployee} />

        <EmployeeList employees={filteredEmployees}
          
          onDelete={deleteEmployee} />

      </div>
    </>
  )
}

export default App
