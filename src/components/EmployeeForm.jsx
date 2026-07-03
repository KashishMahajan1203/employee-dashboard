import React, { useState } from 'react'

const EmployeeForm = (addorUpdateEmployee) => {
    const [employee, setEmployee] = useState({
        name: '',
        email: '',
        phone: '',
    })

    const handleChange = (e) => {
        setEmployee({
            ...employee,
            [e.target.name]: e.target.value
        })
    }
    const handleSubmit = (e) => {
        e.preventDefault();

        if (
            employee.name.trim() === "" ||
            employee.email.trim() === "" ||
            employee.phone.trim() === ""
        ) {
            alert("Please fill all fields")
            return
        }

        addorUpdateEmployee(employee);

        setEmployee({
            name: "",
            email: "",
            phone: ""
        })
    }

    return (
        <div>
            <form className='employee-form' onSubmit={handleSubmit}>
                <input type="text" name="name" placeholder="Enter Name" value={employee.name} onChange={handleChange} />
                <input type="email" name="email" placeholder="Enter Email" value={employee.email} onChange={handleChange} />
                <input type="text" name="phone" placeholder="Enter Phone" value={employee.phone} onChange={handleChange} />
                <button type='submit'>
                    {addorUpdateEmployee ? "UpdateEmployee" : "Add Employee"}
                </button>


            </form>
        </div>
    )
}

export default EmployeeForm
