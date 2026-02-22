
"use client";
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import Container from './Container'

export default function Navbar() {
  return (
   <div className='bg-gray-400'>
     <Container>
      <div className=' flex justify-between py-1 items-center'>
        <Link href="/">
          <Image
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRomgDeYEywkf9RXiOZ58xLK5GUguxFUXEwzg&s"
            alt="Picture of the author"
            className='rounded-xl'
            width={60}
            height={60}
          />
        </Link>
        <ul className='flex gap-3'>
          <Link href="/">Home</Link>
          <Link href="/services">Services</Link>
          <Link href="/reviews">Reviews</Link>
          <Link href="/aboutUs">About us</Link>
          <Link href="/dashboard">Dashboard</Link>
        </ul>

        <Link href="/login">
          <button className='px-3 py-2 bg-emerald-500 hover:bg-emerald-600 hover:scale-90 rounded-xl text-white'>Login</button>
        </Link>
      </div>
    </Container>
   </div>
  )
}

// import Image from "next/image";
// import Link from "next/link";
// import React from "react";
// import Container from "./Container";
// import { signIn,
//   //  signOut,
//   //  useSession
//    } from "next-auth/react";

// const Navbar = () => {
//   const { data: session, status } = useSession();

//   console.log(session, status);

//   return (
//     <div className="bg-purple-500/20 text-white">
//       <Container>
//         <div className="py-4  text-black font-bold text-2xl flex justify-between items-center">
//           <Link href={"/"}>
//             <Image
//               src="https://car-cleanify.vercel.app/assets/logo-BpOrj-RN.png"
//               alt="Logo"
//               width={60}
//               height={60}
//               className="h-[60px] w-[60px]"
//             />
//           </Link>
//           <ul className="font-semibold text-[18px] flex gap-2 items-center text-white">
//             <Link href="/">Home</Link>
//             <Link href="/services">Services</Link>
//             <Link href="/reviews">Reviews</Link>
//             <Link href="/aboutUs">About Us</Link>
//             {/* <Link href="/adminRoute">Admin</Link>
//             <Link href="/userRoute">User</Link> */}
//           </ul>

//           {status === "loading" ? (
//             <button disabled>Loading...</button>
//           ) : session?.user?.email ? (
//             <div className="flex items-center gap-2">
//               <button className="primary-button" onClick={() => signOut()}>
//                 Sign Out
//               </button>
//               <Link href={"/dashboard"} className="primary-button">
//                 <button>Dashboard</button>
//               </Link>
//             </div>
//           ) : (
//             <div className="flex items-center gap-4 ">
//               <button onClick={() => signIn()} className="primary-button">
//                 Login
//               </button>
//               {/* <Link href="/signup" className="ml-2">
//                 <button className="primary-button">Register</button>
//               </Link> */}
//             </div>
//           )}
//         </div>
//       </Container>
//     </div>
//   );
// };

// export default Navbar;


