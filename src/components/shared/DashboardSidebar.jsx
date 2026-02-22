import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

export default function DashboardSidebar() {
  return (
    <div>
      <Link href="/">
        <Image
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRomgDeYEywkf9RXiOZ58xLK5GUguxFUXEwzg&s"
          alt="Picture of the author"
          className='rounded-xl'
          width={60}
          height={60}
        />
      </Link>
      <div className='flex flex-col mt-3 '>
        <Link href={'/dashboard/profile'}>Profile</Link>
        <Link href={'/dashboard/my-booking'}>My booking</Link>
      </div>
    </div>
  )
}
