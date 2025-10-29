import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Drawermob from './Drawermob';
import { useAppKit } from '@reown/appkit/react';
import { useAccount, useDisconnect } from 'wagmi';
import Link from 'next/link';

export default function Header() {
  const [open, setOpen] = React.useState(false);
  const { open: openModal } = useAppKit();
  const { address, isConnected } = useAccount();
  const { disconnect } = useDisconnect();

  const openDrawer = () => setOpen(true);

  const [showSecondNavbar, setShowSecondNavbar] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;

      // Adjust the threshold as needed
      setShowSecondNavbar(scrollY > 1);
    };

    window.addEventListener('scroll', handleScroll);

    // Cleanup the event listener on component unmount
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  console.log(showSecondNavbar);

  // Custom Connect Button Component
  const CustomConnectButton = () => {
    if (isConnected && address) {
      return (
        <button
          onClick={() => openModal()}
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg text-sm px-4 py-2.5 transition-colors"
        >
          {`${address.slice(0, 6)}...${address.slice(-4)}`}
        </button>
      );
    }

    return (
      <button
        onClick={() => openModal()}
        className="bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg text-sm px-4 py-2.5 transition-colors"
      >
        Connect Wallet
      </button>
    );
  };

  return (
    <>
      <div className='w-[91%] 3xl:max-w-[1836px] mx-auto mt-[27px]'>
        <nav className={`top-[27px] fixed nav-bg-top w-[91%] 3xl:max-w-[1836px] z-[99] rounded-[60px] px-[16px] sm:px-2 md:px-8 mx-auto`}>
          <div className="flex flex-wrap items-center justify-between mx-auto py-3">
            <Link href="/" className="flex items-center space-x-3 rtl:space-x-reverse">
              <Image src="/images/alph-logo.png" alt="logo" width={30} height={30} />
              <span className="hidden md:block self-center f-f-sm text-tiny whitespace-nowrap text-white">Alpha Origins</span>
            </Link>
            
            <div className="ml-auto mr-2 inline-flex items-center justify-center text-sm md:hidden">
              <CustomConnectButton />
            </div>

            <button 
              onClick={openDrawer} 
              data-collapse-toggle="navbar-default" 
              type="button" 
              className="mr-3 inline-flex items-center justify-center text-sm md:hidden" 
              aria-controls="navbar-default" 
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              <svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="#FFFFFF" viewBox="0 0 17 14">
                <path stroke="#FFFFFF" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M1 1h15M1 7h15M1 13h15" />
              </svg>
            </button>

            <div className="hidden w-full md:block md:w-auto" id="navbar-default">
              <ul className="flex flex-col p-4 md:p-0 mt-4 border border-gray-100 rounded-lg bg-gray-50 md:flex-row space-x-8 lg:space-x-11 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-transparent">
                <li className="py-3">
                  <Link href="/" className="block py-2 px-3 text-white f-f-m text-tiny rounded md:bg-transparent md:p-0">Twitter</Link>
                </li>

                <li className="py-3">
                  <Link href="/" className="block py-2 px-3 text-white f-f-m text-tiny rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:p-0">Telegram</Link>
                </li>

                <li className="py-3">
                  <Link href="/" className="block py-2 px-3 text-white f-f-m text-tiny rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:p-0">
                    <ul className='inline-flex items-center'>
                      <li>Discord</li>
                      <li className='ml-3'>
                        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M5.25 12.75L12.75 5.25" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M5.25 5.25H12.75V12.75" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </li>
                    </ul>
                  </Link>
                </li>

                <li>
                  <CustomConnectButton />
                </li>
              </ul>
            </div>
          </div>
        </nav>
        <Drawermob open={open} setOpen={setOpen} />
      </div>
    </>
  );
}