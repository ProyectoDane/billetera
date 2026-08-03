/**
 * Definición de buckets y tareas parseadas desde tareas.txt
 * Proyecto: Como Pago — DANE Billetera JS
 */

const PLAN_ID = 'Auf7PrkvhUy4R9pHdkomB5YAHU5o';

const bucketsData = [
  {
    name: '🐛 Bugs',
    tasks: [
      {
        title: '#4 - Safe Area View: texto tapado por cámara en Android',
        description:
          'SAFE AREA VIEW: en la zona superior, en modelos Android, el texto queda tapado por la cámara frontal.',
      },
      {
        title: '#4.1 - Botón GUARDAR tapado por barra nativa en Android',
        description:
          'El botón GUARDAR en la pantalla de billetes queda tapado por la barra de acciones nativa de Android.',
      },
      {
        title: '#5 - Typo: "débito" escrito como "debido"',
        description:
          'En la tarjeta de tipo de pago, "débito" aparece escrito incorrectamente como "debido".',
      },
    ],
  },
  {
    name: '🎨 UX / Onboarding',
    tasks: [
      {
        title: '#1 - Home scrolleable con letras grandes',
        description:
          'Home azul con cards verdes debe ser scrolleable. Con letras grandes, el chancho queda cortado.',
      },
      {
        title: '#2 - Onboarding confuso: clarificar texto descriptivo vs botones',
        description:
          'El usuario no sabe si el texto del onboarding es descriptivo o son botones para navegar.\nSolución: ordenar elementos en pantalla para que quede claro que es un mensaje de bienvenida/onboarding.',
      },
      {
        title: '#3 - "Deseos": aclarar que sigue en el wizard de onboarding',
        description:
          '"Deseos" idem #2: dejar en claro que seguimos en el onboarding.\n\n"De la página anterior pasa directamente a esta en lugar de ir a cargar billetes o hacer la lista de deseos" → Aclarar al usuario que estamos en un wizard de onboarding.',
      },
      {
        title: '#3.1 - Confirmar destino final del wizard de onboarding',
        description:
          'Al final del wizard de onboarding, confirmar si el usuario va a la home de la nueva app o de la vieja app.',
      },
    ],
  },
  {
    name: '🚀 Épica: Quiero Practicar',
    tasks: [
      {
        title: '#6.1 - Flujo biométrico: PIN (3 pantallas)',
        description:
          'Pantalla 1: el usuario elige un PIN.\nPantalla 2: el usuario debe ingresar ese PIN. Si falla, se queda en pantalla 2.\nPantalla 3: ÉXITO, con opción para intentar otra vez.',
      },
      {
        title: '#6.2 - Flujo biométrico: Patrón (3 pantallas)',
        description:
          'Pantalla 1: el usuario elige un patrón.\nPantalla 2: el usuario debe ingresar ese patrón. Si falla, se queda en pantalla 2.\nPantalla 3: ÉXITO, con opción para intentar otra vez.',
      },
      {
        title: '#6.3 - Flujo biométrico: Huella',
        description:
          'Investigar si se puede usar la huella real del dispositivo (expo-local-authentication). Si el teléfono no tiene sensor de huella, no se puede hacer.\nFlujo: pantalla de prueba de huella → pantalla de ÉXITO.',
      },
      {
        title: '#6.4 - Flujo biométrico: Rostro',
        description:
          'Ídem Huella (#6.3). Investigar compatibilidad con cámara frontal del dispositivo (Face ID / reconocimiento facial).',
      },
      {
        title: '#7.1 - Flujo QR: Ofrecer QR + flujo de pago (5 pasos)',
        description:
          'Pantalla para ofrecer cómo hacerse de QRs:\n- Opción 1: Para imprimir (URL para compartir al terapeuta, que imprima o muestre en pantalla).\n- Opción 2: Dibujar un QR para que el terapeuta le saque foto y lo reutilice para practicar.\n\nFlujo de pago:\n1. Escanear QR\n2. Muestra comercio e ingresar importe\n3. Elegir cuenta desde donde pagar (pasos 2 y 3 podrían estar en misma pantalla)\n4. Pantalla de confirmación\n5. Éxito',
      },
      {
        title: '#7.2 - Flujo Transferencia: CBU/ALIAS + flujo de pago (5 pasos)',
        description:
          'Similar a QR pero se ingresa CBU o ALIAS.\n\nFlujo de pago:\n1. Ingresar CBU o ALIAS\n2. Muestra datos del destinatario\n3. Ingresar importe y elegir cuenta desde donde pagar\n4. Pantalla de confirmación\n5. Éxito',
      },
    ],
  },
];

module.exports = { PLAN_ID, bucketsData };
