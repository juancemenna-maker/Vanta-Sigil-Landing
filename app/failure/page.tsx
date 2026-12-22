import PaymentStatus from "@/app/components/PaymentStatus";

export const metadata = { title: "Pago no realizado" };

export default function Failure() {
  return (
    <PaymentStatus
      title="No salió"
      text="El pago no se pudo completar y no se hizo ningún cargo. Podés intentarlo de nuevo o escribirnos."
      waText="Hola! Intenté pagar en la web y no se completó."
    />
  );
}
