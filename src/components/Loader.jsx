import React from 'react';
import "./ImageUploadDesign.css";

export default function Loader() {
    return (
        <div className="loader">
            <center><h1>Loading Images...</h1></center>
            <div className="d-flex justify-content-center">
                <div className="spinner-border" role="status">
                    {/* <span className="sr-only">Loading...</span> */}
                </div>
            </div>
        </div>
    )
}
