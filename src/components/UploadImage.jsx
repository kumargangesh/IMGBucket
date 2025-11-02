import React from 'react'
import axios from "axios";
import toast from "react-hot-toast";
import { useState } from 'react';
import { useWeb3Context } from "../context/UseWeb3Context";
import { ImageUp } from "lucide-react";
import "./ImageUploadDesign.css";

export default function UploadImage() {

    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);

    const { web3State } = useWeb3Context();
    const { contractInstance, selectedAccount } = web3State;

    const uploadImageHash = async (ipfsHash) => {
        // const tx = await contractInstance.uploadFiles(selectedAccount, ipfsHash);
        await toast.promise(contractInstance.uploadFiles(selectedAccount, ipfsHash), {
            loading: "Transaction loading",
            success: "Transaction Successful",
            error: "Transaction Failed"
        });
        // console.log(tx);
    }

    const handleImageUpload = async () => {
        if (file !== null) {
            try {
                // console.log("before FormData, choosen file: ",file);
                setLoading(true);
                const formData = new FormData();
                formData.append("file", file);
                console.log("\nformData ", formData.get('file'));

                const url = "http://localhost:3000/api/uploadImage";

                const authToken = localStorage.getItem('authToken');

                const config = {
                    headers : {
                        'x-access-token' : authToken
                    }
                };

                const res = await axios.post(url, formData, config);
                console.log("Image Upload Response: ", res.data.ipfsHash);

                await uploadImageHash(res.data.ipfsHash);

                setLoading(false);
            } catch (error) {
                console.log(error);
            }
        }else{
            toast.error("Select an Image...");
        }
    }

    return (
        <div className='uploadImage'>
            <center><h1>Upload Image</h1></center>

            <input type="file" onChange={(e) => setFile(e.target.files[0])} disabled={loading} />

            <button onClick={handleImageUpload} disabled={loading}>
                <ImageUp />
                <br />
                {loading ? "Uploading Image..." : "Upload Image"}
            </button>
        </div>
    )
}
