import React from "react";
import bannerImage from "../assets/image/banner.jpg"
import { Link } from "react-router-dom";
const Donor=()=>{
    return(
        <div className="row" style={{marginTop:'20px',marginBottom:'20px'}}>
            <div className="col-sm-6">
                <div className="text-center">
                    <h2 style={{color:'red',marginBottom:'20px',marginTop:'20px'}}>Become a Donor</h2>
                </div>
                <div style={{display:'flex',justifyContent:'center'}}>
                    <div style={{width:"80%"}}>
                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem</p>
                    </div>
                </div>
                <div className="text-center">
                    <Link to={'/donor-request'} className="btn btn-danger" style={{marginTop:'100px'}}>Join Us</Link>
                </div>
            </div>
            <div className="col-sm-6">
                <img src={bannerImage} style={{width:'100%'}} />
            </div>
        </div>
    )
}

export default Donor;