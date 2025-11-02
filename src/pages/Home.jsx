import React from 'react'
import { useWeb3Context } from '../context/UseWeb3Context'
import GetImage from '../components/GetImage';
import UploadImage from '../components/UploadImage';

export default function Home() {

  // const {web3State} = useWeb3Context();
  // const {selectedAccount} = web3State;
  // console.log(selectedAccount);

  return (
    <div>
      <UploadImage />
      <GetImage />
    </div>
  )
}
