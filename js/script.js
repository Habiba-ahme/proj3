
document.addEventListener("DOMContentLoaded", function () {
  const bars = document.querySelectorAll(".myBar");
  let width = 0;
  const load = setInterval(() => {
    if (width >= 100) {
      clearInterval(load);
    } else {
      width++;
      bars.forEach(bar => bar.style.width = width + "%");
    }
  }, 20); 
});

            const copyBtn3 = document.getElementById("copyBtn3");
            const copiedMsg3 = document.getElementById("copiedMsg3");
            const textArea3 = document.getElementById("myText3");
            const closeModalBtn3 = document.getElementById("closeModalBtn3");

            
            const fixedText3 = "Translate: ";
            textArea3.value = fixedText3;

           
            textArea3.addEventListener("focus", function() {
                if (textArea3.selectionStart < fixedText3.length) {
                    textArea3.setSelectionRange(fixedText3.length, fixedText3.length);
                }
            });

           
            textArea3.addEventListener("keydown", function(e) {
                if (textArea3.selectionStart < fixedText3.length && (e.key === "Backspace" || e.key === "Delete")) {
                    e.preventDefault();
                }
            });

            
            copyBtn3.addEventListener("click", () => {
                textArea3.select();
                document.execCommand("copy");

               
                copiedMsg3.style.display = "block";

              
                $('#myModal4').modal('show');
            });

         
            closeModalBtn3.addEventListener("click", () => {
                copiedMsg3.style.display = "none";
            });
      
            const copyBtn2 = document.getElementById("copyBtn2");
            const copiedMsg2 = document.getElementById("copiedMsg2");
            const textArea2 = document.getElementById("myText2");
            const closeModalBtn2 = document.getElementById("closeModalBtn2");

           
            const fixedText2 = "Translate: ";
            textArea2.value = fixedText2;

       
            textArea2.addEventListener("focus", function() {
                if (textArea2.selectionStart < fixedText2.length) {
                    textArea2.setSelectionRange(fixedText2.length, fixedText2.length);
                }
            });

            
            textArea2.addEventListener("keydown", function(e) {
                if (textArea2.selectionStart < fixedText2.length && (e.key === "Backspace" || e.key === "Delete")) {
                    e.preventDefault();
                }
            });

           
            copyBtn2.addEventListener("click", () => {
                textArea2.select();
                document.execCommand("copy");

              
                copiedMsg2.style.display = "block";

              
                $('#myModal3').modal('show');
            });

            
            closeModalBtn2.addEventListener("click", () => {
                copiedMsg2.style.display = "none";
            });
       

      
            const copyBtn = document.getElementById("copyBtn");
            const copiedMsg = document.getElementById("copiedMsg");
            const textArea = document.getElementById("myText");
            const closeModalBtn = document.getElementById("closeModalBtn");

          
            const fixedText = "Translate: ";
            textArea.value = fixedText;

           
            textArea.addEventListener("focus", function() {
                if (textArea.selectionStart < fixedText.length) {
                    textArea.setSelectionRange(fixedText.length, fixedText.length);
                }
            });

           
            textArea.addEventListener("keydown", function(e) {
                if (textArea.selectionStart < fixedText.length && (e.key === "Backspace" || e.key === "Delete")) {
                    e.preventDefault();
                }
            });

            
            copyBtn.addEventListener("click", () => {
                textArea.select();
                document.execCommand("copy");

                
                copiedMsg.style.display = "block";

                $('#myModal2').modal('show');
            });

           
            closeModalBtn.addEventListener("click", () => {
                copiedMsg.style.display = "none";
            });
        