import {ethers} from "ethers";
import ContractABI from "../constants/ContractABI.json";
import toast from "react-hot-toast";
import axios from "axios";

export const ConnectWallet = async () => {
    try {
        if (!window.ethereum) {
            throw new Error("\nMetmask is not installed");
        }

        const accounts = await window.ethereum.request({
            method: 'eth_requestAccounts'
        });  

        // requesting to get the connected account of metamask of your system

        const selectedAccount = accounts[0];
        console.log(selectedAccount);

        const provider = new ethers.BrowserProvider(window.ethereum);
        const signer = await provider.getSigner();

        const message = "welcome to IMGBucket";
        const signature = await signer.signMessage(message);
        console.log("signature: ",signature);

        const dataSignature = {signature};

        const url = `http://localhost:3000/api/authentication?address=${selectedAccount}`;

        const res = await axios.post(url, dataSignature);
        console.log('authToken: ',res.data.authToken);

        localStorage.setItem('authToken', res.data.authToken);

        const contractAddress = "0x7Da3a032A4d3c512788C89876A743e4Be7a6e78A";
        const contractInstance = new ethers.Contract(contractAddress, ContractABI, signer);

        // this is the method to connect with your smart contract

        return { contractInstance, selectedAccount };
    } catch (error) {
        toast.error('Wallet Connection Failed');
        console.log(error);
    }
}