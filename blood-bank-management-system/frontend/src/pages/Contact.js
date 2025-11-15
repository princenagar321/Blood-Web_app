import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import axios from "axios";

const Contact=()=>{
    const [name,setName] = useState("");
    const [email,setEmail] = useState("");
    const [mobile,setMobile] = useState("");
    const [message,setMessage] = useState("");
    const [isError,setIsError] = useState("");
    const [isSuccess,setIsSuccess] = useState("");

    const submit=()=>{
        setIsError("");
        setIsSuccess("");
        const payload = {
            "name":name,
            "email":email,
            "mobile":mobile,
            "message":message
        }
        if(name==="" || email==="" || mobile==="" || message==="") {
            setIsError("Please fill all fields")
        } else {
            axios.post(`${process.env.REACT_APP_BASE_URL}contact`,payload).then(()=>{
                setName("");
                setEmail("");
                setMessage("");
                setMobile("");
                setIsSuccess("Contact Query Successfully Send");
            })
        }
    }
    return(
        <>
        <Header />
        <div className="container">
            <div className="text-center mt-4"><h2>Connect With US</h2></div>
            
            <div className="row contect-container">
                <div className="col-sm-6">
                    {/*<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3667.7551237024727!2d75.76252727509677!3d23.17913587906425!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396375255b13bac9%3A0xb240786696dde6ed!2sMy%20Project%20HD!5e0!3m2!1sen!2sin!4v1728801587453!5m2!1sen!2sin" width="600" height="450" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe> */}
                    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3500.0713907362324!2d77.21156137578635!3d28.687510975634808!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd03511f3c2b%3A0x44049659f5999b62!2sFaculty%20of%20Technology!5e0!3m2!1sen!2sin!4v1763198019583!5m2!1sen!2sin" width="600" height="450" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
                </div>
                <div className="col-sm-6">
                       {isError && <div class="alert alert-danger" role="alert">
                        {isError}
                        </div>}
                        {isSuccess && <div class="alert alert-success" role="alert">
                        {isSuccess}
                        </div>}
                    <div className="form-group mt-4">
                        <label for="name">Name:</label>
                        <input value={name} type="text" onChange={(e)=>setName(e.target.value)} className="form-control" />
                    </div>
                    <div className="form-group mt-4">
                        <label for="name">Email:</label>
                        <input value={email} type="email" onChange={(e)=>setEmail(e.target.value)} className="form-control" />
                    </div>
                    <div className="form-group  mt-4">
                        <label for="name">Mobile Number:</label>
                        <input value={mobile} type="text" onChange={(e)=>setMobile(e.target.value)} className="form-control" />
                    </div>
                    <div className="form-group  mt-4 mb-4">
                        <label for="name">Message:</label>
                        <textarea value={message} className="form-control" onChange={(e)=>setMessage(e.target.value)}>{message}</textarea>
                    </div>
                    <div className="form-group mt-4">
                        <button className="btn btn-danger" onClick={submit}>Submit</button>
                    </div>
                </div>
            </div>
            </div>
            <div style={{background:'red',marginTop:'20px',marginBottom:'20px'}}>
                <div className="container">
                    <div className="row" >
                        <div className="col-sm-12">
                            <p className="mt-4 white-color"><b>Address : </b> Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
                            <p className="white-color"><b>Phone : </b> 1234567890</p>
                            <p className="white-color"><b>Email : </b>email@company.com</p>
                        </div>
                    </div>
                </div>
            </div>
        <Footer />
        </>
    );
}

export default Contact;
