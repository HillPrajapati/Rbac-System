// import axios from 'axios'
// import React, { useEffect } from 'react'
// import { useState } from 'react'
// import { useDispatch, useSelector } from 'react-redux'
// import { addRoleFrontend, editRoleFrontend, findByIdRoleFrontend } from '../../Slice/RoleSlice'

// const RoleForm = ({ setAddCompOpen, id }) => {

//   const [name, setName] = useState('')
//   const [allModule, setAllModule] = useState([])
//   const [moduleCheck, setModuleCheck] = useState([])
//   //   // [{modulename :'branch', moduleValue: false } ,
//   //   // {modulename :'role', moduleValue: false } ,
//   //   // {modulename :'school', moduleValue: false } ]


//   const dispatch = useDispatch()
//   const { roles, roleObj } = useSelector((state) => state.Role)

//   useEffect(() => {
//     if (id.length > 0) {
//       dispatch(findByIdRoleFrontend(id))
//     }
//   }, [id])


//   useEffect(() => {

//     if (roleObj) {
//       setName(roleObj.name)

//     }
//   }, [roleObj])


//   const handleCHange = (e) => {

//     setName(e.target.value)
//   }

//   const handleSave = async () => {

//     if (id.length > 0) {
//       await dispatch(editRoleFrontend({ id: id, name: name }))
//     }

//     else {
//       await dispatch(addRoleFrontend(name))
//     }

//     setAddCompOpen(false)

//   }

//   const handleModuleApi = async () => {

//     const r = await axios.post('http://localhost:5000/api/module/getModule')
//     setAllModule(r.data.data)

//     for (let i = 0; i < r.data.data.length; i++) {    //[] 

//       const data = { 'modulename': r.data.data[i].name, 'moduleValue': false }
//       setModuleCheck((p) => ([...p, data]))    // setModulecheck([...[], {'branch': false }])
//     }

//   }

//   useEffect(() => {

//     handleModuleApi()
//   }, [])

//   const handleCheck = (e, name) => {

//     const u = moduleCheck
//     for (let i = 0; i < u.length; i++) {

//       if (u[i].modulename == name) {

//         u[i].moduleValue = e.target.checked
//       }
//     }

//     setModuleCheck(u)
//   }

//   const checkValueFunc = (name) => {

//     for (let i = 0; i < moduleCheck.length; i++) {

//       if (moduleCheck[i].modulename == name) {

//         return moduleCheck[i].moduleValue
//       }
//     }
//   }

//   return (
//     <div>

//       <button onClick={() => setAddCompOpen(false)}> X</button>

//       <input type='text' placeholder='ROle Name' value={name} onChange={(e) => handleCHange(e)} />


//       <label>
//         {allModule.map((m) => (

//           <>
//             <div style={{ display: 'flex' }}>

//               <input type='checkbox' checked={checkValueFunc(m.name)} onChange={(e) => handleCheck(e, m.name)} />
//               <p>  {m.name} </p>

//             </div>

//             {m.permission.map((p) => (

//               <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>

//                 <input type='checkbox' onChange={(e) => e.target.checked} />
//                 <p>  {p.name} </p>

//               </div>
//             ))}
//           </>
//         ))}

//       </label>
//       <button onClick={handleSave}> {id.length > 0 ? 'Edit' : 'Save'} </button>
//     </div>
//   )
// }

// export default RoleForm



//steps
// 1. pela UI banavo (ek input role na name mate and niche permission mate checkbox (but ema main checkbox permisson na name agad and pachi eni anadar b checkbox aavse create,read,update etc mate))

// 2. name and permission mate ek state banavo 

// roleFormObj = intially will be {}
// {name:"ADMIN",permission:[
// {name:"school",value:false,permission:[{name:"create",value:false},{name:"read",value:true},{name:"update",value:true}]}}
// {name:"branch",value:false,permission:[{name:"create",value:true},{name:"report_downoad",value:true},{name:"update",value:true}]}}
//]

// 3. fetch an api in useeffect for module list and pachi push karavoo roleFormObj state ma  with bdhij value false sathe  example// module list = [{name:"school",permission:[{name:"create"},{name:"read"}]}] ,bharavso etle step 1 rerender thase and UI ma bdhu aapo aap bharai jase
// 4. onChange karo tyare logic banavo

import axios from 'axios'
import React, { useEffect, useState } from 'react'

const RoleForm = () => {

  const [roleFormObj, setRoleFormObj] = useState(
{}
    // {
    //   "name": "",
    //   "permission": [
    //     {
    //       "name": "branch",
    //       "value": false,
    //       "permission": [
    //         {
    //           "name": "create",
    //           "value": false
    //         },
    //         {
    //           "name": "",
    //           "value": true
    //         },
    //         {
    //           "name": "",
    //           "value": true
    //         }
    //       ]
    //     },
    //     {
    //       "name": "school",
    //       "value": true,
    //       "permission": [
    //         {
    //           "name": "create",
    //           "value": true
    //         },
    //         {
    //           "name": "report_download",
    //           "value": true
    //         },
    //         {
    //           "name": "update",
    //           "value": true
    //         }
    //       ]
    //     }
    //   ]
    // }

  )
  const [moduleData, setModuleData] = useState([])

  const handleSave = () => {
       
        console.log('Saved>>>>>>>>>>',roleFormObj)
  }
  const handleModuleApi = async () => {

    const r = await axios.post('http://localhost:5000/api/module/getModule')
    console.log(r.data.data)
    setModuleData(r.data.data)

    //[
    //     {
    //         "name": "branch",
    //         "permission": [
    //             {
    //                 "name": "create"
    //             },
    //             {
    //                 "name": "read"
    //             }
    //         ],
    //         "__v": 0
    //     },
    //  
    // ]
    const u = []

    for (let i = 0; i < r.data.data.length; i++) {

      const obj = { "name": r.data.data[i].name, value: false, permission: [] }

      for (let j = 0; j < r.data.data[i]?.permission?.length; j++) {

        const permissionObj = { "name": r.data.data[i].permission[j].name, value: false }
        obj.permission.push(permissionObj)
      }

      u.push(obj)
    }
    setRoleFormObj((p) => ({ ...p, permission: u }))

  }

  useEffect(() => {

    handleModuleApi()

  }, [])

  // const handleChange = (e) => {

  //   setRoleFormObj((p) => ({...p, }))
  // }

  const handleCheckFunc = (m) => {

    let checkedValue = false

    for (let i = 0; i < roleFormObj?.permission?.length; i++) {   //f t

      if (roleFormObj.permission[i].name == m.name) {
        checkedValue = roleFormObj.permission[i].value
      }

    }
    return checkedValue  //t
  }

  const handleModuleNameCheckBox = (e, m) => {

    const u = []
    //m nd roleform na
    for (let i = 0; i < roleFormObj.permission.length; i++) {

      if (m.name == roleFormObj.permission[i].name) {
        u.push({ ...roleFormObj.permission[i], value: e.target.checked })
      }

      else {
        u.push(roleFormObj.permission[i])
      }
    }

    setRoleFormObj((p) => ({ ...p, permission: u }))
  }

  const handleNestedCheckFunc = (p, m) => {

   let nestedCheckedValue = false

    for (let i = 0; i < roleFormObj.permission.length; i++) {

      if (roleFormObj.permission[i].name == m.name) {

        for (let j = 0; j < roleFormObj.permission[i].permission.length; j++) {

          if (p.name == roleFormObj.permission[i].permission[j].name) {

            nestedCheckedValue = roleFormObj.permission[i].permission[j].value
          }
        }

      }

    }

    return nestedCheckedValue
  }

  const handleNestedModulePermission = (e, p, m) => {

    let u = {...roleFormObj}
    for (let i = 0; i < u.permission.length; i++) {

      if (u.permission[i].name == m.name) {

        for (let j = 0; j < u.permission[i].permission.length; j++) {

          if (p.name == u.permission[i].permission[j].name) {

            u.permission[i].permission[j].value = e.target.checked
          }
        }
      }

    }

    setRoleFormObj( u )
  }

  const handleCheckBox = (text) => {

    if (text == 'A') {
      return 'text'
    }

    return 'checkbox'
  }

  return (
    <div>
      <h1> Role Form </h1>

      <input type={handleCheckBox('A')} placeholder='RoleName' onChange={(e) => handleChange(e)} />

      <br /><br />

      {moduleData.map((m) => (
        <>
          <label>
            <input type={handleCheckBox('b')} checked={handleCheckFunc(m)} onChange={(e) => handleModuleNameCheckBox(e, m)} />

            {m.name}
          </label>

          {m.permission.map((p) => (
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <label>
                <input type={handleCheckBox('b')} checked={handleNestedCheckFunc(p,m)} onChange={(e) => handleNestedModulePermission(e, p, m)} />

                {p.name}
              </label>
            </div>
          ))}
        </>
      ))}


      <br /><br />

      <button onClick={handleSave}> Save </button>
    </div>
  )
}

export default RoleForm
