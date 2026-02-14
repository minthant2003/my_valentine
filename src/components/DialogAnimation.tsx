import Lottie from "lottie-react";
import dialogAnimation from "../assets/dialog_animation.json";

const DialogAnimation: React.FC = () => {
    return (
        <div className="w-60 mx-auto">
            <Lottie animationData={dialogAnimation} loop={true} />
        </div>
    );
};

export default DialogAnimation;
