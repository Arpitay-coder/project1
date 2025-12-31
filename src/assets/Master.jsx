import React from 'react'

function Master() {
    return (
        <div>



            <h1>Registration Form</h1>

            <form>

                <label>Full Name</label>
                <input type="text" placeholder="Enter your name" />


                <label>Email</label>
                <input type="email" placeholder="Enter your email" />


                <label>Password</label>
                <input type="password" placeholder="Enter password" />



                { }
                <div>
                    <input type="checkbox" />
                    <span> I agree to the terms & conditions</span>
                </div>

               
                <button type="submit">Register</button>
            </form>
        </div>
    );
}

export default Master;



