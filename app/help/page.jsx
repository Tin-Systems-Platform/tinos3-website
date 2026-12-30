import React from 'react'
import Header from "@/components/Header"
import Footer from "@/components/Footer"

const page = () => {
  return (
    <div className="prose prose-invert max-w-none">
        <Header />
        <h1>Help</h1>
        <p>Welcome to the Help section!</p>
        <p>Here you can find information and resources to help you with the OS.</p>

        <p>If you have any questions, feel free to ask on our matrix space!</p>

        <h2>Guides</h2>
        <ul>
            <li><a href="/help/writing-change-proposals-for-tinos3">Writing Change Proposals for Tinos3</a></li>
        </ul>

        <Footer />
    </div>
  )
}

export default page