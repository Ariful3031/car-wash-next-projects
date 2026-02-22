import Container from '@/components/shared/Container'
import DashboardSidebar from '@/components/shared/DashboardSidebar'
import React from 'react'

export default function DashboardLayout({ children }) {
  return (
    <Container>
      <div className='grid grid-cols-6 border-2 border-red-600 gap-10'>
        <div className='col-span-2 border-2 border-green-600 p-5'>
          <DashboardSidebar></DashboardSidebar>
        </div>
        <div className='col-span-4 border-2 border-purple-700 p-5'>
          {children}
        </div>
      </div>
    </Container>
  )
}
