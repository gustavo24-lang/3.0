import { MapPin, Clock, Phone, Mail } from "lucide-react"

export function LocationInfo() {
  return (
    <section className="py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6 bg-white rounded-2xl shadow p-2">
            <div>
              <div>
                <h2 className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  Nuestra Ubicación
                </h2>
              </div>
              <div>
                <p className="text-lg mb-2">Calle Principal 123</p>
                <p className="text-muted-foreground">28001 siempre Viva, argenitina</p>
                <p className="mt-4 text-muted-foreground">
                  Estamos ubicados en el centro de la ciudad, cerca de la estación de metro Sol. Fácil acceso en
                  transporte público y parking cercano.
                </p>
              </div>
            </div>

            <div>
              <div>
                <h2 className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-primary" />
                  Horario de Apertura
                </h2>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between py-2 border-b">
                  <span className="font-medium">Lunes - Viernes</span>
                  <span className="text-muted-foreground">9:00 - 20:00</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="font-medium">Sábados</span>
                  <span className="text-muted-foreground">10:00 - 14:00</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="font-medium">Domingos y Festivos</span>
                  <span className="text-muted-foreground">Cerrado</span>
                </div>
              </div>
            </div>

            <div>
              <div>
                <h2>Contacto Directo</h2>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium">Teléfono</p>
                    <p className="text-muted-foreground">+34 123 456 789</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium">Email</p>
                    <p className="text-muted-foreground">info@natura.com</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="h-[600px] rounded-lg overflow-hidden border">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3037.4906654162!2d-3.7037902!3d40.4167754!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd42287f0000000%3A0x400f5c1b6d6d6d0!2sPuerta%20del%20Sol!5e0!3m2!1ses!2ses!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación de la tienda"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
export default LocationInfo;