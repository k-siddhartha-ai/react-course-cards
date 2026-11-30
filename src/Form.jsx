
import React from "react";
import { useState } from "react";

function Form() {

    const [email, setEmail] = useState("");
    const [password1, setPassword1] = useState("");
    const [password2, setPassword2] = useState("");

    // Compare both passwords
    const passwordsMatch =
        password1 === password2 && password2.length > 0;

    // Handle form submission
    function handleSubmit(e) {
        e.preventDefault();

        if (!passwordsMatch) {
            alert("Passwords do not match!");
            return;
        }

        alert("Registration Successful!");
    }

    return (
        <div className="form-wrapper">

            <form onSubmit={handleSubmit}>

                <h2>Registration Form</h2>

                {/* Email */}
                <div className="mb-3">
                    <label htmlFor="email" className="form-label">
                        Enter Your Email:
                    </label>

                    <input
                        type="email"
                        id="email"
                        className="form-control"
                        placeholder="Enter Your Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                {/* Password */}
                <div className="mb-3">
                    <label htmlFor="password1" className="form-label">
                        Password:
                    </label>

                    <input
                        type="password"
                        id="password1"
                        className="form-control"
                        placeholder="Enter Password"
                        value={password1}
                        onChange={(e) => setPassword1(e.target.value)}
                        required
                    />
                </div>

                {/* Confirm Password */}
                <div className="mb-3">
                    <label htmlFor="password2" className="form-label">
                        Confirm Password:
                    </label>

                    <input
                        type="password"
                        id="password2"
                        className="form-control"
                        placeholder="Confirm Password"
                        value={password2}
                        onChange={(e) => setPassword2(e.target.value)}
                        required
                    />
                </div>

                {/* Password matching message */}
                {password2.length > 0 && (
                    <p style={{
                        color: passwordsMatch ? "green" : "red"
                    }}>
                        {passwordsMatch
                            ? "Passwords match!"
                            : "Passwords do not match!"}
                    </p>
                )}

                {/* Terms and Conditions */}
                <div className="mb-3">
                    <div className="form-check">

                        <input
                            type="checkbox"
                            id="terms"
                            className="form-check-input"
                            required
                        />

                        <label htmlFor="terms" className="form-check-label">
                            I agree to the Terms & Conditions
                        </label>

                    </div>
                </div>

                {/* Submit */}
                <button type="submit" className="btn btn-primary">
                    Submit
                </button>

            </form>

        </div>
    );
}

export default Form;
