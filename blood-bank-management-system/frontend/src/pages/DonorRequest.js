import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import bannerImage from "../assets/image/banner.jpg"
import axios from 'axios';

const DonorRequest=()=>{
    const [name,setName] = useState("");
    const [email,setEmail] = useState("");
    const [mobile,setMobile] = useState("");
    const [bgroup,setBgroup] = useState("");
    const [remarks,setRemarks] = useState("");
    const [isError,setIsError] = useState("");
    const [iSuccess,setIsSuccess] = useState("");
    const submitForm=()=>{
        setIsError("");
        setIsSuccess("");
        if(name === '' || email === '' || mobile === '' || bgroup==='' || remarks === '') {
            setIsError("Please fill all required fields");
        } else {
             const payload = {            
                name: name,
                email:email,
                mobile: mobile,
                bloodGroup: bgroup,
                remarks: remarks
             }
             axios.post(`${process.env.REACT_APP_BASE_URL}donor`,payload).then(()=>{
                setName("");
                setEmail("");
                setRemarks("");
                setMobile("");
                setBgroup("");
                setIsSuccess("Request Successfully Send");
            })
        }
    }
    return(<>
    <Header />
    <div style={{background:'rgb(244, 244, 244)',paddingTop:'20px',paddingBottom:'20px'}}>
        <div className="container">
            <div className="text-center">
                <h2>Become a Donor</h2>
            </div>
            <div class="card" style={{padding:"20px",margin:'10px'}}>
                <div className="row">
                    <div className="col-sm-6">
                        <img src={bannerImage} style={{width:'100%'}} />
                    </div>
                    <div className="col-sm-6">
                        {isError && <div class="alert alert-danger" role="alert">
                        {isError}
                        </div>}
                        {iSuccess && <div class="alert alert-success" role="alert">
                        {iSuccess}
                        </div>}
                        <div className="form-group">
                            <label for="name">Name:</label>
                            <input type="text" onChange={(e)=>setName(e.target.value)} placeholder="Enter Your Name" className="form-control" />
                        </div>
                        <div className="form-group mt-4">
                            <label for="name">Email:</label>
                            <input type="email" onChange={(e)=>setEmail(e.target.value)} placeholder="Enter Your Email" className="form-control" />
                        </div>
                        <div className="form-group mt-4">
                            <label for="name">Mobile Number:</label>
                            <input type="text" onChange={(e)=>setMobile(e.target.value)} placeholder="Enter Your Mobile Number" className="form-control" />
                        </div>
                        <div className="form-group mt-4">
                            <label for="name">Blood Group:</label>
                            <input type="text" onChange={(e)=>setBgroup(e.target.value)} placeholder="Enter Your Blood Group" className="form-control" />
                        </div>
                        <div className="form-group mt-4">
                            <label for="name">Remarks:</label>
                            <textarea onChange={(e)=>setRemarks(e.target.value)} className="form-control"></textarea>
                        </div>
                        <div className="form-group mt-4">
                            <button onClick={submitForm} className="btn btn-danger">Submit Request</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <Footer />
    </>)
}

export default DonorRequest;