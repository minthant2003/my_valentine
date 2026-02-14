import { useRef, useState } from 'react';
import './App.css'
import FeedbackDialog from './components/dialog/FeedbackDialog'
import MainAnimation from './components/IndexAnimation'
import { Button } from './components/ui/button'

function App() {
  const [openDialog, setOpenDialog] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [hasMoved, setHasMoved] = useState(false);
  const [noBtnSize, setNoBtnSize] = useState({ width: 0, height: 0 });
  const [count, setCount] = useState(0);

  const noBtnRef = useRef<HTMLButtonElement>(null);
  const noBtnWrapperRef = useRef<HTMLDivElement>(null);

  const moveButton = (e?: React.PointerEvent) => {
    e?.preventDefault();

    const button = noBtnRef.current;
    const wrapper = noBtnWrapperRef.current;
    if (!button || !wrapper) return;

    const padding = 12;

    const rect = button.getBoundingClientRect();
    const buttonWidth = rect.width;
    const buttonHeight = rect.height;
    
    const maxX = window.innerWidth - buttonWidth - padding;
    const maxY = window.innerHeight - buttonHeight - padding;

    const randomX = Math.max(padding, Math.random() * maxX);
    const randomY = Math.max(padding, Math.random() * maxY);

    if (!hasMoved) {
      setNoBtnSize({ width: buttonWidth, height: buttonHeight });

      setPosition({
        x: rect.left,
        y: rect.top,
      });
      setHasMoved(true);

      requestAnimationFrame(() => {
        setPosition({
          x: randomX,
          y: randomY,
        });
      })
      setCount(prev => prev + 1);
      
      return;
    }

    setPosition({
      x: randomX,
      y: randomY,
    });
    setCount(prev => prev + 1);
  };

  const setInitialState = () => {
    setPosition({ x: 0, y: 0 });
    setHasMoved(false);
    setNoBtnSize({ width: 0, height: 0 });
    setCount(0);
  }

  return (
    <div className="flex min-h-svh flex-col items-center justify-center">
      <FeedbackDialog 
        open={openDialog} 
        onOpenChange={() => {
          setOpenDialog(false);
          setInitialState();
        }} 
      />

      <MainAnimation />
      <h1 className="text-3xl mb-10 font-valentine">Will you be my Valentine?</h1>
      <div className='flex items-center justify-center'>
        <Button 
          className='mr-3' 
          variant={"default"} 
          onClick={() => setOpenDialog(true)}
        >
          Yes
        </Button>
        <div 
          ref={noBtnWrapperRef}
          style={
            hasMoved ? {
              width: noBtnSize.width,
              height: noBtnSize.height,
            } : {}
          }
        >
          {count < 5 && (
            <Button 
              ref={noBtnRef} 
              variant={"secondary"}
              // onPointerEnter={moveButton}
              onPointerDown={moveButton}
              style={
                hasMoved ? {
                  position: 'fixed',
                  left: position.x,
                  top: position.y,
                  transition: "left 0.3s ease, top 0.3s ease",
                } : {}
              }
            >
              No
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
