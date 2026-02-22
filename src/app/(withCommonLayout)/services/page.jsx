import ServiceCard from '@/components/shared/ServiceCard';
import ServicesSearching from '@/components/shared/ServicesSearching';
import React from 'react'


const getAllServices = async (searchParams) => {
  const getParams = new URLSearchParams(searchParams).toString();
  console.log(getParams)
  const res = await fetch(`https://car-washing-system-cleanify-server.vercel.app/api/v1/services?${getParams}`);
  // await new Promise((resolve) =>
  //   setTimeout(() => {
  //     resolve();
  //   }, 3000)
  // )
  const data = await res.json();
  return data;

}

const Services = async ({ searchParams }) => {
  const getParams = await searchParams;
  const services = await getAllServices({ ...getParams })
  // console.log(services.data)
  // console.log(services.meta)
  return (
    <div>
      <h1 className='text-center py-5 text-4xl font-bold'>Our Services</h1>
      <ServicesSearching/>
      {services?.meta?.total === 0 ? (
        <div className="font-bold text-4xl text-purple-500 texjt-center my-4">
          No data found
        </div>
      ) : (
        <div className='grid grid-cols-4 gap-5 my-5'>
          {services?.data?.map((service => <ServiceCard service={service} key={service._id}></ServiceCard>))}
        </div>
      )}

    </div>
  )
}
export default Services;
