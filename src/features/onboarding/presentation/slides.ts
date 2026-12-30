import * as discover from '@/designSystem/illustrations/discover';
import * as booking from '@/designSystem/illustrations/booking';
import * as business from '@/designSystem/illustrations/business';

export const slides = [
  {
    image: discover,
    title: 'Descubre tu zona',
    description: 'Encuentra negocios, productos y servicios cerca de ti.',
  },
  {
    image: booking,
    title: 'Reserva y pide\nen segundos',
    description:
      'Agenda tus citas, realiza pedidos y recibe recordatorios desde tu celular.',
  },
  {
    image: business,
    title: 'Tu negocio,\nen tus manos',
    description:
      'Administra tus productos, servicios, citas y clientes desde un solo lugar.',
  },
] as const;
