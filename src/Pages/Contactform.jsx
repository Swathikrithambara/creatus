import React, { useState } from 'react'
import { FaUser } from 'react-icons/fa6'

const emailRegex =
  /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/

const passwordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/

const nameRegex =
  /^[a-zA-ZÀ-ÿ' -]{2,50}$/

export default function Contactform() {

  const [formdata, setFormdata] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    textarea: "",
    file: null
  })

  const [error, setError] = useState({})

  const onchangehandler = (e) => {
    const { name, value } = e.target

    setFormdata((prev) => ({
      ...prev,
      [name]: value
    }))
  }

  const onfilechange = (e) => {
    setFormdata((prev) => ({
      ...prev,
      file: e.target.files[0]
    }))
  }

  const validation = () => {

    const newerror = {}

    if (!nameRegex.test(formdata.name.trim())) {
      newerror.name = "Invalid name"
    }

    if (!emailRegex.test(formdata.email.trim())) {
      newerror.email = "Invalid email id"
    }

    if (!passwordRegex.test(formdata.password)) {
      newerror.password =
        "Password should contain letters, numbers and special characters"
    }

    if (!formdata.phone.trim()) {
      newerror.phone = "Invalid number"
    }

    return newerror
  }

  const onsubmit = (e) => {

    e.preventDefault()

    const final = validation()

    setError(final)

    if (Object.keys(final).length === 0) {

      alert("Form successfully submitted")

    }
  }

  return (

    <div className="w-full flex justify-center items-center px-4 sm:px-6 lg:px-8 py-8 sm:py-12">

      <form
        onSubmit={onsubmit}
        className="
          formdesign
          w-full
         
          px-4
          sm:px-6
          lg:px-8
          py-6
          sm:py-8
        "
      >

        {/* ICON */}

        <div className="w-full flex justify-center mb-6">
          <FaUser size={20} />
        </div>


        {/* NAME */}

        <div className="input-div w-full border border-[#003973] mt-3 px-3 sm:px-4 py-3 sm:py-4">

          <input
            type="text"
            name="name"
            placeholder="Enter name.."
            
            className="w-full"
            onChange={onchangehandler}
            value={formdata.name}
            required
          />

          {error.name && (
            <p className="text-red-800 text-xs sm:text-sm mt-2">
              {error.name}
            </p>
          )}

        </div>


        {/* EMAIL */}

        <div className="input-div w-full border border-[#003973] mt-3 px-3 sm:px-4 py-3 sm:py-4">

          <input
            type="email"
            name="email"
            placeholder="Enter email.."
            className="w-full"
            onChange={onchangehandler}
            value={formdata.email}
            required
          />

          {error.email && (
            <p className="text-red-800 text-xs sm:text-sm mt-2">
              {error.email}
            </p>
          )}

        </div>


        {/* PASSWORD */}

        <div className="input-div w-full border border-[#003973] mt-3 px-3 sm:px-4 py-3 sm:py-4">

          <input
            type="password"
            name="password"
            placeholder="Enter password.."
            className="w-full"
            onChange={onchangehandler}
            value={formdata.password}
            required
          />

          {error.password && (
            <p className="text-red-800 text-xs sm:text-sm mt-2">
              {error.password}
            </p>
          )}

        </div>


        {/* PHONE */}

        <div className="input-div w-full border border-[#003973] mt-3 px-3 sm:px-4 py-3 sm:py-4">

          <input
            type="text"
            name="phone"
            placeholder="Enter phone number.."
            className="w-full"
            onChange={onchangehandler}
            value={formdata.phone}
            required
          />

          {error.phone && (
            <p className="text-red-800 text-xs sm:text-sm mt-2">
              {error.phone}
            </p>
          )}

        </div>


        {/* TEXTAREA */}

        <div className="input-div w-full border border-[#003973] mt-3 px-3 sm:px-4 py-3 sm:py-4">

          <textarea
            name="textarea"
            placeholder="Suggestions...."
            className="w-full min-h-[100px] resize-none"
            onChange={onchangehandler}
            value={formdata.textarea}
          />

        </div>


        {/* FILE + SUBMIT */}

        <div className="
          flex
          flex-col
          sm:flex-row
          gap-3
          
          w-full
          items-stretch
          sm:items-center
          mt-3
        ">

          {/* FILE */}

          <div className="
            w-full
            sm:flex-1
            border
            border-[#003973]
            bg-transparent
            px-3
            py-3
            rounded
            overflow-hidden
          ">

            <input
              type="file"
              name="file"
              onChange={onfilechange}
              className="
                w-full
                
                max-w-full
                text-sm
                cursor-pointer
              "
            />

          </div>


          {/* SUBMIT */}

          <div className="
            w-full
            sm:w-auto
            flex
            items-center
          ">

            <button
              type="submit"
              className="
                w-full
                sm:w-auto
                px-6
                py-3
                rounded
                border
                border-[#003973]
                bg-transparent
                
                hover:text-black
                transition-all
                duration-300
                whitespace-nowrap
              "
            >
              Submit
            </button>

          </div>

        </div>

      </form>

    </div>
  )
}