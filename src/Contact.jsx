

import React, { useState } from "react";
import emailjs from "@emailjs/browser"; // Asegúrate de que esta importación sea correcta
import { Phone, Mail, MapPin } from "lucide-react";

// 🚨 IMPORTAMOS LA FUNCIÓN TOAST DE REACT-TOASTIFY
import { toast } from "sonner"; 

export function ContactForm() {
  // ❌ ELIMINAMOS el estado [alert, setAlert] porque Toastify lo gestiona

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Opcional: Deshabilitar el botón y mostrar un spinner (si lo deseas)
    // setIsSubmitting(true);

    emailjs
      .send(
        "service_clkx172",
        "template_e11jdor",
        {
          user_name: formData.name,
          user_email: formData.email,
          message: formData.message,
        },
        "w45RofkIiAB6wltn4"
      )
      .then(() => {
        // ✨ ÉXITO: LLAMADA A TOAST.SUCCESS
        toast.success("¡Tu mensaje fue enviado con éxito!", {
          position: "top-right",
        });
        setFormData({ name: "", email: "", message: "" });
        // setIsSubmitting(false); // Si usas spinner

        // Nota: Ya NO necesitas el setTimeout, Toastify maneja el cierre automático
      })
      .catch((err) => {
        console.error("Error al enviar el correo:", err);
        // ✨ ERROR: LLAMADA A TOAST.ERROR
        toast.error("Ocurrió un error al enviar el mensaje. Intenta nuevamente.", {
          position: "top-right",
        });
        // setIsSubmitting(false); // Si usas spinner
      });
  };

  return (
    <section className="py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-xl font-bold mb-2">Envíanos un mensaje</h2>
            <p className="text-gray-600 mb-6">
              Completa el formulario y te responderemos lo antes posible
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block font-medium mb-1">
                  Nombre
                </label>
                <input
                  id="name"
                  placeholder="Tu nombre"
                  value={formData.name}
                  onChange={handleChange} // Usamos la nueva función handleChange
                  required
                  className="w-full border rounded px-3 py-2"
                />
              </div>

              <div>
                <label htmlFor="email" className="block font-medium mb-1">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="tu@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full border rounded px-3 py-2"
                />
              </div>

              <div>
                <label htmlFor="message" className="block font-medium mb-1">
                  Mensaje
                </label>
                <textarea
                  id="message"
                  placeholder="Escribe tu mensaje aquí..."
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="w-full border rounded px-3 py-2"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
                // disabled={isSubmitting} // Si usas spinner
              >
                Enviar Mensaje
              </button>
            </form>

            {/* ❌ ELIMINAMOS TODO EL CÓDIGO HTML DE LA ALERTA DAISYUI */}
            {/* {alert && (...) } */}

          </div>
          {/* ... El resto de tu código... */}
          <div className="space-y-6">
            <div className="bg-white shadow rounded-lg p-6">
              <h2 className="text-xl font-bold mb-4">Información de Contacto</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <p className="font-medium">Teléfono</p>
                    <p className="text-gray-600">+34 123 456 789</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <p className="font-medium">Email</p>
                    <p className="text-gray-600">info@natura.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <p className="font-medium">Dirección</p>
                    <p className="text-gray-600">
                      Calle Principal 123, 28001 Madrid
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white shadow rounded-lg p-6">
              <h2 className="text-xl font-bold mb-4">Horario de Atención</h2>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="font-medium">Lunes - Viernes:</span>
                  <span className="text-gray-600">9:00 - 20:00</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Sábados:</span>
                  <span className="text-gray-600">10:00 - 14:00</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Domingos:</span>
                  <span className="text-gray-600">Cerrado</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactForm;