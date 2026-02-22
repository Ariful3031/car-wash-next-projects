import ServiceDetailsCardPage from '@/components/shared/ServiceDetailsCardPage';
import React from 'react'

const getSingleServices = async (id) => {
  const res = await fetch(`https://car-washing-system-cleanify-server.vercel.app/api/v1/services/${id}`);
  await new Promise((resolve) =>
    setTimeout(() => {
      resolve();
    }, 3000)
  )
  const data = await res.json();
  return data;

}

const ServicesDetailpage = async ({ params }) => {
    const { slug } = await params;
    const serviceRes = await getSingleServices(slug);
    const service = serviceRes?.data;
    console.log(service)
    return (
        <div>
            <ServiceDetailsCardPage service={service}></ServiceDetailsCardPage>
        </div>
    )
}
export default ServicesDetailpage;