import { calculateServicesTotal } from '@/utils/calculateServicesTotal';
import { Services } from '@/types/index';

describe('calculateServicesTotal', () => {

    it('retorna 0 cuando no hay servicios seleccionados', () => {
        const services: Services = [];

        expect(calculateServicesTotal(services)).toBe(0);
    });

    it('retorna el precio cuando hay un solo servicio', () => {
        const services: Services = [
            { serviceId: 1, name: 'Corte de pelo', price: 250 }
        ];

        expect(calculateServicesTotal(services)).toBe(250);
    });

    it('suma correctamente el total de los servicios seleccionados', () => {
        const services: Services = [
            { serviceId: 1, name: 'Corte de pelo', price: 250 },
            { serviceId: 2, name: 'Barba', price: 150 },
            { serviceId: 3, name: 'Degradado', price: 300 }
        ];

        expect(calculateServicesTotal(services)).toBe(700);
    });

    it('ignora servicios con precio 0 sin alterar el total', () => {
        const services: Services = [
            { serviceId: 1, name: 'Corte', price: 250 },
            { serviceId: 2, name: 'Promo', price: 0 }
        ];

        expect(calculateServicesTotal(services)).toBe(250);
    });

});
