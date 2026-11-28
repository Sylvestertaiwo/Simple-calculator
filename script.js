let value = "";
    const regClick = (k)=>{
        if(k === "c"){
            value = ""
            document.getElementById("screenbox").innerHTML = value
        }
        else if(k === "d"){
            value = String(value)
            value = value.slice(0, -1)
            document.getElementById("screenbox").innerHTML = value
        }
        else if(k === "cal" && value === ""){
            return
        }
        else if(k === "cal" && value != ""){
            try{
            let newValue = value.replace(/✕/g, "*").replace(/÷/g, "/").replace(/√(\d+\.?\d*)/g, "Math.sqrt($1)")
            let sol = eval(newValue)
            value = sol
            if(value === "Infinity" || value === "Syntax Error" || value === "Math Error"){
                document.getElementById("screenbox").innerHTML = "Syntax Error"
            }else{
                document.getElementById("screenbox").innerHTML = value
            }
            }catch{
                document.getElementById("screenbox").innerHTML = "Syntax Error" 
            }
        }else{
            value += k
            document.getElementById("screenbox").innerHTML = value
        }
    }