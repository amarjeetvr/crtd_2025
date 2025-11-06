import React, { useEffect, useState , useRef, use } from 'react'

function Otp({size , onSubmit}) {
 const [inputValues,setInputValues] = useState(()=>{
        return new Array(size).fill("")
    })

    const inputRefs = useRef([]);

    const focusNext = (currentInput)=>{
        currentInput?.nextElementSibling?.focus()
    }

    const focusPrevious = (currentInput)=>{
        currentInput?.previousElementSibling?.focus()
    }

    const handleArrows = (event)=>{
        if(event.key === "ArrowRight"){
            focusNext(event.target)
        }else if(event.key == "ArrowLeft"){
            focusPrevious(event.target)
        }
    }

    const focusNextToNext = (currentInput)=>{
        if(currentInput?.nextElementSibling?.nextElementSibling){
            currentInput.nextElementSibling.nextElementSibling.focus()
        }else{
            focusNext(currentInput)
        }
    }


    const handleBackSpace = (event) => {
  if (event.key !== "Backspace") return;

  const el   = event.target;
  const idx  = Number(el.id);

  if (inputValues[idx] !== "") {
    
    setInputValues((prev) => {
      const next = [...prev];
      next[idx] = "";
      return next;
    });
    
  } else {
    
    focusPrevious(el);
    const prevIdx = idx - 1;
    if (prevIdx >= 0) {
      setInputValues((prev) => {
        const next = [...prev];
        next[prevIdx] = "";
        return next;
      });
    }
  }
};

    const handleNumericInput = (event)=>{
        const inputValue = Number(event.key)
        if (isNaN(inputValue)) return;
        const inputElement = event.target;
        const inputIndex = Number(inputElement.id)
        if(inputValues[inputIndex].length === 0){
            setInputValues((prev)=>{
                const newValues = [...prev];
                newValues[inputIndex] = inputValue.toString()
                return newValues
            })
             focusNext(inputElement)
        }else{
           const cursorindex = inputElement.selectionStart
            if(cursorindex === 0){
                setInputValues(prev=>{
                    const newValues = [...prev]
                    if(inputIndex < size - 1){
                        newValues[inputIndex + 1] = prev[inputIndex]
                    }
                    newValues[inputIndex] = inputValue.toString()
                    return newValues

                });
                focusNextToNext(inputElement)
            }else if(inputIndex + 1 < size){
                setInputValues(prev =>{
                    const newValues = [...prev]
                    newValues[inputIndex + 1] = inputValue
                    return newValues
                })

                focusNextToNext(inputElement)
            }
            
        }
       
        
    }

   
    const onKeyUp =(event)=>{
        handleNumericInput(event)
        handleBackSpace(event)
        handleArrows(event)
    }

    useEffect(()=>{
        inputRefs.current[0]?.focus();
    },[])

    useEffect(()=>{
        
        var isValid = true;
        inputValues.forEach((inputValue)=>{
            if(inputValue.length === 0) isValid = false
        })
        isValid && onSubmit(inputValues)

    },[inputValues])

  return (
    <div className='flex justify-center items-center -ml-1'>
        <div className='space-x-3 lg:space-x-2'>
            {
                inputValues.map((inputValue,index)=>{
                    return <input key={index.toString()} type="text"
                     ref={(el) => (inputRefs.current[index] = el)}
                    id={index.toString()}
                    maxLength={1}
                    value={inputValue} className='h-8 w-8 border border-[#CCCBCB] rounded-md text-center text-black md:h-10 md:w-10 lg:w-[50px] lg:h-[50px]' onKeyUp={onKeyUp} />
                })
            }
        </div>
    </div>
  )
}

export default Otp