import Image from "next/image";

export default function Body({person, description}) {
    return (
        <div className="header-div border border-white m-10 p-10 rounded-md border-dashed">
            <div className="image-div">
                <Image
                    src={person}
                    alt="jst read the desc vro🥀🥀"
                    width={400}
                    height={400}
                />
            </div>
            <div className="image-div mt-2">
                <p>{description}</p>
            </div>
        </div>
    );
}