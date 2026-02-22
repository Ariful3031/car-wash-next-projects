import Image from "next/image";
import Link from "next/link";



export default function ServiceDetailsCardPage({service}) {

    // const {
    //     _id,
    //     name,
    //     img,
    //     price,
    //     duration,
    //     isFeatured,
    //     description,
    // } = service;
    return (
        <div className="max-w-7xl mx-auto px-4 py-10">

            {/* Breadcrumb */}
            <nav className="text-sm text-gray-500 mb-6">
                <Link href="/" className="hover:text-emerald-600">Home</Link>
                <span className="mx-2">/</span>
                <span className="text-gray-700">{service.name}</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

                {/* Image Section */}
                <div className="relative h-[420px] rounded-2xl overflow-hidden shadow-lg">
                    <Image
                        src={service.img}
                        alt={service.name}
                        fill
                        className="object-cover"
                        priority
                    />
                </div>

                {/* Details Section */}
                <div className="space-y-6">

                    {service.isFeatured && (
                        <span className="inline-block bg-emerald-100 text-emerald-700 text-xs font-semibold px-3 py-1 rounded-full">
                            Featured Service
                        </span>
                    )}

                    <h1 className="text-3xl font-bold text-gray-800">
                        {service.name}
                    </h1>

                    <div className="flex gap-6 text-gray-600">
                        <p>⏱ Duration: <strong>{service.duration} mins</strong></p>
                        <p>💰 Price: <strong className="text-emerald-600">৳ {service.price}</strong></p>
                    </div>

                    {/* Description */}
                    <div
                        className="prose max-w-none"
                        dangerouslySetInnerHTML={{ __html: service.description }}
                    />

                    {/* CTA */}
                    <Link href={`/booking/${service._id}`}>
                        <button className="mt-4 bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-xl transition">
                            Book This Service
                        </button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
