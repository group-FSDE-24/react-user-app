function UserItem({ userName, userJob, jobExperiance, active, setUserList, id }) {

    const deleteItemHandle = () => {
        setUserList((arr) => {
            let newUserList = [...arr]
            let elIndex = newUserList.findIndex((item) => item.id === id)
            newUserList.splice(elIndex, 1)
            return newUserList
        })
    }

    return (
        <li style={userItemStyle}>
            <p>
                <span>{userName}</span>
                - <span>{userJob}</span> -
                <span>YEAR OF EXPRERINCE - {jobExperiance}</span> -
                <span>{active ? 'ACTIVE' : 'NOT ACTIVE'}</span>
                <button onClick={deleteItemHandle}>DELETE</button>
            </p>
        </li>
    )
}

export default UserItem

const userItemStyle = {
    padding: '15px',
    display: 'flex',
    gap: '20px',
    borderRadius: '20px',
    backgroundColor: 'blue',
    justifyContent: 'center',
    margin: '0 auto',
    marginTop: '20px',
    width: '50%',
    color: 'white',
    fontWeight: 'bold'
}