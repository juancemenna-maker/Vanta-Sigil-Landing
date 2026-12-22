import PaymentStatus from "@/app/components/PaymentStatus";

export const metadata = { title: "Pago pendiente" };

export default function Pending() {
  return (
    <PaymentStatus
      title="En proceso"
      text="Tu pago está pendiente de confirmación. Cuando se acredite te escribimos."
      waText="Hola! Hice un pago en la web y figura pendiente."
    />
  );
}
