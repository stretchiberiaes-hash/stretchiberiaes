// Fotos reales de Stretch (recibidas por WhatsApp el 7 dic 2026; sustituir
// por los originales del Drive "Stretch Iberia" cuando lleguen).
// Los textos alternativos describen lo que se ve, sin inventar lugares.
import pabellon from '../assets/fotos/bambu-pabellon-terraza.jpg';
import pabellon2 from '../assets/fotos/bambu-pabellon-terraza-2.jpg';
import florDia from '../assets/fotos/bambu-flor-plaza-dia.jpg';
import florMontaje from '../assets/fotos/bambu-flor-plaza-montaje.jpg';
import florTarde from '../assets/fotos/bambu-flor-plaza-tarde.jpg';
import plazaCenital from '../assets/fotos/plaza-aerea-cenital.jpg';
import plazaAerea from '../assets/fotos/plaza-aerea.jpg';
import plazaAtardecer from '../assets/fotos/plaza-aerea-atardecer.jpg';
import terrazaNoche from '../assets/fotos/terraza-noche-velas.jpg';
import montajeRojas from '../assets/fotos/montaje-velas-rojas.jpg';
import conector from '../assets/fotos/conector-stretch.jpg';
import conectores from '../assets/fotos/conectores-galvanizados.jpg';
import conectoresTaller from '../assets/fotos/conectores-taller.jpg';
import canas from '../assets/fotos/canas-bambu.jpg';

export const photos = {
  pabellon: { src: pabellon, es: 'Pabellón de bambú con cubierta textil y un tipi de bambú en una terraza urbana', en: 'Bamboo pavilion with a fabric roof and a bamboo tipi on a city rooftop terrace' },
  pabellon2: { src: pabellon2, es: 'Pabellón de bambú con suelo de madera en una terraza con césped', en: 'Bamboo pavilion with a timber deck on a lawned rooftop terrace' },
  florDia: { src: florDia, es: 'Estructura de bambú con una lona blanca con una flor pintada, rodeada de velas de colores en una plaza', en: 'Bamboo frame with a white canopy painted with a flower, surrounded by coloured shade sails in a square' },
  florMontaje: { src: florMontaje, es: 'Lona con una flor pintada tensada sobre bambú, con velas rojas y naranjas alrededor', en: 'Canopy painted with a flower stretched over bamboo, with red and orange sails around it' },
  florTarde: { src: florTarde, es: 'Calle cubierta con lonas pintadas y velas de colores al atardecer', en: 'Street covered with painted canopies and coloured sails at sunset' },
  plazaCenital: { src: plazaCenital, es: 'Vista cenital de una plaza cubierta con velas azules, rojas y naranjas y tres lonas con flores', en: 'Overhead view of a square covered with blue, red and orange sails and three flower canopies' },
  plazaAerea: { src: plazaAerea, es: 'Vista aérea de velas de colores y una lona con flor sobre una plaza', en: 'Aerial view of coloured sails and a flower canopy over a square' },
  plazaAtardecer: { src: plazaAtardecer, es: 'Vista aérea al atardecer de una estructura de bambú con lonas y velas', en: 'Aerial view at sunset of a bamboo structure with canopies and sails' },
  terrazaNoche: { src: terrazaNoche, es: 'Terraza de noche con lonas tensadas sobre mástiles de bambú y linternas encendidas', en: 'Terrace at night with fabric stretched over bamboo masts and lit lanterns' },
  montajeRojas: { src: montajeRojas, es: 'Equipo montando una estructura de bambú con lonas rojas', en: 'Team installing a bamboo structure with red canopies' },
  conector: { src: conector, es: 'Conector metálico grabado con www.stretch.pt sobre una caña de bambú', en: 'Metal connector engraved with www.stretch.pt on a bamboo pole' },
  conectores: { src: conectores, es: 'Conectores galvanizados para estructuras de bambú', en: 'Galvanised connectors for bamboo structures' },
  conectoresTaller: { src: conectoresTaller, es: 'Conectores metálicos en el taller', en: 'Metal connectors in the workshop' },
  canas: { src: canas, es: 'Cañas de bambú apiladas en un contenedor', en: 'Bamboo poles stacked in a shipping container' },
};

export type PhotoKey = keyof typeof photos;
export const ph = (k: PhotoKey, lang: 'es' | 'en') => ({ src: photos[k].src, alt: photos[k][lang] });
