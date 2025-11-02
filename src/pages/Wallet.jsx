import React, { useEffect } from 'react'
import { useWeb3Context } from '../context/UseWeb3Context'
import { ConnectWallet } from '../utils/ConnectWallet';
import { useNavigate } from 'react-router-dom';
import "./WalletDesign.css";

export default function Wallet() {

    const navigate = useNavigate();

    const { updateWeb3State, web3State } = useWeb3Context();
    const { selectedAccount } = web3State;
    console.log(selectedAccount);

    useEffect(() => {
        if(selectedAccount){
            navigate("/home");
        }
    }, [selectedAccount, navigate]);

    const handleWalletConnection = async () => {
        const { contractInstance, selectedAccount } = await ConnectWallet();
        updateWeb3State({ contractInstance, selectedAccount });
    }

    return (
        <div className='wallet'>
            <center><h1>IMGBucket</h1></center>
            <center><p>Store your image on Database using Encryptped form and IPFS Technology</p></center>
            <button onClick={handleWalletConnection}>Connect Wallet</button>
        </div>
    )
}
