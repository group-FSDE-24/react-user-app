import { useState } from "react"
import arr from "../data"
import AddForm from "./mainComponents/AddForm"
import UserList from "./mainComponents/UserList"

function Main() {
    const [userList, setUserList] = useState(arr)

    return (
        <main>
            <h1>MAIN</h1>
            <AddForm setUserList={setUserList} userList={userList}/>
            <UserList setUserList={setUserList} userList={userList} />
        </main>
    )
}

export default Main