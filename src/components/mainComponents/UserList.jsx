import UserItem from "./UserItem"

function UserList({userList, setUserList}) {
    return (
        <ul>
            {userList.map((item) => <UserItem key={item.id} setUserList={setUserList} {...item} />)}
        </ul>
    )
}

export default UserList