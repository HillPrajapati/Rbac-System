import React from 'react'
import Form from './Form'
import { useState } from 'react'

const FormList = () => {

    const [addCompOpen, setAddCompOpen] = useState(false)


    const handleAdd = () => {

        setAddCompOpen(true)

    }
    return (
        <div>

            {!addCompOpen ?
                <div>

                    <div style={{ display: 'flex', justifyContent: 'space-evenly', alignItems: 'center' }}>
                        <div>
                            <h3> Profile Lists </h3>
                        </div>

                        <div>
                            <input type='text' placeholder='Search By Name' />

                            <button onClick={handleAdd}> Add </button>
                        </div>
                    </div>

                    <table style={{ border: '1 px' }}>
                        <tr>
                            <th> Name</th>
                            <th> CreatedAt</th>
                            <th> UpdatedAt</th>
                            <th> isActive</th>
                            <th> isDelete</th>
                        </tr>

                        <tr>
                            <td> cds</td>
                            <td> cds</td>
                            <td> cds</td>
                            <td> cds</td>
                            <td> cds</td>

                        </tr>
                    </table>

                    <div style={{ display: 'flex', justifyContent: 'space-evenly', alignItems: 'center' }}>

                        <div>
                            <h4> Rows Per Limit:</h4>
                        </div>

                        <div>
                            <select>
                                <option> Select Page </option>
                                <option> 1</option>
                                <option> 2</option>
                            </select>
                        </div>
                    </div>

                    <div style={{ display: 'flex' }}>
                        <h4> Total Page :</h4>
                    </div>

                </div> : <Form setAddCompOpen={setAddCompOpen}/>}

        </div>
    )
}

export default FormList
