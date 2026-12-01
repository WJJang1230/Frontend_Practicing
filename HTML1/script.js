
document.addEventListener("DOMContentLoaded",
    function(e) {
        let button=document.querySelector("input")

        let img=document.querySelector("img")
        let img1 = "../instagram/image/h1.jpg"
        let img2 = "../instagram/image/h2.jpg"
        let img3 = "../instagram/image/profile.jpg"

        button.addEventListener("click",
            function(e) {
                let src = img.getAttribute("src")
                if (src===img1)
                    img.setAttribute("src", img2)
                else if (src===img2)
                    img.setAttribute("src", img3)
                else
                    img.setAttribute("src", img1)
            }
        )
        /*
        let input=document.querySelector("input")
        input.addEventListener("click",
            function(e) {
                if (e.target.getAttribute("type") === "button")
                    e.target.setAttribute("type", "text")
            }
        )
        input.addEventListener("change",
            function(e) {
                e.target.setAttribute("type", "button")
            }
        )

        let input=document.querySelector("input")
        input.addEventListener("click",
            function(e) {
                console.log(e.target.getAttribute("type"))
            }
        )
        
        let input=document.querySelector("input")
        input.addEventListener("click",
            function(e) {
                console.log(e.target.setAttribute("type","text"))
            }
        )
        
        
         document.addEventListener("keydown", 
            function(e) {
                console.log(e.key)
                if(e.key==="q")
                    alert("this is Q!")
                
               console.log(e.key)
            }
         )
        let keydown=document.querySelector("#keydown")
        keydown.addEventListener("keydown",
            function(e) {
                console.log(e.target.value)
            }
        )
        let change=document.querySelector("#change")
        change.addEventListener("change",
            function(e) {
                console.log(e.target.value)
            }
        )
        let input=document.querySelector("#input")
        input.addEventListener("input",
            function(e) {
                console.log(e.target.value)
            }
        )
        */
    }
)


/*
function red(e) {
    
    e.target.style.backgroundColor="red"
    
   console.log(e)
}
function blue(e) {
    e.target.style.backgroundColor="blue"
}
*/