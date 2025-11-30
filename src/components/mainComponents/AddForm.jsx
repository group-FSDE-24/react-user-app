function AddForm({setUserList, userList}) {

    const formHandle = (ev) => {
        ev.preventDefault()
        let formData = Object.fromEntries([...new FormData(ev.target)])
        formData.active = formData.active === 'yes' ? true : false
        formData.jobExperiance = parseInt(formData.jobExperiance)

        console.log(formData)
        let newArr = [...userList]
        let useriId = newArr.at(-1).id
        useriId++
        formData.id = useriId
        console.log(formData)
        newArr.push(formData)
        setUserList(newArr)
    }

    return (
        <form onSubmit={formHandle}>
            <h1>ADD FORM</h1>
            <input type="text" name="userName" placeholder="User Name"/>
            <input type="text" name="userJob" placeholder="User Job"/>
            <label>
            Job Experiance
            <select name="jobExperiance">
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
                <option value="6">6</option>
                <option value="7">7</option>
                <option value="8">8</option>
                <option value="9">9</option>
                <option value="10">10</option>
            </select>
            </label>
          
            <label>
                ACTIVE - YES
                <input type="radio" value="yes" name="active" />
            </label>
            <label>
                ACTIVE - NONE
                <input type="radio" value="no" name="active" />
            </label>
            <button>ADD</button>
        </form>
    )
}

export default AddForm