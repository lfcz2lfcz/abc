console.log("chatbot.js cargado correctamente");

function sendMessage() {
  const input = document.getElementById("userInput");
  const chatlog = document.getElementById("chatlog");

  if (!input || !chatlog) {
    console.error("Error: Elementos userInput o chatlog no encontrados");
    return;
  }

  const userText = input.value.trim();
  if (userText === "") return;

  const userMessage = `<div><strong>Tú:</strong> ${userText}</div>`;
  chatlog.innerHTML += userMessage;

  let botResponse = "Lo siento, aún estoy aprendiendo. ¿Puedes reformular tu pregunta?";

  if (userText.toLowerCase().includes("impuestos")) {
    botResponse = "Ofrecemos servicios de declaración de impuestos mensuales y anuales.";
  } else if (userText.toLowerCase().includes("nómina")) {
    botResponse = "Gestionamos la nómina de tu empresa de forma segura y eficiente.";
  } else if (userText.toLowerCase().includes("whatsapp")) {
    botResponse = "¡Claro! Te redirigiré a nuestro WhatsApp.";
    chatlog.innerHTML += `<div><strong>Bot:</strong> ${botResponse}</div>`;
    input.value = "";
    chatlog.scrollTop = chatlog.scrollHeight;
    setTimeout(() => {
      console.log("Intentando redirigir a WhatsApp desde el chatbot");
      redirectToWhatsApp();
    }, 1500);
    return;
  }

  const botMessage = `<div><strong>Bot:</strong> ${botResponse}</div>`;
  chatlog.innerHTML += botMessage;

  input.value = "";
  chatlog.scrollTop = chatlog.scrollHeight;
}

function redirectToWhatsApp() {
  try {
    console.log("Redirigiendo a WhatsApp");
    const whatsappUrl = "https://wa.me/51973841681?text=Hola,%20quiero%20más%20información%20sobre%20sus%20servicios%20contables";
    const newWindow = window.open(whatsappUrl, "_blank");
    if (!newWindow) {
      console.warn("El navegador bloqueó la ventana emergente de WhatsApp");
      alert("No se pudo abrir WhatsApp. Por favor, permite ventanas emergentes o abre manualmente: " + whatsappUrl);
    }
  } catch (error) {
    console.error("Error al redirigir a WhatsApp:", error);
    alert("Error al abrir WhatsApp. Intenta manualmente: https://wa.me/51973841681");
  }
}