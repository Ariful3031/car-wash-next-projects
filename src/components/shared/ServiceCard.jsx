import Image from "next/image";
import Link from "next/link";

const ServiceCard = ({ service }) => {
    const {
        _id,
        name,
        img,
        price,
        duration,
        isFeatured,
    } = service || {};

    return (
        <div className="relative bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden">

            {/* Featured Badge */}
            {isFeatured && (
                <span className="absolute top-3 left-3 z-10 bg-emerald-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    Featured
                </span>
            )}

            {/* Image */}
            <div className="relative h-52 w-full">
                <Image
                    src={img}
                    alt={name}
                    fill
                    className="object-cover"
                />
            </div>

            {/* Content */}
            <div className="p-5 space-y-3">
                <h2 className="text-lg font-semibold text-gray-800">
                    {name}
                </h2>

                <div className="flex items-center justify-between text-sm text-gray-600">
                    <span>⏱ {duration} min</span>
                    <span className="font-semibold text-emerald-600">
                        ৳ {price}
                    </span>
                </div>

                <Link href={`/services/${service?._id}`}>
                    <button className="w-full mt-3 bg-emerald-500 hover:bg-emerald-600 text-white py-2 rounded-lg transition">
                        View Details
                    </button>
                </Link>
            </div>
        </div>
    );
};

export default ServiceCard;
