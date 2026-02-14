import type React from "react";
import { 
    Dialog, 
    DialogClose, 
    DialogContent, 
    DialogFooter, 
} from "../ui/dialog";
import { Button } from "../ui/button";
import DialogAnimation from "../DialogAnimation";

interface FeedbackDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

const FeedbackDialog: React.FC<FeedbackDialogProps> = ({ 
    open, 
    onOpenChange 
}) => {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="w-[95%] sm:max-w-md rounded-2xl">
                <div className="flex items-center justify-center text-center">
                    <DialogAnimation />
                    <p className="font-valentine text-1xl sm:text-2xl">I know you would say "Yes".</p>
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button variant={"secondary"}>Close</Button>
                    </DialogClose>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}

export default FeedbackDialog;