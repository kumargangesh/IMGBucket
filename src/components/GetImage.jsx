import React from 'react';
import axios from "axios";
import { useWeb3Context } from "../context/UseWeb3Context";
import "./ImageUploadDesign.css";
import { useState } from 'react';
import { useEffect } from 'react';
import Loader from './Loader';

export default function GetImage() {

  const [currentPage, setCurrentPage] = useState(1);
  const [imaegPerPage, setImagePerPage] = useState(2);
  const [images, setImages] = useState([]);
  // const [] = useState(false);

  const { web3State } = useWeb3Context();
  const { contractInstance, selectedAccount } = web3State;

  useEffect(() => {
    const getImageHashes = async () => {
      const ipfsHashes = await contractInstance.viewFiles(selectedAccount);
      return ipfsHashes;
    }

    const getImage = async () => {
      const ipfsHashes = await getImageHashes();
      const ipfsHashesArray = Object.values(ipfsHashes);
      console.log('image hash of selected user:', ipfsHashesArray);

      const url = `http://localhost:3000/api/getImage?page=${currentPage}&limit=${imaegPerPage}`;
      const authToken = localStorage.getItem('authToken');
      const config = {
        headers: {
          'x-access-token': authToken
        }
      };

      const res = await axios.post(url, ipfsHashesArray, config);
      // console.log(res);
      const imagesData = res.data.decryptedImageArray;
      setImages(imagesData);
      console.log(imagesData);

    }
    contractInstance && getImage()
  });

  // [contractInstance, currentPage, imaegPerPage, selectedAccount]

  const pagination = (pageNumber) => {
    setCurrentPage(pageNumber);
  }

  return (
    <div className='getImage'>

      {
        images.length > 0 ?
          <div className="images">
            {
              images.length > 0 ? (
                images.map((imageData, index) => (
                  <img key={index} src={`data:image/jpeg;base64,${imageData}`} alt={`Image ${index}`} />
                ))
              ) : (
                <center><h1>No images received</h1></center>
              )
            }
          </div>
          :
            <Loader />
      }

      <div className="buttons d-flex justify-content-between" style={{
        visibility: images.length > 0 ? 'initial' : 'hidden'
      }}>
        <button onClick={() => pagination(currentPage - 1)} disabled={currentPage === 1}>Previous</button>

        <button onClick={() => pagination(currentPage + 1)}>Next</button>
      </div>

    </div>
  )
}
