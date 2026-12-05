export interface Pais {
  codigo: string
  ingles: string
}

// Creo un traductor que viene dentro del navegador, traduce al español solo nombres de paises
const traductor = new Intl.DisplayNames(['es'], { type: 'region' })

// Recibe un codigo y devuelve la traducción. El ?? es para devolver el código si no existe lo de la izquierda
// of pertenece a traductor, lo que hace es decir dame la traducción de este código
export const nombreEs = (codigo: string) => traductor.of(codigo) ?? codigo


// Con normalize separo la letra de la tilde
// Con replace borro todas las tildes. /[\u0300-\u036f]/ es el rango donde unicode guarda las tildes
// La g indica que sean todas, no solo la primera
export const limpiar = (texto: string) =>
  texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()



export const PAISES: Pais[] = [
  { codigo: 'AR', ingles: 'Argentina' },
  { codigo: 'BR', ingles: 'Brazil' },
  { codigo: 'CL', ingles: 'Chile' },
  { codigo: 'CO', ingles: 'Colombia' },
  { codigo: 'CR', ingles: 'Costa Rica' },
  { codigo: 'CU', ingles: 'Cuba' },
  { codigo: 'JM', ingles: 'Jamaica' },
  { codigo: 'MX', ingles: 'Mexico' },
  { codigo: 'UY', ingles: 'Uruguay' },
  { codigo: 'VE', ingles: 'Venezuela' },

  { codigo: 'US', ingles: 'United States' },
  { codigo: 'CA', ingles: 'Canada' },

  { codigo: 'AL', ingles: 'Albania' },
  { codigo: 'AD', ingles: 'Andorra' },
  { codigo: 'AT', ingles: 'Austria' },
  { codigo: 'BE', ingles: 'Belgium' },
  { codigo: 'BG', ingles: 'Bulgaria' },
  { codigo: 'HR', ingles: 'Croatia' },
  { codigo: 'DK', ingles: 'Denmark' },
  { codigo: 'SK', ingles: 'Slovakia' },
  { codigo: 'ES', ingles: 'Spain' },
  { codigo: 'EE', ingles: 'Estonia' },
  { codigo: 'FR', ingles: 'France' },
  { codigo: 'GR', ingles: 'Greece' },
  { codigo: 'IE', ingles: 'Ireland' },
  { codigo: 'IT', ingles: 'Italy' },
  { codigo: 'NO', ingles: 'Norway' },
  { codigo: 'NL', ingles: 'Netherlands' },
  { codigo: 'PL', ingles: 'Poland' },
  { codigo: 'PT', ingles: 'Portugal' },
  { codigo: 'GB', ingles: 'United Kingdom' },
  { codigo: 'RU', ingles: 'Russia' },
  { codigo: 'UA', ingles: 'Ukraine' },

  { codigo: 'KH', ingles: 'Cambodia' },
  { codigo: 'CN', ingles: 'China' },
  { codigo: 'PH', ingles: 'Philippines' },
  { codigo: 'JP', ingles: 'Japan' },
  { codigo: 'SY', ingles: 'Syria' },
  { codigo: 'VN', ingles: 'Vietnam' },

  { codigo: 'DZ', ingles: 'Algeria' },
  { codigo: 'EG', ingles: 'Egypt' },
  { codigo: 'KE', ingles: 'Kenya' },
  { codigo: 'MA', ingles: 'Morocco' },
  { codigo: 'TN', ingles: 'Tunisia' },

  { codigo: 'AU', ingles: 'Australia' },
]
