import html2canvas from "html2canvas"
import jsPDF from "jspdf"

export async function exportToPDF(elementId: string, filename = "Komoney_Report.pdf") {
  try {
    // Get the element to capture
    const element = document.getElementById(elementId)
    if (!element) {
      console.error("[v0] Element not found for PDF export")
      return
    }

    // Create canvas from the element
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: "#ffffff",
    })

    // Calculate PDF dimensions
    const imgWidth = 210 // A4 width in mm
    const pageHeight = 297 // A4 height in mm
    const imgHeight = (canvas.height * imgWidth) / canvas.width

    // Create PDF
    const pdf = new jsPDF("p", "mm", "a4")
    const imgData = canvas.toDataURL("image/png")

    let heightLeft = imgHeight
    let position = 0

    // Add image to PDF
    pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight)
    heightLeft -= pageHeight

    // Add new pages if content is longer than one page
    while (heightLeft >= 0) {
      position = heightLeft - imgHeight
      pdf.addPage()
      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight)
      heightLeft -= pageHeight
    }

    // Save the PDF
    pdf.save(filename)
    console.log("[v0] PDF generated successfully")
  } catch (error) {
    console.error("[v0] Error generating PDF:", error)
  }
}
