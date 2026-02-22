import React from 'react'

export default function loading() {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 my-5">
            {Array.from({ length: 8 }).map((_, index) => (
                <div
                    key={index}
                    className="bg-white rounded-2xl shadow-md overflow-hidden animate-pulse"
                >
                    {/* Image Skeleton */}
                    <div className="h-52 bg-gray-200" />

                    {/* Content */}
                    <div className="p-5 space-y-4">
                        <div className="h-5 bg-gray-200 rounded w-3/4" />

                        <div className="flex justify-between">
                            <div className="h-4 bg-gray-200 rounded w-1/3" />
                            <div className="h-4 bg-gray-200 rounded w-1/4" />
                        </div>

                        <div className="h-10 bg-gray-200 rounded-lg w-full" />
                    </div>
                </div>
            ))}
        </div>
    )
}
