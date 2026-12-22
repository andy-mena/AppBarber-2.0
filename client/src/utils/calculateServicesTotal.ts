import { Services } from '@/types/index';

//Calcula el total a pagar de los servicios seleccionados para una cita
export const calculateServicesTotal = (services: Services): number =>
    services.reduce((total, service) => total + service.price, 0);
