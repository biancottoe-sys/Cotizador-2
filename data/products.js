// Faroluz Lista N.º 183 – Octubre 2026
// 292 artículos | 291 verificados con Lista 183 Octubre.xlsx; 4211/G conservado del PDF.
const PRODUCTOS_LISTA = [
  {
    "codigo": "0302/",
    "descripcion": "Pagoda, ø 320 mm",
    "precio": 13637.0,
    "categoria": "COLGANTES",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "0306/A",
    "descripcion": "Media esfera, ø 210 mm",
    "precio": 10972.0,
    "categoria": "COLGANTES",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "0306/B",
    "descripcion": "Media esfera, ø 300 mm",
    "precio": 13689.0,
    "categoria": "COLGANTES",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "0306/BC",
    "descripcion": "Media esfera, ø 300 mm con capuchón",
    "precio": 19274.0,
    "categoria": "COLGANTES",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "0306/C",
    "descripcion": "Media esfera, ø 400 mm",
    "precio": 21703.0,
    "categoria": "COLGANTES",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "0306/CC",
    "descripcion": "Media esfera, ø 400 mm con capuchón",
    "precio": 25429.0,
    "categoria": "COLGANTES",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "0306/CD",
    "descripcion": "Media esfera, ø 400 mm con capuchón con radio",
    "precio": 24427.0,
    "categoria": "COLGANTES",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "0306/CE",
    "descripcion": "Media esfera, ø 400 mm con media esfera invertida. E27 x2",
    "precio": 50630.0,
    "categoria": "COLGANTES",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "0306/D",
    "descripcion": "Media esfera, ø 550 mm con tensor.E27 x2",
    "precio": 58446.0,
    "categoria": "COLGANTES",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "0306/DR",
    "descripcion": "Media esfera, ø 550 mm con reja. Con tensor.E27  x2",
    "precio": 64574.0,
    "categoria": "COLGANTES",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "0306/E",
    "descripcion": "Media esfera, ø 550 mm con capuchón y tensor.E27 x2",
    "precio": 76389.0,
    "categoria": "COLGANTES",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "0306/ER",
    "descripcion": "Media esfera, ø 550 mm con reja. Con tensor.E27  x2",
    "precio": 83111.0,
    "categoria": "COLGANTES",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "0307/A",
    "descripcion": "Campana ø300 mm",
    "precio": 13967.0,
    "categoria": "COLGANTES",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "0307/R",
    "descripcion": "Campana ø 300 mm con reja",
    "precio": 18525.0,
    "categoria": "COLGANTES",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "0311/A",
    "descripcion": "Galponero pintado, ø 280 mm",
    "precio": 21392.0,
    "categoria": "COLGANTES",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "0311/B",
    "descripcion": "Galponero pintado, ø 380 mm",
    "precio": 26118.0,
    "categoria": "COLGANTES",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "0316/",
    "descripcion": "Colgante con chimenea, ø330 mm",
    "precio": 18447.0,
    "categoria": "COLGANTES",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "0326/",
    "descripcion": "Colgante campana Ø350 mm",
    "precio": 10551.0,
    "categoria": "COLGANTES",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "0327/B",
    "descripcion": "Campana con detalle de chapa, ø 250 mm",
    "precio": 14995.0,
    "categoria": "COLGANTES",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "0329/",
    "descripcion": "Galponero de policarbonato, ø 310 mm",
    "precio": 43894.0,
    "categoria": "COLGANTES",
    "observaciones": "Policarbonato termoformado"
  },
  {
    "codigo": "0330/",
    "descripcion": "Galponero de policarbonato, ø 415 mm. E27/E40",
    "precio": 68516.0,
    "categoria": "COLGANTES",
    "observaciones": "Policarbonato termoformado"
  },
  {
    "codigo": "0331/",
    "descripcion": "Galponero de policarbonato, ø 560 mm. E27/E40",
    "precio": 99289.0,
    "categoria": "COLGANTES",
    "observaciones": "Policarbonato termoformado"
  },
  {
    "codigo": "0334/",
    "descripcion": "Colg. Galponero con pantalla ø 380 mm",
    "precio": 30896.0,
    "categoria": "COLGANTES",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "0334/C",
    "descripcion": "Colgante campana con detalle cinto, ø 380 mm",
    "precio": 36115.0,
    "categoria": "COLGANTES",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "0335/",
    "descripcion": "Colgante moderno con combinación de color , ø300 mm",
    "precio": 21416.0,
    "categoria": "COLGANTES",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "0338/1",
    "descripcion": "Colgante individual pantalla tubo",
    "precio": 7848.0,
    "categoria": "COLGANTES",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "0338/2",
    "descripcion": "Colgante tubo dos luces pantalla tubo, base redonda",
    "precio": 16830.0,
    "categoria": "COLGANTES",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "0338/3",
    "descripcion": "Colgante tubo tres luces pantalla tubo, base redonda",
    "precio": 24903.0,
    "categoria": "COLGANTES",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "0344/1",
    "descripcion": "Colgante Ø 216 mm capuchón polipropileno",
    "precio": 13137.0,
    "categoria": "COLGANTES",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "0344/2",
    "descripcion": "Colgante dos luces Ø 216 mm capuchón polipropileno",
    "precio": 28933.0,
    "categoria": "COLGANTES",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "0346/",
    "descripcion": "Colgante pagoda ø 350 mm",
    "precio": 8735.0,
    "categoria": "COLGANTES",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "371/E",
    "descripcion": "Colgante campana con detalle cinto, Ø 200 mm",
    "precio": 22010.0,
    "categoria": "COLGANTES",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "371/F",
    "descripcion": "Colgante campana redondo con cinto Ø 80 mm",
    "precio": 14339.0,
    "categoria": "COLGANTES",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "371/G",
    "descripcion": "Colgante campana redondo con cinto Ø 210 mm",
    "precio": 17927.0,
    "categoria": "COLGANTES",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "365/1",
    "descripcion": "Colgante campana redondo  Ø 80 mm",
    "precio": 12405.0,
    "categoria": "COLGANTES",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "365/2",
    "descripcion": "Colgante campana redondo 2 luces Ø80 mm",
    "precio": 19286.0,
    "categoria": "COLGANTES",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "365/3",
    "descripcion": "Colgante campana redondo 3 luces Ø80 mm",
    "precio": 32963.0,
    "categoria": "COLGANTES",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "365/4",
    "descripcion": "Colgante campana redondo 4 luces Ø80 mm",
    "precio": 40956.0,
    "categoria": "COLGANTES",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "0377/",
    "descripcion": "Colgante expreso Ø400 mm",
    "precio": 23184.0,
    "categoria": "COLGANTES",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "0377/B",
    "descripcion": "Colgante expreso Ø550 mm",
    "precio": 63117.0,
    "categoria": "COLGANTES",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "0379/",
    "descripcion": "Colgante diseño gajos cónica con 2 luces,  Ø525 mm altura 310mm",
    "precio": 117884.0,
    "categoria": "COLGANTES",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "0379/B",
    "descripcion": "Colgante diseño gajos cónica con 2 luces, Ø625 altura  350 mm",
    "precio": 125832.0,
    "categoria": "COLGANTES",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "0511/",
    "descripcion": "Colgante una luz",
    "precio": 8948.0,
    "categoria": "COLGANTES",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "511/4",
    "descripcion": "Colgante 4 luces",
    "precio": 26754.0,
    "categoria": "COLGANTES",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "9004/1",
    "descripcion": "Colg. Globo caño 10x1 Ø 60 cm. 1 Luz",
    "precio": 110443.0,
    "categoria": "COLGANTES",
    "observaciones": "Caño de Acero"
  },
  {
    "codigo": "9004/3",
    "descripcion": "Colg. Globo caño 10x1 Ø 60 cm. 3 Luces",
    "precio": 120359.0,
    "categoria": "COLGANTES",
    "observaciones": "Caño de Acero"
  },
  {
    "codigo": "512/",
    "descripcion": "Aplique de techo simple GU10",
    "precio": 7624.0,
    "categoria": "APLIQUES DE TECHO",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "513/",
    "descripcion": "Aplique de techo simple AR111",
    "precio": 9021.0,
    "categoria": "APLIQUES DE TECHO",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "514/",
    "descripcion": "Aplique de embutir orientable para lámpara AR111",
    "precio": 3585.0,
    "categoria": "APLIQUES DE TECHO",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "9001/",
    "descripcion": "Araña 8 brazos",
    "precio": 82034.0,
    "categoria": "APLIQUES DE TECHO",
    "observaciones": "Caño de Acero"
  },
  {
    "codigo": "9002/",
    "descripcion": "Araña 4 brazos",
    "precio": 45702.0,
    "categoria": "APLIQUES DE TECHO",
    "observaciones": "Caño de Acero"
  },
  {
    "codigo": "9003/2",
    "descripcion": "Araña 2 brazos",
    "precio": 27058.0,
    "categoria": "APLIQUES DE TECHO",
    "observaciones": "Caño de Acero"
  },
  {
    "codigo": "9003/3",
    "descripcion": "Araña 3 brazos",
    "precio": 35100.0,
    "categoria": "APLIQUES DE TECHO",
    "observaciones": "Caño de Acero"
  },
  {
    "codigo": "0110/1",
    "descripcion": "Spot  polipropileno AR111",
    "precio": 8181.0,
    "categoria": "SPOTS",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "179/1",
    "descripcion": "Cabezal 1 luz AR111 para bandeja o riel",
    "precio": 7089.0,
    "categoria": "SPOTS",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "174/1",
    "descripcion": "Spot pantalla tubo",
    "precio": 8701.0,
    "categoria": "SPOTS",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "165/1",
    "descripcion": "Spot moderno cabezal redondo móvil",
    "precio": 13037.0,
    "categoria": "SPOTS",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "0173/1",
    "descripcion": "Spot moderno combinado (2 colores)",
    "precio": 13220.0,
    "categoria": "SPOTS",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "0176/1",
    "descripcion": "Spot Poliprop pantalla tubo combinado",
    "precio": 7757.0,
    "categoria": "SPOTS",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "0177/1",
    "descripcion": "Spot Poliprop pantalla cuadrado combinado",
    "precio": 7757.0,
    "categoria": "SPOTS",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "4524/3",
    "descripcion": "Riel 50 cm largo  fijo 3 luces cabezal móvil AR111",
    "precio": 37220.0,
    "categoria": "SPOTS",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "4524/5",
    "descripcion": "Riel 80 cm largo  fijo 5 luces cabezal móvil AR111",
    "precio": 53940.0,
    "categoria": "SPOTS",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "4525/3",
    "descripcion": "Riel 50 cm largo  fijo 3 luces cabezal móvil E27",
    "precio": 39789.0,
    "categoria": "SPOTS",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "4525/5",
    "descripcion": "Riel 80 cm largo  fijo 5 luces cabezal móvil E27",
    "precio": 56959.0,
    "categoria": "SPOTS",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "4526/3",
    "descripcion": "Riel 50 cm largo  fijo 3 luces cabezal móvil GU10",
    "precio": 36200.0,
    "categoria": "SPOTS",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "4526/4",
    "descripcion": "Riel 50 cm largo  fijo 4 luces cabezal móvil GU10",
    "precio": 47418.0,
    "categoria": "SPOTS",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "4526/5",
    "descripcion": "Riel 80 cm largo  fijo 5 luces cabezal móvil GU10",
    "precio": 60733.0,
    "categoria": "SPOTS",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "4526/6",
    "descripcion": "Riel 80 cm largo  fijo 6 luces cabezal móvil GU10",
    "precio": 70822.0,
    "categoria": "SPOTS",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "I-401",
    "descripcion": "Lámpara portátil a batería con carga USB-C, 3 tonos de luz y brillo regulable (6–8 h de autonomía).",
    "precio": 30810.0,
    "categoria": "VELADORES / LÁMPARAS DE PIE",
    "observaciones": "Acero/Polipropileno Inyectado"
  },
  {
    "codigo": "I-402",
    "descripcion": "Lámpara portátil a batería con carga USB-C, 3 tonos de luz y brillo regulable (6–8 h de autonomía).",
    "precio": 30810.0,
    "categoria": "VELADORES / LÁMPARAS DE PIE",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "5211/A",
    "descripcion": "Velador base redonda GU10",
    "precio": 26577.0,
    "categoria": "VELADORES / LÁMPARAS DE PIE",
    "observaciones": "Caño de Acero"
  },
  {
    "codigo": "5211/D",
    "descripcion": "Velador base redonda con movimiento",
    "precio": 30405.0,
    "categoria": "VELADORES / LÁMPARAS DE PIE",
    "observaciones": "Caño de Acero"
  },
  {
    "codigo": "5211/E",
    "descripcion": "Velador mini bipin G9",
    "precio": 18761.0,
    "categoria": "VELADORES / LÁMPARAS DE PIE",
    "observaciones": "Caño de Acero"
  },
  {
    "codigo": "5211/F",
    "descripcion": "Velador mini bipin G9",
    "precio": 18761.0,
    "categoria": "VELADORES / LÁMPARAS DE PIE",
    "observaciones": "Caño de Acero"
  },
  {
    "codigo": "5211/G",
    "descripcion": "Velador mini bipin G9",
    "precio": 22272.0,
    "categoria": "VELADORES / LÁMPARAS DE PIE",
    "observaciones": "Caño de Acero"
  },
  {
    "codigo": "5212/A",
    "descripcion": "Velador trípode desarmable mesa de luz",
    "precio": 35867.0,
    "categoria": "VELADORES / LÁMPARAS DE PIE",
    "observaciones": "Caño de Acero"
  },
  {
    "codigo": "5212/B",
    "descripcion": "Velador trípode desarmable para escritorio",
    "precio": 37846.0,
    "categoria": "VELADORES / LÁMPARAS DE PIE",
    "observaciones": "Caño de Acero"
  },
  {
    "codigo": "5212/C",
    "descripcion": "Lámpara de pie trípode desarmable",
    "precio": 71071.0,
    "categoria": "VELADORES / LÁMPARAS DE PIE",
    "observaciones": "Caño de Acero"
  },
  {
    "codigo": "5349/C",
    "descripcion": "Lámpara de pie con media esfera de Ø550 mm desarmable",
    "precio": 102400.0,
    "categoria": "VELADORES / LÁMPARAS DE PIE",
    "observaciones": "Caño de Acero"
  },
  {
    "codigo": "5349/D",
    "descripcion": "Lámpara de pie con media esfera de Ø400 mm desarmable",
    "precio": 82067.0,
    "categoria": "VELADORES / LÁMPARAS DE PIE",
    "observaciones": "Caño de Acero"
  },
  {
    "codigo": "5350/",
    "descripcion": "Velador vintage combinación color",
    "precio": 25915.0,
    "categoria": "VELADORES / LÁMPARAS DE PIE",
    "observaciones": "Caño de Acero"
  },
  {
    "codigo": "5350/A",
    "descripcion": "Velador vintage, esfera de ø300mm",
    "precio": 40410.0,
    "categoria": "VELADORES / LÁMPARAS DE PIE",
    "observaciones": "Caño de Acero"
  },
  {
    "codigo": "5350/B",
    "descripcion": "Lámpara de pie vintage, alto 1600 mm",
    "precio": 71737.0,
    "categoria": "VELADORES / LÁMPARAS DE PIE",
    "observaciones": "Caño de Acero"
  },
  {
    "codigo": "5350/C",
    "descripcion": "Velador vintage, esfera de Ø210mm",
    "precio": 27267.0,
    "categoria": "VELADORES / LÁMPARAS DE PIE",
    "observaciones": "Caño de Acero"
  },
  {
    "codigo": "5350/D",
    "descripcion": "Velador bala con media esfera ø 300 mm",
    "precio": 49602.0,
    "categoria": "VELADORES / LÁMPARAS DE PIE",
    "observaciones": "Caño de Acero"
  },
  {
    "codigo": "4211/D",
    "descripcion": "Aplique para pared con horquilla",
    "precio": 24876.0,
    "categoria": "APLIQUES DE PARED",
    "observaciones": "Chapa de Hierro"
  },
  {
    "codigo": "4211/DC",
    "descripcion": "Aplique para pared con horquilla , cable velador",
    "precio": 27676.0,
    "categoria": "APLIQUES DE PARED",
    "observaciones": "Chapa de Hierro"
  },
  {
    "codigo": "4211/E",
    "descripcion": "Aplique para pared fijo ø 210 mm",
    "precio": 20528.0,
    "categoria": "APLIQUES DE PARED",
    "observaciones": "Chapa de Hierro"
  },
  {
    "codigo": "4211/EC",
    "descripcion": "Aplique para pared fijo , cable velador ø 210 mm",
    "precio": 23935.0,
    "categoria": "APLIQUES DE PARED",
    "observaciones": "Chapa de Hierro"
  },
  {
    "codigo": "4211/F",
    "descripcion": "Aplique para pared con horquilla ø 210 mm",
    "precio": 21116.0,
    "categoria": "APLIQUES DE PARED",
    "observaciones": "Chapa de Hierro"
  },
  {
    "codigo": "4211/FC",
    "descripcion": "Aplique para pared con horquilla , cable velador ø 210 mm",
    "precio": 24523.0,
    "categoria": "APLIQUES DE PARED",
    "observaciones": "Chapa de Hierro"
  },
  {
    "codigo": "4211/G",
    "descripcion": "Aplique para pared con horquilla ø 80 mm",
    "precio": 17537.0,
    "categoria": "APLIQUES DE PARED",
    "observaciones": "Chapa de Hierro"
  },
  {
    "codigo": "4504/",
    "descripcion": "Difusor de chapa recto orificio cuadrado",
    "precio": 14506.0,
    "categoria": "APLIQUES DE PARED",
    "observaciones": "Chapa de Hierro"
  },
  {
    "codigo": "4505/",
    "descripcion": "Difusor de chapa curvo orificio cuadrado",
    "precio": 14781.0,
    "categoria": "APLIQUES DE PARED",
    "observaciones": "Chapa de Hierro"
  },
  {
    "codigo": "4513/",
    "descripcion": "Aplique Bidireccional de chapa",
    "precio": 13019.0,
    "categoria": "APLIQUES DE PARED",
    "observaciones": "Chapa de Hierro"
  },
  {
    "codigo": "4514/",
    "descripcion": "Aplique de 1 luz con movimiento",
    "precio": 13544.0,
    "categoria": "APLIQUES DE PARED",
    "observaciones": "Chapa de Hierro"
  },
  {
    "codigo": "4515/",
    "descripcion": "Aplique de 1 luz con movimiento",
    "precio": 12603.0,
    "categoria": "APLIQUES DE PARED",
    "observaciones": "Chapa de Hierro"
  },
  {
    "codigo": "4516/",
    "descripcion": "Aplique de 1 luz con movimiento",
    "precio": 16523.0,
    "categoria": "APLIQUES DE PARED",
    "observaciones": "Chapa de Hierro"
  },
  {
    "codigo": "4518/",
    "descripcion": "Aplique de 1 luz con movimiento",
    "precio": 16245.0,
    "categoria": "APLIQUES DE PARED",
    "observaciones": "Chapa de Hierro"
  },
  {
    "codigo": "4519/",
    "descripcion": "Aplique de 1 luz con movimiento",
    "precio": 22572.0,
    "categoria": "APLIQUES DE PARED",
    "observaciones": "Chapa de Hierro"
  },
  {
    "codigo": "4521/",
    "descripcion": "Difusor GU10 x 2",
    "precio": 21460.0,
    "categoria": "APLIQUES DE PARED",
    "observaciones": "Chapa de Hierro"
  },
  {
    "codigo": "4522/",
    "descripcion": "Difusor GU10 x 2",
    "precio": 21460.0,
    "categoria": "APLIQUES DE PARED",
    "observaciones": "Chapa de Hierro"
  },
  {
    "codigo": "4523/",
    "descripcion": "Aplique 2 luces pared combinados",
    "precio": 19613.0,
    "categoria": "APLIQUES DE PARED",
    "observaciones": "Chapa de Hierro"
  },
  {
    "codigo": "4310/LP",
    "descripcion": "Bidireccional vidrio plano y lente  - E27 LED",
    "precio": 13901.0,
    "categoria": "BIDIRECCIONALES /APLIQUES  POLIPROPILENO",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "4310/PP",
    "descripcion": "Bidireccional vidrio plano x 2 - E27 LED",
    "precio": 12441.0,
    "categoria": "BIDIRECCIONALES /APLIQUES  POLIPROPILENO",
    "observaciones": ""
  },
  {
    "codigo": "4311/LP",
    "descripcion": "Bidireccional vidrio plano y lente  - E27 LED",
    "precio": 12156.0,
    "categoria": "BIDIRECCIONALES /APLIQUES  POLIPROPILENO",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "4311/PP",
    "descripcion": "Bidireccional vidrio plano x 2 - E27 LED",
    "precio": 11540.0,
    "categoria": "BIDIRECCIONALES /APLIQUES  POLIPROPILENO",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "4311/BLP",
    "descripcion": "Bidireccional vidrio plano y lente  - E27 LED",
    "precio": 14459.0,
    "categoria": "BIDIRECCIONALES /APLIQUES  POLIPROPILENO",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "4312/PP",
    "descripcion": "Bidireccional dos lámparas E27 LED Polipropileno",
    "precio": 13194.0,
    "categoria": "BIDIRECCIONALES /APLIQUES  POLIPROPILENO",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "4313/",
    "descripcion": "Aplique una luz E27 LED con visera",
    "precio": 11835.0,
    "categoria": "BIDIRECCIONALES /APLIQUES  POLIPROPILENO",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "4314/",
    "descripcion": "Aplique una luz E27",
    "precio": 10340.0,
    "categoria": "BIDIRECCIONALES /APLIQUES  POLIPROPILENO",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "4315/",
    "descripcion": "Aplique una luz E27",
    "precio": 10438.0,
    "categoria": "BIDIRECCIONALES /APLIQUES  POLIPROPILENO",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "4316/",
    "descripcion": "Unidireccional GU10 LED",
    "precio": 10907.0,
    "categoria": "BIDIRECCIONALES /APLIQUES  POLIPROPILENO",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "4316/2",
    "descripcion": "Bidireccional GU10 x2 LED",
    "precio": 13029.0,
    "categoria": "BIDIRECCIONALES /APLIQUES  POLIPROPILENO",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "4317/",
    "descripcion": "Unidireccional GU10 LED",
    "precio": 10907.0,
    "categoria": "BIDIRECCIONALES /APLIQUES  POLIPROPILENO",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "4317/2",
    "descripcion": "Bidireccional GU10 x2 LED",
    "precio": 13029.0,
    "categoria": "BIDIRECCIONALES /APLIQUES  POLIPROPILENO",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "4320/",
    "descripcion": "Aplique E27",
    "precio": 11517.0,
    "categoria": "BIDIRECCIONALES /APLIQUES  POLIPROPILENO",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "4321/",
    "descripcion": "Aplique E27",
    "precio": 11517.0,
    "categoria": "BIDIRECCIONALES /APLIQUES  POLIPROPILENO",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "4322/",
    "descripcion": "Aplique E27",
    "precio": 10259.0,
    "categoria": "BIDIRECCIONALES /APLIQUES  POLIPROPILENO",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "4323/",
    "descripcion": "Aplique apto pared y techo",
    "precio": 10260.0,
    "categoria": "BIDIRECCIONALES /APLIQUES  POLIPROPILENO",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "4324/",
    "descripcion": "Aplique E27 para pared",
    "precio": 12494,
    "categoria": "BIDIRECCIONALES /APLIQUES  POLIPROPILENO",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "4245/AP",
    "descripcion": "Hierro con 1 vidrio plano.",
    "precio": 20617.0,
    "categoria": "BIDIRECCIONALES/ UNIDIRECCIONALES  DE EXTERIOR",
    "observaciones": "Chapa de Hierro"
  },
  {
    "codigo": "4245/APP",
    "descripcion": "Hierro con 2 vidrios planos",
    "precio": 24662.0,
    "categoria": "BIDIRECCIONALES/ UNIDIRECCIONALES  DE EXTERIOR",
    "observaciones": ""
  },
  {
    "codigo": "4246/AP",
    "descripcion": "Hierro con 1 vidrio plano",
    "precio": 21973.0,
    "categoria": "BIDIRECCIONALES/ UNIDIRECCIONALES  DE EXTERIOR",
    "observaciones": "Chapa de Hierro"
  },
  {
    "codigo": "4246/APP",
    "descripcion": "Hierro con 2 vidrio plano",
    "precio": 25217.0,
    "categoria": "BIDIRECCIONALES/ UNIDIRECCIONALES  DE EXTERIOR",
    "observaciones": ""
  },
  {
    "codigo": "4247/RP",
    "descripcion": "Triangular con ranura, 1 vidrio plano",
    "precio": 24600.0,
    "categoria": "BIDIRECCIONALES/ UNIDIRECCIONALES  DE EXTERIOR",
    "observaciones": "Chapa de Hierro"
  },
  {
    "codigo": "4288/AP",
    "descripcion": "Hierro con 1 vidrio plano",
    "precio": 21654.0,
    "categoria": "BIDIRECCIONALES/ UNIDIRECCIONALES  DE EXTERIOR",
    "observaciones": "Chapa de Hierro"
  },
  {
    "codigo": "4288/APP",
    "descripcion": "Hierro con 2 vidrios planos",
    "precio": 24659.0,
    "categoria": "BIDIRECCIONALES/ UNIDIRECCIONALES  DE EXTERIOR",
    "observaciones": ""
  },
  {
    "codigo": "4288/RP",
    "descripcion": "Hierro con ranura, 1 vidrio plano",
    "precio": 22332.0,
    "categoria": "BIDIRECCIONALES/ UNIDIRECCIONALES  DE EXTERIOR",
    "observaciones": "Chapa de Hierro"
  },
  {
    "codigo": "4288/RPP",
    "descripcion": "Hierro con ranura,  2 vidrio plano",
    "precio": 25492.0,
    "categoria": "BIDIRECCIONALES/ UNIDIRECCIONALES  DE EXTERIOR",
    "observaciones": "Chapa de Hierro"
  },
  {
    "codigo": "4289/AP",
    "descripcion": "Hierro con 1 vidrio plano",
    "precio": 22094.0,
    "categoria": "BIDIRECCIONALES/ UNIDIRECCIONALES  DE EXTERIOR",
    "observaciones": "Chapa de Hierro"
  },
  {
    "codigo": "4289/APP",
    "descripcion": "Hierro con 2 vidrios planos",
    "precio": 25098.0,
    "categoria": "BIDIRECCIONALES/ UNIDIRECCIONALES  DE EXTERIOR",
    "observaciones": "Chapa de Hierro"
  },
  {
    "codigo": "4289/RP",
    "descripcion": "Hierro con ranura,  vidrio plano",
    "precio": 22771.0,
    "categoria": "BIDIRECCIONALES/ UNIDIRECCIONALES  DE EXTERIOR",
    "observaciones": "Chapa de Hierro"
  },
  {
    "codigo": "4289/RPP",
    "descripcion": "Hierro con ranura,  2 vidrio plano",
    "precio": 26036.0,
    "categoria": "BIDIRECCIONALES/ UNIDIRECCIONALES  DE EXTERIOR",
    "observaciones": "Chapa de Hierro"
  },
  {
    "codigo": "4266/",
    "descripcion": "Rectangular polipropileno con visera",
    "precio": 9502.0,
    "categoria": "TORTUGAS DE EXTERIOR",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "4267/",
    "descripcion": "Rectangular polipropileno",
    "precio": 8708.0,
    "categoria": "TORTUGAS DE EXTERIOR",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "4269/",
    "descripcion": "Tortuga redonda polipropileno con visera",
    "precio": 8775.0,
    "categoria": "TORTUGAS DE EXTERIOR",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "4270/",
    "descripcion": "Tortuga redonda polipropileno con reja",
    "precio": 8678.0,
    "categoria": "TORTUGAS DE EXTERIOR",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "4272/",
    "descripcion": "Tortuga totalmente en polipropileno aro alto",
    "precio": 8691.0,
    "categoria": "TORTUGAS DE EXTERIOR",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "4273/",
    "descripcion": "Tortuga totalmente en polipropileno aro alto con reja",
    "precio": 9711.0,
    "categoria": "TORTUGAS DE EXTERIOR",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "4274/",
    "descripcion": "Tortuga totalmente en polipropileno aro alto con visera",
    "precio": 10029.0,
    "categoria": "TORTUGAS DE EXTERIOR",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "4275/",
    "descripcion": "Tortuga totalmente en polipropileno aro bajo",
    "precio": 7565.0,
    "categoria": "TORTUGAS DE EXTERIOR",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "4278/",
    "descripcion": "Tortuga redonda polipropileno",
    "precio": 7401.0,
    "categoria": "TORTUGAS DE EXTERIOR",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "1103/",
    "descripcion": "Farol recto abierto abajo",
    "precio": 19241.0,
    "categoria": "FAROLES CON MENSULA",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "1106/B",
    "descripcion": "Hexagonal recto, abierto abajo",
    "precio": 20598.0,
    "categoria": "FAROLES CON MENSULA",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "1108/",
    "descripcion": "Rectangular abierto abajo",
    "precio": 52784.0,
    "categoria": "FAROLES CON MENSULA",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "1123/",
    "descripcion": "Abierto abajo cuadrado",
    "precio": 33084.0,
    "categoria": "FAROLES CON MENSULA",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "1157/",
    "descripcion": "Farola polipropileno Inyectado con mensula hierro",
    "precio": 123665.0,
    "categoria": "FAROLES CON MENSULA",
    "observaciones": "Polipropileno Inyectado/ con chapa de hierro"
  },
  {
    "codigo": "1158/",
    "descripcion": "Farola polipropileno Inyectado con mensula hierro",
    "precio": 112100.0,
    "categoria": "FAROLES CON MENSULA",
    "observaciones": "Polipropileno Inyectado/ con chapa de hierro"
  },
  {
    "codigo": "1159/",
    "descripcion": "Farola polipropileno Inyectado con mensula",
    "precio": 85909.0,
    "categoria": "FAROLES CON MENSULA",
    "observaciones": "Polipropileno Inyectado/ con chapa de hierro"
  },
  {
    "codigo": "1290/",
    "descripcion": "Farol cerrado, techo desmontable con ménsula",
    "precio": 17645.0,
    "categoria": "FAROLES CON MENSULA",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "1291/",
    "descripcion": "Aplique globo con ménsula curva",
    "precio": 20688.0,
    "categoria": "FAROLES CON MENSULA",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "1291/0",
    "descripcion": "Aplique globo con ménsula curva",
    "precio": 13423.0,
    "categoria": "FAROLES CON MENSULA",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "1292/",
    "descripcion": "Aplique globo vidrio burbuja con ménsula rizo",
    "precio": 21364.0,
    "categoria": "FAROLES CON MENSULA",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "1292/0",
    "descripcion": "Aplique globo con ménsula rizo",
    "precio": 15234.0,
    "categoria": "FAROLES CON MENSULA",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "1293/",
    "descripcion": "Farol 4 caras cerrado con ménsula rizo",
    "precio": 20009.0,
    "categoria": "FAROLES CON MENSULA",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "1294/",
    "descripcion": "Farol 4 caras abierto con ménsula",
    "precio": 17581.0,
    "categoria": "FAROLES CON MENSULA",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "1295/",
    "descripcion": "Farol 6 caras cerrado con ménsula",
    "precio": 18468.0,
    "categoria": "FAROLES CON MENSULA",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "1296/",
    "descripcion": "Farol 6 caras cerrado con ménsula rizo",
    "precio": 20330.0,
    "categoria": "FAROLES CON MENSULA",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "1297/",
    "descripcion": "Farol 6 caras abierto con ménsula",
    "precio": 18037.0,
    "categoria": "FAROLES CON MENSULA",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "1298/",
    "descripcion": "Farol 6 caras abierto con ménsula rizo",
    "precio": 19899.0,
    "categoria": "FAROLES CON MENSULA",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "1299/",
    "descripcion": "Farol 4 caras abierto con ménsula rizo",
    "precio": 19443.0,
    "categoria": "FAROLES CON MENSULA",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "1301/",
    "descripcion": "Aplique c/ ménsula, campana Ø 216 mm",
    "precio": 15468.0,
    "categoria": "FAROLES CON MENSULA",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "1302/",
    "descripcion": "Aplique c/ ménsula rizo, campana Ø 216 mm",
    "precio": 16753.0,
    "categoria": "FAROLES CON MENSULA",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "1219/",
    "descripcion": "Alumbrado pub. Tulipa policarbonato portalámpara E27/E40",
    "precio": 112802.0,
    "categoria": "FAROLES PARA COLUMNAS O POSTES",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "1220/",
    "descripcion": "Alumbrado pub. Tulipa policarbonato portalámpara E27/ E40",
    "precio": 93311.0,
    "categoria": "FAROLES PARA COLUMNAS O POSTES",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "1257/",
    "descripcion": "Farola polipropileno,tulipa policarbonato antivandálico. E27 / E40",
    "precio": 158165.0,
    "categoria": "FAROLES PARA COLUMNAS O POSTES",
    "observaciones": "Polipropileno Inyectado/ con chapa de hierro"
  },
  {
    "codigo": "1258/",
    "descripcion": "Farola polipropileno,tulipa policarbonato antivandálico. E27 / E40",
    "precio": 146553.0,
    "categoria": "FAROLES PARA COLUMNAS O POSTES",
    "observaciones": "Polipropileno Inyectado/ con chapa de hierro"
  },
  {
    "codigo": "1259/",
    "descripcion": "Farola polipropileno,tulipa policarbonato antivandálico. E27 / E40",
    "precio": 122675.0,
    "categoria": "FAROLES PARA COLUMNAS O POSTES",
    "observaciones": "Polipropileno Inyectado/ con chapa de hierro"
  },
  {
    "codigo": "2004/A",
    "descripcion": "Tulipa policarb., techo desmontable(caño 2\"o 2 ½\") E27/E40",
    "precio": 63494.0,
    "categoria": "FAROLES PARA COLUMNAS O POSTES",
    "observaciones": "Chapa de Hierro"
  },
  {
    "codigo": "2004/B",
    "descripcion": "Tulipa policarb., techo desmontable(caño 2 ½\" o 3 ½\") E27/E40",
    "precio": 138107.0,
    "categoria": "FAROLES PARA COLUMNAS O POSTES",
    "observaciones": "Chapa de Hierro"
  },
  {
    "codigo": "2108/",
    "descripcion": "Farol rectangular para columna  (caño 2\" o  2 ½ )",
    "precio": 38239.0,
    "categoria": "FAROLES PARA COLUMNAS O POSTES",
    "observaciones": "Chapa de Hierro"
  },
  {
    "codigo": "2123/",
    "descripcion": "Farol para columna puerta lateral (caño 2\")",
    "precio": 31624.0,
    "categoria": "FAROLES PARA COLUMNAS O POSTES",
    "observaciones": "Chapa de Hierro"
  },
  {
    "codigo": "2154/",
    "descripcion": "Iluminación pública con tulipa de policarbonato (caño 2 ½\" y 3\")",
    "precio": 102081.0,
    "categoria": "FAROLES PARA COLUMNAS O POSTES",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "2155/",
    "descripcion": "Iluminación pública con tulipa de policarbonato (caño 2 ½\" y 3\")",
    "precio": 115191.0,
    "categoria": "FAROLES PARA COLUMNAS O POSTES",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "2157/",
    "descripcion": "Iluminación pública inyectada en polipropileno con tulipa de policarbonato (caño 2 1/2\")",
    "precio": 89838.0,
    "categoria": "FAROLES PARA COLUMNAS O POSTES",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "2159/",
    "descripcion": "Iluminación pública inyectada en polipropileno con tulipa de policarbonato (caño 2 1/2\")",
    "precio": 63361.0,
    "categoria": "FAROLES PARA COLUMNAS O POSTES",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "2290/",
    "descripcion": "Cuatro caras, techo desmontable para columna de 2\"",
    "precio": 18697.0,
    "categoria": "FAROLES PARA COLUMNAS O POSTES",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "2295/",
    "descripcion": "Farol seis caras, techo desmontable para columna de 2\"",
    "precio": 19217.0,
    "categoria": "FAROLES PARA COLUMNAS O POSTES",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "2301/",
    "descripcion": "Aplique tulipa cerrada para columna de 2\"",
    "precio": 15822.0,
    "categoria": "FAROLES PARA COLUMNAS O POSTES",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "3103/",
    "descripcion": "Faro recto abierto abajo",
    "precio": 13789.0,
    "categoria": "FAROLES DE COLGAR",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "3106/B",
    "descripcion": "Hexagonal recto, abierto abajo",
    "precio": 22859.0,
    "categoria": "FAROLES DE COLGAR",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "3108/",
    "descripcion": "Abierto abajo",
    "precio": 38679.0,
    "categoria": "FAROLES DE COLGAR",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "3123/",
    "descripcion": "Abierto abajo",
    "precio": 31611.0,
    "categoria": "FAROLES DE COLGAR",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "3290/",
    "descripcion": "Farol cuatro caras cerrado, techo desmontable de colgar",
    "precio": 22819.0,
    "categoria": "FAROLES DE COLGAR",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "3294/",
    "descripcion": "Abierto abajo, techo desmontable de colgar",
    "precio": 22420.0,
    "categoria": "FAROLES DE COLGAR",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "3295/",
    "descripcion": "Farol seis caras cerrado, techo desmontable de colgar",
    "precio": 23348.0,
    "categoria": "FAROLES DE COLGAR",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "3297/",
    "descripcion": "Farol seis caras abierto, techo desmontable de colgar",
    "precio": 22526.0,
    "categoria": "FAROLES DE COLGAR",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "4103/",
    "descripcion": "Abierto abajo, caja recta",
    "precio": 13422.0,
    "categoria": "FAROLES DE APLICAR",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "4104/B",
    "descripcion": "Abierto abajo, caja cónica",
    "precio": 16683.0,
    "categoria": "FAROLES DE APLICAR",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "4108/",
    "descripcion": "Rectangular abierto abajo",
    "precio": 39814.0,
    "categoria": "FAROLES DE APLICAR",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "4123/",
    "descripcion": "Abierto abajo con  reflector dorado",
    "precio": 22747.0,
    "categoria": "FAROLES DE APLICAR",
    "observaciones": "Chapa de hierro"
  },
  {
    "codigo": "4290/",
    "descripcion": "Farol cuatro caras cerrado, techo desmontable de aplicar",
    "precio": 16433.0,
    "categoria": "FAROLES DE APLICAR",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "4294/",
    "descripcion": "Farol cuatro caras abierto, techo desmontable de aplicar",
    "precio": 16200.0,
    "categoria": "FAROLES DE APLICAR",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "4295/",
    "descripcion": "Farol seis caras cerrado, techo desmontable de aplicar",
    "precio": 16852.0,
    "categoria": "FAROLES DE APLICAR",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "4297/",
    "descripcion": "Farol seis caras abierto, techo desmontable de aplicar",
    "precio": 16704.0,
    "categoria": "FAROLES DE APLICAR",
    "observaciones": "Polipropileno Inyectado"
  },
  {
    "codigo": "7005/A",
    "descripcion": "Farola con difusor de polipropileno opal. H 370 mm",
    "precio": 25942.0,
    "categoria": "ILUMINACIÓN DE EXTERIOR",
    "observaciones": "Caño 60 mm x 60 mm"
  },
  {
    "codigo": "7005/B",
    "descripcion": "Farola con difusor de polipropileno opal. H 630 mm",
    "precio": 35876.0,
    "categoria": "ILUMINACIÓN DE EXTERIOR",
    "observaciones": ""
  },
  {
    "codigo": "7003/X",
    "descripcion": "Farola con difusor de polipropileno opal. H 500 mm",
    "precio": 49649.0,
    "categoria": "ILUMINACIÓN DE EXTERIOR",
    "observaciones": "Hierro"
  },
  {
    "codigo": "9290/C",
    "descripcion": "Farola completa con base polipropileno columna hierro 8006/0 con farol 2290. Altura 2 m columna + Farol",
    "precio": 116727.0,
    "categoria": "FAROLAS ARMADAS EXTERIOR  ECONÓMICAS",
    "observaciones": "Hierro/  Polipropileno Inyectado"
  },
  {
    "codigo": "9290/D",
    "descripcion": "Farola completa con base polipropileno columna hierro 8006/A con farol 2290 . Altura 2,5 m columna + Farol",
    "precio": 124053.0,
    "categoria": "FAROLAS ARMADAS EXTERIOR  ECONÓMICAS",
    "observaciones": "Hierro/  Polipropileno Inyectado"
  },
  {
    "codigo": "9295/C",
    "descripcion": "Farola completa con base polipropileno columna hierro 8006/0 con farol 2295. Altura 2 m columna + Farol",
    "precio": 117175.0,
    "categoria": "FAROLAS ARMADAS EXTERIOR  ECONÓMICAS",
    "observaciones": "Hierro/  Polipropileno Inyectado"
  },
  {
    "codigo": "9295/D",
    "descripcion": "Farola completa con base polipropileno columna hierro 8006/A con farol 2295 . Altura 2,5 m columna + Farol",
    "precio": 125143.0,
    "categoria": "FAROLAS ARMADAS EXTERIOR  ECONÓMICAS",
    "observaciones": "Hierro/  Polipropileno Inyectado"
  },
  {
    "codigo": "9301/C",
    "descripcion": "Farola completa con base polipropileno columna hierro 8006/0 con farol 2301. Altura 2 m columna + Farol",
    "precio": 113780.0,
    "categoria": "FAROLAS ARMADAS EXTERIOR  ECONÓMICAS",
    "observaciones": "Hierro/  Polipropileno Inyectado"
  },
  {
    "codigo": "9301/D",
    "descripcion": "Farola completa con base polipropileno columna hierro 8006/A con farol 2301 . Altura 2,5 m columna + Farol",
    "precio": 119225.0,
    "categoria": "FAROLAS ARMADAS EXTERIOR  ECONÓMICAS",
    "observaciones": "Hierro/  Polipropileno Inyectado"
  },
  {
    "codigo": "9290/A",
    "descripcion": "Farola completa con base polipropileno columna hierro 8006/0 y conjunto de faroles 1290. Altura 2 m columna + Farol",
    "precio": 139663.0,
    "categoria": "FAROLAS ARMADAS EXTERIOR  ECONÓMICAS",
    "observaciones": "Hierro/  Polipropileno Inyectado"
  },
  {
    "codigo": "9290/B",
    "descripcion": "Farola completa con base polipropileno columna hierro 8006/A y conjunto de faroles 1290. Altura 2,5 m columna + Farol",
    "precio": 146846.0,
    "categoria": "FAROLAS ARMADAS EXTERIOR  ECONÓMICAS",
    "observaciones": "Hierro/  Polipropileno Inyectado"
  },
  {
    "codigo": "9291/A",
    "descripcion": "Farola completa con base polipropileno columna hierro 8006/0 y conjunto de faroles 1291. Altura 2 m columna + Farol",
    "precio": 145648.0,
    "categoria": "FAROLAS ARMADAS EXTERIOR  ECONÓMICAS",
    "observaciones": "Hierro/  Polipropileno Inyectado"
  },
  {
    "codigo": "9291/B",
    "descripcion": "Farola completa con base polipropileno columna hierro 8006/A y conjunto de faroles 1291. Altura 2,5 m columna + Farol",
    "precio": 153616.0,
    "categoria": "FAROLAS ARMADAS EXTERIOR  ECONÓMICAS",
    "observaciones": "Hierro/  Polipropileno Inyectado"
  },
  {
    "codigo": "9294/A",
    "descripcion": "Farola completa con base polipropileno columna hierro 8006/0 y conjunto de faroles 1294. Altura 2 m columna + Farol",
    "precio": 139434.0,
    "categoria": "FAROLAS ARMADAS EXTERIOR  ECONÓMICAS",
    "observaciones": "Hierro/  Polipropileno Inyectado"
  },
  {
    "codigo": "9294/B",
    "descripcion": "Farola completa con base polipropileno columna hierro 8006/A y conjunto de faroles 1294. Altura 2,5 m columna + Farol",
    "precio": 147402.0,
    "categoria": "FAROLAS ARMADAS EXTERIOR  ECONÓMICAS",
    "observaciones": "Hierro/  Polipropileno Inyectado"
  },
  {
    "codigo": "9295/A",
    "descripcion": "Farola completa con base polipropileno columna hierro 8006/0 y conjunto de faroles 1295. Altura 2 m columna + Farol",
    "precio": 141208.0,
    "categoria": "FAROLAS ARMADAS EXTERIOR  ECONÓMICAS",
    "observaciones": "Hierro/  Polipropileno Inyectado"
  },
  {
    "codigo": "9295/B",
    "descripcion": "Farola completa con base polipropileno columna hierro 8006/A y conjunto de faroles 1295. Altura 2,5 m columna + Farol",
    "precio": 149176.0,
    "categoria": "FAROLAS ARMADAS EXTERIOR  ECONÓMICAS",
    "observaciones": "Hierro/  Polipropileno Inyectado"
  },
  {
    "codigo": "9297/A",
    "descripcion": "Farola completa con base polipropileno columna hierro 8006/0 y conjunto de faroles 1297. Altura 2 m columna + Farol",
    "precio": 140346.0,
    "categoria": "FAROLAS ARMADAS EXTERIOR  ECONÓMICAS",
    "observaciones": "Hierro/  Polipropileno Inyectado"
  },
  {
    "codigo": "9297/B",
    "descripcion": "Farola completa con base polipropileno columna hierro 8006/A y conjunto de faroles 1297. Altura 2,5 m columna + Farol",
    "precio": 148314.0,
    "categoria": "FAROLAS ARMADAS EXTERIOR  ECONÓMICAS",
    "observaciones": "Hierro/  Polipropileno Inyectado"
  },
  {
    "codigo": "9301/A",
    "descripcion": "Farola completa con base polipropileno columna hierro 8006/0 y conjunto de faroles 1301. Altura 2 m columna + Farol",
    "precio": 135208.0,
    "categoria": "FAROLAS ARMADAS EXTERIOR  ECONÓMICAS",
    "observaciones": "Hierro/  Polipropileno Inyectado"
  },
  {
    "codigo": "9301/B",
    "descripcion": "Farola completa con base polipropileno columna hierro 8006/A y conjunto de faroles 1301. Altura 2,5 m columna + Farol",
    "precio": 143176.0,
    "categoria": "FAROLAS ARMADAS EXTERIOR  ECONÓMICAS",
    "observaciones": "Hierro/  Polipropileno Inyectado"
  },
  {
    "codigo": "6001/",
    "descripcion": "Adaptador para pilar de chapa para caño 2\"",
    "precio": 7813.0,
    "categoria": "ACCESORIOS",
    "observaciones": ""
  },
  {
    "codigo": "6003/",
    "descripcion": "Cadena de 1 metro de largo pintada todos los colores",
    "precio": 6314.0,
    "categoria": "ACCESORIOS",
    "observaciones": ""
  },
  {
    "codigo": "6005/",
    "descripcion": "Perillón o chupete columna doble en 3\"o 3\"1/2",
    "precio": 9978.0,
    "categoria": "ACCESORIOS",
    "observaciones": ""
  },
  {
    "codigo": "6006/",
    "descripcion": "Abrazadera  para columna de 2\" (dos juegos)",
    "precio": 8603.0,
    "categoria": "ACCESORIOS",
    "observaciones": ""
  },
  {
    "codigo": "6010/",
    "descripcion": "Abrazadera  para columna de 2 1/2\" (dos juegos)",
    "precio": 14257.0,
    "categoria": "ACCESORIOS",
    "observaciones": ""
  },
  {
    "codigo": "6011/",
    "descripcion": "Abrazadera  para columna de 3\" (dos juegos)",
    "precio": 21149.0,
    "categoria": "ACCESORIOS",
    "observaciones": ""
  },
  {
    "codigo": "6012/",
    "descripcion": "Abrazadera  para columna de 3 1/2\" (dos juegos)",
    "precio": 29124.0,
    "categoria": "ACCESORIOS",
    "observaciones": ""
  },
  {
    "codigo": "6016/",
    "descripcion": "Adaptador para columna doble farol polipropileno",
    "precio": 6428.0,
    "categoria": "ACCESORIOS",
    "observaciones": ""
  },
  {
    "codigo": "6019/",
    "descripcion": "Repuesto globo burbuja",
    "precio": 8239.0,
    "categoria": "ACCESORIOS",
    "observaciones": ""
  },
  {
    "codigo": "6020/",
    "descripcion": "Adaptador esquinero",
    "precio": 5263.0,
    "categoria": "ACCESORIOS",
    "observaciones": ""
  },
  {
    "codigo": "6023/",
    "descripcion": "Tapa policarbonato Ø 415 mm",
    "precio": 33966.0,
    "categoria": "ACCESORIOS",
    "observaciones": ""
  },
  {
    "codigo": "6024/",
    "descripcion": "Tapa policarbonato Ø 540",
    "precio": 43218.0,
    "categoria": "ACCESORIOS",
    "observaciones": ""
  },
  {
    "codigo": "6025/",
    "descripcion": "Cable adicional por metro",
    "precio": 1753.0,
    "categoria": "ACCESORIOS",
    "observaciones": ""
  },
  {
    "codigo": "6027/",
    "descripcion": "Tensor de alambre de acero por metro",
    "precio": 1008.0,
    "categoria": "ACCESORIOS",
    "observaciones": ""
  },
  {
    "codigo": "6029/",
    "descripcion": "Placa led 18 W imantada, luz neutra",
    "precio": 7546.0,
    "categoria": "ACCESORIOS",
    "observaciones": ""
  },
  {
    "codigo": "6030/C",
    "descripcion": "Placa led 24 W imantada, luz cálida Ø 17 cm",
    "precio": 9410.0,
    "categoria": "ACCESORIOS",
    "observaciones": ""
  },
  {
    "codigo": "6030/D",
    "descripcion": "Placa led 24 W imantada, luz fría Ø 17 cm",
    "precio": 9410.0,
    "categoria": "ACCESORIOS",
    "observaciones": ""
  },
  {
    "codigo": "8003/",
    "descripcion": "Caño hierro 5\" base 3/16 - Caño recto 3½",
    "precio": 219191.69,
    "categoria": "COLUMNAS (FABRICACION A PEDIDO)",
    "observaciones": ""
  },
  {
    "codigo": "8005/P",
    "descripcion": "Caño hierro 5\" base 3/16 - Columna curva con boca de inspección de 3½ y 2½\"",
    "precio": 344317.6,
    "categoria": "COLUMNAS (FABRICACION A PEDIDO)",
    "observaciones": ""
  },
  {
    "codigo": "8005/PD",
    "descripcion": "Caño hierro 5\" base 3/16 - Columna doble curva con boca de inspección de 3½ y 2½\"",
    "precio": 415341.73,
    "categoria": "COLUMNAS (FABRICACION A PEDIDO)",
    "observaciones": ""
  },
  {
    "codigo": "8006/",
    "descripcion": "Caño hierro 5\" base 3/16 - Boca de inspección -  Travesaño  (Intermedio Exterior)",
    "precio": 295521.67,
    "categoria": "COLUMNAS (FABRICACION A PEDIDO)",
    "observaciones": ""
  },
  {
    "codigo": "8007/",
    "descripcion": "Caño hierro 5\" base 3/16 - Caño recto recto 3½ (Intermedio Exterior)",
    "precio": 245663.12,
    "categoria": "COLUMNAS (FABRICACION A PEDIDO)",
    "observaciones": ""
  },
  {
    "codigo": "8008/",
    "descripcion": "Caño hierro 3½ de enterrar - Caño recto 2½ (Intermedio soldado)",
    "precio": 129329.72,
    "categoria": "COLUMNAS (FABRICACION A PEDIDO)",
    "observaciones": ""
  },
  {
    "codigo": "8008/E",
    "descripcion": "Caño hierro 3½ de enterrar con curva - Curva 2½ (Intermedio soldado)",
    "precio": 206734.36,
    "categoria": "COLUMNAS (FABRICACION A PEDIDO)",
    "observaciones": ""
  },
  {
    "codigo": "8009/A",
    "descripcion": "Fundición Aluminio 92 cm - Con boca de inspección, alojamiento para balasto.",
    "precio": 251092.63,
    "categoria": "COLUMNAS (FABRICACION A PEDIDO)",
    "observaciones": ""
  },
  {
    "codigo": "8009/B",
    "descripcion": "Fundición Aluminio 92 cm - Con boca de inspección, alojamiento para balasto.",
    "precio": 280873.5,
    "categoria": "COLUMNAS (FABRICACION A PEDIDO)",
    "observaciones": ""
  },
  {
    "codigo": "8011/A",
    "descripcion": "Fundición. Aluminio 63 cm - Boca de inspección, caño de 3 y 2\"",
    "precio": 210599.79,
    "categoria": "COLUMNAS (FABRICACION A PEDIDO)",
    "observaciones": ""
  },
  {
    "codigo": "8011/B",
    "descripcion": "Fundición. Aluminio 63 cm - Boca de inspección, caño de 3 y 2\"",
    "precio": 229294.33,
    "categoria": "COLUMNAS (FABRICACION A PEDIDO)",
    "observaciones": ""
  },
  {
    "codigo": "8018/A",
    "descripcion": "Fundición Aluminio 92 cm - Con boca de inspección, Caño 2 ½\" alojamiento para balasto.",
    "precio": 243427.39,
    "categoria": "COLUMNAS (FABRICACION A PEDIDO)",
    "observaciones": ""
  },
  {
    "codigo": "8018/B",
    "descripcion": "Fundición Aluminio 92 cm - Con boca de inspección, Caño 2 ½\" alojamiento para balasto.",
    "precio": 256463.04,
    "categoria": "COLUMNAS (FABRICACION A PEDIDO)",
    "observaciones": ""
  },
  {
    "codigo": "8018/C",
    "descripcion": "Fundición Aluminio 92 cm - Con boca de inspección, curva adherida, alojamiento para balasto.",
    "precio": 425269.5,
    "categoria": "COLUMNAS (FABRICACION A PEDIDO)",
    "observaciones": ""
  },
  {
    "codigo": "8020/A",
    "descripcion": "Fundición de aluminio - Sin boca de inspección. Caño 2½\"",
    "precio": 202266.64,
    "categoria": "COLUMNAS (FABRICACION A PEDIDO)",
    "observaciones": ""
  },
  {
    "codigo": "8020/B",
    "descripcion": "Fundición de aluminio - Sin boca de inspección. Caño 2½\"",
    "precio": 215302.3,
    "categoria": "COLUMNAS (FABRICACION A PEDIDO)",
    "observaciones": ""
  },
  {
    "codigo": "8023/A",
    "descripcion": "Fund. Aluminio plana - Sin boca de inspección. Caño 2\"",
    "precio": 68232.78,
    "categoria": "COLUMNAS (FABRICACION A PEDIDO)",
    "observaciones": ""
  },
  {
    "codigo": "8024/B",
    "descripcion": "Fund. Aluminio plana Grande - Sin boca de inspección. Caño 2½\"",
    "precio": 93317.49,
    "categoria": "COLUMNAS (FABRICACION A PEDIDO)",
    "observaciones": ""
  },
  {
    "codigo": "8034/",
    "descripcion": "Fundición Aluminio 92 cm - Boca de inspección -  Travesaño",
    "precio": 300759.78,
    "categoria": "COLUMNAS (FABRICACION A PEDIDO)",
    "observaciones": ""
  },
  {
    "codigo": "8034/D",
    "descripcion": "Fundición Aluminio 92 cm - Boca de inspección -  Travesaño",
    "precio": 325925.21,
    "categoria": "COLUMNAS (FABRICACION A PEDIDO)",
    "observaciones": ""
  },
  {
    "codigo": "8036/",
    "descripcion": "Caño hierro 5\" base 3/16 - Caño recto de 3½ (Intermedio Soldado)",
    "precio": 187661.19,
    "categoria": "COLUMNAS (FABRICACION A PEDIDO)",
    "observaciones": ""
  },
  {
    "codigo": "8036/P",
    "descripcion": "Caño hierro 5\" base 3/16 - Caño con curva adherida (Intermedio  Soldado)",
    "precio": 287167.97,
    "categoria": "COLUMNAS (FABRICACION A PEDIDO)",
    "observaciones": ""
  },
  {
    "codigo": "8036/PD",
    "descripcion": "Caño hierro 5\" base 3/16 - Caño con dos curvas adheridas (Intermedio Soldado)",
    "precio": 462332.57,
    "categoria": "COLUMNAS (FABRICACION A PEDIDO)",
    "observaciones": ""
  },
  {
    "codigo": "8050/",
    "descripcion": "Curva caño 2½, Ø 800 mm - Incluye ménsula omega o cunas.",
    "precio": 112752.47,
    "categoria": "COLUMNAS (FABRICACION A PEDIDO)",
    "observaciones": ""
  },
  {
    "codigo": "8051/",
    "descripcion": "Base de aluminio soldada - Caño de hierro de 3½ (Sin intermedio)",
    "precio": 307259.78,
    "categoria": "COLUMNAS (FABRICACION A PEDIDO)",
    "observaciones": ""
  },
  {
    "codigo": "8052/",
    "descripcion": "Base de aluminio soldada - Caño de hierro de 2½. (Sin  intermedio)",
    "precio": 142954.4,
    "categoria": "COLUMNAS (FABRICACION A PEDIDO)",
    "observaciones": ""
  },
  {
    "codigo": "8053/",
    "descripcion": "Caño hierro 5\" base 3/16 - Caño de 3½ curva. Col. con intermedios soldados.",
    "precio": 244976.57,
    "categoria": "COLUMNAS (FABRICACION A PEDIDO)",
    "observaciones": ""
  },
  {
    "codigo": "8054/",
    "descripcion": "Caño hierro 5\" base 3/16 - Caño de 3½, 2½  travesaño de 2\". Col. con intermedios soldados",
    "precio": 216140.78,
    "categoria": "COLUMNAS (FABRICACION A PEDIDO)",
    "observaciones": ""
  },
  {
    "codigo": "8055/",
    "descripcion": "Caño hierro 5\" base 3/16 - Caño de 3½, (Intermedio soldado)",
    "precio": 224107.25,
    "categoria": "COLUMNAS (FABRICACION A PEDIDO)",
    "observaciones": ""
  },
  {
    "codigo": "8056/",
    "descripcion": "Base de caño 3 ½\" - Caño 2½ (Intermedio soldado)",
    "precio": 148970.47,
    "categoria": "COLUMNAS (FABRICACION A PEDIDO)",
    "observaciones": ""
  },
  {
    "codigo": "8056/P",
    "descripcion": "Base de caño 3 ½\" - Curva simple 2½ (Intermedio soldado)",
    "precio": 230130.08,
    "categoria": "COLUMNAS (FABRICACION A PEDIDO)",
    "observaciones": ""
  },
  {
    "codigo": "8056/PD",
    "descripcion": "Base de caño 3 ½\" - Curva doble 2½   (Intermedio soldado)",
    "precio": 330100.49,
    "categoria": "COLUMNAS (FABRICACION A PEDIDO)",
    "observaciones": ""
  },
  {
    "codigo": "0110/2",
    "descripcion": "Spot dos luces, horquilla polipropileno AR111",
    "precio": 15896.0,
    "categoria": "SPOTS",
    "observaciones": ""
  },
  {
    "codigo": "0173/2",
    "descripcion": "Spot 2 luces para lámpara GU10",
    "precio": 22236.0,
    "categoria": "SPOTS",
    "observaciones": ""
  },
  {
    "codigo": "0173/3",
    "descripcion": "Spot 3 luces para lámpara GU10",
    "precio": 32850.0,
    "categoria": "SPOTS",
    "observaciones": ""
  },
  {
    "codigo": "0173/4",
    "descripcion": "Spot 4 luces para lámpara GU10",
    "precio": 42290.0,
    "categoria": "SPOTS",
    "observaciones": ""
  },
  {
    "codigo": "0174/2",
    "descripcion": "Spot dos luces pantalla tubo, horquilla polipropileno",
    "precio": 16487.0,
    "categoria": "SPOTS",
    "observaciones": ""
  },
  {
    "codigo": "0174/3",
    "descripcion": "Spot tres luces pantalla tubo, horquilla polipropileno",
    "precio": 23291.0,
    "categoria": "SPOTS",
    "observaciones": ""
  },
  {
    "codigo": "0165/2",
    "descripcion": "Spot moderno cabezal redondo móvil 2 luces E27",
    "precio": 21907.0,
    "categoria": "SPOTS",
    "observaciones": ""
  },
  {
    "codigo": "0165/3",
    "descripcion": "Spot moderno cabezal redondo móvil 3 luces E27",
    "precio": 29750.0,
    "categoria": "SPOTS",
    "observaciones": ""
  },
  {
    "codigo": "0176/2",
    "descripcion": "Spot polipropileno pantalla tubo 2 luces GU10",
    "precio": 15771.0,
    "categoria": "SPOTS",
    "observaciones": ""
  },
  {
    "codigo": "0176/3",
    "descripcion": "Spot polipropileno pantalla tubo 3 luces GU10",
    "precio": 22059.0,
    "categoria": "SPOTS",
    "observaciones": ""
  },
  {
    "codigo": "0176/4",
    "descripcion": "Spot polipropileno pantalla tubo 4 luces GU10",
    "precio": 26337.0,
    "categoria": "SPOTS",
    "observaciones": ""
  },
  {
    "codigo": "0177/2",
    "descripcion": "Spot polipropileno pantalla cuadrado 2 luces GU10",
    "precio": 15771.0,
    "categoria": "SPOTS",
    "observaciones": ""
  },
  {
    "codigo": "0177/3",
    "descripcion": "Spot polipropileno pantalla cuadrado 3 luces GU10",
    "precio": 22059.0,
    "categoria": "SPOTS",
    "observaciones": ""
  },
  {
    "codigo": "0177/4",
    "descripcion": "Spot polipropileno pantalla cuadrado 4 luces GU10",
    "precio": 26337.0,
    "categoria": "SPOTS",
    "observaciones": ""
  },
  {
    "codigo": "1202/",
    "descripcion": "Luminaria pública luz indirecta",
    "precio": 113562.0,
    "categoria": "ILUMINACIÓN DE EXTERIOR",
    "observaciones": ""
  },
  {
    "codigo": "8006/0",
    "descripcion": "Columna base polipropileno, caño 3 1/2\"x  1 m ,caño 2” x 1  m. Altura final 2 m",
    "precio": 97958,
    "categoria": "COLUMNAS (FABRICACION A PEDIDO)",
    "observaciones": ""
  },
  {
    "codigo": "8007/0",
    "descripcion": "Columna base polipropileno, caño 3 1/2\"x  1 m ,caño 2” 1/2 x 2 m. Altura final 2 m",
    "precio": 108541,
    "categoria": "COLUMNAS (FABRICACION A PEDIDO)",
    "observaciones": ""
  },
  {
    "codigo": "8036/A",
    "descripcion": "Caño de hierro de 5\" 1 m, caño recto de 3½\". Altura total: 4 m",
    "precio": 268090,
    "categoria": "COLUMNAS (FABRICACION A PEDIDO)",
    "observaciones": ""
  },
  {
    "codigo": "8037/",
    "descripcion": "Columna de caño de hierro de 5\", con base de 1 m, tramo recto de 3½\" y curva adherida",
    "precio": 335298,
    "categoria": "COLUMNAS (FABRICACION A PEDIDO)",
    "observaciones": ""
  },
  {
    "codigo": "8037/D",
    "descripcion": "Columna de caño de hierro de 5\", con base de 1 m, tramo recto de 3½\" y curva doble adherida",
    "precio": 426146,
    "categoria": "COLUMNAS (FABRICACION A PEDIDO)",
    "observaciones": ""
  },
  {
    "codigo": "8038/",
    "descripcion": "Caño de hierro de 5\", base de 1 m, caño recto de 3½\"  travesaño",
    "precio": 300859,
    "categoria": "COLUMNAS (FABRICACION A PEDIDO)",
    "observaciones": ""
  },
  {
    "codigo": "8038/D",
    "descripcion": "Caño de hierro de 5\", base de 1 m, caño recto de 3½\"  travesaño doble",
    "precio": 332723,
    "categoria": "COLUMNAS (FABRICACION A PEDIDO)",
    "observaciones": ""
  },
  {
    "codigo": "8006/A",
    "descripcion": "Columna base polipropileno, caño 3 1/2\"x  1 m ,caño 2” x 1,5 m. Altura final 2,5 m",
    "precio": 105926.0,
    "categoria": "COLUMNAS (FABRICACION A PEDIDO)",
    "observaciones": ""
  },
  {
    "codigo": "8006/B",
    "descripcion": "Columna base polipropileno, caño 3 1/2\"x  1 m ,caño 2 \" x 2 m. Altura final  3 m",
    "precio": 113572.0,
    "categoria": "COLUMNAS (FABRICACION A PEDIDO)",
    "observaciones": ""
  },
  {
    "codigo": "8007/A",
    "descripcion": "Columna base polipropileno, caño 3 1/2\"x  1 m ,caño 2” 1/2 x 2 m. Altura final 2,5 m",
    "precio": 124819.0,
    "categoria": "COLUMNAS (FABRICACION A PEDIDO)",
    "observaciones": ""
  },
  {
    "codigo": "8007/B",
    "descripcion": "Columna base polipropileno, caño 3 1/2\"x  1 m ,caño 2\"  1/2 x 2,5 m. Altura final  3 m",
    "precio": 138320.0,
    "categoria": "COLUMNAS (FABRICACION A PEDIDO)",
    "observaciones": ""
  }
];

const LISTA_NOMBRE = "Lista N.º 183 – Octubre 2026";
