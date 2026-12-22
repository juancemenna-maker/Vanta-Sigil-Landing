import PaymentStatus from "@/app/components/PaymentStatus";

export const metadata = { title: "Pago recibido" };

export default function Success() {
  return (
    <PaymentStatus
      title="Recibido"
      text="Gracias. Tu pieza ya está en camino a su lugar. Te escribimos con los detalles del envío."
      waText="Hola! Acabo de hacer un pago en la web."
    />
  );
}
