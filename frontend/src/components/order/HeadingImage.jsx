import { useParams } from "react-router-dom";

export default function HeadingImage({menuName, image, price}) {

    return (
        <div className="bg-orange-100 lg:rounded-b-lg shadow-md">
            <img
                src={image}
                alt="Kimpeng Cake"
                className="w-full object-cover h-80 rounded-b-2xl shadow-lg"
            />
            <div className="font-norwester flex justify-between items-center mt-2 p-4">
                <h1 className="text-2xl text-center">{menuName}</h1>
                <button className="bg-orange-400 p-2 rounded-md text-orange-900 ml-4">RM {price.toFixed(2)}</button>
            </div>
        </div>
    );
}
