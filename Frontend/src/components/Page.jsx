import React, { useState } from "react";
import Branch from "./Branch";
import School from "./SchoolFolder/School";
import RoleForm from "./Role/RoleForm";
import Form from "./ProfileForm/Form";
import RoleList from "./Role/RoleList";
import DepartmentList from "./Department/DepartmentList";
import FormList from "./ProfileForm/FormList";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
// import ModuleList from "./Module/ModuleList";
import ModuleForm from "./Module/ModuleForm";
import ModuleList from "./Module/ModuleList";
import { useDispatch } from "react-redux";
import { logout } from "../Slice/LoginSlice";


const Page = () => {

    const allSidebar = [{ name: 'School', icon: 0, id: 1 },
    { name: 'Branch', icon: 1, id: 2 },
    { name: 'Roles', icon: 2, id: 3 },
    { name: 'UserProfile', icon: 3, id: 4 },
    { name: 'Department', icon: 4, id: 5 },
    { name: 'Module', icon: 5, id: 6 },
    ]

    const dispatch = useDispatch()
    const navigate = useNavigate();


    const limitNumb = [1, 2, 3, 5]


    const [selectedSidebar, setSelectedSidebar] = useState(1)

    const handleClickSidebar = (a) => {
        setSelectedSidebar(a.id)

    }

    const handleLogOut = () => {

        localStorage.clear('Token')

        dispatch(logout())

        navigate('/login')
    }


    return (
        <div>
            {/* Navbar */}
            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "10px 20px",
                }}
            >
                <h3>Support System</h3>
                <button onClick={handleLogOut}>LogOut</button>
            </div>

            {/* Sidebar + Divider + Main Content */}
            <div
                style={{
                    display: "flex",
                    height: "90vh", // Full remaining height
                }}
            >
                {/* Sidebar */}
                <div
                    style={{
                        width: "10%",
                        padding: "20px",
                    }}
                >

                    {allSidebar.map((a) => (
                        <div style={{ justifyContent: 'space-between', display: 'flex', background: `${selectedSidebar === a.id ? 'green' : 'grey'}` }} onClick={() => handleClickSidebar(a)
                        }>

                            <h3>{a.icon} </h3>
                            <h4> {a.name}</h4>

                        </div>
                    ))}
                </div>

                {/* Divider */}
                <div
                    style={{
                        width: "1px",
                        backgroundColor: "black",
                    }}
                />

                {/* Main Content */}
                {selectedSidebar === 1 && <School limitNumb={limitNumb} />}

                {selectedSidebar === 2 && <Branch limitNumb={limitNumb} />}

                {selectedSidebar === 3 && <RoleList limitNumb={limitNumb} />}

                {selectedSidebar === 4 && <FormList limitNumb={limitNumb} />}

                {selectedSidebar === 5 && <DepartmentList limitNumb={limitNumb} />}

                {selectedSidebar === 6 && <ModuleList />}


            </div>
        </div>
    );
};

export default Page;