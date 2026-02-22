import Container from '@/components/shared/Container'
import Footer from '@/components/shared/Footer'
import Navbar from '@/components/shared/Navbar'
import Providers from '@/lib/providers'
import React from 'react'

export default function layout({ children }) {
    return (
        <div>
            <Navbar></Navbar>
            <Container>
                <Providers>
                    {children}
                </Providers>
            </Container>
            <Footer></Footer>
        </div>
    )
}
