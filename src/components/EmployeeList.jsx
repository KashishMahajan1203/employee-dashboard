import React from 'react'

const EmployeeList = ({ employees, onEdit, onDelete }) => {
    return (
        <div className='employee-list'>
            {employees.length === 0 ? (
                <p>No Employee found</p>
            ) : (
                employees.map((employee) => (
                    <div key={employee.id} className='employee-card'>
                        <h3> {employee.name} </h3>
                        <p>
                            <strong>Email</strong> {employee.email}
                        </p>
                        <p>
                            <strong>Phone</strong> {employee.phone}
                        </p>

                        <div className='button-group'>
                            <button onClick={onEdit(employee)}> Edit</button>
                            <button onClick={onDelete(employee)}> Delete</button>

                        </div>
                    </div>
                ))
            )}
        </div>
    )
}

export default EmployeeList;
