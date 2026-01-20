//  Include jsPDF and html2canvas
   

      const editor = document.getElementById("editor");
      const btnBold = document.getElementById("btn-bold");
      const btnItalic = document.getElementById("btn-italic");
      const btnUnderline = document.getElementById("btn-underline");

      // Toggle formatting for selected text
      function toggleFormat(command) {
        document.execCommand(command, false, null);
        updateButtonStates();
      }

      // Clear editor content
      function clearEditor() {
        editor.innerHTML = "";
        updateButtonStates();
      }

      // Update toolbar buttons based on selection formatting
      function updateButtonStates() {
        btnBold.classList.toggle("active", document.queryCommandState("bold"));
        btnItalic.classList.toggle(
          "active",
          document.queryCommandState("italic")
        );
        btnUnderline.classList.toggle(
          "active",
          document.queryCommandState("underline")
        );
      }

      // Update buttons when cursor moves or selection changes
      editor.addEventListener("keyup", updateButtonStates);
      editor.addEventListener("mouseup", updateButtonStates);
      editor.addEventListener("focus", updateButtonStates);

      // Download editor content as PDF using html2canvas
      async function downloadPDF() {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF("p", "pt", "a4");

        const canvas = await html2canvas(editor, { scale: 2 });
        const imgData = canvas.toDataURL("image/png");

        const pageWidth = doc.internal.pageSize.getWidth();
        const pageHeight = doc.internal.pageSize.getHeight();
        const imgWidth = canvas.width;
        const imgHeight = canvas.height;
        const ratio = Math.min(pageWidth / imgWidth, pageHeight / imgHeight);

        doc.addImage(imgData, "PNG", 0, 0, imgWidth * ratio, imgHeight * ratio);
        doc.save("document.pdf");
      }
