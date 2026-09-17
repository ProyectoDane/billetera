import PasswordIcon from '../../../assets/v2-raw/fi-rs-password.svg';
import PatternIcon from '../../../assets/v2-raw/pattern-icon.svg';
import FingerprintIcon from '../../../assets/v2-raw/huella-digital.svg';
import FaceIcon from '../../../assets/v2-raw/fi-rs-smile.svg';
import PinIllustration from '../../../assets/v2-raw/Ilustracion (2).svg';
import PatternIllustration from '../../../assets/v2-raw/Ilustracion (3).svg';
import FingerprintIllustration from '../../../assets/v2-raw/Ilustracion (4).svg';
import FaceIllustration from '../../../assets/v2-raw/Ilustracion (5).svg';
import { SCREEN_NAME } from '../../constants';

export const AUTH_METHODS = [
  {
    id: 'pin',
    title: 'PIN',
    headerTitle: 'INGRESAR CON PIN',
    description: 'ESCRIBÍ EL NÚMERO DE TU PIN.',
    illustration: PinIllustration,
    illustrationHeight: 333,
    helpText: '¡LO PODES RECUPERAR SI LO OLVIDAS!',
    helpContent: 'ESTE NÚMERO ES EL QUE UTILIZÁS PARA INGRESAR EN TU CELULAR O EL QUE CREASTE CON EL USUARIO.',
    learnScreen: SCREEN_NAME.PIN_ENTRY,
    icon: PasswordIcon,
  },
  {
    id: 'pattern',
    title: 'PATRÓN',
    headerTitle: 'INGRESAR CON PATRÓN',
    description: 'DIBUJÁ EL PATRÓN EN LA PANTALLA.',
    illustration: PatternIllustration,
    illustrationHeight: 333,
    helpText: '¡NO DESPEGUES EL DEDO DE LA PANTALLA MIENTRAS DIBUJAS!',
    helpContent: 'RECORDÁ EMPEZAR SIEMPRE EN EL MISMO PUNTO Y DIBUJAR EN EL MISMO ORDEN QUE ELEGISTE.',
    learnScreen: SCREEN_NAME.PATTERN_ENTRY,
    icon: PatternIcon,
  },
  {
    id: 'fingerprint',
    title: 'HUELLA',
    headerTitle: 'INGRESAR CON TU HUELLA',
    description: 'APOYÁ EL DEDO QUE HAYAS ELEGIDO EN EL SENSOR DE LA HUELLA DACTILAR.',
    illustration: FingerprintIllustration,
    illustrationHeight: 333,
    helpText: '¡UTILIZÁ SIEMPRE EL MISMO DEDO!',
    helpContent: '',
    learnScreen: SCREEN_NAME.FINGERPRINT_ENTRY,
    icon: FingerprintIcon,
  },
  {
    id: 'face',
    title: 'ROSTRO',
    headerTitle: 'INGRESAR CON RECONOCIMIENTO FACIAL',
    description: 'POSICIONA TU ROSTRO DENTRO DEL RECUADRO DE LA CÁMARA.',
    illustration: FaceIllustration,
    illustrationHeight: 351,
    helpText: '¡BUSCÁ UN ESPACIO ILUMINADO PARA QUE SE VEA BIEN TU CARA!',
    helpContent: 'EVITÁ SONREÍR O ABRIR LA BOCA POR UNOS SEGUNDOS. INTENTÁ TENER TU CARA DESCUBIERTA.',
    learnScreen: SCREEN_NAME.FACE_ENTRY,
    icon: FaceIcon,
  },
];

export const AUTH_METHOD_BY_ID = Object.fromEntries(AUTH_METHODS.map((method) => [method.id, method]));

export const capitalize = (text) => text.charAt(0) + text.slice(1).toLowerCase();
