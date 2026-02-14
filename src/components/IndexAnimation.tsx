import Lottie from "lottie-react";
import indexAnimation from "../assets/my_valentine_animation.json";

const MainAnimation: React.FC = () => {
    return (
        <div className="w-60 mx-auto">
            <Lottie animationData={indexAnimation} loop={true} />
        </div>
    );
};

export default MainAnimation;
