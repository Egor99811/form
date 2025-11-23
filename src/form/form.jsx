import './form.css'

export function Form() {
    const onSubmit = (e) => {
        e.preventDefault()

        const username = e.target.username.value
        const email = e.target.email.value
        const password = e.target.password.value
        const age = e.target.age.value
        const city = e.target.city.value
        const color = e.target.color.value

        console.log(username, email, password, age, city, color)
    }
    return (
        <form onSubmit={onSubmit} className='form'>
            <div>
                <h5>Registration form</h5>
                <h5>Fill all fields below</h5>
            </div>
            <div className="form__input-container">
                <label for="username" className='form__label'>Username</label>
                <input type="text" required minLength={3} maxLength={20} placeholder="username" id="username" className='form__input'/>
            </div>
            <div className="form__input-container">
                <label for="email" className='form__label'>Email</label>
                <input type="email" required placeholder="example@mail.com" id="email" className='form__input'/>
            </div>
            <div className="form__input-container">
                <label for="password" className='form__label'>Password</label>
                <input type="password" required minLength={8} placeholder="enter password" id="password" className='form__input'/>
            </div>
            <div className="form__input-container">
                <label for="age" className='form__label'>Age</label>
                <input type="number" required min={1} max={100} placeholder="choose your age" id="age" className='form__input'/>
            </div>
            <div className="form__input-container">
                <label for="city" className='form__label'>City</label>
                <input type="text" required minLength={3} placeholder="choose city" id="city" className='form__input'/>
            </div>
            <div className="form__input-container">
                <label for="color" className='form__label'>Favorite color</label>
                <select id="color" required className='form__select'>
                    <option disabled selected>Choose color</option>
                    <option value="red">Red</option>
                    <option value="green">Green</option>
                    <option value="blue">Blue</option>
                </select>
            </div>
            <button className='primary-button' type="submit">Submit</button>
        </form>
    )
}