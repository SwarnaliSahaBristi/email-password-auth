import { createUserWithEmailAndPassword, sendEmailVerification, updateProfile } from "firebase/auth";
import React, { useState } from "react";
import { auth } from "../firebase/firebase.config";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link } from "react-router";

const Register = () => {
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleRegister = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    const terms = e.target.terms.checked;
    const name = e.target.name.value;
    const photo = e.target.photo.value;
    console.log("button clicked", email, password, terms, name, photo);

    // const lengthPattern = /^.{6,}$/;
    // const casePattern = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;
    // const specialPattern = /^(?=.*[!@#$%^&*(),.?":{}|<>]).+$/;
    // if (!lengthPattern.test(password)) {
    //   console.log("password didnt match");
    //   setError("Password must be six character or longer...");
    //   return;
    // }
    // else if(!casePattern.test(password)){
    //     setError("Password must have one uppercase and one lowercase character!!");
    //     return;
    // }
    // else if(!specialPattern.test(password)){
    //     setError("Password must have one special character");
    //     return;
    // }

    const passwordPattern =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>]).{6,}$/;
    if (!passwordPattern.test(password)) {
      setError(
        "Password must be at least 6 character or long,  and include at least one uppercase and one lowercase and one special character."
      );
      return;
    }

    // reset status : success or error
    setError("");
    setSuccess(false);

    if(!terms){
        setError('Please Accept Our Terms and Conditions');
        return;
    }

    createUserWithEmailAndPassword(auth, email, password)
      .then((result) => {
        console.log("after creation of a new user", result.user);
        setSuccess(true);
        e.target.reset();

        // update user profile
        const profile = {
            displayName: name,
            photoURL: photo
        }
        updateProfile(result.user, profile)
        .then()
        .catch()

        // send verification email
        sendEmailVerification(result.user)
        .then(()=>{
            alert('Please login to your email and verify your email address')
        })
      })
      .catch((error) => {
        console.log("error happened", error.message);
        setError(error.message);
      });
  };
  const handleTooglePasswordShow = (e) => {
    e.preventDefault();
    setShowPassword(!showPassword);
  };
  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="text-center lg:text-left">
          <h1 className="text-5xl font-bold">Register now!</h1>
        </div>
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <div className="card-body">
            <form onSubmit={handleRegister}>
              <fieldset className="fieldset">
                {/* user name */}
                <label className="label">Name</label>
                <input
                  type="text"
                  name="name"
                  className="input"
                  placeholder="Your Name"
                />
                {/* user photo url */}
                <label className="label">Photo Url</label>
                <input
                  type="text"
                  name="photo"
                  className="input"
                  placeholder="Photo Url"
                />
                {/* email */}
                <label className="label">Email</label>
                <input
                  type="email"
                  name="email"
                  className="input"
                  placeholder="Email"
                />
                <label className="label">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    className="input"
                    name="password"
                    placeholder="Password"
                  />
                  <button
                    onClick={handleTooglePasswordShow}
                    className="btn btn-xs absolute top-2 right-5"
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye></FaEye>}{" "}
                  </button>
                </div>
                <div>
                  <label className="label">
                    <input
                      type="checkbox"
                      name="terms"
                      defaultChecked
                      className="checkbox"
                    />
                    Accept our terms and conditions
                  </label>
                </div>
                <button className="btn btn-neutral mt-4">Register</button>
              </fieldset>
              {success && (
                <p className="text-green-500">Account created successfully!!</p>
              )}
              {error && <p className="text-red-500">{error}</p>}
            </form>
            <p>Already Have an Account ? <Link className="text-blue-400 underline" to='/login'>Login</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
