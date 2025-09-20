import React from 'react'

const page = () => {
  return (
    <div>
    <main className="min-h-screen flex flex-col items-center justify-center bg-yellow-50 p-6">
      <h1 className="text-3xl font-semibold mb-6">Sheraz ahmad</h1>
      <p className="text-gray-600 mb-8"> AI student </p>
      <div className="flex flex-wrap gap-4 justify-center">
        <img src="/shari.jpg" alt="Pizza" className="rounded-lg shadow-md" />
        <img src="/shari.jpg" alt="Burger" className="rounded-lg shadow-md" />
        <img src="/shari.jpg" alt="Dessert" className="rounded-lg shadow-md" />
      </div>
    </main>
    </div>
  )
}

export default page
