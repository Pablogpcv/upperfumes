const WHATSAPP="573005598061";   // número de la tienda (se puede cambiar en Admin > Empresa)
const MIN_MAYOR=6;
const DESC_MIN=6;          // desde cuántos perfumes en el carrito aplica el descuento
const DESC_VOL=10;         // porcentaje de descuento por volumen (cámbialo aquí)
/* ===== Black Friday (se apaga sola al pasar la fecha "hasta") =====
   El descuento de cada perfume se guarda en su campo "promo" (Admin > Inventario). Mientras dure Black Friday
   se pausa el descuento por volumen y la página muestra el banner y la cuenta regresiva. */
const BF={on:true,pct:20,hasta:"2026-12-04T23:59:59-05:00",fin:"4 de diciembre"};
const bfOn=()=>BF.on&&Date.now()<new Date(BF.hasta).getTime();
const REPO_GH="Pablogpcv/upperfumes";   // para leer solas las capturas de assets/img/clientes/

/* ===== Contenido de la portada (edítalo aquí) ===== */
const ANUNCIOS=["Envíos a todo Colombia",`Lleva ${DESC_MIN} o más perfumes y obtén ${DESC_VOL}% de descuento`,"Asesoría gratis por WhatsApp"];
const DESTACADOS=[49,10,18,15,2,12,24,5,47,53];   // ids de "Los más pedidos"
const NUEVOS=10;                                 // cuántos mostrar en "Recién llegados" (los últimos agregados)
// Clientes felices: sube las capturas a la carpeta assets/img/clientes/ del repositorio y aparecen solas.
// Si prefieres escogerlas a mano, escribe aquí sus rutas (ej: "assets/img/clientes/1.jpg") y se usará esta lista.
const TESTIMONIOS=[];
// Videos de TikTok: pega los enlaces de los videos. Si está vacía, la sección no aparece.
// Ej: "https://www.tiktok.com/@upperfumes/video/7300000000000000000"
const TIKTOK_VIDEOS=[];
const REDES={instagram:"",tiktok:""};
/* ===== Descripciones ampliadas de cada perfume (por id) =====
   t: descripción · o: ocasiones · c: clima · i: intensidad (Suave, Moderada, Intensa) */
const FICHA_TXT={
1:{t:"Uomo Born in Roma es la elegancia italiana en clave moderna. Abre con la frescura verde de la hoja de violeta y la salvia, y se asienta en un vetiver ahumado que le da carácter sin perder suavidad. Un perfume pulido, fácil de llevar y que deja una impresión de hombre seguro y cuidado.",o:["Oficina","Citas","Día a día"],c:"Todo el año",i:"Moderada"},
2:{t:"Good Girl juega con el contraste entre luz y sombra: la almendra y la tuberosa aportan una dulzura luminosa, mientras el cacao le da un fondo profundo y seductor. Es femenino, atrevido y muy reconocible, de esos perfumes que hacen que te pregunten qué llevas puesto.",o:["Noche","Citas","Eventos"],c:"Clima fresco",i:"Intensa"},
3:{t:"212 VIP Rosé es pura celebración. La champaña burbujeante y la flor de melocotón le dan una salida chispeante y alegre, y el ámbar la vuelve cálida en la piel. Ideal para quien disfruta la fiesta y quiere un aroma divertido, femenino y lleno de energía.",o:["Fiestas","Salidas con amigas","Noche"],c:"Todo el año",i:"Moderada"},
4:{t:"Very Good Girl es la versión más roja y atrevida de Good Girl. La grosella roja abre jugosa y vibrante, la rosa le da un corazón romántico y la vainilla termina en una estela dulce y envolvente. Frutal, floral y con mucha personalidad.",o:["Citas","Noche","Eventos"],c:"Clima fresco",i:"Intensa"},
5:{t:"Le Male es un ícono desde los años noventa. La lavanda y la menta le dan una frescura limpia, como recién salido de la ducha, y la vainilla aporta una calidez sensual que lo hace inolvidable. Un clásico masculino que sigue conquistando.",o:["Día a día","Citas","Noche"],c:"Todo el año",i:"Moderada"},
6:{t:"Scandal es dulce y provocadora. La mandarina abre con brillo, la miel se convierte en la protagonista con un toque goloso y el pachulí le da un fondo elegante que equilibra la dulzura. Un perfume femenino con actitud.",o:["Noche","Citas","Eventos"],c:"Clima fresco",i:"Intensa"},
7:{t:"Classique es la feminidad en estado puro. El jengibre le da una chispa especiada, la rosa un corazón romántico y la vainilla un fondo empolvado y cálido. Clásico, sensual y reconocible, para la mujer que no necesita seguir modas.",o:["Día a día","Citas","Eventos"],c:"Todo el año",i:"Moderada"},
8:{t:"Royal Amber es lujo árabe en un frasco que parece una joya. La bergamota abre con frescura, el ámbar toma el protagonismo con su calidez dorada y la vainilla lo endulza en el fondo. Envolvente y elegante, perfecto para quien quiere dejar huella.",o:["Noche","Eventos","Ocasiones especiales"],c:"Clima fresco",i:"Intensa"},
9:{t:"Amber Noir es la cara oscura del ámbar. La bergamota da paso a un incienso profundo y un ámbar seco y amaderado, creando una estela misteriosa y sofisticada. Para quien busca un aroma con presencia y carácter.",o:["Noche","Eventos","Ocasiones especiales"],c:"Clima fresco",i:"Intensa"},
10:{t:"Khamrah es uno de los árabes más queridos. La canela abre cálida y especiada, los dátiles y el praliné le dan una dulzura golosa casi de postre, y todo descansa sobre un fondo ambarado. Unisex, envolvente y muy notorio.",o:["Noche","Citas","Ocasiones especiales"],c:"Clima fresco",i:"Intensa"},
11:{t:"Asad es intenso y masculino. La pimienta negra abre con fuerza, el tabaco le da un corazón cálido y seco, y la vainilla suaviza el conjunto con un fondo dulce. Un perfume con presencia, para quien quiere hacerse notar.",o:["Noche","Salidas","Eventos"],c:"Clima fresco",i:"Intensa"},
12:{t:"Yara es dulce, cremosa y muy femenina. La orquídea aporta un toque floral delicado, las frutas tropicales le dan alegría y la vainilla la convierte en una caricia suave en la piel. Uno de los favoritos para el día a día.",o:["Día a día","Universidad u oficina","Salidas"],c:"Todo el año",i:"Moderada"},
13:{t:"Yum Yum es un dulce en frasco. La fresa jugosa, el algodón de azúcar y la vainilla crean un aroma goloso, alegre y juvenil. Para quien disfruta los perfumes divertidos que se notan y ponen de buen humor.",o:["Salidas","Día a día","Fiestas"],c:"Todo el año",i:"Moderada"},
14:{t:"Odyssey Mandarin Sky combina la luz cítrica de la mandarina con un fondo dulce de caramelo y haba tonka. El resultado es un perfume brillante, alegre y muy rendidor, que funciona tanto de día como de noche.",o:["Salidas","Día a día","Noche"],c:"Todo el año",i:"Intensa"},
15:{t:"Club de Nuit Intense es famoso por su proyección. La piña aporta una apertura frutal y jugosa, el abedul un toque ahumado elegante y el almizcle un fondo limpio y masculino. Un frutal ahumado que no pasa desapercibido.",o:["Noche","Eventos","Oficina"],c:"Todo el año",i:"Intensa"},
16:{t:"Bharara King combina frescura y dulzura con aire de nicho. La naranja y la bergamota abren luminosas, y el ámbar lo vuelve cálido y elegante en la piel. Versátil, moderno y con mucha presencia.",o:["Día a día","Salidas","Eventos"],c:"Todo el año",i:"Moderada"},
17:{t:"212 VIP Men es moderno y fiestero. El vodka y la menta le dan una salida fresca y vibrante, y el ámbar un fondo cálido y masculino. Pensado para las noches de salida y para quien vive la ciudad al máximo.",o:["Fiestas","Noche","Salidas"],c:"Todo el año",i:"Moderada"},
18:{t:"9PM es dulce y nocturno. La manzana abre fresca, la canela aporta calidez especiada y la vainilla deja una estela golosa y seductora. Uno de los árabes favoritos para salir de noche.",o:["Noche","Citas","Fiestas"],c:"Clima fresco",i:"Intensa"},
19:{t:"Bad Boy equilibra luz y oscuridad. La pimienta abre con energía, el cedro aporta un corazón amaderado firme y el cacao le da un fondo intenso y seductor. Para el hombre audaz que rompe las reglas con estilo.",o:["Noche","Citas","Eventos"],c:"Clima fresco",i:"Intensa"},
20:{t:"Bade'e Al Oud Oud for Glory es profundo y majestuoso. El azafrán abre especiado, el oud toma el protagonismo con su carácter amaderado y oriental, y el pachulí le da un fondo terroso. Para quienes buscan un aroma oriental intenso y sofisticado.",o:["Noche","Eventos","Ocasiones especiales"],c:"Clima fresco",i:"Intensa"},
21:{t:"Donna Born in Roma es floral y moderna, con alma romana. La grosella negra le da un toque frutal, el jazmín un corazón luminoso y la vainilla un fondo cálido y adictivo. Para la mujer auténtica, elegante y audaz.",o:["Citas","Eventos","Día a día"],c:"Todo el año",i:"Moderada"},
22:{t:"212 NYC Men es urbano y enérgico. La toronja abre fresca, el jengibre le da un toque especiado y el cedro un fondo amaderado limpio. Masculino, versátil y fácil de usar en cualquier momento.",o:["Oficina","Día a día","Salidas"],c:"Todo el año",i:"Moderada"},
23:{t:"9PM Night Out es la versión más vibrante de 9PM. La manzana abre llamativa, la canela aporta calidez y el haba tonka deja un fondo dulce y sensual. Hecho para la noche y para destacar.",o:["Noche","Fiestas","Citas"],c:"Clima fresco",i:"Intensa"},
24:{t:"Acqua di Giò es la frescura del Mediterráneo hecha perfume. Las notas cítricas y marinas abren limpias y luminosas, y el cedro le da un fondo amaderado elegante. Un clásico atemporal que funciona en cualquier ocasión.",o:["Día a día","Oficina","Playa y vacaciones"],c:"Clima cálido",i:"Suave"},
25:{t:"Amber Rouge es intenso y sofisticado. El azafrán abre especiado, el ámbar aporta un corazón dulce y cálido, y las maderas le dan un fondo profundo y envolvente. Un oriental con presencia, en un frasco digno de colección.",o:["Noche","Eventos","Ocasiones especiales"],c:"Clima fresco",i:"Intensa"},
26:{t:"Amethyst combina flores rojas con la profundidad del oud y la calidez del ámbar. Es envolvente, elegante y duradero, con un carácter floral amaderado que funciona tanto en hombres como en mujeres.",o:["Noche","Eventos","Citas"],c:"Clima fresco",i:"Intensa"},
27:{t:"Club de Nuit Oud mezcla el oud con especias y cedro sobre un fondo cálido y profundo. Amaderado, especiado y envolvente, para quien disfruta los aromas orientales con carácter.",o:["Noche","Eventos","Ocasiones especiales"],c:"Clima fresco",i:"Intensa"},
28:{t:"Atheeri es femenino y delicado. La pera abre fresca y jugosa, las flores blancas aportan elegancia y la vainilla un fondo suave y envolvente. Un floral frutal agradable para todos los días.",o:["Día a día","Oficina","Salidas"],c:"Todo el año",i:"Moderada"},
29:{t:"Cloud es una nube de dulzura. La lavanda y la combinación de bergamota y pera abren ligeras, y la crema batida le da un fondo cremoso y goloso. Suave, acogedor y muy adictivo.",o:["Día a día","Universidad u oficina","Salidas"],c:"Todo el año",i:"Moderada"},
30:{t:"Silver Mountain Water está inspirado en la pureza de las montañas nevadas. La bergamota abre fresca, la grosella negra aporta un toque frutal y el cedro un fondo limpio y elegante. Fresco, sofisticado y de nicho.",o:["Oficina","Día a día","Eventos de día"],c:"Clima cálido",i:"Suave"},
31:{t:"Erba Pura es exótico y luminoso. Los cítricos mediterráneos y las frutas tropicales abren con mucha energía, y el ámbar, el almizcle y la vainilla le dan un fondo cálido y envolvente. Un nicho moderno con gran presencia.",o:["Salidas","Eventos","Día a día"],c:"Todo el año",i:"Intensa"},
32:{t:"Sorbetto Rosso es el verano en frasco. La sandía jugosa, el toque salino del mar y un praliné suave crean un aroma frutal, refrescante y divertido.",o:["Día a día","Playa y vacaciones","Salidas"],c:"Clima cálido",i:"Suave"},
33:{t:"Honor & Glory es dulce y cremoso. La piña abre frutal, la vainilla aporta suavidad y el sándalo un fondo cálido y amaderado. Deja una estela envolvente y agradable.",o:["Salidas","Citas","Día a día"],c:"Todo el año",i:"Moderada"},
34:{t:"Invictus es frescura con energía de campeón. Las notas marinas y la toronja abren vibrantes, y la madera de guayaco aporta un fondo amaderado masculino. Deportivo, seguro y muy versátil.",o:["Día a día","Deporte","Salidas"],c:"Clima cálido",i:"Moderada"},
35:{t:"L'Eau d'Issey Pour Homme es icónico y atemporal. El yuzu abre cítrico y luminoso, el lirio de agua le da la frescura acuática que lo caracteriza y el cedro un fondo limpio. Elegante, sobrio y fácil de llevar.",o:["Oficina","Día a día","Eventos de día"],c:"Clima cálido",i:"Suave"},
36:{t:"Le Male Elixir es la versión más intensa del clásico. La vainilla, el haba tonka y el ámbar crean un aroma cálido, dulce y seductor, con una estela profunda e irresistible.",o:["Noche","Citas","Eventos"],c:"Clima fresco",i:"Intensa"},
37:{t:"L.12.12 Rouge es fresco y vibrante. La manzana roja abre jugosa, la pimienta rosa aporta un toque especiado y el cedro un fondo amaderado. Moderno y energético, ideal para el día a día.",o:["Día a día","Deporte","Salidas"],c:"Todo el año",i:"Moderada"},
38:{t:"Art of Universe es moderno y envolvente. Los cítricos y las notas aromáticas abren frescos, y las maderas le dan un fondo con carácter. Un aromático amaderado versátil y diferente.",o:["Día a día","Oficina","Salidas"],c:"Todo el año",i:"Moderada"},
39:{t:"Sublime es dulce y adictivo. Los frutos rojos y las frutas jugosas abren alegres, y la vainilla los envuelve en un fondo suave y femenino. Elegante y fácil de llevar.",o:["Salidas","Citas","Día a día"],c:"Todo el año",i:"Moderada"},
40:{t:"Yara Elixir es la versión más intensa de Yara. Los frutos rojos, la vainilla y el ámbar crean un aroma dulce, envolvente y elegante, con una estela más profunda.",o:["Noche","Citas","Salidas"],c:"Clima fresco",i:"Intensa"},
41:{t:"Khamrah Dukhan lleva Khamrah a un terreno más ahumado. El tabaco, las especias y el ámbar crean un aroma cálido, sofisticado y adictivo, ideal para quien quiere algo más profundo.",o:["Noche","Eventos","Ocasiones especiales"],c:"Clima fresco",i:"Intensa"},
42:{t:"Arabians Tonka es intenso y envolvente. El ámbar y las especias crean un corazón cálido y dulce, y las maderas le dan profundidad. Un Montale con mucha presencia y estela.",o:["Noche","Eventos","Ocasiones especiales"],c:"Clima fresco",i:"Intensa"},
43:{t:"Starry Nights es brillante y cautivador. La manzana abre fresca, la rosa aporta un corazón floral y el almizcle un fondo cálido y suave. Un Montale luminoso, ideal para la noche.",o:["Noche","Citas","Eventos"],c:"Todo el año",i:"Intensa"},
44:{t:"Toy 2 Bubble Gum es dulce y juguetón. El chicle de rosa abre goloso, el corazón floral le da delicadeza y las frutas cítricas un toque fresco. Lleno de color, como su frasco de osito.",o:["Día a día","Salidas","Fiestas"],c:"Todo el año",i:"Moderada"},
45:{t:"Nautica Voyage evoca la aventura del mar. La manzana verde abre fresca, la flor de loto aporta un toque acuático y el cedro un fondo limpio. Vigorizante, ligero y perfecto para el calor.",o:["Día a día","Deporte","Playa y vacaciones"],c:"Clima cálido",i:"Suave"},
46:{t:"Oud Saffron es intenso y elegante. El azafrán abre especiado, las maderas aportan profundidad y el ámbar un fondo cálido. Un oriental refinado para ocasiones especiales.",o:["Noche","Eventos","Ocasiones especiales"],c:"Clima fresco",i:"Intensa"},
47:{t:"1 Million es audaz y seductor. La toronja y las especias abren con energía, el cuero aporta un corazón con carácter y el ámbar y las maderas un fondo dulce y cálido. Un perfume que se nota y se recuerda.",o:["Noche","Fiestas","Citas"],c:"Clima fresco",i:"Intensa"},
48:{t:"Santal 33 es un ícono del nicho. El sándalo y el cedro forman un corazón amaderado cremoso, y el cardamomo le da un toque especiado y ligeramente ahumado. Minimalista, moderno y muy adictivo.",o:["Día a día","Oficina","Eventos"],c:"Todo el año",i:"Moderada"},
49:{t:"Sauvage es fresco, poderoso y magnético. La bergamota abre vibrante, la pimienta le da energía y el ámbar con maderas deja un fondo especiado y masculino. Uno de los perfumes más reconocidos del mundo, versátil para cualquier ocasión.",o:["Día a día","Noche","Citas"],c:"Todo el año",i:"Intensa"},
50:{t:"Shaheen Gold es sofisticado y majestuoso. El ámbar, las especias y las maderas crean un aroma oriental cálido y elegante, digno de su frasco dorado.",o:["Noche","Eventos","Ocasiones especiales"],c:"Clima fresco",i:"Intensa"},
51:{t:"Sweet Like Candy es dulce y goloso. La zarzamora abre frutal, la crema batida aporta suavidad y la vainilla un fondo cálido. Un perfume juvenil, divertido y adictivo.",o:["Día a día","Salidas","Universidad u oficina"],c:"Todo el año",i:"Moderada"},
52:{t:"Thank U, Next es audaz y dulce. La pera y la frambuesa abren jugosas, y el coco le da un fondo cremoso y tropical. Divertido, femenino y lleno de energía.",o:["Día a día","Salidas","Fiestas"],c:"Todo el año",i:"Moderada"},
53:{t:"Eros es fresco, sensual y masculino. El limón y la menta abren vibrantes, y la vainilla deja un fondo cálido y seductor. Uno de los perfumes masculinos más populares para salir y conquistar.",o:["Noche","Citas","Fiestas"],c:"Todo el año",i:"Intensa"},
54:{t:"Swiss Army Classic es fresco, limpio y aromático. Los cítricos y la lavanda abren con un carácter verde, y las notas amaderadas le dan un fondo sobrio. Clásico y versátil para el día a día.",o:["Día a día","Oficina","Deporte"],c:"Clima cálido",i:"Suave"},
55:{t:"Yara Candy es dulce y juguetona. Los frutos rojos, el toque gourmand y la vainilla crean un aroma femenino, moderno y adictivo.",o:["Día a día","Salidas","Fiestas"],c:"Todo el año",i:"Moderada"},
56:{t:"Yara Rosa es femenina y delicada. El durazno abre jugoso, las flores blancas aportan elegancia y la vainilla un fondo suave y seductor.",o:["Día a día","Citas","Salidas"],c:"Todo el año",i:"Moderada"},
57:{t:"Yara Tous es tropical y luminosa. El mango abre dulce y jugoso, las flores blancas le dan un corazón floral y la vainilla un fondo cálido. Alegre y perfecta para el calor.",o:["Día a día","Salidas","Playa y vacaciones"],c:"Clima cálido",i:"Moderada"}
};

/* ===== Vitrina del banner principal =====
   Foto: assets/img/tienda/vitrina-estanteria.webp (1600 x 893 de referencia para las zonas).
   Cada perfume de la foto es una zona z=[x1, y1, x2, y2] en píxeles y su id del catálogo.
   Si cambias la foto, actualiza estas zonas. Una zona sin id (con marca y nombre) abre una consulta por WhatsApp. */
const VFOTO={src:"assets/img/tienda/vitrina-estanteria.webp",w:1600,h:893};
const VITRINA=[
  {z:[125,241,259,356],id:49},
  {z:[267,242,400,356],id:24},
  {z:[415,242,529,356],id:47},
  {z:[536,244,688,356],id:34},
  {z:[694,246,834,356],id:53},
  {z:[855,233,979,356],id:5},
  {z:[1011,236,1138,356],id:36},
  {z:[1165,241,1309,356],id:1},
  {z:[1321,239,1471,356],id:48},
  {z:[110,384,252,502],id:2},
  {z:[254,381,400,502],id:4},
  {z:[407,381,517,502],id:3},
  {z:[517,389,665,502],id:6},
  {z:[677,390,836,502],id:21},
  {z:[861,394,1030,502],id:29},
  {z:[1030,392,1184,502],id:52},
  {z:[1199,391,1326,502],id:44},
  {z:[1335,381,1462,502],id:22},
  {z:[112,526,252,646],marca:"Yves Saint Laurent",nombre:"Libre"},
  {z:[271,527,405,646],id:11},
  {z:[436,526,574,646],id:12},
  {z:[587,529,676,646],marca:"Lattafa",nombre:"Éclaire"},
  {z:[692,527,838,646],id:10},
  {z:[866,527,1011,646],id:15},
  {z:[1031,526,1165,646],id:18},
  {z:[1192,527,1329,646],id:11},
  {z:[1340,526,1472,646],marca:"Maison Alhambra",nombre:"The Tux"},
  {z:[111,681,255,810],marca:"Dolce & Gabbana",nombre:"Q"},
  {z:[261,674,391,810],id:19},
  {z:[399,697,470,810],id:9},
  {z:[484,677,576,810],id:20},
  {z:[585,677,721,810],id:26},
  {z:[740,677,872,810],id:17},
  {z:[896,682,1066,810],id:45},
  {z:[1087,677,1236,810],id:35},
  {z:[1264,672,1479,810],id:14}
];
            // usuarios sin @, ej: instagram:"upperfumes"
const IMG={valentino:"assets/img/perfumes/valentino-uomo-born-in-roma.jpg",verygood:"assets/img/perfumes/very-good-girl.jpg",goodgirl:"assets/img/perfumes/good-girl.jpg",vip_rose:"assets/img/perfumes/212-vip-rose.jpg",lemale:"assets/img/perfumes/le-male.jpg",scandal:"assets/img/perfumes/scandal.jpg",classique:"assets/img/perfumes/classique.jpg",amber_royal:"assets/img/perfumes/royal-amber.jpg",amber_noir:"assets/img/perfumes/amber-noir.jpg",khamrah:"assets/img/perfumes/khamrah.jpg",asad:"assets/img/perfumes/asad.jpg",yara:"assets/img/perfumes/yara.jpg",yumyum:"assets/img/perfumes/yum-yum.jpg",mandarin:"assets/img/perfumes/mandarin-sky.jpg",cdn:"assets/img/perfumes/club-de-nuit-intense.jpg",bharara:"assets/img/perfumes/bharara-king.jpg",vip_men:"assets/img/perfumes/212-vip-men.jpg",ninepm:"assets/img/perfumes/9pm.jpg",bad_boy:"assets/img/perfumes/bad-boy.jpg",badee:"assets/img/perfumes/badee-al-oud.jpg",born_donna:"assets/img/perfumes/born-in-roma-donna.jpg",nyc212:"assets/img/perfumes/212-nyc-men.jpg",ninepm_no:"assets/img/perfumes/9pm-night-out.jpg",acqua:"assets/img/perfumes/acqua-di-gio.jpg",amber_rouge:"assets/img/perfumes/amber-rouge.jpg",amethyst:"assets/img/perfumes/amethyst.jpg",cdn_oud:"assets/img/perfumes/club-de-nuit-oud.jpg",atheeri:"assets/img/perfumes/atheeri.jpg",cloud:"assets/img/perfumes/cloud.jpg",silver_mw:"assets/img/perfumes/silver-mountain-water.jpg",erba_pura:"assets/img/perfumes/erba-pura.jpg",sorbetto:"assets/img/perfumes/sorbetto-rosso.jpg",honor_glory:"assets/img/perfumes/honor-and-glory.jpg",invictus:"assets/img/perfumes/invictus.jpg",issey:"assets/img/perfumes/leau-dissey-pour-homme.jpg",lemale_elixir:"assets/img/perfumes/le-male-elixir.jpg",lacoste_rouge:"assets/img/perfumes/l1212-rouge.jpg",art_universe:"assets/img/perfumes/art-of-universe.jpg",sublime:"assets/img/perfumes/sublime.jpg",yara_elixir:"assets/img/perfumes/yara-elixir.jpg",khamrah_dukhan:"assets/img/perfumes/khamrah-dukhan.jpg",arabians_tonka:"assets/img/perfumes/arabians-tonka.jpg",starry_nights:"assets/img/perfumes/starry-nights.jpg",toy2_bubble:"assets/img/perfumes/toy-2-bubble-gum.jpg",nautica:"assets/img/perfumes/nautica-voyage.jpg",oud_saffron:"assets/img/perfumes/oud-saffron.jpg",one_million:"assets/img/perfumes/1-million.jpg",santal33:"assets/img/perfumes/santal-33.jpg",sauvage:"assets/img/perfumes/sauvage.jpg",shaheen_gold:"assets/img/perfumes/shaheen-gold.jpg",sweet_candy:"assets/img/perfumes/sweet-like-candy.jpg",thank_u_next:"assets/img/perfumes/thank-u-next.jpg",eros:"assets/img/perfumes/versace-eros.jpg",victorinox:"assets/img/perfumes/swiss-army-classic.jpg",yara_candy:"assets/img/perfumes/yara-candy.jpg",yara_rosa:"assets/img/perfumes/yara-rosa.jpg",yara_tous:"assets/img/perfumes/yara-tous.jpg"};

/* fichas completas (imagen con precio, notas y descripción) */
const SHEET={nyc212:"assets/img/fichas/212-nyc-men.jpg",ninepm_no:"assets/img/fichas/9pm-night-out.jpg",acqua:"assets/img/fichas/acqua-di-gio.jpg",amber_rouge:"assets/img/fichas/amber-rouge.jpg",amethyst:"assets/img/fichas/amethyst.jpg",cdn_oud:"assets/img/fichas/club-de-nuit-oud.jpg",atheeri:"assets/img/fichas/atheeri.jpg",bharara:"assets/img/fichas/bharara-king.jpg",cloud:"assets/img/fichas/cloud.jpg",silver_mw:"assets/img/fichas/silver-mountain-water.jpg",erba_pura:"assets/img/fichas/erba-pura.jpg",sorbetto:"assets/img/fichas/sorbetto-rosso.jpg",honor_glory:"assets/img/fichas/honor-and-glory.jpg",invictus:"assets/img/fichas/invictus.jpg",issey:"assets/img/fichas/leau-dissey-pour-homme.jpg",lemale_elixir:"assets/img/fichas/le-male-elixir.jpg",lacoste_rouge:"assets/img/fichas/l1212-rouge.jpg",art_universe:"assets/img/fichas/art-of-universe.jpg",sublime:"assets/img/fichas/sublime.jpg",yara_elixir:"assets/img/fichas/yara-elixir.jpg",khamrah_dukhan:"assets/img/fichas/khamrah-dukhan.jpg",khamrah:"assets/img/fichas/khamrah.jpg",mandarin:"assets/img/fichas/mandarin-sky.jpg",arabians_tonka:"assets/img/fichas/arabians-tonka.jpg",starry_nights:"assets/img/fichas/starry-nights.jpg",toy2_bubble:"assets/img/fichas/toy-2-bubble-gum.jpg",nautica:"assets/img/fichas/nautica-voyage.jpg",oud_saffron:"assets/img/fichas/oud-saffron.jpg",badee:"assets/img/fichas/badee-al-oud.jpg",one_million:"assets/img/fichas/1-million.jpg",santal33:"assets/img/fichas/santal-33.jpg",sauvage:"assets/img/fichas/sauvage.jpg",shaheen_gold:"assets/img/fichas/shaheen-gold.jpg",sweet_candy:"assets/img/fichas/sweet-like-candy.jpg",thank_u_next:"assets/img/fichas/thank-u-next.jpg",valentino:"assets/img/fichas/valentino-uomo-born-in-roma.jpg",eros:"assets/img/fichas/versace-eros.jpg",victorinox:"assets/img/fichas/swiss-army-classic.jpg",yara_candy:"assets/img/fichas/yara-candy.jpg",yara_rosa:"assets/img/fichas/yara-rosa.jpg",yara_tous:"assets/img/fichas/yara-tous.jpg"};
const N=(n,e)=>({n,e});
const SEED=[
 {id:1,brand:"Valentino",name:"Uomo Born in Roma",g:"Masculino",conc:"Eau de Toilette",ml:100,cat:"Diseñador",fam:"Amaderada aromática",img:"valentino",notes:[N("Hoja de violeta","🍃"),N("Salvia","🌿"),N("Vetiver ahumado","🪵")],desc:"Moderna y sofisticada: frescura aromática sobre una base amaderada. Para el hombre urbano y seguro de sí mismo.",pub:80000},
 {id:2,brand:"Carolina Herrera",name:"Good Girl",g:"Femenino",conc:"Eau de Parfum",ml:80,cat:"Diseñador",fam:"Oriental floral",img:"goodgirl",notes:[N("Almendra","🌰"),N("Tuberosa","🌼"),N("Cacao","🍫")],desc:"Dulce y atrevida, con el contraste entre la luz de las flores blancas y la profundidad del cacao."},
 {id:3,brand:"Carolina Herrera",name:"212 VIP Rosé",g:"Femenino",conc:"Eau de Parfum",ml:80,cat:"Diseñador",fam:"Floral frutal",img:"vip_rose",notes:[N("Champaña","🥂"),N("Flor de melocotón","🌸"),N("Ámbar","🟠")],desc:"Burbujeante y festiva, pensada para las noches de celebración."},
 {id:4,brand:"Carolina Herrera",name:"Very Good Girl",g:"Femenino",conc:"Eau de Parfum",ml:80,cat:"Diseñador",fam:"Floral frutal",img:"verygood",notes:[N("Grosella roja","🍒"),N("Rosa","🌹"),N("Vainilla","🍦")],desc:"La versión más intensa y roja de Good Girl: frutal, floral y envolvente."},
 {id:5,brand:"Jean Paul Gaultier",name:"Le Male",g:"Masculino",conc:"Eau de Toilette",ml:125,cat:"Diseñador",fam:"Oriental fougère",img:"lemale",notes:[N("Lavanda","💜"),N("Menta","🌿"),N("Vainilla","🍦")],desc:"Un clásico masculino, limpio y seductor, que no pasa de moda."},
 {id:6,brand:"Jean Paul Gaultier",name:"Scandal",g:"Femenino",conc:"Eau de Parfum",ml:80,cat:"Diseñador",fam:"Chipre floral",img:"scandal",notes:[N("Mandarina","🍊"),N("Miel","🍯"),N("Pachulí","🍂")],desc:"Dulce y provocadora, con la miel como protagonista."},
 {id:7,brand:"Jean Paul Gaultier",name:"Classique",g:"Femenino",conc:"Eau de Toilette",ml:100,cat:"Diseñador",fam:"Oriental floral",img:"classique",notes:[N("Jengibre","🫚"),N("Rosa","🌹"),N("Vainilla","🍦")],desc:"Femenina y empolvada, con un toque cálido de vainilla."},
 {id:8,brand:"Orientica",name:"Royal Amber",g:"Unisex",conc:"Eau de Parfum",ml:80,cat:"Árabes",fam:"Ámbar oriental",img:"amber_royal",notes:[N("Bergamota","🍋"),N("Ámbar","🟠"),N("Vainilla","🍦")],desc:"Ámbar cálido y dulce con presencia de lujo árabe."},
 {id:9,brand:"Orientica",name:"Amber Noir",g:"Unisex",conc:"Eau de Parfum",ml:80,cat:"Árabes",fam:"Ámbar amaderada",img:"amber_noir",notes:[N("Bergamota","🍋"),N("Incienso","🕯️"),N("Ámbar","🟠")],desc:"Oscuro y especiado, para quien busca una estela profunda."},
 {id:10,brand:"Lattafa",name:"Khamrah",g:"Unisex",conc:"Eau de Parfum",ml:100,cat:"Árabes",img:"khamrah",fam:"Ámbar especiada",glass:["#6A2B1A","#C0612E"],shape:"round",notes:[N("Canela","🟤"),N("Dátiles","🌴"),N("Praliné","🍬")],desc:"Gourmand especiado y dulce, de los árabes más pedidos.",pub:100000},
 {id:11,brand:"Lattafa",name:"Asad",g:"Masculino",conc:"Eau de Parfum",ml:100,cat:"Árabes",img:"asad",fam:"Ámbar especiada",glass:["#111111","#5A4A2A"],shape:"square",notes:[N("Pimienta negra","⚫"),N("Tabaco","🍂"),N("Vainilla","🍦")],desc:"Intenso y masculino, con gran duración."},
 {id:12,brand:"Lattafa",name:"Yara",g:"Femenino",conc:"Eau de Parfum",ml:100,cat:"Árabes",img:"yara",fam:"Gourmand floral",glass:["#E59AB8","#F7CFE0"],shape:"round",notes:[N("Orquídea","🌸"),N("Frutas tropicales","🥭"),N("Vainilla","🍦")],desc:"Dulce, cremosa y femenina."},
 {id:13,brand:"Armaf",name:"Yum Yum",g:"Femenino",conc:"Eau de Parfum",ml:100,cat:"Árabes",img:"yumyum",fam:"Gourmand frutal",glass:["#F08AA8","#FFC2D3"],shape:"square",notes:[N("Fresa","🍓"),N("Algodón de azúcar","🍭"),N("Vainilla","🍦")],desc:"Divertida y golosa, como un dulce en frasco."},
 {id:14,brand:"Armaf",name:"Odyssey Mandarin Sky",g:"Masculino",conc:"Eau de Parfum",ml:100,cat:"Árabes",img:"mandarin",fam:"Ámbar dulce",glass:["#E36A1E","#F7A55A"],shape:"round",notes:[N("Mandarina","🍊"),N("Caramelo","🍮"),N("Haba tonka","🫘")],desc:"Cítrico dulce y muy rendidor.",pub:75000},
 {id:15,brand:"Armaf",name:"Club de Nuit Intense",g:"Masculino",conc:"Eau de Toilette",ml:105,cat:"Árabes",img:"cdn",fam:"Chipre frutal",glass:["#0E0E10","#3A3A40"],shape:"square",notes:[N("Piña","🍍"),N("Abedul","🪵"),N("Almizcle","🤍")],desc:"Frutal ahumado, un éxito por su proyección."},
 {id:16,brand:"Bharara",name:"King",g:"Masculino",conc:"Eau de Parfum",ml:100,cat:"Árabes",img:"bharara",fam:"Ámbar fougère",glass:["#1C3A7A","#4B78D0"],shape:"heel",notes:[N("Naranja","🍊"),N("Bergamota","🍋"),N("Ámbar","🟠")],desc:"Fresco y dulce, con elegancia de nicho.",pub:110000},
 {id:17,brand:"Carolina Herrera",name:"212 VIP Men",g:"Masculino",conc:"Eau de Toilette",ml:100,cat:"Diseñador",img:"vip_men",fam:"Oriental especiada",glass:["#2A2A2E","#6B6B73"],shape:"flask",notes:[N("Vodka","🍸"),N("Menta","🌿"),N("Ámbar","🟠")],desc:"Fiestero y moderno."},
 {id:18,brand:"Afnan",name:"9PM",g:"Masculino",conc:"Eau de Parfum",ml:100,cat:"Árabes",img:"ninepm",fam:"Ámbar vainilla",glass:["#1A1A1A","#6A4A1E"],shape:"flask",notes:[N("Manzana","🍎"),N("Canela","🟤"),N("Vainilla","🍦")],desc:"Dulce y nocturno, ideal para salir."},
 {id:19,brand:"Carolina Herrera",name:"Bad Boy",g:"Masculino",conc:"Eau de Toilette",ml:100,cat:"Diseñador",img:"bad_boy",fam:"Ámbar especiada",notes:[N("Pimienta","⚫"),N("Cedro","🪵"),N("Cacao","🍫")],desc:"Intensa y seductora, equilibra luz y oscuridad. Para el hombre audaz que rompe las reglas con estilo."},
 {id:20,brand:"Lattafa",name:"Bade'e Al Oud — Oud for Glory",g:"Unisex",conc:"Eau de Parfum",ml:100,cat:"Árabes",img:"badee",fam:"Ámbar amaderada",notes:[N("Azafrán","🌺"),N("Oud","🪵"),N("Pachulí","🍂")],desc:"Profunda y majestuosa, con alma de oud. Para quienes buscan un aroma oriental intenso y sofisticado.",pub:100000},
 {id:21,brand:"Valentino",name:"Donna Born in Roma",g:"Femenino",conc:"Eau de Parfum",ml:100,cat:"Diseñador",img:"born_donna",fam:"Ámbar floral",notes:[N("Grosella negra","🫐"),N("Jazmín","🤍"),N("Vainilla","🍦")],desc:"Floral y moderna, con alma romana. Para la mujer auténtica, elegante y audaz."},
/* --- catálogo ampliado (fichas de Drive, oct 2026) --- */
{id:22,brand:"Carolina Herrera",name:"212 NYC Men",g:"Masculino",conc:"Eau de Toilette",ml:100,cat:"Diseñador",fam:"Amaderada especiada",img:"nyc212",notes:[N("Toronja","🍊"),N("Jengibre","🫚"),N("Madera de cedro","🪵")],desc:"Urbana, fresca y especiada sobre un fondo amaderado. Enérgica, masculina y versátil.",pub:65000},
{id:23,brand:"Afnan",name:"9 PM Night Out",g:"Masculino",conc:"Eau de Parfum",ml:100,cat:"Árabes",fam:"Ámbar frutal",img:"ninepm_no",notes:[N("Manzana","🍏"),N("Canela","🟤"),N("Haba tonka","🫘")],desc:"Vibrante y moderna: apertura frutal llamativa con fondo cálido y sensual. Ideal para la noche.",pub:100000},
{id:24,brand:"Giorgio Armani",name:"Acqua di Giò",g:"Masculino",conc:"Eau de Toilette",ml:100,cat:"Diseñador",fam:"Acuática aromática",img:"acqua",notes:[N("Notas cítricas","🍋"),N("Notas marinas","🌊"),N("Madera de cedro","🪵")],desc:"Fresca, elegante y atemporal: cítricos y notas marinas sobre un fondo amaderado limpio.",pub:60000},
{id:25,brand:"Orientica",name:"Amber Rouge",g:"Unisex",conc:"Eau de Parfum",ml:100,cat:"Árabes",fam:"Ámbar oriental",img:"amber_rouge",notes:[N("Azafrán","🌺"),N("Ámbar","🟠"),N("Maderas","🪵")],desc:"Intensa y sofisticada: notas orientales, dulces y amaderadas para un aroma cálido y envolvente.",pub:100000},
{id:26,brand:"Lattafa",name:"Amethyst",g:"Unisex",conc:"Eau de Parfum",ml:100,cat:"Árabes",fam:"Floral amaderada",img:"amethyst",notes:[N("Flores rojas","🌹"),N("Oud","🪵"),N("Ámbar","🟠")],desc:"Intensa y sofisticada, con flores, maderas y ámbar. Envolvente, elegante y duradera.",pub:100000},
{id:27,brand:"Armaf",name:"Club de Nuit Oud",g:"Unisex",conc:"Eau de Parfum",ml:105,cat:"Árabes",fam:"Amaderada especiada",img:"cdn_oud",notes:[N("Oud","🪵"),N("Especias","🌶️"),N("Madera de cedro","🌲")],desc:"Acordes amaderados y especiados sobre un fondo cálido, profundo y envolvente.",pub:90000},
{id:28,brand:"Lattafa",name:"Atheeri",g:"Femenino",conc:"Eau de Parfum",ml:100,cat:"Árabes",fam:"Floral frutal",img:"atheeri",notes:[N("Pera","🍐"),N("Flores blancas","🤍"),N("Vainilla","🍦")],desc:"Femenina, elegante y envolvente, con carácter floral, frutal y suave.",pub:100000},
{id:29,brand:"Ariana Grande",name:"Cloud",g:"Femenino",conc:"Eau de Parfum",ml:100,cat:"Diseñador",fam:"Gourmand floral",img:"cloud",notes:[N("Lavanda","💜"),N("Crema batida","🍦"),N("Bergamota y pera","🍐")],desc:"Irresistiblemente dulce y golosa, evoca un mundo de placer y fantasía.",pub:75000},
{id:30,brand:"Creed",name:"Silver Mountain Water",g:"Unisex",conc:"Eau de Parfum",ml:100,cat:"Diseñador",fam:"Cítrica aromática",img:"silver_mw",notes:[N("Bergamota","🍋"),N("Grosella negra","🫐"),N("Madera de cedro","🪵")],desc:"Fresca y sofisticada: cítricos y notas acuáticas sobre maderas y almizcle, inspirada en la pureza de las montañas nevadas.",pub:60000},
{id:31,brand:"Xerjoff",name:"Erba Pura",g:"Unisex",conc:"Eau de Parfum",ml:100,cat:"Diseñador",fam:"Ámbar frutal",img:"erba_pura",notes:[N("Cítricos mediterráneos","🍊"),N("Frutas tropicales","🥭"),N("Ámbar, almizcle y vainilla","🟠")],desc:"Cítrica, afrutada y moderna, con fondo amaderado y almizclado. Exótica, fresca y sofisticada.",pub:100000},
{id:32,brand:"Escada",name:"Sorbetto Rosso",g:"Femenino",conc:"Eau de Toilette",ml:100,cat:"Diseñador",fam:"Frutal",img:"sorbetto",notes:[N("Sandía","🍉"),N("Sal marina","🧂"),N("Praliné","🍫")],desc:"Frutal y refrescante, inspirada en el verano mediterráneo: sandía jugosa, sal marina y praliné.",pub:60000},
{id:33,brand:"Lattafa",name:"Honor & Glory",g:"Unisex",conc:"Eau de Parfum",ml:100,cat:"Árabes",fam:"Gourmand frutal",img:"honor_glory",notes:[N("Piña","🍍"),N("Vainilla","🍦"),N("Sándalo","🪵")],desc:"Dulce y cremosa, con acordes frutales y gourmand que dejan una estela cálida y envolvente.",pub:100000},
{id:34,brand:"Paco Rabanne",name:"Invictus",g:"Masculino",conc:"Eau de Toilette",ml:100,cat:"Diseñador",fam:"Acuática amaderada",img:"invictus",notes:[N("Notas marinas","🌊"),N("Toronja","🍊"),N("Madera de guayaco","🪵")],desc:"Fresca, enérgica y masculina: notas marinas sobre un fondo amaderado. Para el hombre seguro de sí mismo.",pub:60000},
{id:35,brand:"Issey Miyake",name:"L'Eau d'Issey Pour Homme",g:"Masculino",conc:"Eau de Toilette",ml:100,cat:"Diseñador",fam:"Amaderada acuática",img:"issey",notes:[N("Yuzu","🍋"),N("Lirio de agua","🪷"),N("Madera de cedro","🪵")],desc:"Icónica y atemporal: la frescura del agua con notas cítricas, especiadas y amaderadas.",pub:60000},
{id:36,brand:"Jean Paul Gaultier",name:"Le Male Elixir",g:"Masculino",conc:"Eau de Parfum",ml:100,cat:"Diseñador",fam:"Ámbar fougère",img:"lemale_elixir",notes:[N("Vainilla","🍦"),N("Haba tonka","🫘"),N("Ámbar","🟠")],desc:"Intensa y seductora: especias cálidas, vainilla y un fondo amaderado irresistible.",pub:90000},
{id:37,brand:"Lacoste",name:"L.12.12 Rouge",g:"Masculino",conc:"Eau de Toilette",ml:100,cat:"Diseñador",fam:"Amaderada frutal",img:"lacoste_rouge",notes:[N("Manzana roja","🍎"),N("Pimienta rosa","🌶️"),N("Madera de cedro","🪵")],desc:"Fresca y vibrante: notas frutales y amaderadas, energética y moderna. Ideal para el día a día.",pub:60000},
{id:38,brand:"Lattafa",name:"Art of Universe",g:"Unisex",conc:"Eau de Parfum",ml:100,cat:"Árabes",fam:"Aromática amaderada",img:"art_universe",notes:[N("Cítricos","🍊"),N("Notas aromáticas","🌿"),N("Maderas","🪵")],desc:"Moderna y envolvente, con carácter aromático, fresco y amaderado.",pub:120000},
{id:39,brand:"Lattafa",name:"Sublime",g:"Femenino",conc:"Eau de Parfum",ml:100,cat:"Árabes",fam:"Gourmand frutal",img:"sublime",notes:[N("Frutos rojos","🍓"),N("Frutas jugosas","🍑"),N("Vainilla","🍦")],desc:"Dulce y envolvente, con frutas frescas y vainilla. Femenina, elegante y adictiva.",pub:100000},
{id:40,brand:"Lattafa",name:"Yara Elixir",g:"Femenino",conc:"Eau de Parfum",ml:100,cat:"Árabes",fam:"Gourmand floral",img:"yara_elixir",notes:[N("Frutos rojos","🍒"),N("Vainilla","🍦"),N("Ámbar","🟠")],desc:"Dulce y envolvente: frutas, flores y vainilla para un aroma femenino, elegante y adictivo.",pub:80000},
{id:41,brand:"Lattafa",name:"Khamrah Dukhan",g:"Unisex",conc:"Eau de Parfum",ml:100,cat:"Árabes",fam:"Ámbar especiada",img:"khamrah_dukhan",notes:[N("Tabaco","🍂"),N("Especias","🌶️"),N("Ámbar","🟠")],desc:"Cálida y envolvente: notas dulces, especiadas y amaderadas. Sofisticada y adictiva.",pub:100000},
{id:42,brand:"Montale",name:"Arabians Tonka",g:"Unisex",conc:"Eau de Parfum",ml:100,cat:"Diseñador",fam:"Ámbar amaderada",img:"arabians_tonka",notes:[N("Ámbar","🟠"),N("Especias","🌶️"),N("Maderas","🪵")],desc:"Intensa y envolvente: acordes dulces y ambarados con un toque especiado y cálido.",pub:80000},
{id:43,brand:"Montale",name:"Starry Nights",g:"Unisex",conc:"Eau de Parfum",ml:100,cat:"Diseñador",fam:"Floral frutal",img:"starry_nights",notes:[N("Manzana","🍏"),N("Rosa","🌹"),N("Almizcle","🤍")],desc:"Brillante y cautivadora: manzana y bergamota, corazón floral y fondo cálido de almizcle y ámbar.",pub:90000},
{id:44,brand:"Moschino",name:"Toy 2 Bubble Gum",g:"Femenino",conc:"Eau de Parfum",ml:100,cat:"Diseñador",fam:"Floral gourmand",img:"toy2_bubble",notes:[N("Chicle","🍬"),N("Rosa","🌹"),N("Frutas cítricas","🍊")],desc:"Dulce y juguetona: chicle de rosa, corazón floral y un toque cítrico y especiado. Llena de color.",pub:75000},
{id:45,brand:"Nautica",name:"Voyage",g:"Masculino",conc:"Eau de Parfum",ml:100,cat:"Diseñador",fam:"Acuática aromática",img:"nautica",notes:[N("Manzana verde","🍏"),N("Flor de loto","🪷"),N("Madera de cedro","🪵")],desc:"Fresca y vigorizante: manzana verde y loto acuático que evocan la aventura del mar.",pub:55000},
{id:46,brand:"Orientica",name:"Oud Saffron",g:"Unisex",conc:"Eau de Parfum",ml:100,cat:"Árabes",fam:"Amaderada especiada",img:"oud_saffron",notes:[N("Azafrán","🌺"),N("Maderas","🪵"),N("Ámbar","🟠")],desc:"Intensa y elegante: el carácter especiado del azafrán con acordes amaderados y un fondo cálido.",pub:100000},
{id:47,brand:"Paco Rabanne",name:"1 Million",g:"Masculino",conc:"Eau de Toilette",ml:100,cat:"Diseñador",fam:"Ámbar especiada",img:"one_million",notes:[N("Toronja y especias","🍊"),N("Cuero","🟫"),N("Ámbar y maderas","🟠")],desc:"Audaz y seductora: notas especiadas, amaderadas y dulces para un aroma distintivo y masculino.",pub:55000},
{id:48,brand:"Le Labo",name:"Santal 33",g:"Unisex",conc:"Eau de Parfum",ml:100,cat:"Diseñador",fam:"Amaderada",img:"santal33",notes:[N("Sándalo","🪵"),N("Madera de cedro","🌲"),N("Cardamomo","🫛")],desc:"Icónica y sofisticada: maderas, especias y un toque ahumado. Moderna, minimalista y adictiva.",pub:65000},
{id:49,brand:"Dior",name:"Sauvage",g:"Masculino",conc:"Eau de Parfum",ml:100,cat:"Diseñador",fam:"Aromática fougère",img:"sauvage",notes:[N("Bergamota","🍋"),N("Pimienta","⚫"),N("Ámbar y maderas","🟠")],desc:"Fresca, poderosa y magnética: cítricos vibrantes sobre un fondo amaderado y especiado.",pub:60000},
{id:50,brand:"Lattafa",name:"Shaheen Gold",g:"Unisex",conc:"Eau de Parfum",ml:100,cat:"Árabes",fam:"Ámbar oriental",img:"shaheen_gold",notes:[N("Ámbar","🟠"),N("Especias","🌶️"),N("Maderas","🪵")],desc:"Sofisticada y majestuosa: notas orientales, ambaradas y amaderadas. Cálida y elegante.",pub:65000},
{id:51,brand:"Ariana Grande",name:"Sweet Like Candy",g:"Femenino",conc:"Eau de Parfum",ml:100,cat:"Diseñador",fam:"Gourmand",img:"sweet_candy",notes:[N("Zarzamora","🫐"),N("Crema batida","🍦"),N("Vainilla","🌼")],desc:"Irresistiblemente dulce y golosa, evoca un mundo de placer y fantasía.",pub:75000},
{id:52,brand:"Ariana Grande",name:"Thank U, Next",g:"Femenino",conc:"Eau de Parfum",ml:100,cat:"Diseñador",fam:"Gourmand frutal",img:"thank_u_next",notes:[N("Pera","🍐"),N("Frambuesa","🍓"),N("Coco","🥥")],desc:"Audaz y dulce: frutas jugosas con un corazón floral y un fondo cremoso.",pub:75000},
{id:53,brand:"Versace",name:"Eros",g:"Masculino",conc:"Eau de Toilette",ml:100,cat:"Diseñador",fam:"Aromática fougère",img:"eros",notes:[N("Limón","🍋"),N("Menta","🌿"),N("Vainilla","🍦")],desc:"Fresca, sensual y masculina: cítricos, menta y manzana sobre una base cálida y amaderada.",pub:60000},
{id:54,brand:"Victorinox",name:"Swiss Army Classic",g:"Masculino",conc:"Eau de Toilette",ml:100,cat:"Diseñador",fam:"Aromática cítrica",img:"victorinox",notes:[N("Cítricos","🍊"),N("Lavanda","💜"),N("Notas amaderadas","🪵")],desc:"Fresca, limpia y aromática, con carácter verde y amaderado. Clásica y versátil para el día a día.",pub:60000},
{id:55,brand:"Lattafa",name:"Yara Candy",g:"Femenino",conc:"Eau de Parfum",ml:100,cat:"Árabes",fam:"Gourmand frutal",img:"yara_candy",notes:[N("Frutos rojos","🍓"),N("Dulce gourmand","🍬"),N("Vainilla","🍦")],desc:"Dulce y juguetona: frutas, vainilla y gourmand. Femenina, moderna y adictiva.",pub:80000},
{id:56,brand:"Lattafa",name:"Yara Rosa",g:"Femenino",conc:"Eau de Parfum",ml:100,cat:"Árabes",fam:"Floral frutal",img:"yara_rosa",notes:[N("Durazno","🍑"),N("Flores blancas","🤍"),N("Vainilla","🍦")],desc:"Femenina, delicada y envolvente: frutas, flores y vainilla en un aroma moderno y seductor.",pub:80000},
{id:57,brand:"Lattafa",name:"Yara Tous",g:"Femenino",conc:"Eau de Parfum",ml:100,cat:"Árabes",fam:"Floral tropical",img:"yara_tous",notes:[N("Mango","🥭"),N("Flores blancas","🤍"),N("Vainilla","🍦")],desc:"Tropical, dulce y luminosa, con carácter frutal y floral.",pub:80000},
];

const KEY="upperfumes_v2";
const CAT_VER=2; // súbelo cuando cambien precios del catálogo base
const prices=p=>{const pub=p.pub||150000;return{publico:pub,mayor:Math.round(pub*0.77/1000)*1000,compra:Math.round(pub*0.53/1000)*1000}};
const today=()=>{const d=new Date();return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)};   // fecha local (en Colombia, no la de Londres)
let S=load(KEY,null);
if(!S){S={seq:1,products:SEED.map(p=>({...p,stock:10,...prices(p),proveedor:"Por definir",promo:[13,14,6].includes(p.id)?10:0})),
  users:[{name:"Admin Upperfumes",email:"admin@upperfumes.co",pass:"admin123",role:"admin"}],purchases:[],invoices:[],expenses:[]}}
/* sincroniza catálogo base con datos guardados */
{const kk=p=>(p.brand+"|"+p.name).toLowerCase();S.products.forEach(p=>{if(p.brand==="Orientica"&&p.name==="Amber Royal")p.name="Royal Amber"});if(S.seeded)S.seeded=S.seeded.map(k=>k==="orientica|amber royal"?"orientica|royal amber":k);S.seeded=S.seeded||S.products.map(kk);
 SEED.forEach(sd=>{const k=kk(sd),f=S.products.find(p=>kk(p)===k);
  if(f){if(sd.img)f.img=sd.img;if(sd.pub&&(S.catVer||1)<CAT_VER){Object.assign(f,prices(sd));f.conc=sd.conc}}
  else if(!S.seeded.includes(k)){S.products.push({...sd,id:Math.max(0,...S.products.map(p=>p.id))+1,stock:10,...prices(sd),proveedor:"Por definir",promo:0})}
  if(!S.seeded.includes(k))S.seeded.push(k)});S.catVer=CAT_VER;}
let lastAdded=null;
S.company=S.company||{nombre:"Upperfumes",nit:"",telefono:"300 559 8061",email:"",direccion:"",ciudad:"",instagram:"",pie:"Gracias por tu compra. Fragancias que te elevan."};
S.providers=S.providers||[...new Set(S.products.map(p=>p.proveedor).filter(x=>x&&x!=="Por definir"))];
const waNum=()=>{const d=String(S.company.telefono||"").replace(/\D/g,"");return d?(d.startsWith("57")?d:"57"+d):WHATSAPP};
let session=load("upperfumes_session",null), cart=load("upperfumes_cart",{}), wcart={}, F={}, atab="resumen";
function load(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}}
function save(){try{if(!CLOUD){localStorage.setItem(KEY,JSON.stringify(S));localStorage.setItem("upperfumes_session",JSON.stringify(session))}localStorage.setItem("upperfumes_cart",JSON.stringify(cart))}catch(e){}
  if(CLOUD&&isAdmin()&&SNAP){clearTimeout(syncT);syncT=setTimeout(sync,500)}}
/* domicilio / envío: es un servicio, no maneja stock */
function esServ(p){return !!p&&(p.servicio||/domicil|env[ií]o/i.test((p.brand||"")+" "+(p.name||"")))}
/* línea de factura que es domicilio (por el producto o por el nombre guardado en la factura) */
function itServ(x){return esServ(P(x.pid))||/domicil|env[ií]o/i.test(x.name||"")}
/* ===================== NUBE (Supabase) =====================
   Datos compartidos entre todos los dispositivos. La seguridad la pone la base de datos:
   los clientes solo pueden ver el catálogo y sus propios pedidos; lo de administración solo lo ve un admin. */
const SB_URL="https://pyxmrttbjynccwviotef.supabase.co", SB_KEY="sb_publishable_QDeX1szmmx4wxQ4enVhuyQ_SdKFxxGM";
const sb=(window.supabase&&/^https:/.test(SB_URL))?window.supabase.createClient(SB_URL,SB_KEY):null;
const CLOUD=!!sb;
/* Catálogo en caché: la página arranca con los últimos precios reales de la nube (no con los precios base del código).
   Si es la primera visita y aún no hay caché, los precios se ocultan hasta que llegue la información de la nube. */
const CAT_CACHE="upperfumes_catalogo_nube";
const filaProd=r=>({...r.data,id:r.id,stock:r.stock,compra:0,proveedor:""});
function guardarCatalogo(rows){try{localStorage.setItem(CAT_CACHE,JSON.stringify(rows))}catch(e){}}
if(CLOUD){let c=null;try{c=JSON.parse(localStorage.getItem(CAT_CACHE)||"null")}catch(e){}
  if(Array.isArray(c)&&c.length)S.products=c.sort((a,b)=>a.id-b.id).map(filaProd);
  else document.documentElement.classList.add("precios-cargando")}
let SNAP=null,syncT=null,syncing=false,syncAgain=false,PERFILES=[],cloudReady=!CLOUD,CLOUD_EMPTY=false,MIS=null;
const ADM_KEYS=["purchases","expenses","providers","invLog","leads","config","rutas","caja","socios"];
const pubOf=p=>{const o={...p};delete o.compra;delete o.proveedor;delete o.stock;return o};
const privOf=p=>({compra:p.compra||0,proveedor:p.proveedor||"Por definir"});
function snapshot(){const n={p:{},st:{},pv:{},f:{},a:{},emp:JSON.stringify(S.company)};
  S.products.forEach(p=>{n.p[p.id]=JSON.stringify(pubOf(p));n.st[p.id]=p.stock;n.pv[p.id]=JSON.stringify(privOf(p))});
  S.invoices.forEach(i=>n.f[i.id]=JSON.stringify(i));ADM_KEYS.forEach(k=>(S[k]||[]).forEach(x=>n.a[k+"|"+akey(k,x)]=JSON.stringify(x)));return n}
/* compras, gastos, proveedores, registro y clientes potenciales: una fila por elemento (dos admins no se pisan) */
function akey(k,x){if(k==="providers")return String(x);if(x.id)return String(x.id);if(!x._k){x._t=x._t||Date.now();x._k=x._t.toString(36)+Math.random().toString(36).slice(2,7)}return x._k}
function aord(k,a){return k==="providers"?a.sort((x,y)=>String(x).localeCompare(String(y),"es")):a.sort((x,y)=>(y.id||y._t||0)-(x.id||x._t||0))}
let ADM_LEGACY=[];
function armarAdmin(rows){const L={},seen={};ADM_KEYS.forEach(k=>{L[k]=[];seen[k]=new Set()});const leg=[];
  const add=(k,x)=>{if(!L[k])return;const key=akey(k,x);if(seen[k].has(key))return;seen[k].add(key);L[k].push(x)};
  (rows||[]).forEach(r=>{const i=r.clave.indexOf("|");if(i>0)add(r.clave.slice(0,i),r.data)});
  (rows||[]).forEach(r=>{if(r.clave.indexOf("|")<0&&ADM_KEYS.includes(r.clave)){leg.push(r.clave);const t=Date.now();(r.data||[]).forEach((x,j)=>{if(x&&typeof x==="object"&&!x.id&&!x._t)x._t=t-j*1000;add(r.clave,x)})}});
  ADM_KEYS.forEach(k=>{S[k]=aord(k,L[k])});return leg}
const sbErr=e=>{const m=String(e&&(e.message||e.error_description||e)||"");
  return /Invalid login/i.test(m)?"Correo o contraseña incorrectos.":/not confirmed/i.test(m)?"Primero confirma tu correo: te enviamos un enlace.":/already registered|already been registered/i.test(m)?"Ese correo ya tiene cuenta. Inicia sesión.":/rate limit|too many/i.test(m)?"Demasiados intentos. Espera unos minutos.":/password/i.test(m)&&/6/.test(m)?"La contraseña debe tener al menos 6 caracteres.":/fetch|network/i.test(m)?"Sin conexión. Revisa tu internet.":m||"Ocurrió un error."};
async function cloudBoot(){if(!CLOUD)return;
  // copia de seguridad de lo que había guardado solo en este navegador (versión anterior)
  try{if(!localStorage.getItem("upperfumes_local_backup")&&localStorage.getItem(KEY))localStorage.setItem("upperfumes_local_backup",localStorage.getItem(KEY))}catch(e){}
  session=null;S.users=[];S.invoices=[];ADM_KEYS.forEach(k=>S[k]=[]);
  try{const [r1,r2]=await Promise.all([sb.from("productos").select("id,data,stock"),sb.from("ajustes").select("clave,data")]);
    if(r1.error)throw r1.error;
    CLOUD_EMPTY=!r1.data.length;
    if(!CLOUD_EMPTY){S.products=r1.data.sort((a,b)=>a.id-b.id).map(filaProd);guardarCatalogo(r1.data)}
    (r2.data||[]).forEach(r=>{if(r.clave==="empresa")S.company={...S.company,...r.data}});
  }catch(e){console.warn("nube",e);toast("Sin conexión con la base de datos")}
  try{const {data}=await sb.auth.getSession();if(data.session)await cargarPerfil(data.session.user)}catch(e){console.warn(e)}
  sb.auth.onAuthStateChange((ev,ss)=>{if(ev==="SIGNED_OUT"){session=null;SNAP=null;rerender()}if(ev==="PASSWORD_RECOVERY")setTimeout(formNuevaClave,300)});
  cloudReady=true;document.documentElement.classList.remove("precios-cargando");rerender();
  const v=document.querySelector(".view.active");if(v&&v.id==="v-producto"&&window.renderProducto)try{renderProducto()}catch(e){}}
async function cargarPerfil(user){const {data:pf,error}=await sb.from("perfiles").select("*").eq("id",user.id).single();
  if(error||!pf){session=null;return}
  session={id:pf.id,name:pf.nombre||pf.email,email:pf.email,phone:pf.telefono||"",role:pf.rol==="admin"?"admin":"cliente"};
  if(session.role==="admin")await cargarAdmin()}
async function cargarAdmin(){
  const [pv,fa,ad,pe]=await Promise.all([sb.from("productos_privado").select("id,data"),sb.from("facturas").select("data").order("creado",{ascending:false}),sb.from("admin_datos").select("clave,data"),sb.from("perfiles").select("*").order("creado")]);
  if(fa.error)throw fa.error;
  (pv.data||[]).forEach(r=>{const p=P(r.id);if(p)Object.assign(p,r.data)});
  S.invoices=(fa.data||[]).map(r=>r.data).sort((a,b)=>String(b.id).localeCompare(String(a.id)));
  ADM_LEGACY=armarAdmin(ad.data);
  PERFILES=pe.data||[];
  S.users=PERFILES.map(u=>({id:u.id,name:u.nombre||u.email,email:u.email,phone:u.telefono,role:u.rol,fecha:String(u.creado).slice(0,10)}));
  if(CLOUD_EMPTY){SNAP={p:{},st:{},pv:{},f:{},a:{},emp:""};await sync();CLOUD_EMPTY=false;toast("Catálogo subido a la nube")}
  else{SNAP=snapshot();if(ADM_LEGACY.length){ADM_KEYS.forEach(k=>Object.keys(SNAP.a).forEach(c=>{if(c.startsWith(k+"|"))delete SNAP.a[c]}));sync()}}
  if(!(await sb.from("ajustes").select("clave").eq("clave","empresa")).data.length)await sb.from("ajustes").upsert({clave:"empresa",data:S.company});
  setTimeout(subirFotosPendientes,1500);setTimeout(importarSolicitudes,1200)}
async function sync(){if(!CLOUD||!isAdmin()||!SNAP)return;if(syncing){syncAgain=true;return}syncing=true;
  try{const N=snapshot(),O=SNAP;
    const nuevos=S.products.filter(p=>O.p[p.id]===undefined),cambian=S.products.filter(p=>O.p[p.id]!==undefined&&N.p[p.id]!==O.p[p.id]);
    /* productos nuevos de a uno: si ese número ya lo usó otro dispositivo, se le asigna uno libre en vez de trabar todo el guardado */
    for(const p of nuevos){let r=await sb.from("productos").insert({id:p.id,data:pubOf(p),stock:p.stock});
      if(r.error&&String(r.error.code)==="23505"){const nid=await idLibre();p.id=nid;r=await sb.from("productos").insert({id:nid,data:pubOf(p),stock:p.stock})}
      if(r.error)throw r.error;O.p[p.id]=JSON.stringify(pubOf(p));O.st[p.id]=p.stock;N.p[p.id]=O.p[p.id];N.st[p.id]=p.stock}
    if(cambian.length){const r=await sb.from("productos").upsert(cambian.map(p=>({id:p.id,data:pubOf(p)})));if(r.error)throw r.error;cambian.forEach(p=>O.p[p.id]=N.p[p.id])}
    /* stock: se marca como guardado apenas se guarda, para que un reintento no lo vuelva a sumar */
    for(const p of S.products){if(O.st[p.id]!==undefined&&N.st[p.id]!==O.st[p.id]){const r=await sb.rpc("sumar_stock",{p_id:p.id,p_delta:N.st[p.id]-O.st[p.id]});if(r.error)throw r.error;
      if(r.data!=null){p.stock=r.data;N.st[p.id]=r.data;O.st[p.id]=r.data}else{const {data:f}=await sb.from("productos").select("stock").eq("id",p.id).maybeSingle();if(f){p.stock=f.stock;N.st[p.id]=f.stock;O.st[p.id]=f.stock}}}}
    const pv=S.products.filter(p=>N.pv[p.id]!==O.pv[p.id]);if(pv.length){const r=await sb.from("productos_privado").upsert(pv.map(p=>({id:p.id,data:privOf(p)})));if(r.error)throw r.error;pv.forEach(p=>O.pv[p.id]=N.pv[p.id])}
    const delP=Object.keys(O.p).filter(id=>N.p[id]===undefined);if(delP.length){const r=await sb.from("productos").delete().in("id",delP.map(Number));if(r.error)throw r.error}
    const fac=S.invoices.filter(i=>N.f[i.id]!==O.f[i.id]);if(fac.length){const r=await sb.from("facturas").upsert(fac.map(i=>({id:i.id,usuario:i.usuario||null,data:i,actualizado:new Date().toISOString()})));if(r.error)throw r.error}
    const delF=Object.keys(O.f).filter(id=>N.f[id]===undefined);if(delF.length){const r=await sb.from("facturas").delete().in("id",delF);if(r.error)throw r.error}
    const ak=Object.keys(N.a).filter(c=>N.a[c]!==O.a[c]);if(ak.length){const r=await sb.from("admin_datos").upsert(ak.map(c=>({clave:c,data:JSON.parse(N.a[c]),actualizado:new Date().toISOString()})));if(r.error)throw r.error}
    const delA=Object.keys(O.a).filter(c=>N.a[c]===undefined);if(delA.length){const r=await sb.from("admin_datos").delete().in("clave",delA);if(r.error)throw r.error}
    if(ADM_LEGACY.length){const r=await sb.from("admin_datos").delete().in("clave",ADM_LEGACY);if(r.error)throw r.error;ADM_LEGACY=[]}
    if(N.emp!==O.emp){const r=await sb.from("ajustes").upsert({clave:"empresa",data:S.company});if(r.error)throw r.error}
    SNAP=N;SYNCGEN++;
  }catch(e){console.warn("sync",e);toast("⚠️ No se pudo guardar en la nube"+(e&&e.message?": "+String(e.message).slice(0,80):"")+". Reintentando…");clearTimeout(syncT);syncT=setTimeout(sync,6000)}
  syncing=false;if(syncAgain){syncAgain=false;sync()}}
/* número para un producto nuevo: nunca reutiliza uno que ya existió (facturas y compras guardan ese número) */
async function idLibre(){let m=Math.max(0,...S.products.map(p=>p.id));S.invoices.forEach(i=>(i.items||[]).forEach(x=>{if(+x.pid>m)m=+x.pid}));S.purchases.forEach(c=>its(c).forEach(x=>{if(+x.pid>m)m=+x.pid}));
  if(CLOUD){try{const {data}=await sb.from("productos").select("id").order("id",{ascending:false}).limit(1);if(data&&data[0]&&data[0].id>m)m=data[0].id}catch(e){}}return m+1}
async function nuevoIdFactura(){if(!CLOUD){return "FV-"+String(S.seq++).padStart(4,"0")}
  const {data,error}=await sb.rpc("siguiente_factura");if(error)throw error;return data}
async function refrescarStock(){if(!CLOUD)return;const {data}=await sb.from("productos").select("id,stock");(data||[]).forEach(r=>{const p=P(r.id);if(p)p.stock=r.stock});if(SNAP)(data||[]).forEach(r=>SNAP.st[r.id]=r.stock)}
function rerender(){try{renderHome();renderShop();badge();const v=document.querySelector(".view.active");if(v&&v.id==="v-cuenta")renderAcc();if(v&&v.id==="v-mayor"&&window.renderW)renderW()}catch(e){console.warn(e)}}
/* actualización automática: al cambiar de sección, al volver a la pestaña y cada 20 s */
let refBusy=false,refHash="",refLast=0,SYNCGEN=0;
async function refrescar(){
  if(!CLOUD||!cloudReady||refBusy||syncing)return;
  if(isAdmin()&&SNAP&&JSON.stringify(snapshot())!==JSON.stringify(SNAP)){sync();return} // primero guardar lo pendiente
  refBusy=true;refLast=Date.now();const gen=SYNCGEN;
  try{
    const adm=isAdmin();
    const qs=[sb.from("productos").select("id,data,stock"),sb.from("ajustes").select("clave,data")];
    if(adm)qs.push(sb.from("productos_privado").select("id,data"),sb.from("facturas").select("data").order("creado",{ascending:false}),sb.from("admin_datos").select("clave,data"),sb.from("perfiles").select("*").order("creado"));
    else if(session)qs.push(sb.rpc("mis_pedidos"));
    const r=await Promise.all(qs);if(r.some(x=>x.error))throw r.find(x=>x.error).error;
    if(syncing||gen!==SYNCGEN||(adm&&SNAP&&JSON.stringify(snapshot())!==JSON.stringify(SNAP)))return; // se guardó algo mientras se descargaba: esperar a la próxima // hubo un cambio local mientras se descargaba
    const h=JSON.stringify(r.map(x=>x.data));if(h===refHash)return;const first=!refHash;refHash=h;if(first&&!adm&&!session)return;
    const [pr,aj]=r;
    if(pr.data.length){guardarCatalogo(pr.data);const priv={};if(adm)(r[2].data||[]).forEach(x=>priv[x.id]=x.data);
      S.products=pr.data.sort((a,b)=>a.id-b.id).map(x=>({...x.data,id:x.id,stock:x.stock,compra:0,proveedor:"",...(priv[x.id]||{})}))}
    (aj.data||[]).forEach(x=>{if(x.clave==="empresa")S.company={...S.company,...x.data}});
    if(adm){S.invoices=(r[3].data||[]).map(x=>x.data).sort((a,b)=>String(b.id).localeCompare(String(a.id)));
      armarAdmin(r[4].data);
      PERFILES=r[5].data||[];S.users=PERFILES.map(u=>({id:u.id,name:u.nombre||u.email,email:u.email,phone:u.telefono,role:u.rol,fecha:String(u.creado).slice(0,10)}));
      SNAP=snapshot()}
    else if(session)MIS=r[2].data||[];
    redibujar();
  }catch(e){console.warn("refrescar",e)}finally{refBusy=false;if(isAdmin())importarSolicitudes()}}
function redibujar(){
  const a=document.activeElement,escribiendo=a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)&&!$("sheet").contains(a);
  if(escribiendo){if(a.id==="cq"&&typeof comprasList==="function")comprasList();return} // no interrumpir mientras se escribe en la página
  const y=window.scrollY;rerender();
  const v=document.querySelector(".view.active");if(v&&v.id==="v-producto"&&window.renderProducto)try{renderProducto()}catch(e){}
  window.scrollTo(0,y)}
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"){refrescar();revisarVersion()}});
/* versión nueva de la página: se actualiza sola, sin F5 */
const MI_VER=(([...document.scripts].map(s=>s.src).find(s=>/app\.js\?v=/.test(s))||"").match(/v=(\d+)/)||[])[1];let NUEVA_VER=null;
async function revisarVersion(){if(!MI_VER||NUEVA_VER)return;try{const h=await (await fetch("index.html?_="+Date.now(),{cache:"no-store"})).text();const v=(h.match(/app\.js\?v=(\d+)/)||[])[1];
  if(v&&v!==MI_VER){NUEVA_VER=v;aplicarVersion()}}catch(e){}}
function aplicarVersion(){const a=document.activeElement,ocupado=$("sheet").classList.contains("open")||(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))||syncing;
  if(!ocupado){location.reload();return}
  if(!$("verBar")){const b=document.createElement("button");b.id="verBar";b.className="ver-bar";b.textContent="✨ Hay una versión nueva de la página · tocar para actualizar";b.onclick=()=>location.reload();document.body.appendChild(b)}
  setTimeout(aplicarVersion,15000)}
setInterval(revisarVersion,60000);
window.addEventListener("focus",()=>{if(Date.now()-refLast>3000)refrescar()});
setInterval(()=>{if(document.visibilityState==="visible")refrescar()},20000);
async function migrarLocal(){let L;try{L=JSON.parse(localStorage.getItem("upperfumes_local_backup")||"null")}catch(e){}
  if(!L)return toast("No hay datos locales para subir");
  const ids=new Set(S.invoices.map(i=>i.id));const inv=(L.invoices||[]).filter(i=>!ids.has(i.id));
  if(!confirm(`Se subirán ${inv.length} facturas, ${(L.purchases||[]).length} compras, ${(L.expenses||[]).length} gastos y ${(L.leads||[]).length} clientes potenciales que estaban guardados solo en este navegador. ¿Continuar?`))return;
  S.invoices=[...S.invoices,...inv].sort((a,b)=>String(b.id).localeCompare(String(a.id)));
  ["purchases","expenses","leads","invLog"].forEach(k=>{const cur=S[k]||[],add=(L[k]||[]).filter(x=>!cur.some(y=>JSON.stringify(y)===JSON.stringify(x)));S[k]=[...cur,...add]});
  S.providers=[...new Set([...(S.providers||[]),...(L.providers||[])])];
  const max=Math.max(0,...S.invoices.map(i=>parseInt(String(i.id).replace(/\D/g,""))||0));
  await sync();if(max)await sb.rpc("ajustar_contador",{n:max});
  localStorage.setItem("upperfumes_local_backup_subido","1");renderAdmin();toast("Datos locales subidos a la nube")}
const $=id=>document.getElementById(id);
const cop=n=>"$"+Math.round(n||0).toLocaleString("es-CO");
const P=id=>S.products.find(p=>p.id==id);
const VIS=()=>S.products.filter(p=>!p.oculto&&!esServ(p));   // productos publicados (los ocultos solo los ve el administrador en Inventario)
const price=p=>p.promo?p.publico*(1-p.promo/100):p.publico;
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const num=v=>parseInt(String(v).replace(/\D/g,""))||0;
function toast(t){const e=$("toast");e.textContent=t;e.classList.add("show");clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove("show"),1900)}
const isAdmin=()=>session&&session.role==="admin";

function bottle(p,w){
  const [a,b]=p.glass||["#2a2620","#6b5a30"],id="g"+p.id+Math.random().toString(36).slice(2,6);
  const sh={round:'<ellipse cx="30" cy="56" rx="26" ry="32" fill="url(#ID)"/>',square:'<rect x="6" y="20" width="48" height="66" rx="5" fill="url(#ID)"/>',flask:'<path d="M14 20h32l6 12v48a6 6 0 0 1-6 6H14a6 6 0 0 1-6-6V32Z" fill="url(#ID)"/>',heel:'<path d="M10 22h40c4 14 6 30 2 46-2 10-8 18-22 18S10 78 8 68c-4-16-2-32 2-46Z" fill="url(#ID)"/>'}[p.shape||"square"].replace("ID",id);
  return `<svg class="bottle" style="width:${w}px" viewBox="0 0 60 90" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" x2="1"><stop offset="0" stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${a}"/></linearGradient></defs>${sh}<rect x="16" y="46" width="28" height="13" fill="rgba(245,245,220,.9)"/><rect x="20" y="51" width="20" height="2" fill="#B8952A"/><path d="M14 30c-3 10-3 30 0 44" stroke="rgba(255,255,255,.3)" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="22" y="2" width="16" height="14" rx="2" fill="#D4AF37"/><rect x="25" y="14" width="10" height="6" fill="#8C6F1F"/></svg>`;
}
function scene(p){
  const [a,b]=p.glass||["#2a2620","#8C6F1F"],u="s"+p.id+Math.random().toString(36).slice(2,6);
  let sd=p.id*9301+49297;const rnd=()=>(sd=(sd*9301+49297)%233280)/233280;
  let shelves="";
  [[0,62],[238,62]].forEach(([x,w])=>{[52,112,172].forEach(y=>{
    shelves+=`<rect x="${x}" y="${y}" width="${w}" height="3" fill="#3a3128"/><rect x="${x}" y="${y-2}" width="${w}" height="2" fill="#f6d9a0" opacity=".55"/><rect x="${x}" y="${y-30}" width="${w}" height="28" fill="url(#${u}gl)" opacity=".35"/>`;
    let cx=x+4;while(cx<x+w-8){const bw=6+rnd()*9,bh=12+rnd()*14,dark=rnd()>.45;shelves+=`<rect x="${cx.toFixed(1)}" y="${(y-bh-2).toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" fill="${dark?"#141210":"#d8cdb4"}" opacity="${dark?.95:.55}"/>`;cx+=bw+2+rnd()*4}})});
  const box=`<g opacity=".95"><rect x="168" y="118" width="62" height="112" fill="url(#${u}bx)"/><rect x="168" y="118" width="62" height="112" fill="none" stroke="#D4AF37" stroke-width="1.2" opacity=".7"/><rect x="174" y="160" width="50" height="22" fill="#F5F5DC" opacity=".9"/><rect x="182" y="168" width="34" height="2" fill="${a}"/><rect x="188" y="174" width="22" height="1.5" fill="${a}" opacity=".6"/><rect x="230" y="122" width="8" height="108" fill="#000" opacity=".35"/></g>`;
  const sh={round:'<ellipse cx="0" cy="-52" rx="40" ry="50" fill="url(#G)"/>',square:'<rect x="-38" y="-108" width="76" height="108" rx="7" fill="url(#G)"/>',flask:'<path d="M-24 -108h48l12 20v80a8 8 0 0 1-8 8h-56a8 8 0 0 1-8-8v-80Z" fill="url(#G)"/>',tall:'<rect x="-28" y="-122" width="56" height="122" rx="5" fill="url(#G)"/>'}[p.shape==="heel"?"tall":(p.shape||"square")].replace("G",u+"g");
  const top=p.shape==="round"?-100:p.shape==="heel"?-122:-108;
  const bot=`${sh}<path d="M-26 ${top+16}c-6 24-6 60 0 ${-top-30}" stroke="#fff" stroke-width="5" fill="none" opacity=".22" stroke-linecap="round"/><rect x="-22" y="${top*0.55-10}" width="44" height="22" fill="#F5F5DC" opacity=".92"/><rect x="-15" y="${top*0.55-1}" width="30" height="2.4" fill="#B8952A"/><rect x="-10" y="${top*0.55+4}" width="20" height="1.6" fill="${a}" opacity=".7"/><rect x="-9" y="${top-8}" width="18" height="10" fill="#8C6F1F"/><rect x="-15" y="${top-34}" width="30" height="27" rx="3" fill="url(#${u}cap)"/>`;
  return `<svg class="scene" viewBox="0 0 300 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(p.brand+" "+p.name)}" style="width:100%;height:100%;display:block">
  <defs><linearGradient id="${u}g" x1="0" x2="1"><stop offset="0" stop-color="${a}"/><stop offset=".5" stop-color="${b}"/><stop offset="1" stop-color="${a}"/></linearGradient>
  <linearGradient id="${u}cap" x1="0" x2="1"><stop offset="0" stop-color="#8C6F1F"/><stop offset=".5" stop-color="#F0D57A"/><stop offset="1" stop-color="#9A7B1F"/></linearGradient>
  <linearGradient id="${u}bx" x1="0" x2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="#0A0A0A"/></linearGradient>
  <linearGradient id="${u}gl" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#f6d9a0"/><stop offset="1" stop-color="#f6d9a0" stop-opacity="0"/></linearGradient>
  <linearGradient id="${u}m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8d8880"/><stop offset=".5" stop-color="#5d5952"/><stop offset="1" stop-color="#3a3733"/></linearGradient>
  <radialGradient id="${u}bg" cx=".5" cy=".35" r=".7"><stop offset="0" stop-color="#2a241d"/><stop offset="1" stop-color="#0c0b09"/></radialGradient></defs>
  <rect width="300" height="300" fill="url(#${u}bg)"/>${shelves}
  <rect x="70" y="0" width="160" height="200" fill="#191612"/><rect x="70" y="0" width="160" height="200" fill="url(#${u}bg)" opacity=".5"/>
  <text x="150" y="44" text-anchor="middle" font-family="Cinzel,Georgia,serif" font-size="28" fill="#D4AF37" opacity=".85">U<tspan dx="-9" dy="7">P</tspan></text>
  <text x="150" y="66" text-anchor="middle" font-family="Cinzel,Georgia,serif" font-size="10" letter-spacing="3" fill="#D4AF37" opacity=".8">UPPERFUMES</text>
  <text x="150" y="76" text-anchor="middle" font-family="Jost,Arial,sans-serif" font-size="5.5" letter-spacing="1.5" fill="#cfc9b0" opacity=".7">FRAGANCIAS QUE TE ELEVAN</text>
  <rect x="0" y="228" width="300" height="72" fill="url(#${u}m)"/><path d="M0 248c60-10 90 14 150 2s110 6 150-6M20 290c50-20 120-8 160-24s80-4 120-10M90 232c20 30 70 40 120 66" stroke="#d9d4ca" stroke-width="1" fill="none" opacity=".35"/>
  <rect x="0" y="226" width="300" height="3" fill="#cfc8b8" opacity=".5"/>
  ${box}
  <ellipse cx="118" cy="231" rx="46" ry="6" fill="#000" opacity=".45"/>
  <g transform="translate(118 229) scale(.85)">${bot}</g>
  <g transform="translate(118 233) scale(.85 -.3)" opacity=".18">${sh}</g>
  </svg>`;
}
const fotoDe=p=>p?(p.foto||(p.img&&IMG[p.img])||""):"";
const visual=(p,w)=>fotoDe(p)?`<img src="${esc(fotoDe(p))}" alt="${esc(p.brand+' '+p.name)}" loading="lazy">`:scene(p);

function go(t){
  if(t!=="producto"&&location.hash.startsWith("#/p/"))history.pushState(null,"",location.pathname+location.search);
  document.querySelectorAll(".view").forEach(v=>v.classList.remove("active"));$("v-"+t).classList.add("active");
  document.querySelectorAll("[data-tab]").forEach(b=>b.dataset.tab===t?b.setAttribute("aria-current","page"):b.removeAttribute("aria-current"));
  window.scrollTo(0,0);cartBar();
  if(t!=="producto")document.title="Upperfumes · Fragancias que te elevan";
  ({producto:renderProducto,promos:renderPromos,cuenta:renderAcc,catalogo:renderShop,nosotros:renderNos,contacto:renderContacto,tienda:()=>{renderHome();window.vitrinaStart&&vitrinaStart()}})[t]();
  if(typeof refrescar==="function")setTimeout(refrescar,50);
}

/* ---------- tienda ---------- */
function card(p){
  const h=fichaUrl(p),oc=`onclick="return abrirFicha(event,${p.id})"`;
  return `<div class="card"><a class="ph" href="${h}" ${oc} aria-label="Ver ${esc(p.name)}">${p.promo?`<span class="off">−${p.promo}%</span>`:""}${visual(p,58)}</a>
  <div class="body"><div class="br">${esc(p.brand)}</div><a class="nm" href="${h}" ${oc}>${esc(p.name)}</a>
  <span class="pbox">${cop(price(p))}${p.promo?`<s>${cop(p.publico)}</s>`:""}</span>
  <button class="add" onclick="addCart(${p.id})" ${p.stock<=0?"disabled":""}>${p.stock<=0?"Agotado":"Agregar"}</button></div></div>`;
}
const CHIPS={"Todos":{},"Femenino":{g:"Femenino"},"Masculino":{g:"Masculino"},"Unisex":{g:"Unisex"},"Árabes":{cat:"Árabes"},"Diseñador":{cat:"Diseñador"}};
const GEN={Masculino:"Hombre",Femenino:"Mujer",Unisex:"Unisex"};
const sameF=(a,b)=>a.cat==b.cat&&a.g==b.g&&a.brand==b.brand;
const matchF=p=>(!F.cat||p.cat===F.cat)&&(!F.brand||p.brand===F.brand)&&(!F.g||p.g===F.g||(F.g!=="Unisex"&&p.g==="Unisex"));
/* ---------- catálogo: filtros, orden, páginas y tarjetas ---------- */
let FX={brands:[],precio:"",stock:false,ofertas:false,favs:false},SORT="top",PG=1;
const POR_PAG=24;
const PRECIOS={"a":["Hasta $80.000",0,80000],"b":["$80.000 a $100.000",80001,100000],"c":["Más de $100.000",100001,1e9]};
let FAVS=[];try{FAVS=JSON.parse(localStorage.getItem("upf_favs")||"[]")}catch(e){}
const esFav=id=>FAVS.includes(id);
function toggleFav(e,id){e.preventDefault();e.stopPropagation();FAVS=esFav(id)?FAVS.filter(x=>x!==id):FAVS.concat(id);try{localStorage.setItem("upf_favs",JSON.stringify(FAVS))}catch(_){}
  document.querySelectorAll(`[data-fav="${id}"]`).forEach(b=>b.setAttribute("aria-pressed",esFav(id)));toast(esFav(id)?"Guardado en favoritos":"Quitado de favoritos");if(FX.favs)renderShop()}
function cardCx(p){
  const h=fichaUrl(p),oc=`onclick="return abrirFicha(event,${p.id})"`,ag=p.stock<=0;
  return `<article class="card cxc${ag?" is-out":""}">
  <a class="ph" href="${h}" ${oc} aria-label="Ver ${esc(p.brand+" "+p.name)}">${visual(p,58)}</a>
  <div class="cx-tags">${p.promo?`<span class="t-of">Oferta</span>`:""}${p.promo&&bfOn()?`<span class="t-bf">✦ Black Friday</span>`:""}${ag?`<span class="t-out">Agotado</span>`:""}</div>
  ${p.promo?`<span class="cx-pct">−${p.promo}%</span>`:""}
  <button class="cx-fav" data-fav="${p.id}" aria-pressed="${esFav(p.id)}" aria-label="Guardar ${esc(p.name)} en favoritos" onclick="toggleFav(event,${p.id})"><svg viewBox="0 0 24 24" width="17" height="17" stroke="currentColor" stroke-width="1.7"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg></button>
  <div class="body"><div class="br">${esc(p.brand)}</div><a class="nm" href="${h}" ${oc}>${esc(p.name)}</a>
  <div class="cx-meta">${p.ml?p.ml+" ml":""}${p.conc?` · ${esc(p.conc)}`:""}</div>
  <div class="cx-pr"><b>${cop(price(p))}</b>${p.promo?`<s>${cop(p.publico)}</s>`:""}</div></div>
  <button class="cx-add" onclick="addCart(${p.id})" ${ag?"disabled":""}>${ag?"Agotado":`<span class="lg">Agregar al carrito</span><span class="sm">Agregar</span>`}</button></article>`;
}
const rkTop=p=>{const i=DESTACADOS.indexOf(p.id);return i<0?1e3+(fotoDe(p)?0:500)+p.id:i};
const ORDEN={top:(a,b)=>rkTop(a)-rkTop(b),pasc:(a,b)=>price(a)-price(b),pdesc:(a,b)=>price(b)-price(a),az:(a,b)=>(a.brand+a.name).localeCompare(b.brand+b.name,"es"),za:(a,b)=>(b.brand+b.name).localeCompare(a.brand+a.name,"es"),new:(a,b)=>b.id-a.id};
const pasaFX=(p,skip)=>(skip==="brand"||!FX.brands.length||FX.brands.includes(p.brand))&&(skip==="precio"||!FX.precio||(price(p)>=PRECIOS[FX.precio][1]&&price(p)<=PRECIOS[FX.precio][2]))&&(!FX.stock||p.stock>0)&&(!FX.ofertas||p.promo>0)&&(!FX.favs||esFav(p.id));
const nFX=()=>FX.brands.length+(FX.precio?1:0)+(FX.stock?1:0)+(FX.ofertas?1:0)+(FX.favs?1:0)+(F.cat?1:0)+(F.g?1:0);
function listaCat(){const q=$("q").value.trim().toLowerCase();
  return VIS().filter(p=>matchF(p)&&pasaFX(p)&&(!q||(p.brand+" "+p.name).toLowerCase().includes(q))).sort((a,b)=>((a.stock<=0)-(b.stock<=0))||ORDEN[SORT](a,b))}
function renderShop(){
  $("chips").innerHTML=Object.keys(CHIPS).map(c=>`<button class="chip" aria-pressed="${sameF(F,CHIPS[c])&&!FX.brands.length}" onclick="setF(CHIPS['${c}'],true)">${c}</button>`).join("");
  const lbl=[F.cat,F.g&&GEN[F.g],F.brand,...FX.brands,FX.precio&&PRECIOS[FX.precio][0],FX.stock&&"En existencia",FX.ofertas&&"Solo ofertas",FX.favs&&"Mis favoritos"].filter(Boolean);
  $("fl").innerHTML=lbl.length>1||F.brand||FX.brands.length||FX.precio||FX.stock||FX.ofertas||FX.favs?`<span>Mostrando: <b>${esc(lbl.join(" · "))}</b></span><button onclick="setF({},true)">Quitar filtros ✕</button>`:"";
  const l=listaCat(),pags=Math.max(1,Math.ceil(l.length/POR_PAG));PG=Math.min(PG,pags);
  $("cxN").textContent=l.length;
  const n=nFX();$("cxFn").hidden=!n;$("cxFn").textContent=n;
  if($("cxSort").value!==SORT)$("cxSort").value=SORT;
  $("grid").innerHTML=l.length?l.slice((PG-1)*POR_PAG,PG*POR_PAG).map(cardCx).join(""):`<p class="empty" style="grid-column:1/-1">No encontramos perfumes con esos filtros. <button class="lnk" onclick="setF({},true)">Ver todo el catálogo</button></p>`;
  const nums=[];for(let i=1;i<=pags;i++)if(i===1||i===pags||Math.abs(i-PG)<=1)nums.push(i);else if(nums[nums.length-1]!=="…")nums.push("…");
  $("cxPag").innerHTML=pags>1?`<button onclick="irPag(${PG-1})" ${PG<=1?"disabled":""} aria-label="Página anterior">‹</button>${nums.map(i=>i==="…"?`<span>…</span>`:`<button onclick="irPag(${i})" ${i===PG?'aria-current="page"':""}>${i}</button>`).join("")}<button onclick="irPag(${PG+1})" ${PG>=pags?"disabled":""} aria-label="Página siguiente">›</button><small>${(PG-1)*POR_PAG+1}–${Math.min(PG*POR_PAG,l.length)} de ${l.length}</small>`:"";
  renderMarcas();
}
function irPag(n){PG=n;renderShop();toCat()}
function renderMarcas(){
  const bs=brandsOf(),cnt=b=>VIS().filter(p=>p.brand===b).length,pic=b=>{const p=VIS().filter(x=>x.brand===b&&fotoDe(x)).sort((a,c)=>rkTop(a)-rkTop(c))[0];return p?fotoDe(p):""};
  const sel=$("cxBrand");if(sel&&sel.options.length!==bs.length+1)sel.innerHTML=`<option value="">Todas las marcas</option>`+bs.map(b=>`<option>${esc(b)}</option>`).join("");
  if(sel)sel.value=F.brand||"";
  const box=$("cxBrands");if(!box||box.dataset.n==bs.length)return;box.dataset.n=bs.length;
  box.innerHTML=bs.map((b,i)=>`<button class="cx-bcard" onclick='setF(${JSON.stringify({brand:b}).replace(/'/g,"&#39;")},true)'><span class="cx-bimg">${pic(b)?`<img src="${esc(pic(b))}" alt="" loading="lazy">`:""}</span><small>${String(i+1).padStart(2,"0")} / ${String(bs.length).padStart(2,"0")}</small><b>${esc(b)}</b><em>${cnt(b)} fragancia${cnt(b)>1?"s":""} ↗</em></button>`).join("");
}
function openFiltros(){
  const base=VIS().filter(p=>matchF(p)),q=$("q").value.trim().toLowerCase();
  const nB=b=>VIS().filter(p=>p.brand===b&&(!F.cat||p.cat===F.cat)&&(!F.g||p.g===F.g||(F.g!=="Unisex"&&p.g==="Unisex"))).length;
  const nP=k=>base.filter(p=>price(p)>=PRECIOS[k][1]&&price(p)<=PRECIOS[k][2]).length;
  const chk=(on,fn,txt,n)=>`<label class="fx-op"><input type="checkbox" ${on?"checked":""} onchange="${fn}"><span>${txt}</span>${n!=null?`<em>${n}</em>`:""}</label>`;
  const rad=(name,val,on,fn,txt,n)=>`<label class="fx-op"><input type="radio" name="${name}" ${on?"checked":""} onchange="${fn}"><span>${txt}</span>${n!=null?`<em>${n}</em>`:""}</label>`;
  openSheet(`<h3 class="t">Filtrar</h3><div class="fx">
   <div class="fx-tg">${chk(FX.ofertas,"FX.ofertas=this.checked;fxApply()","Solo ofertas",base.filter(p=>p.promo>0).length)}${chk(FX.stock,"FX.stock=this.checked;fxApply()","Solo en existencia",base.filter(p=>p.stock>0).length)}${chk(FX.favs,"FX.favs=this.checked;fxApply()","Mis favoritos ♡",FAVS.length)}</div>
   <fieldset><legend>Categoría</legend>${rad("fc","",!F.cat,"F.cat=undefined;fxApply()","Todas")}${["Árabes","Diseñador"].map(c=>rad("fc",c,F.cat===c,`F.cat='${c}';fxApply()`,c,VIS().filter(p=>p.cat===c).length)).join("")}</fieldset>
   <fieldset><legend>Género</legend>${rad("fg","",!F.g,"F.g=undefined;fxApply()","Todos")}${["Femenino","Masculino","Unisex"].map(g=>rad("fg",g,F.g===g,`F.g='${g}';fxApply()`,GEN[g],VIS().filter(p=>p.g===g).length)).join("")}</fieldset>
   <fieldset><legend>Precio</legend>${rad("fp","",!FX.precio,"FX.precio='';fxApply()","Todos")}${Object.keys(PRECIOS).map(k=>rad("fp",k,FX.precio===k,`FX.precio='${k}';fxApply()`,PRECIOS[k][0],nP(k))).join("")}</fieldset>
   <fieldset><legend>Marca</legend><div class="fx-brands">${brandsOf(F.cat).map(b=>chk(FX.brands.includes(b)||F.brand===b,`fxBrand(${JSON.stringify(b).replace(/"/g,"&quot;")},this.checked)`,esc(b),nB(b))).join("")}</div></fieldset>
  </div><div class="fx-foot"><button class="ghost" onclick="setF({},true);openFiltros()">Limpiar</button><button class="primary" onclick="closeSheet();toCat()">Ver ${listaCat().length} perfumes</button></div>`,true);
}
function fxBrand(b,on){if(F.brand){FX.brands=[F.brand];delete F.brand}FX.brands=on?[...new Set(FX.brands.concat(b))]:FX.brands.filter(x=>x!==b);fxApply()}
function fxApply(){PG=1;renderShop();openFiltros()}
function toCat(){if(!$("v-catalogo").classList.contains("active"))go("catalogo");else window.scrollTo({top:0,behavior:"smooth"})}
function setF(o,stay){
  F={...o};FX={brands:[],precio:"",stock:false,ofertas:false,favs:false};PG=1;$("q").value="";closeSheet();
  document.querySelectorAll(".dd").forEach(d=>{if(!d.matches(":hover"))return;d.classList.add("shut");d.addEventListener("mouseleave",()=>d.classList.remove("shut"),{once:true})});
  if(document.activeElement)document.activeElement.blur();
  if(!$("v-catalogo").classList.contains("active"))go("catalogo");else{renderShop();if(!stay)window.scrollTo({top:0,behavior:"smooth"})}
}

/* ---------- portada ---------- */
const brandsOf=cat=>[...new Set(VIS().filter(p=>!cat||p.cat===cat).map(p=>p.brand))].sort((a,b)=>a.localeCompare(b,"es"));
function menuBlock(cat){
  const gl=["Masculino","Femenino","Unisex"].map(g=>`<button onclick="setF({cat:'${cat}',g:'${g}'})">${GEN[g]}</button>`).join("");
  const bl=brandsOf(cat).map(b=>`<button onclick='setF(${JSON.stringify({cat,brand:b}).replace(/'/g,"&#39;")})'>${esc(b)}</button>`).join("");
  return `<div class="mcol"><small>${cat}</small><button onclick="setF({cat:'${cat}'})"><b>Ver todos</b></button>${gl}</div><div class="mcol mbrands"><small>Marcas</small><div>${bl}</div></div>`;
}
/* ---------- menú principal (estilo tienda: desplegables simples + menú lateral en celular) ---------- */
const NAVM=()=>[
  {t:"Perfumes",id:"ddPer",items:[["Ver todos","setF({})"],["Mujer","setF({g:'Femenino'})"],["Hombre","setF({g:'Masculino'})"],["Unisex","setF({g:'Unisex'})"],["Árabes","setF({cat:'Árabes'})"],["Diseñador","setF({cat:'Diseñador'})"],["Todas las marcas","irMarcas()"]]}];
const waContacto=()=>`https://wa.me/${waNum()}?text=${encodeURIComponent("Hola Upperfumes, quiero hacer una consulta.")}`;
function renderMenu(){
  NAVM().forEach(g=>{const el=$(g.id);if(el)el.innerHTML=`<ul>${g.items.map(([t,fn,hot])=>`<li><button class="${hot?"hot":""}" onclick="ddClose();${fn}">${esc(t)}</button></li>`).join("")}</ul>`});
  const pc=$("nvPct");if(pc){pc.hidden=!bfOn();pc.textContent=`−${BF.pct}%`}
}
function ddToggle(b){const d=b.parentElement,on=!d.classList.contains("open");ddClose();if(on){d.classList.add("open");b.setAttribute("aria-expanded","true")}}
function ddClose(){document.querySelectorAll(".dd.open").forEach(d=>{d.classList.remove("open");d.firstElementChild.setAttribute("aria-expanded","false")});
  document.querySelectorAll(".dd").forEach(d=>{if(!d.matches(":hover"))return;d.classList.add("shut");d.addEventListener("mouseleave",()=>d.classList.remove("shut"),{once:true})})}
document.addEventListener("click",e=>{if(!e.target.closest(".dd"))ddClose()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){ddClose();closeDrawer()}});
function navInicio(){closeDrawer();if(!$("v-tienda").classList.contains("active"))go("tienda");else window.scrollTo({top:0,behavior:"smooth"})}
function irA(id){closeDrawer();ddClose();const run=()=>{const el=$(id);if(el)el.scrollIntoView({behavior:"smooth",block:"start"})};
  if(id!=="ft"&&!$("v-tienda").classList.contains("active")){go("tienda");setTimeout(run,120)}else run()}
function irMarcas(){closeDrawer();ddClose();setF({});setTimeout(()=>{const el=$("cxBrandsSec");if(el)el.scrollIntoView({behavior:"smooth",block:"start"})},150)}
/* páginas Nosotros y Contacto */
function renderNos(){const n=VIS().length,m=new Set(VIS().map(p=>p.brand)).size;
  $("nosN").textContent=`Más de ${Math.floor(n/10)*10} referencias`;$("nosNp").textContent=`Perfumes árabes y de diseñador de ${m} marcas, en un solo lugar.`;
  $("nosWa").href=`https://wa.me/${waNum()}?text=${encodeURIComponent("Hola Upperfumes, quiero asesoría para elegir un perfume.")}`}
function renderContacto(){const C=S.company,ig=(C.instagram||REDES.instagram||"").replace(/^@/,""),tel=C.telefono||"",wa=`https://wa.me/${waNum()}`;
  const card=(ico,t,d,href,cta)=>`<div class="ct-card"><span class="ct-ico">${ico}</span><h3>${t}</h3><p>${d}</p>${href?`<a class="btn-line" href="${href}" target="_blank" rel="noopener">${cta}</a>`:""}</div>`;
  $("ctGrid").innerHTML=
   card('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19l-4 1Z"/></svg>',"WhatsApp",tel?esc(tel):"Pedidos, dudas y asesoría.",wa+"?text="+encodeURIComponent("Hola Upperfumes, quiero hacer una consulta."),"Escribir por WhatsApp")+
   card('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 3l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5Z"/></svg>',"Asesoría para elegir","¿No sabes cuál llevar? Cuéntanos qué te gusta y te recomendamos.",wa+"?text="+encodeURIComponent("Hola Upperfumes, quiero asesoría para elegir un perfume."),"Pedir asesoría")+
   (ig?card('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg>',"Instagram","@"+esc(ig),"https://instagram.com/"+esc(ig),"Ver Instagram"):"")+
   (C.email?card('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',"Correo",esc(C.email),"mailto:"+esc(C.email),"Escribir correo"):"")+
   card('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/></svg>',"Envíos","A todo Colombia. Te compartimos la guía de tu pedido."+(C.ciudad?` Estamos en ${esc(C.ciudad)}.`:""),"","")}
function openDrawer(){const d=$("mdraw");
  $("mdb").innerHTML=`<nav class="md-nav" aria-label="Menú principal"><button onclick="navInicio()">Home</button>
  <button class="md-hot" onclick="closeDrawer();go('promos')">Descuentos${bfOn()?` <em>−${BF.pct}%</em>`:""}</button>
  ${NAVM().map(g=>`<details><summary>${g.t}<svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></summary><div>${g.items.map(([t,fn])=>`<button onclick="closeDrawer();${fn}">${esc(t)}</button>`).join("")}</div></details>`).join("")}
  <button onclick="closeDrawer();setF({})">Ver todo</button><button onclick="closeDrawer();go('nosotros')">Nosotros</button><button onclick="closeDrawer();go('contacto')">Contacto</button></nav>
  <div class="md-foot"><button onclick="closeDrawer();go('cuenta')"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>Iniciar sesión</button>${(S.company.instagram||REDES.instagram)?`<a href="https://instagram.com/${esc(String(S.company.instagram||REDES.instagram).replace(/^@/,""))}" target="_blank" rel="noopener">Instagram</a>`:""}</div>`;
  d.hidden=false;requestAnimationFrame(()=>d.classList.add("on"));document.body.style.overflow="hidden"}
function closeDrawer(){const d=$("mdraw");if(!d||d.hidden)return;d.classList.remove("on");document.body.style.overflow="";setTimeout(()=>{d.hidden=true},250)}
function openMenu(){openDrawer()}
/* franja de anuncio: un mensaje fijo centrado (o varios que se turnan con un fundido) */
let ANN_I=0,ANN_T=null;
function renderAnnc(){
  const L=bfOn()?[[`BLACK FRIDAY | ${BF.pct}% OFF EN TODA LA TIENDA | HASTA EL ${BF.fin.toUpperCase()}`,"go('promos')",`BLACK FRIDAY | ${BF.pct}% OFF EN TODO`]]:ANUNCIOS.map(t=>[t.toUpperCase(),""]);
  const show=()=>{const [t,fn,c]=L[ANN_I%L.length],tx=c?`<i class="an-l">${esc(t)}</i><i class="an-s">${esc(c)}</i>`:esc(t);$("annc").innerHTML=fn?`<button class="an-msg" onclick="${fn}">${tx} <span aria-hidden="true">→</span></button>`:`<span class="an-msg">${tx}</span>`};
  show();clearInterval(ANN_T);if(L.length>1)ANN_T=setInterval(()=>{const m=$("annc").firstElementChild;if(m)m.classList.add("out");setTimeout(()=>{ANN_I++;show()},350)},4500);
}
function renderHome(){
  const loop=a=>a.concat(a);
  renderAnnc();renderMenu();
  $("brands").innerHTML=loop(brandsOf()).map(b=>`<button onclick='setF(${JSON.stringify({brand:b}).replace(/'/g,"&#39;")})'>${esc(b)}</button>`).join("");
  if($("volP"))$("volP").textContent=bfOn()?`${BF.pct}% de descuento en todo el catálogo hasta el ${BF.fin}.`:`Lleva ${DESC_MIN} o más perfumes y obtén ${DESC_VOL}% de descuento en todo tu pedido.`;
  if($("volT"))$("volT").textContent=bfOn()?"Black Friday":"Descuento por volumen";
  renderBF();
  $("stats").innerHTML=`<div><b>${VIS().length}</b><span>referencias disponibles</span></div><div><b>${new Set(VIS().map(p=>p.brand)).size}</b><span>marcas</span></div>${bfOn()?`<div><b>${BF.pct}%</b><span>OFF Black Friday</span></div>`:`<div><b>${DESC_VOL}%</b><span>de descuento llevando ${DESC_MIN} o más</span></div>`}`;
  const pic=(cat,pref)=>{const p=P(pref)&&fotoDe(P(pref))?P(pref):VIS().find(x=>x.cat===cat&&fotoDe(x));return fotoDe(p)};
  const cats=[
    {t:"Árabes",d:"Lattafa, Armaf, Afnan y más. Aromas intensos y de gran duración.",img:"assets/img/tienda/cat-arabes.webp",fn:"setF({cat:'Árabes'})"},
    {t:"Diseñador",d:"Las casas que todos reconocen: Dior, Carolina Herrera, Versace y más.",img:"assets/img/tienda/cat-disenador.webp",fn:"setF({cat:'Diseñador'})"},
    bfOn()?{t:"Black Friday",d:`${BF.pct}% OFF en todo el catálogo. Solo hasta el ${BF.fin}.`,img:"assets/img/tienda/cat-promociones.webp",fn:"go('promos')"}:{t:"Promociones",d:`Descuentos de la semana y ${DESC_VOL}% off llevando ${DESC_MIN} o más perfumes.`,img:"assets/img/tienda/cat-promociones.webp",fn:"go('promos')"}];
  $("cats").innerHTML=cats.map(c=>`<button class="catc" onclick="${c.fn}"><span class="catimg" style="background-image:url('${c.img}')"></span><span class="cattx"><b>${c.t}</b><small>${c.d}</small><em>Descubrir</em></span></button>`).join("");
  $("rNew").innerHTML=VIS().sort((a,b)=>b.id-a.id).slice(0,NUEVOS).map(p=>card(p).replace('<div class="card">','<div class="card"><span class="newtag">Nuevo</span>')).join("");
  $("rFav").innerHTML=DESTACADOS.map(P).filter(Boolean).map((p,i)=>`<div class="topi"><span class="rank" aria-label="Puesto ${i+1}">${i+1}</span>${card(p)}</div>`).join("");
  renderClientes();
  const vids=TIKTOK_VIDEOS.map(u=>(String(u).match(/(\d{15,})/)||[])[1]).filter(Boolean);
  $("tt").innerHTML=vids.length?`<div class="sh"><h2>Síguenos en TikTok</h2><p>Reseñas, llegadas y recomendaciones.</p><div class="rule"></div></div><div class="rail tt">${vids.map(v=>`<iframe src="https://www.tiktok.com/player/v1/${v}?controls=1&loop=1&rel=0" title="Video de TikTok" loading="lazy" allow="fullscreen" allowfullscreen></iframe>`).join("")}</div>`:"";
  $("asesorBtn").href=`https://wa.me/${waNum()}?text=${encodeURIComponent("Hola Upperfumes, quiero asesoría para elegir un perfume.")}`;
  if($("empBtn"))$("empBtn").href=`https://wa.me/${waNum()}?text=${encodeURIComponent("Hola Upperfumes, quiero emprender vendiendo perfumes. ¿Me cuentan cómo funciona?")}`;
  renderHomeExtra();renderFooter();
}
/* ===== Home: secciones estilo Tessori ===== */
const HCOL=[
  {k:"Para ella",t:"Femeninos que dejan huella",d:"Dulces, florales y envolventes. Desde Good Girl hasta las Yara que todas piden.",ids:[2,12],g:"Femenino",cta:"Descubrir para ella"},
  {k:"Para él",t:"Masculinos con presencia",d:"Frescos para el día e intensos para la noche. Sauvage, Khamrah y los árabes que más duran.",ids:[49,10],g:"Masculino",cta:"Descubrir para él"}];
const ESTILOS=["Dulce","Fresco","Intenso","Amaderado"];
function renderHomeExtra(){
  const nG=g=>VIS().filter(p=>p.g===g||p.g==="Unisex").length;
  if($("hCol"))$("hCol").innerHTML=HCOL.map((c,i)=>{const ph=c.ids.map(P).filter(p=>p&&fotoDe(p)).map(fotoDe);
    return `<article class="hc${i%2?" rev":""}"><button class="hc-img" onclick="setF({g:'${c.g}'})" aria-label="${esc(c.cta)}">${ph.slice(0,2).map(u=>`<span style="background-image:url('${esc(u)}')"></span>`).join("")}</button>
    <div class="hc-tx"><span class="hc-k">${esc(c.k)}</span><h2>${esc(c.t)}</h2><p>${esc(c.d)}</p><small>${nG(c.g)} perfumes</small><button class="btn-gold" onclick="setF({g:'${c.g}'})">${esc(c.cta)}</button></div></article>`}).join("");
  const sp=PAQUETES.find(k=>k.vis==="caja");
  if($("hBox")&&sp){const wa=e=>`https://wa.me/${waNum()}?text=${encodeURIComponent(`Hola Upperfumes, quiero el *Perfume sorpresa* (${cop(sp.precio)}). Me gusta el estilo ${e.toLowerCase()}.`)}`;
    $("hBox").innerHTML=`<div class="hb-img"><img src="assets/img/tienda/caja-upperfumes.webp?v=3" alt="Caja negra Upperfumes con cinta y sello dorado" loading="lazy"></div>
    <div class="hb-tx"><span class="hc-k">Perfume sorpresa</span><h2>Tú eliges el estilo.<br>Nosotros, el perfume.</h2><p>Dinos qué te gusta y te sorprendemos con un perfume de diseñador elegido para ti, en nuestra caja negra con cinta.</p>
    <div class="hb-est" role="group" aria-label="Elige tu estilo">${ESTILOS.map(e=>`<a href="${wa(e)}" target="_blank" rel="noopener">${e}</a>`).join("")}</div>
    <div class="hb-pr"><b>${cop(sp.precio)}</b>${sp.normal>sp.precio?`<s>${cop(sp.normal)}</s>`:""}</div>
    <button class="btn-gold" onclick="go('promos')">Descubrir mi caja</button></div>`}
  const pk=["Caja navideña","Trío Yara","Pack amigo secreto"].map(t=>PAQUETES.find(k=>k.t===t)).filter(Boolean);
  if($("hPaq"))$("hPaq").innerHTML=`<div class="railhead"><div class="sh"><h2>Paquetes y regalos</h2><p>Combos listos para regalar o para darte un gusto.</p><div class="rule"></div></div><button class="hp-all" onclick="go('promos')">Ver todos ›</button></div>
    <div class="hp-grid">${pk.map(k=>`<button class="hp" onclick="go('promos')">${paqVis(k.vis)}<span class="hp-tx"><small>${esc(k.tag)}</small><b>${esc(k.t)}</b><span class="hp-pr">${cop(k.precio)}${k.normal>k.precio?` <s>${cop(k.normal)}</s>`:""}</span></span></button>`).join("")}</div>`;
  const C=S.company||{},ig=(C.instagram||REDES.instagram||"").replace(/^@/,"");
  if($("hMarca"))$("hMarca").innerHTML=`<div class="hm-img" style="background-image:url('assets/img/tienda/vitrina-estanteria.webp')"></div>
    <div class="hm-tx"><span class="mono" aria-hidden="true"><span class="u">U</span><span class="p">P</span></span><p>Un perfume dice quién eres antes de que hables. En Upperfumes reunimos las fragancias árabes y de diseñador que más se buscan en Colombia, con precios claros y alguien que te ayuda a elegir.</p>
    <div class="hm-btns"><button class="btn-line" onclick="go('nosotros')">Conócenos</button>${ig?`<a class="btn-line" href="https://instagram.com/${esc(ig)}" target="_blank" rel="noopener">@${esc(ig)}</a>`:""}</div></div>`;
}
let CLIENTES=null;
function loadClientes(){
  if(TESTIMONIOS.length){CLIENTES=TESTIMONIOS;return renderClientes()}
  fetch(`https://api.github.com/repos/${REPO_GH}/contents/assets/img/clientes`).then(r=>r.ok?r.json():[]).then(l=>{
    CLIENTES=(Array.isArray(l)?l:[]).filter(f=>/\.(jpe?g|png|webp)$/i.test(f.name)).sort((a,b)=>b.name.localeCompare(a.name,undefined,{numeric:true})).map(f=>f.path);
    renderClientes()}).catch(()=>{CLIENTES=[];renderClientes()});
}
function renderClientes(){
  const l=CLIENTES||[];
  $("testi").innerHTML=l.length?`<div class="railhead"><div class="sh"><h2>Clientes felices</h2><p>Mensajes reales de personas que ya compraron en Upperfumes.</p><div class="rule"></div></div><div class="arrows"><button aria-label="Anterior" onclick="rail('rTes',-1)">‹</button><button aria-label="Siguiente" onclick="rail('rTes',1)">›</button></div></div><div class="rail tes" id="rTes">${l.map((s,i)=>`<button class="tesb" onclick="verCliente2('${esc(s)}')" aria-label="Ver mensaje de cliente ${i+1}"><img src="${esc(s)}" alt="Mensaje de cliente ${i+1}" loading="lazy"></button>`).join("")}</div>`:"";
}
function verCliente2(s){openSheet(`<h3 class="t">Clientes felices</h3><img src="${esc(s)}" alt="Mensaje de cliente" style="width:100%;display:block;border:1px solid var(--line)">`)}
function rail(id,d){const r=$(id);r.scrollBy({left:d*r.clientWidth*.9,behavior:"smooth"})}
function renderFooter(){
  const C=S.company,ig=(C.instagram||REDES.instagram||"").replace(/^@/,""),tk=(REDES.tiktok||"").replace(/^@/,""),tel=C.telefono||"300 559 8061";
  const wa=`https://wa.me/${waNum()}`;
  $("ft").innerHTML=`<div class="ft-grid">
    <div class="ft-brand"><span class="mono"><span class="u">U</span><span class="p">P</span></span><div class="serif ft-name">UPPERFUMES</div><p>Perfumes de diseñador y árabes, con envíos a todo Colombia.</p>
      <div class="ft-social"><a href="${wa}" target="_blank" rel="noopener">WhatsApp</a>${ig?`<a href="https://instagram.com/${esc(ig)}" target="_blank" rel="noopener">Instagram</a>`:""}${tk?`<a href="https://www.tiktok.com/@${esc(tk)}" target="_blank" rel="noopener">TikTok</a>`:""}</div></div>
    <div><h4>Comprar</h4><button onclick="setF({cat:'Árabes'})">Árabes</button><button onclick="setF({cat:'Diseñador'})">Diseñador</button><button onclick="setF({})">Todo el catálogo</button><button onclick="go('promos')">Descuentos</button><button onclick="go('nosotros')">Nosotros</button><button onclick="go('contacto')">Contacto</button></div>
    <div><h4>Ayuda</h4><a href="${wa}?text=${encodeURIComponent("Hola Upperfumes, quiero asesoría para elegir un perfume.")}" target="_blank" rel="noopener">Asesoría para elegir</a><button onclick="go('cuenta')">Mi cuenta y pedidos</button></div>
    <div><h4>Contacto</h4><a href="${wa}" target="_blank" rel="noopener">WhatsApp ${esc(tel)}</a>${C.email?`<a href="mailto:${esc(C.email)}">${esc(C.email)}</a>`:""}${C.ciudad?`<span>${esc(C.ciudad)}</span>`:""}<span>Envíos a todo Colombia</span></div>
  </div><div class="ft-bottom">© ${new Date().getFullYear()} Upperfumes · Fragancias que te elevan</div>`;
}
const slug=s=>String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
/* ---------- buscador del encabezado (lupa) ---------- */
let SRI=-1;
function openSearch(){const el=$("srch");el.hidden=false;requestAnimationFrame(()=>el.classList.add("open"));$("sq").value="";SRI=-1;renderSearch();$("sq").focus()}
function closeSearch(){const el=$("srch");if(el.hidden)return;el.classList.remove("open");setTimeout(()=>{el.hidden=true},180)}
function buscarProductos(q){const t=norm(q).split(/\s+/).filter(Boolean);if(!t.length)return[];
  return VIS().map(p=>{const hay=norm(p.brand+" "+p.name+" "+(p.cat||""));if(!t.every(w=>hay.includes(w)))return null;
    const nm=norm(p.name),sc=(nm.startsWith(t[0])?0:norm(p.brand).startsWith(t[0])?1:2)+(p.stock<=0?3:0);return{p,sc}})
    .filter(Boolean).sort((a,b)=>a.sc-b.sc||a.p.name.localeCompare(b.p.name)).map(x=>x.p)}
function renderSearch(){const q=$("sq").value.trim(),box=$("sres");SRI=-1;
  if(!q){box.innerHTML=`<p class="srch-hint">Escribe el nombre del perfume o la marca.</p>`;return}
  const l=buscarProductos(q),top=l.slice(0,6);
  box.innerHTML=top.length?top.map(p=>`<a class="srch-it" href="${fichaUrl(p)}" onclick="closeSearch();return abrirFicha(event,${p.id})"><span class="srch-ph">${fotoDe(p)?`<img src="${esc(fotoDe(p))}" alt="" loading="lazy">`:""}</span><span class="srch-tx"><small>${esc(p.brand)}</small><b>${esc(p.name)}</b></span><span class="srch-pr">${p.stock<=0?"Agotado":cop(price(p))}</span></a>`).join("")
    +(l.length>top.length?`<button class="srch-all" onclick="verTodosBusqueda()">Ver los ${l.length} resultados</button>`:"")
    :`<p class="srch-hint">No encontramos “${esc(q)}”. Prueba con otra marca o nombre.</p>`}
function verTodosBusqueda(){const q=$("sq").value.trim();closeSearch();setF({});$("q").value=q;renderShop()}
function searchKey(e){const its=[...document.querySelectorAll("#sres .srch-it")];
  if(e.key==="Escape"){closeSearch();return}
  if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();if(!its.length)return;SRI=(SRI+(e.key==="ArrowDown"?1:-1)+its.length)%its.length;its.forEach((a,i)=>a.classList.toggle("on",i===SRI));its[SRI].scrollIntoView({block:"nearest"});return}
  if(e.key==="Enter"){e.preventDefault();const a=its[SRI>=0?SRI:0];if(its.length===1||SRI>=0)a.click();else if(its.length)verTodosBusqueda()}}
const fichaUrl=p=>"#/p/"+p.id+"-"+slug(p.brand+" "+p.name);
function ficha(id){const p=P(id);if(!p)return;closeSheet();location.hash=fichaUrl(p)}
/* clic normal abre la ficha aquí; Ctrl/Cmd/clic central o "abrir en pestaña nueva" abren la ficha en otra pestaña */
function abrirFicha(e,id){if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button)return true;e.preventDefault();ficha(id);return false}
let PD=null,pdQ=1,pdImg=0;
function route(){const m=location.hash.match(/^#\/p\/(\d+)/);
  if(m&&P(m[1])&&(!P(m[1]).oculto||isAdmin())){PD=+m[1];pdQ=1;pdImg=0;closeSheet();go("producto")}
  else if($("v-producto").classList.contains("active"))go("tienda")}
addEventListener("hashchange",route);
/* ===== Biblioteca de ingredientes para la pirámide olfativa =====
   Cada nota de un perfume se busca aquí automáticamente por palabras clave y usa su imagen
   (assets/img/notas/<clave>.webp). Ej: cualquier nota que diga "madera" usa maderas.webp.
   Para agregar un ingrediente nuevo: sube su imagen a assets/img/notas/ y añade una línea [clave, [palabras]].
   El orden importa: las más específicas van primero (ej. "pimienta rosa" antes que "pimienta"). */
const NOTAS_IMG=[
  ["flor-de-tamarindo",["tamarindo"]],
  ["peonia",["peonia"]],
  ["cafe",["cafe"]],
  ["bourbon",["bourbon", "whisky"]],
  ["malvavisco",["malvavisco", "marshmallow"]],
  ["galletas",["galleta"]],
  ["pistacho",["pistacho"]],
  ["avellana",["avellana"]],
  ["platano",["platano", "banano"]],
  ["litchi",["litchi", "lichi"]],
  ["higo",["higo"]],
  ["madera-de-cedro",["cedro"]],
  ["sandalo",["sandalo"]],
  ["vetiver",["vetiver"]],
  ["madera-de-guayaco",["guayaco"]],
  ["maderas",["madera", "amaderad", "abedul", "pachuli"]],
  ["pimienta-rosa",["pimienta rosa"]],
  ["pimienta",["pimienta"]],
  ["canela",["canela"]],
  ["jengibre",["jengibre"]],
  ["cardamomo",["cardamomo"]],
  ["azafran",["azafran"]],
  ["especias",["especia"]],
  ["vainilla",["vainilla", "avainill"]],
  ["haba-tonka",["tonka"]],
  ["datiles",["datil"]],
  ["praline",["praline", "cacao", "chocolate", "caramelo", "frutos secos"]],
  ["ambar",["ambar", "calid"]],
  ["oud",["oud", "incienso", "ahumad", "oriental"]],
  ["tabaco",["tabaco"]],
  ["cuero",["cuero"]],
  ["almizcle",["almizcl"]],
  ["salvia",["salvia"]],
  ["lavanda",["lavanda"]],
  ["menta",["menta"]],
  ["notas-aromaticas",["aromatic", "frescas", "verdes"]],
  ["bergamota",["bergamota"]],
  ["toronja",["toronja", "pomelo"]],
  ["limon",["limon", "lima"]],
  ["mandarina",["mandarina"]],
  ["naranja",["naranja", "azahar"]],
  ["yuzu",["yuzu"]],
  ["citricos",["citric"]],
  ["manzana",["manzana"]],
  ["pera",["pera"]],
  ["pina",["pina"]],
  ["mango",["mango"]],
  ["durazno",["durazno", "melocoton"]],
  ["grosella-negra",["grosella negra", "casis"]],
  ["frambuesa",["frambuesa"]],
  ["zarzamora",["zarzamora", "mora"]],
  ["frutos-rojos",["frutos rojos", "grosella", "fresa", "cereza", "frutas rojas"]],
  ["coco",["coco"]],
  ["sandia",["sandia"]],
  ["frutas-tropicales",["tropical", "exotic"]],
  ["frutas-jugosas",["frutas jugosas", "frutal", "frutas", "afrutad"]],
  ["rosa",["rosa"]],
  ["flor-de-loto",["loto"]],
  ["lirio-de-agua",["lirio"]],
  ["flores-rojas",["flores rojas"]],
  ["flores-blancas",["flores blancas", "flor blanca", "jazmin", "orquidea", "tuberosa", "gardenia", "flor"]],
  ["sal-marina",["sal marina"]],
  ["notas-marinas",["marin", "acuatic", "oceano", "mar"]],
  ["crema-batida",["crema", "cremos"]],
  ["chicle",["chicle"]],
  ["dulce-gourmand",["gourmand", "algodon de azucar", "dulce", "miel"]]
];
const nNorm=s=>String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z ]/g," ").replace(/\s+/g," ").trim();
const notaImg=n=>{const k=" "+nNorm(n);const m=NOTAS_IMG.find(([,ws])=>ws.some(w=>k.includes(" "+w)));   // la palabra debe empezar igual (así "tuberosa" no cuenta como "rosa")
return m?`assets/img/notas/${m[0]}.webp`:""};
/* Qué aporta cada ingrediente (se muestra en la pirámide olfativa). La clave es la misma de NOTAS_IMG;
   las que empiezan por _ son ingredientes sin imagen que se reconocen por esa palabra. */
const NOTAS_TXT={
"madera-de-cedro": "Madera seca y limpia, con un toque de lápiz recién tajado. Le da elegancia y estructura.",
"sandalo": "Madera cremosa y suave, cálida y un poco lechosa. Deja una estela envolvente.",
"vetiver": "Raíz terrosa y ligeramente ahumada. Aporta un carácter masculino y sofisticado.",
"madera-de-guayaco": "Madera ahumada y algo dulce, con un fondo resinoso. Da profundidad y fuerza.",
"maderas": "Acorde amaderado seco y cálido. Le da cuerpo, elegancia y duración al perfume.",
"pimienta-rosa": "Especia fresca y chispeante, más luminosa que picante. Le da un toque moderno.",
"pimienta": "Especia vibrante y algo picante. Aporta energía y un toque masculino desde la salida.",
"canela": "Especia dulce y cálida, como de postre recién horneado. Envuelve y abriga.",
"jengibre": "Especia fresca y picante con un toque cítrico. Despierta y da energía.",
"cardamomo": "Especia aromática, fresca y ligeramente cítrica. Le da un aire elegante y exótico.",
"azafran": "Especia lujosa, cálida y un poco cuerosa. Típica de los perfumes orientales.",
"especias": "Mezcla cálida de canela, clavo y pimienta. Aporta calidez y carácter.",
"vainilla": "Dulce, cremosa y envolvente. Suaviza el perfume y lo vuelve sensual y adictivo.",
"haba-tonka": "Dulce y almendrada, con matices de caramelo y vainilla. Muy cálida y seductora.",
"datiles": "Fruta dulce y melosa, con un toque de caramelo. Le da riqueza y calidez oriental.",
"praline": "Dulce de almendra caramelizada y cacao. Aporta un fondo goloso, tipo postre.",
"ambar": "Cálido, resinoso y ligeramente dulce. Da profundidad y una estela duradera.",
"oud": "Madera oscura y resinosa, intensa y lujosa. El sello de la perfumería árabe.",
"tabaco": "Hoja seca, dulce y cálida, con un matiz de miel. Le da un aire sofisticado.",
"cuero": "Suave y ahumado, con un toque animal. Aporta carácter, elegancia y misterio.",
"almizcle": "Suave, limpio y sensual, como piel recién bañada. Fija el perfume y le da suavidad.",
"salvia": "Hierba aromática, verde y ligeramente terrosa. Da frescura con carácter.",
"lavanda": "Floral aromática, limpia y relajante. Aporta frescura y un toque clásico.",
"menta": "Fresca y helada, muy vibrante. Le da una salida limpia y energizante.",
"notas-aromaticas": "Hierbas frescas como romero y salvia. Dan un aire limpio, verde y natural.",
"bergamota": "Cítrico fresco y un poco amargo, más elegante que el limón. Ilumina la salida.",
"toronja": "Cítrico jugoso y ligeramente amargo. Aporta frescura vibrante y moderna.",
"limon": "Cítrico brillante y chispeante. Da una salida fresca, limpia y alegre.",
"mandarina": "Cítrico dulce y jugoso, más suave que la naranja. Aporta alegría y luz.",
"naranja": "Cítrico dulce y soleado. Le da una salida fresca, alegre y luminosa.",
"yuzu": "Cítrico japonés, fresco y ácido, entre limón y mandarina. Muy limpio y original.",
"citricos": "Mezcla fresca de limón, naranja y bergamota. Da una salida luminosa y limpia.",
"manzana": "Fruta fresca y crujiente, ligeramente dulce. Aporta jugosidad y frescura.",
"pera": "Fruta jugosa, dulce y acuosa. Le da un toque fresco, suave y moderno.",
"pina": "Fruta tropical jugosa y dulce. Aporta una salida brillante y llamativa.",
"mango": "Fruta tropical dulce y cremosa. Da un aire alegre, exótico y veraniego.",
"durazno": "Fruta aterciopelada, dulce y jugosa. Aporta suavidad y feminidad.",
"grosella-negra": "Fruta oscura, ácida y jugosa, con un toque verde. Le da un aire vibrante.",
"frambuesa": "Fruta roja dulce y ligeramente ácida. Aporta alegría y jugosidad.",
"zarzamora": "Fruta oscura, jugosa y dulce. Le da un toque goloso y frutal.",
"frutos-rojos": "Fresas, frambuesas y grosellas: dulces, jugosas y alegres.",
"coco": "Cremoso, dulce y tropical. Aporta una sensación suave y veraniega.",
"sandia": "Fruta acuosa, fresca y dulce. Le da un aire veraniego y refrescante.",
"frutas-tropicales": "Mezcla jugosa de frutas exóticas. Aporta alegría, dulzura y luz.",
"frutas-jugosas": "Frutas dulces y llenas de jugo. Dan una salida alegre y fresca.",
"rosa": "La reina de las flores: romántica, elegante y ligeramente dulce.",
"flor-de-loto": "Flor acuática, delicada y fresca. Aporta pureza y un toque limpio.",
"lirio-de-agua": "Floral acuático, limpio y transparente. Da frescura elegante.",
"flores-rojas": "Flores intensas y aterciopeladas. Le dan un corazón seductor y elegante.",
"flores-blancas": "Jazmín, azahar y tuberosa: florales luminosos, cremosos y femeninos.",
"sal-marina": "Salada y fresca, como la brisa del mar en la piel. Muy veraniega.",
"notas-marinas": "Frescura acuática, como el aire del océano. Limpia y vigorizante.",
"crema-batida": "Dulce, aireada y cremosa. Aporta un toque goloso y suave.",
"chicle": "Dulce y juguetón, como un chicle de fresa. Divertido y juvenil.",
"dulce-gourmand": "Notas de postre como caramelo, azúcar y miel. Golosas y adictivas.",
"flor-de-tamarindo": "Flor exótica con un matiz agridulce y afrutado. Le da un contraste original y sensual.",
"peonia": "Flor rosada, fresca y delicada, con un toque empolvado. Romántica y muy femenina.",
"cafe": "Café recién tostado, intenso y ligeramente amargo. Aporta calidez y un toque adictivo.",
"bourbon": "Acorde licoroso de whisky, cálido y avainillado. Le da profundidad y un aire sofisticado.",
"malvavisco": "Dulce, suave y esponjoso como un masmelo. Tierno, goloso y juguetón.",
"galletas": "Galletas recién horneadas, mantequillosas y doradas. Reconfortante y golosa.",
"pistacho": "Fruto seco tostado, cremoso y ligeramente salado. Le da un toque gourmand original.",
"avellana": "Fruto seco tostado y cálido, con un matiz dulce. Aporta suavidad y carácter.",
"platano": "Plátano maduro, cremoso y dulce. Le da un toque tropical y goloso.",
"litchi": "Fruta exótica, jugosa y floral. Aporta frescura dulce y luminosa.",
"higo": "Fruta verde y lechosa, entre dulce y vegetal. Le da un aire mediterráneo y elegante.",
"_violeta": "Hoja verde y fresca con un matiz floral suave. Le da un aire elegante.",
"_almendra": "Dulce y suave, con un toque de mazapán. Cálida y reconfortante.",
"_champana": "Burbujeante y chispeante, ligeramente afrutada. Aporta un aire festivo.",
"_vodka": "Fresca, limpia y un poco alcohólica. Le da un toque moderno y urbano."
};
const notaTxt=n=>{const k=" "+nNorm(n);const m=NOTAS_IMG.find(([,ws])=>ws.some(w=>k.includes(" "+w)));
  if(m&&NOTAS_TXT[m[0]])return NOTAS_TXT[m[0]];const s=Object.keys(NOTAS_TXT).find(x=>x[0]==="_"&&k.includes(" "+x.slice(1)));return s?NOTAS_TXT[s]:""};
function notasDe(p){return (p.notes||[]).map(x=>({n:x.n,e:x.e,img:notaImg(x.n),t:notaTxt(x.n)}))}
/* ===== Descripción de cada ficha (el mismo texto que aparece en la imagen de la ficha) =====
   Se muestra debajo del precio en la página del perfume. La clave es el nombre de la imagen en assets/img/fichas/. */
const FICHA_DESC={
"1-million": "Una fragancia audaz, seductora y sofisticada que combina notas especiadas, amaderadas y dulces, creando un aroma distintivo, moderno y masculino.",
"212-nyc-men": "Una fragancia urbana, fresca y moderna que combina notas cítricas y especiadas con un fondo amaderado, creando un aroma energético, masculino y versátil.",
"9pm-night-out": "Una fragancia vibrante y moderna que combina una apertura frutal llamativa con un fondo cálido y sensual. Su mezcla envolvente y sofisticada deja una estela profunda y duradera, ideal para la noche y ocasiones especiales.",
"acqua-di-gio": "Una fragancia fresca, elegante y atemporal que combina notas cítricas y marinas con un fondo amaderado, creando un aroma limpio, masculino y sofisticado.",
"amber-rouge": "Una fragancia intensa y sofisticada que combina notas orientales, dulces y amaderadas, creando un aroma elegante, cálido y envolvente.",
"amethyst": "Una fragancia intensa y sofisticada, con notas florales, amaderadas y ambaradas, que crean un aroma envolvente, elegante y duradero.",
"arabians-tonka": "Una fragancia intensa y envolvente, con acordes dulces, ambarados y amaderados, acompañados de un toque especiado y cálido.",
"art-of-universe": "Una fragancia moderna y envolvente, con un carácter aromático, fresco y amaderado.",
"atheeri": "Una fragancia femenina, elegante y envolvente, con un carácter floral, frutal y suave.",
"badee-al-oud": "Una fragancia intensa y sofisticada, con notas amaderadas, especiadas y un fondo de oud, que crean un aroma poderoso, elegante y duradero.",
"bharara-king": "Una fragancia cautivadora y moderna que combina una salida cítrica y fresca, un corazón frutal y una base cálida y dulce, creando un aroma sofisticado, masculino y duradero.",
"cloud": "Una fragancia irresistiblemente dulce y golosa que evoca un mundo de placer y fantasía.",
"club-de-nuit-oud": "Una fragancia intensa y sofisticada que combina acordes amaderados y especiados con un fondo cálido, profundo y envolvente.",
"erba-pura": "Una fragancia cítrica, afrutada y moderna que combina notas vibrantes de frutas mediterráneas con un fondo amaderado y almizclado, creando un aroma exótico, fresco y sofisticado.",
"honor-and-glory": "Una fragancia dulce y cremosa, con acordes frutales y gourmand que dejan una estela cálida y envolvente.",
"invictus": "Una fragancia fresca, enérgica y masculina que combina notas marinas con un fondo amaderado, creando un aroma poderoso y vibrante, ideal para el hombre seguro de sí mismo.",
"khamrah-dukhan": "Una fragancia cálida y envolvente que combina notas dulces, especiadas y amaderadas, creando un aroma sofisticado y adictivo.",
"khamrah": "Una fragancia cálida y envolvente que combina notas dulces, especiadas y amaderadas, creando un aroma sofisticado y adictivo.",
"l1212-rouge": "Una fragancia fresca y vibrante que combina notas frutales y amaderadas, creando un aroma energético, moderno y masculino, ideal para el día a día.",
"le-male-elixir": "Una fragancia intensa y seductora que combina la calidez de especias, la dulzura de la vainilla y un fondo amaderado, creando un aroma irresistible, masculino y adictivo.",
"leau-dissey-pour-homme": "Una fragancia icónica y atemporal que combina la frescura del agua con notas cítricas, especiadas y amaderadas, creando un aroma limpio, elegante y masculino.",
"mandarin-sky": "Una fragancia fresca, moderna y vibrante que combina notas cítricas con un fondo amaderado, creando un aroma energizante, juvenil y sofisticado.",
"nautica-voyage": "Una fragancia fresca y vigorizante con notas de manzana verde de manantial y loto acuático, evocando la aventura del mar.",
"oud-saffron": "Una fragancia intensa y elegante que combina el carácter especiado del azafrán con acordes amaderados y un fondo cálido, profundo y sofisticado.",
"santal-33": "Una fragancia icónica, sofisticada y envolvente que combina notas amaderadas, especiadas y ligeramente ahumadas, creando un aroma moderno, minimalista y adictivo.",
"sauvage": "Una fragancia fresca, poderosa y magnética que combina notas cítricas vibrantes con un fondo amaderado y especiado, creando un aroma moderno, masculino y adictivo.",
"shaheen-gold": "Una fragancia sofisticada y majestuosa que combina notas orientales, ambaradas y amaderadas, creando un aroma cálido, elegante y envolvente.",
"silver-mountain-water": "Una fragancia fresca y sofisticada que combina notas cítricas y acuáticas con un fondo amaderado y almizclado, inspirada en la pureza de las montañas nevadas.",
"sorbetto-rosso": "Una fragancia frutal y refrescante inspirada en el verano mediterráneo, con notas jugosas de sandía, sal marina y praliné.",
"starry-nights": "Una fragancia brillante y cautivadora que combina notas frescas de manzana y bergamota con un elegante corazón floral y un fondo cálido de almizcle y ámbar.",
"sublime": "Una fragancia dulce y envolvente, con notas frutales, frescas y avainilladas, que crean un aroma femenino, elegante y adictivo.",
"sweet-like-candy": "Una fragancia irresistiblemente dulce y golosa que evoca un mundo de placer y fantasía.",
"swiss-army-classic": "Una fragancia fresca, limpia y aromática, con un carácter verde y amaderado. Clásica, versátil y perfecta para el día a día.",
"thank-u-next": "Una fragancia audaz, dulce y moderna que combina notas jugosas de frutas con un corazón floral y un fondo cremoso.",
"toy-2-bubble-gum": "Una fragancia dulce y juguetona que combina notas vibrantes de chicle de rosa con un corazón floral exuberante y un toque cítrico y especiado. Cautivadora, moderna y llena de color.",
"valentino-uomo-born-in-roma": "Una fragancia moderna y sofisticada que combina frescura aromática con una base amaderada. Diseñada para el hombre auténtico, urbano y seguro de sí mismo.",
"versace-eros": "Una fragancia fresca, sensual y masculina que combina cítricos vibrantes, menta y manzana con un corazón aromático y una base cálida y amaderada.",
"yara-candy": "Una fragancia dulce y juguetona, con notas frutales, avainilladas y gourmand, que crean un aroma femenino, moderno y adictivo.",
"yara-elixir": "Una fragancia dulce y envolvente, con notas frutales, florales y avainilladas, que crean un aroma femenino, elegante y adictivo.",
"yara-rosa": "Una fragancia femenina, delicada y envolvente, con notas frutales, florales y avainilladas, que crean un aroma moderno y seductor.",
"yara-tous": "Una fragancia tropical, dulce y luminosa, con un carácter frutal y floral."
};
const fichaDe=p=>p.img&&SHEET[p.img]?SHEET[p.img].split("/").pop().replace(/\.[a-z]+$/,""):"";
/* Nombre de cada perfume con su tipografía original (sacado de su ficha): assets/img/nombres/<ficha>.webp */
const NOMBRES=new Set(["1-million", "212-nyc-men", "9pm-night-out", "acqua-di-gio", "amber-rouge", "arabians-tonka", "erba-pura", "invictus", "khamrah", "le-male-elixir", "leau-dissey-pour-homme", "mandarin-sky", "nautica-voyage", "oud-saffron", "santal-33", "sauvage", "silver-mountain-water", "sorbetto-rosso", "starry-nights", "valentino-uomo-born-in-roma", "versace-eros"]);   // solo los que tienen logo propio de la marca; los demás usan la letra de la página
const LV3=[["Salida","Lo primero que hueles, los primeros minutos"],["Corazón","El carácter del perfume, aparece después"],["Fondo","Lo que queda en la piel al final del día"]];
function renderProducto(){
  const p=P(PD);if(!p)return go("tienda");
  const X=FICHA_TXT[p.id]||p.detalle||{},pr=price(p),ahorro=p.promo?p.publico-pr:0;
  const imgs=[fotoDe(p)&&{src:fotoDe(p),alt:p.brand+" "+p.name}].filter(Boolean);
  const cur=imgs[pdImg]||imgs[0];const main=imgs.length?`<img class="${pdImg===1?"sheetimg":""}" src="${cur.src}" alt="${esc(cur.alt)}">`:visual(p);
  const rel=VIS().filter(x=>x.id!==p.id&&(x.fam===p.fam||x.cat===p.cat&&x.g===p.g)).sort((a,b)=>(b.fam===p.fam)-(a.fam===p.fam)).slice(0,4);
  const msg=`Hola Upperfumes, me interesa el ${p.brand} ${p.name} (${p.ml} ml) de ${cop(pr)}.`;
  $("pd").innerHTML=`<nav class="crumbs" aria-label="Ruta"><button onclick="go('tienda')">Tienda</button><span>›</span><button onclick="setF({cat:'${p.cat}'})">${esc(p.cat)}</button><span>›</span><button onclick='setF(${JSON.stringify({brand:p.brand}).replace(/'/g,"&#39;")})'>${esc(p.brand)}</button></nav>
  <div class="pd">
    <div class="pd-gal">
      <div class="pd-main">${p.promo?`<span class="off">−${p.promo}%</span>`:""}${main}</div>
      ${imgs.length>1?`<div class="pd-thumbs">${imgs.map((m,i)=>`<button aria-label="Ver imagen ${i+1}" aria-pressed="${i===pdImg}" onclick="pdImg=${i};renderProducto()"><img src="${m.src}" alt=""></button>`).join("")}</div>`:""}
    </div>
    <div class="pd-info">
      <div class="pd-badges">${p.promo?`<span class="b-off">Oferta −${p.promo}%</span>`:""}<span class="b-stock ${p.stock>0?"":"out"}">${p.stock>0?"En existencia":"Agotado"}</span></div>
      ${fichaDe(p)&&NOMBRES.has(fichaDe(p))?`<h1 class="pd-name pd-logo"><img src="assets/img/nombres/${fichaDe(p)}.webp" alt="${esc(p.brand+" "+p.name)}"></h1>`:`<small class="pd-brand">${esc(p.brand)}</small>
      <h1 class="pd-name">${esc(p.name)}</h1>`}
      <div class="pd-meta">${esc(p.conc)} · ${p.ml} ml · ${esc(p.g)}</div>
      <div class="pd-price"><b>${cop(pr)}</b>${p.promo?`<s>${cop(p.publico)}</s><span class="save">Ahorras ${cop(ahorro)}</span>`:""}</div>
      <p class="pd-lead">${esc(FICHA_DESC[fichaDe(p)]||p.desc||"")}</p>
      ${notasDe(p).length?`<div class="pd-notas"><small>Notas olfativas</small><div class="pn-row">${notasDe(p).map((n,i)=>`<div class="pn">${n.img?`<img src="${n.img}" alt="" loading="lazy">`:`<span class="nic">${n.e||"✦"}</span>`}<em>${LV3[i]?LV3[i][0]:"Nota"}</em><b>${esc(n.n)}</b></div>`).join("")}</div></div>`:""}
      <div class="pd-buy">
        <div class="pd-qrow"><span>Cantidad</span><div class="qty"><button aria-label="Quitar uno" onclick="pdQ=Math.max(1,pdQ-1);renderProducto()">−</button><span>${pdQ}</span><button aria-label="Agregar uno" onclick="pdQ=Math.min(${Math.max(1,p.stock)},pdQ+1);renderProducto()">+</button></div></div>
        <div class="pd-tot"><span>Total</span><b>${cop(pr*pdQ)}</b></div>
        <p class="pd-vol">${bfOn()?`Precio Black Friday: ${p.promo||BF.pct}% de descuento ya aplicado. Válido hasta el ${BF.fin}.`:`Lleva ${DESC_MIN} o más perfumes, iguales o distintos, y obtén ${DESC_VOL}% de descuento en todo tu pedido.`}</p>
        <button class="primary" ${p.stock<=0?"disabled":""} onclick="addN(${p.id},pdQ)">${p.stock<=0?"Agotado":"Agregar al carrito"}</button>
        <a class="ghost" href="https://wa.me/${waNum()}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">Preguntar por WhatsApp</a>
      </div>
      <ul class="pd-trust"><li>Envíos a todo Colombia</li><li>Asesoría gratis por WhatsApp</li></ul>
    </div>
  </div>
  <section class="pd-sec"><h2>Descripción</h2><p class="pd-txt">${esc(X.t||p.desc||"")}</p>
    ${X.o?`<div class="pd-chars"><div><small>Ideal para</small><span>${X.o.map(esc).join(" · ")}</span></div><div><small>Clima</small><span>${esc(X.c)}</span></div><div><small>Intensidad</small><span class="int i-${slug(X.i)}"><i></i><i></i><i></i>${esc(X.i)}</span></div></div>`:""}
  </section>
  <section class="pd-sec"><h2>Detalles</h2>
    <dl class="pd-dl"><div><dt>Marca</dt><dd>${esc(p.brand)}</dd></div><div><dt>Familia olfativa</dt><dd>${esc(p.fam||"")}</dd></div><div><dt>Concentración</dt><dd>${esc(p.conc)}</dd></div><div><dt>Presentación</dt><dd>${p.ml} ml</dd></div><div><dt>Género</dt><dd>${esc(p.g)}</dd></div><div><dt>Categoría</dt><dd>${esc(p.cat)}</dd></div></dl>
  </section>
  ${rel.length?`<section class="pd-sec"><h2>También te puede gustar</h2><div class="grid">${rel.map(card).join("")}</div></section>`:""}`;
  document.title=`${p.brand} ${p.name} · Upperfumes`;
}
function addN(id,n){const p=P(id);let k=0;for(let i=0;i<n;i++){if((cart[id]||0)>=p.stock)break;cart[id]=(cart[id]||0)+1;k++}
  lastAdded=id;save();badge(true);toast(k?`${k} × ${p.name} agregado${k>1?"s":""}`:"No hay más unidades disponibles")}

/* ---------- carrito / pedidos ---------- */
function addCart(id){const p=P(id);if((cart[id]||0)>=p.stock){toast("No hay más unidades disponibles");return}cart[id]=(cart[id]||0)+1;lastAdded=id;save();badge(true);toast(p.name+" agregado")}
function badge(bump){const n=Object.values(cart).reduce((a,b)=>a+b,0);$("badge").hidden=!n;$("badge").textContent=n;cartBar(bump)}
const units=()=>Object.keys(cart).filter(k=>cart[k]>0&&P(k)).reduce((a,k)=>a+cart[k],0);
const volOn=()=>!bfOn()&&units()>=DESC_MIN;   // en Black Friday no se suma el descuento por volumen
const lineP=p=>volOn()?Math.round(price(p)*(1-DESC_VOL/100)/100)*100:price(p);   // precio por unidad con el descuento por volumen
function cartBar(bump){
  const ids=Object.keys(cart).filter(k=>cart[k]>0&&P(k)),n=units(),t=ids.reduce((a,k)=>a+lineP(P(k))*cart[k],0);
  const show=n>0,bar=$("cartbar");
  bar.hidden=!show;document.body.classList.toggle("has-cart",show);if(!n){bar.innerHTML="";return}
  const p=P(lastAdded&&cart[lastAdded]?lastAdded:ids[ids.length-1]);
  const sub=volOn()?`${DESC_VOL}% de descuento aplicado`:`${esc(p.name)}${ids.length>1?" y "+(ids.length-1)+" más":""}`;
  bar.innerHTML=`<div class="thumb">${visual(p,20)}</div><div class="grow"><b>${n} perfume${n>1?"s":""} · ${cop(t)}</b><small>${sub}</small></div><button onclick="openCart()">Ver carrito</button>`;
  if(bump){bar.classList.remove("bump");void bar.offsetWidth;bar.classList.add("bump")}
}
function openCart(){
  const ids=Object.keys(cart).filter(k=>cart[k]>0&&P(k));
  if(!ids.length){openSheet(`<h3 class="t">Tu carrito</h3><p class="empty">Aún no has agregado perfumes.</p><button class="primary" onclick="closeSheet();go('tienda')">Ver catálogo</button>`);return}
  let sub=0,tot=0;const ls=ids.map(k=>{const p=P(k),q=cart[k];sub+=price(p)*q;tot+=lineP(p)*q;
    return `<div class="row"><div class="thumb">${visual(p,26)}</div><div class="grow"><b>${esc(p.name)}</b><small>${cop(price(p))} c/u</small></div><div class="qty"><button onclick="chg(${p.id},-1)" aria-label="Quitar">−</button><span>${q}</span><button onclick="chg(${p.id},1)" aria-label="Agregar">+</button></div></div>`}).join("");
  const n=units(),falta=DESC_MIN-n;
  const vol=bfOn()?`<div class="vol on">Black Friday: el descuento ya está aplicado en el precio de cada perfume.</div>`:volOn()?`<div class="vol on">Descuento por volumen aplicado: ${DESC_VOL}% por llevar ${DESC_MIN} o más perfumes.</div>`
    :`<div class="vol">Agrega ${falta} perfume${falta>1?"s":""} más y obtén ${DESC_VOL}% de descuento en todo tu pedido.</div>`;
  openSheet(`<h3 class="t">Tu carrito</h3>${ls}${vol}
    ${volOn()?`<div class="total sm"><span>Subtotal</span><span>${cop(sub)}</span></div><div class="total sm"><span>Descuento ${DESC_VOL}%</span><span>−${cop(sub-tot)}</span></div>`:""}
    <div class="total"><span>Total</span><b>${cop(tot)}</b></div><button class="primary" onclick="checkout('detal')">Pedir por WhatsApp</button>`);
}
function chg(id,d){const p=P(id);cart[id]=Math.min(p.stock,Math.max(0,(cart[id]||0)+d));if(!cart[id])delete cart[id];save();badge();openCart()}
/* descuento a toda la factura: {t:"pct"|"val", v:número}. Los precios de cada producto no cambian. */
function descMonto(sub,d){if(!d||!(d.v>0))return 0;return Math.min(sub,d.t==="pct"?Math.round(sub*Math.min(d.v,100)/100):Math.round(d.v))}
function aplicarDesc(i){const sub=i.items.reduce((a,x)=>a+x.qty*x.price,0),d=descMonto(sub,i.desc);if(d>0){i.subtotal=sub;i.descuento=d}else{delete i.subtotal;delete i.descuento;delete i.desc}i.total=sub-d;return i}
function makeInvoice({id,cliente,tel,tipo,items,estado,metodo,origen,desc}){
  const inv={id:id||("FV-"+String(S.seq++).padStart(4,"0")),fecha:today(),cliente,tel:tel||"",tipo,metodo:metodo||"Por definir",estado,origen:origen||"admin",
    items:items.map(i=>{const p=P(i.pid);const o={pid:i.pid,name:p.brand+" "+p.name,qty:i.qty,price:i.price,cost:p.compra};if(i.especial){o.lista=i.lista;o.especial=true}if(i.antes>i.price)o.antes=i.antes;return o})};
  if(desc&&desc.v>0)inv.desc={t:desc.t,v:desc.v};aplicarDesc(inv);
  inv.items.forEach(i=>{const p=P(i.pid);if(!esServ(p))p.stock=Math.max(0,p.stock-i.qty)});
  S.invoices.unshift(inv);save();return inv;
}
/* sin sesión: elegir cómo pedir */
let PEND_PEDIDO=null;
function elegirPedido(tipo){const src=tipo==="mayor"?wcart:cart,u=Object.values(src).reduce((a,b)=>a+(b||0),0);
  const tot=tipo==="mayor"?Object.keys(src).reduce((a,k)=>a+(P(k)?P(k).mayor*src[k]:0),0):Object.keys(src).reduce((a,k)=>a+(P(k)?lineP(P(k))*src[k]:0),0);
  openSheet(`<h3 class="t">¿Cómo quieres hacer tu pedido?</h3><p class="hint" style="margin-top:-4px">${u} ${u===1?"perfume":"perfumes"} · ${cop(tot)}</p>
  <div class="ck-opts">
   ${tipo!=="mayor"?`<button class="ck-opt main" onclick="pedidoInvitado()"><span class="ck-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8h12l-1 12H7L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg></span><span><b>Comprar como invitado</b><small>Lo más rápido: solo tu nombre y te llevamos a WhatsApp con tu pedido.</small></span></button>`:""}
   <button class="ck-opt" onclick="irCuenta('login','${tipo}')"><span class="ck-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4"/><path d="M10 16l4-4-4-4"/><path d="M14 12H4"/></svg></span><span><b>Ingresar</b><small>Ya tengo cuenta. Mis pedidos quedan guardados.</small></span></button>
   <button class="ck-opt" onclick="irCuenta('reg','${tipo}')"><span class="ck-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="8" r="4"/><path d="M3 20c0-3.3 3.1-6 7-6s7 2.7 7 6"/><path d="M19 8v6M16 11h6"/></svg></span><span><b>Crear cuenta</b><small>Guarda tus pedidos y sigue el estado de tu envío.</small></span></button>
  </div>${tipo==="mayor"?`<p class="hint">Los pedidos al por mayor requieren una cuenta.</p>`:""}`)}
function irCuenta(m,tipo){PEND_PEDIDO=tipo;mode=m;closeSheet();go("cuenta");setTimeout(()=>{const e=$(m==="reg"?"fN":"fE");if(e)e.focus()},150)}
function pedidoInvitado(){let g={};try{g=JSON.parse(localStorage.getItem("upf_invitado")||"{}")}catch(e){}
  openSheet(`<h3 class="t">Comprar como invitado</h3><p class="hint">Te llevamos a WhatsApp con tu pedido listo para enviar.</p>
  <label for="gN">Tu nombre</label><input class="f" id="gN" autocomplete="name" value="${esc(g.n||"")}" placeholder="Nombre y apellido">
  <label for="gC">Ciudad (opcional)</label><input class="f" id="gC" autocomplete="address-level2" value="${esc(g.c||"")}" placeholder="Ej: Medellín">
  <p class="err" id="err"></p>
  <button class="primary" onclick="enviarInvitado()">Pedir por WhatsApp</button><button class="ghost" onclick="elegirPedido('detal')">Volver</button>`);
  setTimeout(()=>{const e=$("gN");if(e&&!e.value)e.focus()},100)}
function enviarInvitado(){const n=$("gN").value.trim(),c=$("gC").value.trim();if(!n)return $("err").textContent="Escribe tu nombre.";
  try{localStorage.setItem("upf_invitado",JSON.stringify({n,c}))}catch(e){}
  const items=Object.keys(cart).filter(k=>cart[k]>0&&P(k));if(!items.length)return closeSheet();
  let m=`Hola Upperfumes, soy ${n}${c?" de "+c:""}. Quiero hacer este pedido:\n`,tot=0;
  items.forEach(k=>{const p=P(k),pr=lineP(p);tot+=pr*cart[k];m+=`• ${cart[k]} x ${p.brand} ${p.name} — ${cop(pr)}\n`});
  if(volOn())m+=`Descuento por volumen: ${DESC_VOL}% (ya incluido en los precios)\n`;
  if(bfOn())m+=`Precios Black Friday (descuento ya incluido)\n`;
  m+=`Total: ${cop(tot)}`;
  cart={};save();badge();closeSheet();
  window.open(`https://wa.me/${waNum()}?text=${encodeURIComponent(m)}`,"_blank");toast("¡Listo! Envía el mensaje en WhatsApp")}
function retomarPedido(){if(!PEND_PEDIDO||!session)return;const t=PEND_PEDIDO;PEND_PEDIDO=null;
  if(t==="mayor"){go("mayor");toast("Ya puedes enviar tu pedido mayorista")}else{openCart();toast("Ya puedes enviar tu pedido")}}
function checkout(tipo){
  if(!session)return elegirPedido(tipo);
  if(CLOUD)return checkoutNube(tipo);
  const desc=volOn();
  const items=Object.keys(cart).filter(k=>cart[k]>0&&P(k)).map(k=>({pid:+k,qty:cart[k],price:lineP(P(k))}));
  if(!items.length)return;
  const inv=makeInvoice({cliente:session.name,tel:session.phone,tipo:"detal",items,estado:"pendiente",origen:"web"});
  let m=`Hola Upperfumes, soy ${session.name}. Pedido ${inv.id}:\n`;
  inv.items.forEach(i=>m+=`• ${i.qty} x ${i.name} — ${cop(i.price)}\n`);
  if(desc)m+=`Descuento por volumen: ${DESC_VOL}% (ya incluido en los precios)\n`;
  if(bfOn())m+=`Precios Black Friday (descuento ya incluido)\n`;
  m+=`Total: ${cop(inv.total)}`;
  cart={};save();badge();closeSheet();
  window.open(`https://wa.me/${waNum()}?text=${encodeURIComponent(m)}`,"_blank");
  toast("Pedido "+inv.id+" enviado");
}

async function checkoutNube(tipo){
  const src=tipo==="mayor"?wcart:cart,items=Object.keys(src).filter(k=>src[k]>0&&P(k)).map(k=>({pid:+k,qty:src[k]}));
  if(!items.length)return;
  const w=window.open("","_blank");
  try{const {data:inv,error}=await sb.rpc("crear_pedido",{p_tipo:tipo,p_items:items});if(error)throw error;
    let m=`Hola Upperfumes, soy ${session.name}. Pedido ${inv.id}${tipo==="mayor"?" (por mayor)":""}:\n`;
    inv.items.forEach(i=>m+=`• ${i.qty} x ${i.name} — ${cop(i.price)}\n`);
    if(inv.descVol)m+=`Descuento por volumen: ${DESC_VOL}% (ya incluido en los precios)\n`;
    if(bfOn()&&tipo!=="mayor")m+=`Precios Black Friday (descuento ya incluido)\n`;
    m+=`Total: ${cop(inv.total)}`;
    if(tipo==="mayor")wcart={};else cart={};save();badge();closeSheet();MIS=null;
    const url=`https://wa.me/${waNum()}?text=${encodeURIComponent(m)}`;if(w)w.location.href=url;else location.href=url;
    toast("Pedido "+inv.id+" registrado");refrescarStock().then(()=>{renderShop();if(tipo==="mayor")renderW()});
  }catch(e){if(w)w.close();toast(sbErr(e))}}
/* ---------- mayor ---------- */
function renderW(){
  $("wLock").innerHTML=session?"":`<div class="note">Para enviar un pedido mayorista necesitas una cuenta.<br><button class="btn-line" onclick="go('cuenta')">Iniciar sesión</button></div>`;
  $("wList").innerHTML=VIS().map(p=>`<div class="row"><div class="thumb">${visual(p,26)}</div><div class="grow"><b>${esc(p.name)}</b><small>${esc(p.brand)} · ${p.ml} ml</small><small style="color:var(--gold)">Mayor ${cop(p.mayor)} <s style="color:var(--muted)">${cop(p.publico)}</s></small></div>
   <div class="qty"><button onclick="wchg(${p.id},-1)" aria-label="Quitar">−</button><span>${wcart[p.id]||0}</span><button onclick="wchg(${p.id},1)" aria-label="Agregar">+</button></div></div>`).join("");
  const u=Object.values(wcart).reduce((a,b)=>a+b,0);let t=0;for(const k in wcart)t+=P(k).mayor*wcart[k];
  $("wBar").hidden=!u;
  $("wBar").innerHTML=`<div><b>${u} uds · ${cop(t)}</b><small>${u<MIN_MAYOR?`Te faltan ${MIN_MAYOR-u} para el pedido mínimo`:"Precio mayorista aplicado"}</small></div><button onclick="checkout('mayor')" ${u<MIN_MAYOR?"disabled":""}>Enviar pedido</button>`;
}
function wchg(id,d){const p=P(id);wcart[id]=Math.min(p.stock,Math.max(0,(wcart[id]||0)+d));renderW()}

/* ---------- promos ---------- */
const COMBOS=[{t:"Dúo Carolina Herrera",d:"Good Girl + Very Good Girl",ids:[2,4],off:.1},{t:"Clásicos Gaultier",d:"Le Male + Scandal, para regalar en pareja",ids:[5,6],off:.1},{t:"Lujo árabe",d:"Amber Royal + Amber Noir",ids:[8,9],off:.12}];
/* ===== Paquetes de la página de Descuentos =====
   Para cambiar un paquete edita esta lista: t (nombre), tag (etiqueta), d (descripción), inc (qué incluye),
   precio, normal (lo que costaría por separado a precio normal; se muestra tachado), vis ("regalo", "sorpresa" o ids de perfumes para las fotos).
   Los paquetes tienen precio fijo: no se suman con el 20% de Black Friday ni con otros descuentos. */
const PAQUETES=[
  {t:"Caja navideña",tag:"Regalo listo",d:"Un perfume de diseñador a tu elección, en caja negra navideña con moño rojo, listo para regalar.",inc:["1 perfume de $95.000 a elección","Caja negra navideña con moño","Tarjeta con tu mensaje"],precio:89000,normal:0,vis:"navidad"},
  {t:"Perfume sorpresa",tag:"Nosotros elegimos",d:"Dinos para quién es y qué estilo le gusta: dulce, fresco, intenso o amaderado. Nosotros elegimos el perfume y te llega en nuestra caja Upperfumes.",inc:["1 perfume de diseñador elegido por nosotros","Según el estilo que nos digas","Caja Upperfumes con cinta"],precio:79000,normal:95000,vis:"caja"},
  {t:"Trío diseñador",tag:"El más pedido",d:"3 perfumes de diseñador de $95.000 a tu elección.",inc:["3 perfumes de $95.000 a elección","Mezcla mujer, hombre o unisex"],precio:200000,normal:285000,vis:[49,2,17],hot:true},
  {t:"Trío Yara",tag:"Colección Lattafa",d:"Las tres Yara más pedidas: dulces, cremosas y de larga duración.",inc:["Yara Candy","Yara Rosa","Yara Elixir"],precio:259000,normal:345000,vis:[55,56,40]},
  {t:"Dúo árabe",tag:"Larga duración",d:"2 perfumes árabes de $140.000 a tu elección.",inc:["2 perfumes árabes de $140.000","Lattafa, Armaf, Orientica y más"],precio:219000,normal:280000,vis:[8,13]},
  {t:"Combo pareja",tag:"Para él y para ella",d:"Un perfume para él y uno para ella, de $115.000 cada uno.",inc:["1 perfume masculino de $115.000","1 perfume femenino de $115.000"],precio:179000,normal:230000,vis:[1,21]},
  {t:"Pack amigo secreto",tag:"Para la oficina",d:"5 perfumes de diseñador de $95.000 para regalar en el intercambio.",inc:["5 perfumes de $95.000 a elección","Ideal para empresas y familias"],precio:320000,normal:475000,vis:[24,34,47,53,3]}];

function paqVis(v){
  if(v==="caja")return `<div class="pk-art pk-img"><img src="assets/img/tienda/caja-upperfumes.webp?v=3" alt="Caja negra Upperfumes con cinta y sello dorado" loading="lazy"></div>`;
  if(v==="navidad")return `<div class="pk-art pk-img"><img src="assets/img/tienda/caja-navidad.webp?v=3" alt="Caja negra navideña de Upperfumes con moño rojo" loading="lazy"></div>`;
  if(v==="regalo")return `<div class="pk-art pk-gift" aria-hidden="true"><span class="pk-lid"></span><span class="pk-box"><i></i><b>Up</b></span><span class="pk-bow"></span></div>`;
  if(v==="sorpresa")return `<div class="pk-art pk-myst" aria-hidden="true"><span class="pk-lid"></span><span class="pk-box"><b>?</b></span><em></em><em></em><em></em></div>`;
  const ps=v.map(P).filter(Boolean);return `<div class="pk-art pk-photos n${ps.length}">${ps.map(p=>`<div>${visual(p,30)}</div>`).join("")}</div>`;
}
function renderPaquetes(){const el=$("paquetes");if(!el)return;
  el.innerHTML=PAQUETES.map(k=>{const ah=k.normal-k.precio,msg=`Hola Upperfumes, quiero el paquete *${k.t}* (${cop(k.precio)}). ¿Me ayudan a armarlo?`;
    return `<article class="pk${k.hot?" pk-hot":""}">${paqVis(k.vis)}<div class="pk-body"><span class="pk-tag">${esc(k.tag)}</span><h3>${esc(k.t)}</h3><p>${esc(k.d)}</p>
    <ul>${k.inc.map(i=>`<li>${esc(i)}</li>`).join("")}</ul>
    <div class="pk-pr"><b>${cop(k.precio)}</b>${k.normal>k.precio?`<s>${cop(k.normal)}</s><span>Ahorras ${cop(ah)}</span>`:""}</div>
    <a class="pk-btn" href="https://wa.me/${waNum()}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">Lo quiero</a></div></article>`}).join("")}
function renderPromos(){renderPaquetes();
  const bf=bfOn();
  $("pT").textContent=bf?"Black Friday":"Promociones";
  $("pS").textContent=bf?`${BF.pct}% OFF en todo el catálogo. La promoción termina en`:"Las promos de la semana terminan en";
  $("pG").textContent=bf?"Todo con descuento":"Con descuento";
  $("v-promos").classList.toggle("is-bf",bf);
  $("combos").innerHTML=bf?"":COMBOS.map((c,i)=>{const f=c.ids.reduce((a,id)=>a+P(id).publico,0);
    return `<div class="promo"><div class="imgs">${c.ids.map(id=>`<div class="thumb">${visual(P(id),26)}</div>`).join("")}</div><div><h4>${c.t}</h4><p>${c.d}</p><div class="pr">${cop(f*(1-c.off))}<s>${cop(f)}</s></div><button onclick="addCombo(${i})">Agregar combo</button></div></div>`}).join("");
  const rk=p=>{const i=DESTACADOS.indexOf(p.id);return i<0?999:i},l=VIS().filter(p=>p.promo).sort((a,b)=>((a.stock<=0)-(b.stock<=0))||(rk(a)-rk(b)));   // primero los más vendidos, los agotados al final
  $("pgrid").innerHTML=l.length?l.map(cardCx).join(""):`<p class="empty" style="grid-column:1/-1">Esta semana no hay productos con descuento.</p>`;
  tick();
}
function addCombo(i){COMBOS[i].ids.forEach(id=>{cart[id]=(cart[id]||0)+1;lastAdded=id});save();badge(true);toast("Combo agregado")}
function tick(){const n=new Date();let e=new Date(n);e.setDate(n.getDate()+((7-n.getDay())%7));e.setHours(23,59,59);if(bfOn())e=new Date(BF.hasta);const s=Math.max(0,(e-n)/1000);
  $("cd").innerHTML=[[Math.floor(s/86400),"días"],[Math.floor(s%86400/3600),"horas"],[Math.floor(s%3600/60),"min"]].map(([v,l])=>`<div><b>${String(v).padStart(2,"0")}</b><span>${l}</span></div>`).join("")}
setInterval(()=>{if($("v-promos").classList.contains("active"))tick()},30000);
/* banner de Black Friday en la portada, con cuenta regresiva */
function bfLeft(){const s=Math.max(0,(new Date(BF.hasta)-new Date())/1000);return [[Math.floor(s/86400),"días"],[Math.floor(s%86400/3600),"horas"],[Math.floor(s%3600/60),"min"],[Math.floor(s%60),"seg"]]}
function renderBF(){const on=bfOn(),b=$("bfban");if(b){b.hidden=true;b.innerHTML=""}   // la promo ahora va como letrero dentro de la vitrina
  const v=$("vbf"),r=$("vrib");if(r)r.hidden=!on;if(!v)return;v.hidden=!on;if(!on){v.innerHTML="";return}
  v.setAttribute("aria-label",`Black Friday: ${BF.pct}% de descuento en todo hasta el ${BF.fin}. Ver ofertas`);
  v.innerHTML=`<b>✦ Black Friday</b><i></i><em>${BF.pct}% OFF</em><span class="vbf-e">en todo</span><i></i><span class="vbf-t">Termina en <span id="bfcd">${bfCd()}</span></span>`}
const bfCd=()=>bfLeft().map(([v,l])=>String(v).padStart(2,"0")+l[0]).join(" ");   // 08d 02h 41m 17s
setInterval(()=>{const c=$("bfcd");if(!c)return;if(!bfOn())return renderBF();if($("v-tienda").classList.contains("active"))c.innerHTML=bfCd()},1000);

/* ---------- cuenta ---------- */
let mode="login";
function renderAcc(){
  if(!cloudReady){$("acc").innerHTML=`<p class="empty">Cargando…</p>`;return}
  if(session)return isAdmin()?renderAdmin():renderProfile();
  $("acc").innerHTML=`<div class="sh"><h2>${mode==="login"?"Inicia sesión":mode==="reg"?"Crea tu cuenta":"Recupera tu contraseña"}</h2><div class="rule"></div></div><div class="panel">
  ${mode!=="reset"?`<div class="seg"><button aria-pressed="${mode==="login"}" onclick="mode='login';renderAcc()">Ingresar</button><button aria-pressed="${mode==="reg"}" onclick="mode='reg';renderAcc()">Registrarme</button></div>`:""}
  ${mode==="reg"?`<label for="fN">Nombre</label><input class="f" id="fN" autocomplete="name"><label for="fT">Celular</label><input class="f" id="fT" inputmode="tel" autocomplete="tel">`:""}
  <label for="fE">Correo</label><input class="f" id="fE" type="email" autocomplete="email">
  ${mode!=="reset"?`<label for="fP">Contraseña</label><input class="f" id="fP" type="password" autocomplete="${mode==="login"?"current-password":"new-password"}">`:""}
  <p class="err" id="err"></p><p class="hint" id="ok" style="color:var(--ok)"></p>
  <button class="primary" id="accBtn" onclick="${mode==="login"?"login()":mode==="reg"?"reg()":"resetClave()"}">${mode==="login"?"Ingresar":mode==="reg"?"Crear cuenta":"Enviarme el enlace"}</button>
  ${CLOUD&&mode==="login"?`<button class="ghost" onclick="mode='reset';renderAcc()">¿Olvidaste tu contraseña?</button>`:""}${mode==="reset"?`<button class="ghost" onclick="mode='login';renderAcc()">Volver</button>`:""}</div>`;
}
const busy=(on)=>{const b=$("accBtn");if(b){b.disabled=on;b.style.opacity=on?.6:1}};
async function login(){const e=$("fE").value.trim().toLowerCase(),p=$("fP").value;
  if(!CLOUD){const u=S.users.find(x=>x.email===e&&x.pass===p);if(!u){$("err").textContent="Correo o contraseña incorrectos.";return}session={name:u.name,email:u.email,role:u.role,phone:u.phone||""};save();toast("Bienvenido, "+u.name.split(" ")[0]);return renderAcc()}
  if(!e||!p)return $("err").textContent="Escribe tu correo y contraseña.";
  busy(true);try{const {data,error}=await sb.auth.signInWithPassword({email:e,password:p});if(error)throw error;await cargarPerfil(data.user);
    if(!session)throw new Error("No encontramos tu perfil");toast("Bienvenido, "+session.name.split(" ")[0]);rerender();retomarPedido()}catch(err){$("err").textContent=sbErr(err)}busy(false)}
async function reg(){const n=$("fN").value.trim(),t=$("fT").value.trim(),e=$("fE").value.trim().toLowerCase(),p=$("fP").value;
  if(!n||!e||!p)return $("err").textContent="Completa nombre, correo y contraseña.";
  if(p.length<6)return $("err").textContent="La contraseña debe tener al menos 6 caracteres.";
  if(!CLOUD){if(S.users.some(x=>x.email===e))return $("err").textContent="Ese correo ya tiene cuenta.";S.users.push({name:n,email:e,pass:p,phone:t,role:"cliente",fecha:today()});session={name:n,email:e,role:"cliente",phone:t};save();toast("Cuenta creada");return renderAcc()}
  busy(true);try{const {data,error}=await sb.auth.signUp({email:e,password:p,options:{data:{nombre:n,telefono:t},emailRedirectTo:location.origin+location.pathname}});if(error)throw error;
    if(data.session){await cargarPerfil(data.user);toast("Cuenta creada");rerender();retomarPedido()}
    else{$("ok").textContent="¡Listo! Te enviamos un correo a "+e+". Abre el enlace para activar tu cuenta y luego inicia sesión.";$("err").textContent=""}}catch(err){$("err").textContent=sbErr(err)}busy(false)}
async function resetClave(){const e=$("fE").value.trim().toLowerCase();if(!e)return $("err").textContent="Escribe tu correo.";
  busy(true);const {error}=await sb.auth.resetPasswordForEmail(e,{redirectTo:location.origin+location.pathname});busy(false);
  if(error)return $("err").textContent=sbErr(error);$("ok").textContent="Si ese correo tiene cuenta, te llegó un enlace para crear una contraseña nueva."}
function formNuevaClave(){openSheet(`<h3 class="t">Nueva contraseña</h3><label for="nP">Escribe tu nueva contraseña</label><input class="f" id="nP" type="password" autocomplete="new-password"><p class="err" id="err"></p><button class="primary" onclick="guardarClave()">Guardar</button>`)}
async function guardarClave(){const p=$("nP").value;if(p.length<6)return $("err").textContent="Mínimo 6 caracteres.";const {error}=await sb.auth.updateUser({password:p});if(error)return $("err").textContent=sbErr(error);closeSheet();toast("Contraseña actualizada");const {data}=await sb.auth.getUser();if(data.user)await cargarPerfil(data.user);rerender()}
async function logout(){if(CLOUD)await sb.auth.signOut();session=null;SNAP=null;MIS=null;S.invoices=[];ADM_KEYS.forEach(k=>S[k]=[]);PERFILES=[];S.users=[];save();mode="login";rerender()}
function renderProfile(){
  if(CLOUD&&MIS===null){MIS=[];sb.rpc("mis_pedidos").then(({data})=>{MIS=data||[];if(session&&!isAdmin())renderProfile()})}
  const mine=CLOUD?(MIS||[]):S.invoices.filter(i=>i.cliente===session.name&&i.origen==="web");
  $("acc").innerHTML=`<div class="sh"><h2>Tu cuenta</h2><div class="rule"></div></div><div class="panel"><div class="who"><div class="av">${esc(session.name[0])}</div><div><b>${esc(session.name)}</b><br><small style="color:var(--muted)">${esc(session.email)}</small><br><span class="pill g">Cliente</span></div></div></div>
  <div class="sh"><h2 style="font-size:19px">Mis pedidos</h2></div>${mine.length?mine.map(i=>`<div class="row"><div class="grow"><b>${i.id} · ${cop(i.total)}</b><small>${i.fecha} · ${i.items.length} referencias${i.guia?` · Guía ${esc(i.transp||"")} ${esc(i.guia)}`:""}</small></div><div style="text-align:right">${statePill(i.estado)}<br>${i.estado!=="anulada"?envPill(envOf(i)):""}</div></div>`).join(""):`<p class="empty">Aún no tienes pedidos.</p>`}
  <button class="ghost" onclick="logout()">Cerrar sesión</button>`;
}
const statePill=s=>`<span class="pill ${s==="pagada"?"ok":s==="pendiente"?"warn":"bad"}">${s==="pagada"?"Pagada":s==="pendiente"?"Pendiente":"Anulada"}</span>`;
/* ===== Seguimiento del pedido (envío) ===== */
const ENVIO=[["pendiente","Pendiente","⏳"],["enviado","Enviado","🚚"],["entregado","Entregado","✅"]];   // "En proceso" se unificó con "Pendiente"
const ENVIO_X=[["devuelto","Devuelto","↩️"],["cancelado","Cancelado","✖️"]];
const envAll=[...ENVIO,...ENVIO_X];
const envOf=i=>!i.envio||i.envio==="proceso"?"pendiente":i.envio;
const envName=k=>(envAll.find(e=>e[0]===k)||envAll[0])[1];
const envPill=k=>`<span class="pill ${k==="entregado"?"ok":k==="enviado"?"g":k==="proceso"?"warn":k==="pendiente"?"":"bad"}">${(envAll.find(e=>e[0]===k)||envAll[0])[2]} ${envName(k)}</span>`;

/* ---------- ADMIN ---------- */
function renderAdmin(){
  const tabs=[["resumen","Resumen"],["inventario","Inventario"],["compras","Compras"],["facturas","Facturas"],["clientes","Clientes"],["contabilidad","Caja"],["usuarios","Usuarios"],["empresa","Empresa"],["estudio","Estudio"]];
  $("acc").innerHTML=`<div class="sh"><h2>Administración</h2><p>${esc(session.name)}</p></div>${avisoVisitas()}${avisoCobros()}
  <div class="atabs" role="tablist">${tabs.map(([k,l])=>`<button role="tab" data-at="${k}" aria-selected="${atab===k}" onclick="atab='${k}';renderAdmin();refrescar()">${l}</button>`).join("")}</div><div id="ab"></div>`;
  ({resumen:aResumen,inventario:aInv,compras:aCompras,facturas:aFact,clientes:aClientes,contabilidad:aConta,usuarios:aUsers,empresa:aEmpresa,estudio:()=>window.aEstudio&&aEstudio()})[atab]();
}
const month=d=>d.slice(0,7);
/* ===== Crédito y abonos ===== */
const hoyL=()=>{const d=new Date();return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)};   // fecha local (Colombia)
const masDias=(f,n)=>{const d=new Date(f+"T12:00:00");d.setDate(d.getDate()+n);return d.toISOString().slice(0,10)};
const difDias=(a,b)=>Math.round((new Date(a+"T12:00:00")-new Date(b+"T12:00:00"))/864e5);
const abonado=i=>(i.abonos||[]).reduce((a,x)=>a+x.monto,0);
const saldo=i=>Math.max(0,i.total-abonado(i));
const fcorta=d=>new Date(d+"T12:00:00").toLocaleDateString("es-CO",{day:"numeric",month:"short"});
function venceInfo(i){if(!i.vence||i.estado!=="pendiente")return null;const n=difDias(i.vence,hoyL());
  return {n,txt:n<0?`Vencida hace ${-n} día${n===-1?"":"s"}`:n===0?"Vence hoy":n===1?"Vence mañana":`Vence en ${n} días`,cls:n<0?"bad":n<=1?"warn":""}}
function pagadaEn(i){const e=(i.log||[]).slice().reverse().find(x=>(x.cambios||[]).some(c=>/^Marcada como pagada|^Pagada con abonos/.test(c)));return e?e.fecha.slice(0,10):i.fecha}
function recibido(m){let r=0;S.invoices.forEach(i=>{if(i.estado==="anulada")return;(i.abonos||[]).forEach(a=>{if(month(a.dia)===m)r+=a.monto});
  if(i.estado==="pagada"){const resto=i.total-abonado(i);if(resto>0&&month(pagadaEn(i))===m)r+=resto}});return r}
const cfg=k=>((S.config||[]).find(x=>x.id===k)||{});
function setCfg(k,v){S.config=S.config||[];const x=S.config.find(c=>c.id===k);if(x)Object.assign(x,v);else S.config.push({id:k,...v})}
const correosRec=()=>String(cfg("recordatorios").correos||"").split(/[\s,;]+/).filter(x=>/@/.test(x));
const CAL_DESDE="admin.upperfumes@gmail.com";
function calUrl(i){const d0=masDias(i.vence,-1),d=(d0<hoyL()?hoyL():d0).replace(/-/g,""),e=encodeURIComponent;
  const det=`Mañana (${fdate(i.vence)}) vence el pago de la factura ${i.id} de ${i.cliente}.\nSaldo pendiente: ${cop(saldo(i))}${i.tel?`\nCelular: ${i.tel}`:""}\n\nVer en la página: https://upperfumes.com`;
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${e(`Cobro ${i.id} · ${i.cliente} · ${cop(saldo(i))}`)}&dates=${d}T090000/${d}T093000&ctz=America/Bogota&details=${e(det)}${correosRec().length?`&add=${e(correosRec().join(","))}`:""}&authuser=${e(CAL_DESDE)}`}
function avisoCobros(){if(!isAdmin())return "";const l=S.invoices.map(i=>({i,v:venceInfo(i)})).filter(x=>x.v&&x.v.n<=1).sort((a,b)=>a.v.n-b.v.n);
  if(!l.length)return "";return `<div class="cobro-av"><b>Cobros para tener en cuenta</b>${l.map(({i,v})=>`<button onclick="verFactura('${i.id}')"><span class="pill ${v.cls}">${v.txt}</span><span class="grow">${i.id} · ${esc(i.cliente)}</span><b>${cop(saldo(i))}</b></button>`).join("")}</div>`}
function totals(m){
  const inv=S.invoices.filter(i=>i.estado==="pagada"&&(!m||month(i.fecha)===m));
  const ventas=inv.reduce((a,i)=>a+i.total,0), costo=inv.reduce((a,i)=>a+i.items.reduce((b,x)=>b+x.cost*x.qty,0),0);
  const gastos=S.expenses.filter(e=>!m||month(e.fecha)===m).reduce((a,e)=>a+e.monto,0);
  const compras=S.purchases.filter(c=>!m||month(c.fecha)===m).reduce((a,c)=>a+pTotal(c),0);
  const cxc=S.invoices.filter(i=>i.estado==="pendiente").reduce((a,i)=>a+saldo(i),0);
  const vendido=S.invoices.filter(i=>i.estado!=="anulada"&&(!m||month(i.fecha)===m)).reduce((a,i)=>a+i.total,0);
  return{ventas,costo,bruta:ventas-costo,gastos,neta:ventas-costo-gastos,compras,cxc,n:inv.length,vendido,recibido:m?recibido(m):0};
}
function aResumen(){
  const m=month(today()),t=totals(m),valInv=S.products.reduce((a,p)=>a+p.stock*p.compra,0),low=S.products.filter(p=>p.stock<=3&&!esServ(p));
  $("ab").innerHTML=`<div class="kpis">
   <div class="kpi"><span>Vendido del mes</span><b class="g">${cop(t.vendido)}</b><small>Todo lo facturado</small></div><div class="kpi"><span>Recibido del mes</span><b class="g">${cop(t.recibido)}</b><small>Plata que entró, con abonos</small></div>
   <div class="kpi"><span>Por cobrar</span><b>${cop(t.cxc)}</b>${(()=>{const v=S.invoices.filter(i=>{const x=venceInfo(i);return x&&x.n<0}).length;return v?`<small style="color:var(--bad)">${v} vencida${v>1?"s":""}</small>`:""})()}</div><div class="kpi"><span>Utilidad neta del mes</span><b class="${t.neta<0?"neg":""}">${cop(t.neta)}</b></div>
   <div class="kpi"><span>Inventario a costo</span><b>${cop(valInv)}</b></div></div>
   <div class="toolbar"><button class="btn-line" onclick="formFactura()">Nueva factura</button><button class="btn-line" onclick="formCompra()">Registrar compra</button></div>
   ${CLOUD&&(()=>{try{return localStorage.getItem("upperfumes_local_backup")&&!localStorage.getItem("upperfumes_local_backup_subido")}catch(e){return false}})()?`<div class="panel" style="margin-top:12px;padding:12px"><b>Datos guardados en este navegador</b><p class="hint" style="margin:4px 0 8px">Antes las facturas y compras se guardaban solo en este dispositivo. Súbelas a la base de datos para que no se pierdan.</p><button class="btn-gold" style="margin:0" onclick="migrarLocal()">Subir datos de este navegador a la nube</button> <button class="ghost" style="margin:0" onclick="localStorage.setItem('upperfumes_local_backup_subido','1');renderAdmin()">No, ignorar</button></div>`:""}
   <div class="sh"><h2 style="font-size:19px">Stock bajo</h2><p>3 unidades o menos</p></div>
   ${low.length?low.map(p=>`<div class="row"><div class="thumb">${visual(p,26)}</div><div class="grow"><b>${esc(p.name)}</b><small>${esc(p.proveedor)}</small></div><b class="${p.stock?"stock-low":"stock-out"}">${p.stock} uds</b></div>`).join(""):`<p class="empty">Todo el inventario tiene buen stock.</p>`}
   <div class="sh"><h2 style="font-size:19px">Últimos pedidos</h2></div>${S.invoices.slice(0,4).map(invRow).join("")||`<p class="empty">Aún no hay facturas.</p>`}
   <button class="ghost" onclick="logout()">Cerrar sesión</button>`;
}
/* inventario */
let IVT="p";
function aInv(){const tb=`<div class="chips cu-tabs" style="margin-top:0">${[["p","Productos"],["s","Stock por compra"]].map(([k,n])=>`<button class="chip" aria-pressed="${IVT===k}" onclick="IVT='${k}';aInv()">${n}</button>`).join("")}</div>`;
  if(IVT==="s"){$("ab").innerHTML=tb+cuStock();return}
  $("ab").innerHTML=tb+`<div class="toolbar"><button class="btn-line" onclick="formProducto()">Agregar producto</button><button class="btn-line" onclick="exportInv()">Exportar CSV</button></div>
  <div class="search" style="margin-top:12px"><input id="iq" placeholder="Buscar en inventario" oninput="invList()" aria-label="Buscar en inventario"></div><div class="chips inv-f" id="ivf"></div><div id="il"></div>`;invList();
}
let IVF="todos";
function invList(){
  const q=($("iq").value||"").toLowerCase(),nO=S.products.filter(p=>p.oculto).length;
  if($("ivf"))$("ivf").innerHTML=[["todos","Todos"],["vis","Publicados"],["ocu",`Ocultos (${nO})`]].map(([k,t])=>`<button class="chip" aria-pressed="${IVF===k}" onclick="IVF='${k}';invList()">${t}</button>`).join("");
  $("il").innerHTML=S.products.filter(p=>(IVF==="todos"||(IVF==="ocu")===!!p.oculto)&&(p.brand+" "+p.name+" "+p.proveedor).toLowerCase().includes(q)).map(p=>{const mg=p.publico?Math.round((p.publico-p.compra)/p.publico*100):0;
   return `<div class="inv"><div class="inv-top"><div class="thumb">${visual(p,26)}</div><div class="grow"><b>${esc(p.brand)} ${esc(p.name)}</b>${p.oculto?`<span class="oc-tag">Oculto</span>`:""}<small>${p.ml} ml · ${esc(p.cat)}${p.oculto&&!p.publico?" · sin precio":""}</small></div>${esServ(p)?`<b>Servicio</b>`:`<b class="${p.stock===0?"stock-out":p.stock<=3?"stock-low":""}">${p.stock} uds</b>`}</div>
   <div class="inv-grid"><div><span>Compra</span><b>${cop(p.compra)}</b></div><div><span>Público</span><b>${cop(p.publico)}</b></div><div><span>Mayor</span><b>${cop(p.mayor)}</b></div></div>
   <div class="inv-foot"><span>${esc(p.proveedor)} · ganancia ${cop(p.publico-p.compra)} (${mg}%)${p.mayor?` · al mayor ${cop(p.mayor-p.compra)}`:""}${p.promo?` · promo −${p.promo}%`:""}</span><button onclick="formProducto(${p.id})">Editar</button></div></div>`}).join("");
}
let PF={blob:null,url:null,quitar:false};
function pickPF(inp){const f=inp.files&&inp.files[0];if(!f)return;compress(f,1400,.85).then(b=>{PF={blob:b,url:URL.createObjectURL(b),quitar:false};pfPrev()}).catch(()=>toast("No se pudo leer esa imagen"))}
function pfPrev(){const el=$("pfBox");if(!el)return;const cur=PF.url||(!PF.quitar&&el.dataset.cur)||"";
  el.innerHTML=cur?`<img src="${esc(cur)}" alt="Foto del producto" class="pf-img"><div class="pf-acts"><label class="btn-line fileb" style="margin:0">Cambiar foto<input type="file" accept="image/*" onchange="pickPF(this)"></label>${PF.url||el.dataset.own?`<button type="button" class="ghost" style="margin:0" onclick="PF={blob:null,url:null,quitar:true};pfPrev()">Quitar foto</button>`:""}</div>`
  :`<label class="upload pf-up"><input type="file" accept="image/*" onchange="pickPF(this)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h3l2-3h6l2 3h3v13H4z"/><circle cx="12" cy="13" r="4"/></svg><span>Subir foto del perfume</span><small>Toca para elegir una imagen o tomar una foto</small></label>`}
function formProducto(id){PF={blob:null,url:null,quitar:false};
  const p=id?P(id):{brand:"",name:"",ml:100,g:"Unisex",cat:"Árabes",conc:"Eau de Parfum",fam:"",stock:0,compra:0,publico:0,mayor:0,proveedor:"",promo:0};
  openSheet(`<h3 class="t">${id?"Editar producto":"Nuevo producto"}</h3>
  <label class="vis-sw"><input type="checkbox" id="pVis" ${p.oculto?"":"checked"} onchange="this.nextElementSibling.querySelector('small').textContent=this.checked?'Los clientes lo ven en la tienda':'Oculto: solo lo ves tú en Inventario'"><span><b>Visible en la tienda</b><small>${p.oculto?"Oculto: solo lo ves tú en Inventario":"Los clientes lo ven en la tienda"}</small></span></label>
  <label>Foto</label><div id="pfBox" class="pf-box" data-cur="${esc(fotoDe(p))}" data-own="${p.foto?1:""}"></div>
  <div class="two"><div><label>Marca</label><input class="f" id="pB" value="${esc(p.brand)}"></div><div><label>Nombre</label><input class="f" id="pN" value="${esc(p.name)}"></div></div>
  <div class="two"><div><label>Género</label><select class="f" id="pGe">${["Femenino","Masculino","Unisex"].map(o=>`<option ${o===p.g?"selected":""}>${o}</option>`).join("")}</select></div><div><label>Categoría</label><select class="f" id="pC">${["Árabes","Diseñador"].map(o=>`<option ${o===p.cat?"selected":""}>${o}</option>`).join("")}</select></div></div>
  <div class="two"><div><label>Mililitros</label><input class="f" id="pM" inputmode="numeric" value="${p.ml}"></div><div><label>Stock</label><input class="f" id="pSt" inputmode="numeric" value="${p.stock}"></div></div>
  <div class="two"><div><label>Precio de compra</label><input class="f" id="pCo" inputmode="numeric" value="${p.compra}"></div><div><label>Precio al público</label><input class="f" id="pPu" inputmode="numeric" value="${p.publico}"></div></div>
  <div class="two"><div><label>Precio al por mayor</label><input class="f" id="pMa" inputmode="numeric" value="${p.mayor}"></div><div><label>Promo (%)</label><input class="f" id="pPr" inputmode="numeric" value="${p.promo||0}"></div></div>
  <label>Dónde se compró (proveedor)</label><input class="f" id="pPv" value="${esc(p.proveedor)}">
  <p class="err" id="err"></p><button class="primary" id="pSave" onclick="saveProducto(${id||0})">Guardar producto</button>
  ${id?`<button class="ghost" style="color:var(--bad);border-color:var(--bad);margin-top:12px" onclick="borrarProducto(${id})">🗑 Eliminar producto</button>`:""}`);
  pfPrev();
}
async function subirFotoProducto(pid,blob){
  if(!CLOUD)return await new Promise(r=>{const fr=new FileReader();fr.onload=()=>r(fr.result);fr.readAsDataURL(blob)});
  const path=`p${pid}-${Date.now()}.jpg`,{error}=await sb.storage.from("productos").upload(path,blob,{contentType:"image/jpeg",cacheControl:"31536000"});
  if(error)throw error;return sb.storage.from("productos").getPublicUrl(path).data.publicUrl}
async function saveProducto(id){
  const v={brand:$("pB").value.trim(),name:$("pN").value.trim(),g:$("pGe").value,cat:$("pC").value,ml:num($("pM").value),stock:num($("pSt").value),compra:num($("pCo").value),publico:num($("pPu").value),mayor:num($("pMa").value),promo:Math.min(90,num($("pPr").value)),proveedor:$("pPv").value.trim()||"Por definir",oculto:!$("pVis").checked};
  if(!v.brand||!v.name)return $("err").textContent="Escribe la marca y el nombre.";
  if(!v.publico&&!v.oculto)return $("err").textContent="Para publicarlo escribe el precio al público (o déjalo oculto).";
  const nid=id||await idLibre();
  if(PF.blob){const b=$("pSave");b.disabled=true;b.textContent="Subiendo foto…";
    try{v.foto=await subirFotoProducto(nid,PF.blob)}catch(e){b.disabled=false;b.textContent="Guardar producto";return $("err").textContent="No se pudo subir la foto: "+sbErr(e)}}
  else if(PF.quitar)v.foto="";
  if(id)Object.assign(P(id),v);else S.products.push({...v,id:nid,conc:"Eau de Parfum",fam:"",notes:[],desc:"",glass:["#2a2620","#8C6F1F"],shape:"square"});
  save();closeSheet();aInv();toast("Producto guardado");
}
/* eliminar producto: solo si no está en ninguna factura ni compra, para no dañar las cuentas */
function borrarProducto(id){const p=P(id);if(!p)return;
  const nf=S.invoices.filter(i=>(i.items||[]).some(x=>x.pid===id)).length,nc=S.purchases.filter(c=>its(c).some(x=>x.pid===id)).length;
  if(nf||nc)return $("err").textContent=`No se puede eliminar: está en ${nf?nf+" factura"+(nf>1?"s":""):""}${nf&&nc?" y ":""}${nc?nc+" compra"+(nc>1?"s":""):""}. Si no lo quieres en la tienda, desmarca "Visible en la tienda".`;
  if(!confirm(`¿Eliminar ${p.brand} ${p.name} del inventario? No se puede deshacer.`))return;
  S.products=S.products.filter(x=>x.id!==id);save();closeSheet();aInv();toast("Producto eliminado")}
/* fotos: se guardan en este dispositivo (IndexedDB) */
let _idb;function idb(){return _idb||(_idb=new Promise((res,rej)=>{const r=indexedDB.open("upperfumes_fotos",1);r.onupgradeneeded=()=>r.result.createObjectStore("f");r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}))}
async function fotoLocal(id,blob){try{const d=await idb();await new Promise((res,rej)=>{const tx=d.transaction("f","readwrite");tx.objectStore("f").put(blob,id);tx.oncomplete=res;tx.onerror=()=>rej(tx.error)});return true}catch(e){return false}}
async function fotoNube(id,blob){if(!CLOUD||!isAdmin())return false;
  try{const {error}=await sb.storage.from("comprobantes").upload(id+".jpg",blob,{upsert:true,contentType:blob.type||"image/jpeg"});if(error)throw error;return true}catch(e){console.warn("foto nube",e);return false}}
async function fotoPut(id,blob){const local=await fotoLocal(id,blob);
  if(CLOUD&&isAdmin()){const ok=await fotoNube(id,blob);if(!ok)toast("La foto quedó en este dispositivo; se subirá a la nube al volver a entrar");return local||ok}
  return local}
async function fotoGetLocal(id){try{const d=await idb();return await new Promise(res=>{const r=d.transaction("f").objectStore("f").get(id);r.onsuccess=()=>res(r.result||null);r.onerror=()=>res(null)})}catch(e){return null}}
async function fotoGet(id){const b=await fotoGetLocal(id);if(b)return b;
  if(CLOUD&&isAdmin()){try{const {data,error}=await sb.storage.from("comprobantes").download(id+".jpg");if(!error&&data){fotoLocal(id,data);return data}}catch(e){}}
  return null}
/* sube a la nube las fotos que solo estaban guardadas en este dispositivo */
async function subirFotosPendientes(){if(!CLOUD||!isAdmin())return;
  const ids=[...new Set([...(S.invoices||[]).map(i=>i.photoId),...(S.purchases||[]).map(c=>c.photoId)].filter(Boolean))];if(!ids.length)return;
  let ya=new Set();try{const {data,error}=await sb.storage.from("comprobantes").list("",{limit:10000});if(error)throw error;ya=new Set((data||[]).map(o=>o.name))}catch(e){console.warn(e);return}
  let n=0;for(const id of ids){if(ya.has(id+".jpg"))continue;const b=await fotoGetLocal(id);if(b&&await fotoNube(id,b))n++}
  if(n)toast(n===1?"1 foto de comprobante subida a la nube":n+" fotos de comprobantes subidas a la nube")}
function compress(file,max=1600,q=.75){return new Promise((res,rej)=>{const img=new Image(),u=URL.createObjectURL(file);
  img.onload=()=>{const s=Math.min(1,max/Math.max(img.width,img.height)),c=document.createElement("canvas");c.width=Math.round(img.width*s);c.height=Math.round(img.height*s);c.getContext("2d").drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);c.toBlob(b=>b?res(b):rej(new Error("img")),"image/jpeg",q)};
  img.onerror=()=>{URL.revokeObjectURL(u);rej(new Error("img"))};img.src=u})}
function verFoto(id){fotoGet(id).then(b=>{if(!b)return toast("La foto aún no está en la nube: ábrela desde el dispositivo donde se subió para que se sincronice");openSheet(`<h3 class="t">Foto de la factura</h3><img class="shot" style="max-height:none" src="${URL.createObjectURL(b)}" alt="Foto de la factura">`)})}

/* IA para leer facturas (si el visor lo permite) */
let AI=null;(async()=>{try{if(!window.claude||!claude.use)return;const s=await claude.use("sample");if(!s)return;const l=await s.limits().catch(()=>null);if(l&&l.images)AI=s}catch(e){}})();

/* compras */
const its=c=>c.items||[{pid:c.pid,qty:c.qty,costo:c.costo}];
const pTotal=c=>its(c).reduce((a,x)=>a+x.qty*x.costo,0);
let CQ="";
function aCompras(){if(cajaCompras())save();
  const t=S.purchases.reduce((a,c)=>a+pTotal(c),0);cuSync();const deb=Math.round(cuSum(S.purchases.map(c=>cuDatos(c).deb)));
  $("ab").innerHTML=`<div class="kpis"><div class="kpi"><span>Compras registradas</span><b>${S.purchases.length}</b></div><div class="kpi"><span>Total invertido</span><b class="g">${cop(t)}</b></div><div class="kpi"><span>Les deben (todas las compras)</span><b class="cu-bad">${cop(deb)}</b></div></div>
  <div class="toolbar"><button class="btn-line" onclick="formCompra()">Registrar compra</button></div>
  ${S.purchases.length?`<div class="search cq-box"><span aria-hidden="true">🔍</span><input id="cq" placeholder="Buscar producto, proveedor o factura" value="${esc(CQ)}" oninput="CQ=this.value;comprasList()" autocomplete="off" aria-label="Buscar en compras"></div>`:""}
  <div id="cl"></div>`;
  comprasList()}
const cRow=c=>{const u=its(c).reduce((a,x)=>a+x.qty,0);return `<button class="row" style="width:100%;text-align:left" onclick="verCompra(${c.id})"><div class="grow"><b>${esc(c.proveedor)}${c.photoId?" 📷":""}</b><small>${c.fecha}${c.ref?" · Fact. "+esc(c.ref):""} · ${u} uds${c.pago?" · Pagó "+esc(c.pago):""}</small><small>${its(c).map(x=>esc(P(x.pid)?.name||"Eliminado")+" ×"+x.qty).join(", ")}</small>${(()=>{const r=cuDatos(c),R=Math.round;return `<small class="cu-lin"><span>Vendido ${cop(R(r.ven))}</span>${r.deb>0.5?`<span class="cu-bad">Deben ${cop(R(r.deb))}</span>`:r.ven?`<span class="cu-ok">Todo cobrado</span>`:""}<span class="cu-g">Ganancia ${cop(R(r.gan))}</span></small>`})()}</div><b style="font-weight:500">${cop(pTotal(c))}</b></button>`};
function comprasList(){const el=$("cl");if(!el)return;
  if(!S.purchases.length){el.innerHTML=`<p class="empty">Registra la primera compra. Sube la foto de la factura del proveedor y marca qué perfumes llegaron; el stock se actualiza solo.</p>`;return}
  const q=norm(CQ).trim().split(/\s+/).filter(Boolean);
  if(!q.length){el.innerHTML=porFecha(S.purchases,cRow,x=>x.reduce((a,c)=>a+pTotal(c),0),["compra","compras"]);return}
  const hit=t=>q.every(w=>norm(t).includes(w));
  const pname=x=>{const p=P(x.pid);return p?p.brand+" "+p.name:"Eliminado"};
  const lines=[];S.purchases.forEach(c=>its(c).forEach(x=>{if(hit(pname(x)))lines.push({c,x})}));
  const comp=S.purchases.filter(c=>hit(c.proveedor+" "+(c.ref||"")+" "+its(c).map(pname).join(" ")));
  let h="";
  if(lines.length){
    const byP={};lines.forEach(l=>(byP[l.x.pid]=byP[l.x.pid]||[]).push(l));
    h+=Object.entries(byP).map(([pid,ls])=>{ls.sort((a,b)=>a.x.costo-b.x.costo||b.c.id-a.c.id);
      const mn=ls[0].x.costo,mx=ls[ls.length-1].x.costo,uds=ls.reduce((a,l)=>a+l.x.qty,0),p=P(+pid),ult=ls.slice().sort((a,b)=>b.c.id-a.c.id)[0];
      const prom=Math.round(ls.reduce((a,l)=>a+l.x.costo*l.x.qty,0)/uds/100)*100;
      const cuando=c=>{const d=new Date(c.id>1e12?c.id:c.fecha+"T12:00:00");return d.toLocaleDateString("es-CO",{day:"2-digit",month:"short",year:"numeric"})+(c.id>1e12?" · "+d.toLocaleTimeString("es-CO",{hour:"numeric",minute:"2-digit"}):"")};
      return `<div class="panel ph-card"><div class="ph-head"><div class="thumb">${p?visual(p,30):""}</div><div class="grow"><b>${esc(p?p.brand+" "+p.name:"Producto eliminado")}</b><small>${ls.length} ${ls.length===1?"compra":"compras"} · ${uds} ${uds===1?"unidad":"unidades"}</small></div></div>
      <div class="ph-stats"><button type="button" class="best" title="Ver esta compra" onclick="verCompra(${ls[0].c.id})"><span>Mejor precio · ${esc(ls[0].c.proveedor)} ›</span><b>${cop(mn)}</b></button><button type="button" title="Ver esta compra" onclick="verCompra(${ult.c.id})"><span>Último ›</span><b>${cop(ult.x.costo)}</b></button></div>
      ${ls.map((l,k)=>`<button class="ph-row${k===0&&mn!==mx?" best":""}" onclick="verCompra(${l.c.id})"><div class="grow"><div class="ph-name"><b>${esc(l.c.proveedor)}</b>${k===0&&mn!==mx?'<span class="ph-tag">Más barato</span>':""}</div><small>${cuando(l.c)}${l.c.ref?" · Fact. "+esc(l.c.ref):""} · ${l.x.qty} ${l.x.qty===1?"ud":"uds"}</small></div><div class="ph-price"><b>${cop(l.x.costo)}</b>${l.x.costo>mn?`<small>+${cop(l.x.costo-mn)}</small>`:""}</div></button>`).join("")}</div>`}).join("");
  }
  const rest=comp.filter(c=>!lines.some(l=>l.c===c));
  if(rest.length)h+=`<p class="hint" style="margin:12px 0 0">Compras de proveedor o factura que coinciden</p>`+rest.map(cRow).join("");
  el.innerHTML=h||`<p class="empty">No hay compras que coincidan con “${esc(CQ)}”.</p>`}
function pedirBorrarCompra(id){const c=S.purchases.find(x=>x.id===id);if(!c)return;const u=its(c).reduce((a,x)=>a+x.qty,0);
  openSheet(`<h3 class="t" style="color:var(--bad)">¿Eliminar esta compra?</h3>
  <p>${esc(c.proveedor)} · ${c.fecha}${c.ref?" · Factura "+esc(c.ref):""} · <b>${cop(pTotal(c))}</b></p>
  <div class="panel" style="padding:10px 12px;margin:12px 0">${its(c).map(x=>{const p=P(x.pid);return `<div style="display:flex;justify-content:space-between;font-size:13px;padding:3px 0"><span>${esc(p?p.name:"Producto eliminado")}</span><span>${p?`stock ${p.stock} → <b>${Math.max(0,p.stock-x.qty)}</b>`:"—"}</span></div>`}).join("")}</div>
  <p class="hint">Se restarán ${u} ${u===1?"unidad":"unidades"} del inventario. Esta acción no se puede deshacer.</p>
  <button class="primary" style="background:var(--bad);border-color:var(--bad);color:#fff" onclick="borrarCompra(${c.id})">Sí, eliminar compra</button>
  <button class="ghost" onclick="verCompra(${c.id})">Cancelar</button>`)}
function borrarCompra(id){const c=S.purchases.find(x=>x.id===id);if(!c)return;
  its(c).forEach(x=>{const p=P(x.pid);if(p)p.stock=Math.max(0,p.stock-x.qty)});
  S.purchases=S.purchases.filter(x=>x.id!==id);S.caja=(S.caja||[]).filter(m=>!(m.ref&&m.ref.compra===id));S.socios=(S.socios||[]).filter(x=>!(x.ref&&x.ref.compraPago===id&&!x.pag));
  save();closeSheet();renderAdmin();toast("Compra eliminada · inventario ajustado")}
function verCompra(id){VOLVER=null;const c=S.purchases.find(x=>x.id===id);if(!c)return closeSheet();cuSync();
  openSheet(`<h3 class="t">Compra ${cuNumDe(c.id)} · ${esc(c.proveedor)}</h3><p class="hint">${c.fecha}${c.ref?" · Factura "+esc(c.ref):""}</p>
  <label>¿Quién pagó?</label><div class="fecha-q">${SOCIOS.map(o=>`<button type="button" class="chip" aria-pressed="${c.pago===o}" onclick="setPago(${c.id},'${o}');verCompra(${c.id})">${o}</button>`).join("")}<button type="button" class="chip ap-mas" aria-label="Anotar aporte de un socio" title="Anotar aporte de un socio" onclick="const f=$('apF');f.hidden=!f.hidden">+</button></div>
  ${socCompra(c)}
  ${c.photoId?`<img class="shot" id="cph" alt="Factura del proveedor" hidden>`:`<p class="hint">Sin foto de factura.</p>`}
  ${cuBloque(c)}
  <label>Detalles de la compra</label>
  ${its(c).map(x=>`<div class="row"><div class="thumb">${P(x.pid)?visual(P(x.pid),26):""}</div><div class="grow"><b>${esc(P(x.pid)?.name||"Producto eliminado")}</b><small>${x.qty} × ${cop(x.costo)}</small></div><span>${cop(x.qty*x.costo)}</span></div>`).join("")}
  <div class="total"><span>Total</span><b>${cop(pTotal(c))}</b></div>
  <button class="ghost" style="color:var(--bad);border-color:var(--bad);margin-top:16px" onclick="borrarCompra(${c.id})">🗑 Eliminar compra</button>`);
  if(c.photoId)fotoGet(c.photoId).then(b=>{const el=$("cph");if(!el)return;if(b){el.src=URL.createObjectURL(b);el.hidden=false}else el.outerHTML=`<p class="hint">La foto aún no está en la nube. Se sube sola cuando se abra la página en el dispositivo donde se tomó.</p>`});
}
let CP=null;
function formCompra(){CP={blob:null,url:null,proveedor:"",nuevo:false,items:{},order:[],fecha:today(),ref:"",pago:"",q:"",miss:[],msg:""};drawCompra()}
const cpOrder=()=>{CP.order=(CP.order||[]).filter(id=>CP.items[id]&&CP.items[id].qty>0);Object.keys(CP.items).forEach(k=>{if(CP.items[k].qty>0&&!CP.order.includes(+k))CP.order.push(+k)});return CP.order};
function drawCompra(keep){
  openSheet(`<h3 class="t">Registrar compra</h3>
  <div class="step">1. Foto de la factura</div><div id="cpPhoto"></div>
  <div class="step">2. Datos de la compra</div><div id="cpProv"></div>
  <div class="two"><div><label for="cF">Fecha</label>${campoFecha("cF",CP.fecha,1)}</div><div><label for="cR">N° factura proveedor</label><input class="f" id="cR" value="${esc(CP.ref)}" placeholder="Opcional" oninput="CP.ref=this.value"></div></div>
  <label>¿Quién pagó?</label><div class="fecha-q" id="cpPago">${SOCIOS.map(o=>`<button type="button" class="chip" aria-pressed="${CP.pago===o}" onclick="CP.pago='${o}';document.querySelectorAll('#cpPago .chip').forEach(b=>b.setAttribute('aria-pressed',b.textContent==='${o}'))">${o}</button>`).join("")}</div>
  <div class="step">3. ¿Qué llegó?</div>
  <div class="cp-search"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/></svg><input id="cpQ" placeholder="Buscar perfume por marca o nombre" autocomplete="off" value="${esc(CP.q)}" oninput="CP.q=this.value;cpList()" onkeydown="if(event.key==='Enter'){event.preventDefault();const b=document.querySelector('#cpList .cp-res');if(b)b.click()}" aria-label="Buscar perfume">${CP.q?`<button class="cp-x" onclick="CP.q='';$('cpQ').value='';cpList();$('cpQ').focus()" aria-label="Borrar búsqueda">×</button>`:""}</div>
  <div id="cpList"></div>
  <div id="cpSel"></div>
  <div class="sumbar" id="cpSum"></div>`,keep);
  $("cF").addEventListener("change",e=>CP.fecha=e.target.value);
  cpPhoto();cpProv();cpList();cpSel();cpSum();
}
function cpPhoto(){
  $("cpPhoto").innerHTML=CP.url?`<img class="shot" src="${CP.url}" alt="Factura del proveedor">
   <div class="two" style="margin-top:8px"><label class="btn-line fileb">Cambiar foto<input type="file" accept="image/*" onchange="pickCompra(this)"></label>${AI?`<button class="btn-gold" style="margin:0" id="aiBtn" onclick="leerFactura()">Leer con IA</button>`:`<span></span>`}</div>
   <p class="aimsg" id="aiMsg">${CP.msg||(AI?"La IA propone proveedor, perfumes, cantidades y precios. Revisa antes de guardar.":"")}</p>${CP.miss.length?`<p class="miss">Sin identificar: ${CP.miss.map(esc).join(", ")}. Agrégalos a mano si aplican.</p>`:""}`
  :`<label class="upload"><input type="file" accept="image/*" onchange="pickCompra(this)">📷 Tomar o subir foto de la factura</label><p class="hint">Opcional, pero queda como soporte de la compra.</p>`;
}
async function pickCompra(inp){const f=inp.files&&inp.files[0];if(!f)return;
  try{CP.blob=await compress(f);CP.url=URL.createObjectURL(CP.blob);CP.msg="";CP.miss=[];cpPhoto()}catch(e){toast("No se pudo leer esa imagen")}}
function cpProv(){
  $("cpProv").innerHTML=`<label style="margin-top:0">Proveedor</label><div class="chips wrap">${S.providers.map((p,i)=>`<button class="chip" aria-pressed="${!CP.nuevo&&CP.proveedor===p}" onclick="CP.nuevo=false;CP.proveedor=S.providers[${i}];cpProv()">${esc(p)}</button>`).join("")}
  <button class="chip" aria-pressed="${CP.nuevo}" onclick="CP.nuevo=true;if(S.providers.includes(CP.proveedor))CP.proveedor='';cpProv();setTimeout(()=>$('npv')&&$('npv').focus(),0)">+ Nuevo proveedor</button></div>
  ${CP.nuevo?`<input class="f" id="npv" style="margin-top:8px" placeholder="Nombre del proveedor" value="${esc(CP.proveedor)}" oninput="CP.proveedor=this.value">`:""}`;
}
/* resultados de búsqueda: solo aparecen al escribir; tocar uno lo agrega a la compra */
function cpList(){
  const t=norm(CP.q).split(/\s+/).filter(Boolean),box=$("cpList");
  const x=document.querySelector(".cp-x");if(x&&!CP.q)x.remove();
  if(!t.length){box.innerHTML="";return}
  const l=S.products.filter(p=>{const h=norm(p.brand+" "+p.name);return t.every(w=>h.includes(w))}).slice(0,6);
  box.innerHTML=`<div class="cp-drop">${l.map(p=>{const q=(CP.items[p.id]||{}).qty||0;return `<button class="cp-res" onclick="cpAdd(${p.id})"><span class="cp-th">${fotoDe(p)?`<img src="${esc(fotoDe(p))}" alt="">`:""}</span><span class="cp-tx"><small>${esc(p.brand)}${p.oculto?" · oculto":""}</small><b>${esc(p.name)}</b></span><span class="cp-add">${q?`En la compra: ${q}`:"+ Agregar"}</span></button>`}).join("")||`<p class="hint" style="padding:12px">No está en el inventario. Créalo en Inventario › Agregar producto.</p>`}</div>`;
}
function cpAdd(id){const x=CP.items[id]||{qty:0,costo:P(id).compra};x.qty++;CP.items[id]=x;cpOrder();
  CP.q="";$("cpQ").value="";cpList();cpSel();cpSum();$("cpQ").focus();toast(`${P(id).name} agregado`)}
function cpQ(id,d){const x=CP.items[id];if(!x)return;x.qty=Math.max(0,x.qty+d);cpOrder();cpSel();cpSum()}
/* lo que lleva la compra: siempre visible, el último que se agregó va de primero */
function cpSel(){const ids=cpOrder().slice().reverse();
  $("cpSel").innerHTML=ids.length?`<div class="cp-sel"><div class="cp-sel-h"><b>En esta compra</b><span>${ids.length} referencia${ids.length>1?"s":""}</span></div>${ids.map(id=>{const p=P(id),x=CP.items[id];return `<div class="cp-it">
    <span class="cp-th">${fotoDe(p)?`<img src="${esc(fotoDe(p))}" alt="">`:""}</span>
    <div class="cp-mid"><b>${esc(p.brand)} ${esc(p.name)}</b><div class="cp-c"><span>Costo c/u</span><input class="f" inputmode="numeric" value="${x.costo||""}" placeholder="0" aria-label="Costo ${esc(p.name)}" oninput="CP.items[${id}].costo=num(this.value);this.closest('.cp-it').querySelector('.cp-sub').textContent=cop(CP.items[${id}].qty*CP.items[${id}].costo);cpSum()"></div></div>
    <div class="cp-r"><div class="qty"><button onclick="cpQ(${id},-1)" aria-label="Quitar uno">−</button><span>${x.qty}</span><button onclick="cpQ(${id},1)" aria-label="Agregar uno">+</button></div><span class="cp-sub">${cop(x.qty*x.costo)}</span></div></div>`}).join("")}</div>`
  :`<p class="hint cp-empty">Busca arriba y toca un perfume para agregarlo. Aquí verás todo lo que lleva la compra.</p>`}
function cpSum(){const s=Object.values(CP.items).filter(x=>x.qty>0),u=s.reduce((a,x)=>a+x.qty,0),t=s.reduce((a,x)=>a+x.qty*x.costo,0);
  $("cpSum").innerHTML=`<div class="total" style="margin-top:0"><span>${u} uds · ${s.length} referencias</span><b>${cop(t)}</b></div><p class="err" id="err" style="margin-top:4px;min-height:0"></p><button class="primary" onclick="saveCompra()">Guardar compra</button>`}
async function leerFactura(){
  const b=$("aiBtn");b.disabled=true;b.textContent="Leyendo…";$("aiMsg").textContent="Analizando la foto, puede tardar unos segundos.";
  const cat=S.products.map(p=>`${p.id}: ${p.brand} ${p.name} ${p.ml}ml`).join("\n");
  const prompt=`La imagen es la foto de una factura de compra a un proveedor de perfumes en Colombia. Extrae sus datos.
Catálogo de la tienda (id: producto):
${cat}
Proveedores ya conocidos: ${S.providers.join(", ")||"ninguno"}
Responde SOLO con JSON, sin texto adicional, con esta forma:
{"proveedor":"nombre del proveedor (usa el nombre conocido si coincide)","numero":"número de factura o vacío","fecha":"YYYY-MM-DD o vacío","items":[{"id":id del catálogo,"cantidad":número,"costo_unitario":precio unitario en pesos como número entero}],"no_identificados":["descripción de líneas que no correspondan claramente a un producto del catálogo"]}
Asigna una línea a un id solo si es claramente el mismo perfume. Si el precio es total de la línea, divídelo por la cantidad.`;
  try{const r=await AI.json(prompt,{images:[CP.blob],modelTier:"default"});
    if(r.proveedor){const m=S.providers.find(p=>p.toLowerCase()===String(r.proveedor).trim().toLowerCase());CP.proveedor=m||String(r.proveedor).trim();CP.nuevo=!m}
    if(r.numero)CP.ref=String(r.numero);if(/^\d{4}-\d{2}-\d{2}$/.test(r.fecha||""))CP.fecha=r.fecha;
    let n=0;(r.items||[]).forEach(i=>{const p=P(i.id);const q=Math.round(+i.cantidad||0);if(p&&q>0){CP.items[p.id]={qty:q,costo:Math.round(+i.costo_unitario)||p.compra};n++}});
    CP.miss=Array.isArray(r.no_identificados)?r.no_identificados.map(String):[];
    CP.msg=n?`Encontré ${n} referencia${n>1?"s":""}. Revisa cantidades, precios y proveedor antes de guardar.`:"No identifiqué productos del catálogo. Márcalos abajo.";
    drawCompra(true);
  }catch(e){CP.msg=e&&e.code==="not_granted"?"Debes aprobar el uso de IA para leer facturas. Mientras tanto márcalos abajo.":e&&e.code==="rate_limited"?"La IA está ocupada, intenta en un momento o márcalos abajo.":"No pude leer la factura. Marca los perfumes abajo.";cpPhoto()}
}
async function saveCompra(){
  const items=Object.entries(CP.items).filter(([,v])=>v.qty>0).map(([k,v])=>({pid:+k,qty:v.qty,costo:v.costo})),prov=(CP.proveedor||"").trim(),err=m=>$("err").textContent=m;
  if(!prov)return err("Elige o escribe el proveedor.");
  if(!CP.pago)return err("Elige quién pagó la compra.");
  if(!items.length)return err("Marca al menos un perfume con su cantidad.");
  if(items.some(i=>!i.costo))return err("Falta el costo de algún perfume.");
  let photoId=null;if(CP.blob){photoId="c"+Date.now();if(!await fotoPut(photoId,CP.blob)){photoId=null;toast("La foto no se pudo guardar")}}
  S.purchases.unshift({id:Date.now(),fecha:($("cF")&&$("cF").value)||CP.fecha||today(),proveedor:prov,ref:CP.ref.trim(),pago:CP.pago,photoId,items});
  items.forEach(i=>{const p=P(i.pid);p.stock+=i.qty;p.compra=i.costo;p.proveedor=prov});
  if(!S.providers.some(x=>x.toLowerCase()===prov.toLowerCase()))S.providers.push(prov);
  cajaCompras();const u=items.reduce((a,i)=>a+i.qty,0);save();closeSheet();atab="compras";renderAdmin();toast(`Compra guardada · +${u} uds al inventario`);
}
/* facturas */
let fFilter="todas";
/* por cobrar = toda factura sin pagar */
const porCobrar=i=>i.estado==="pendiente";
const payPill=s=>s==="pendiente"?`<span class="pill warn">Sin pagar</span>`:statePill(s);
const invRow=i=>`<button class="row" style="width:100%;text-align:left" onclick="verFactura('${i.id}')"><div class="grow"><b>${i.id} · ${esc(i.cliente)}${i.photoId?" 📷":""}</b><small>${i.fecha} · ${i.tipo==="mayor"?"Por mayor":"Detal"}${i.origen==="web"?" · pedido web":""}${i.editada?" · editada":""}</small>${(()=>{const v=venceInfo(i),ab=abonado(i);return v||(ab&&i.estado==="pendiente")?`<small class="cred-l">${v?`<span class="${v.cls==="bad"?"neg":""}">${v.n<0?v.txt:"Vence "+fcorta(i.vence)}</span>`:""}${ab&&i.estado==="pendiente"?`${v?" · ":""}Abonado ${Math.round(ab/i.total*100)}% · saldo ${cop(saldo(i))}`:""}</small>`:""})()}</div><div style="text-align:right"><b style="font-weight:500">${cop(i.total)}</b><br>${payPill(i.estado)}${i.estado!=="anulada"?" "+envPill(envOf(i)):""}${stockPill(i)}</div></button>`;
/* agrupar facturas por fecha: Hoy, Ayer, Esta semana, Semana pasada y luego por mes */
const MESES=["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];
function grupoFecha(f){const h=hoyL(),d=difDias(h,f);if(d<=0)return "Hoy";if(d===1)return "Ayer";
  const lunes=x=>{const t=new Date(x+"T12:00:00"),w=(t.getDay()+6)%7;t.setDate(t.getDate()-w);return t.toISOString().slice(0,10)};
  const lh=lunes(h),lf=lunes(f);if(lf===lh)return "Esta semana";if(lf===masDias(lh,-7))return "Semana pasada";
  const m=+f.slice(5,7)-1,y=f.slice(0,4);return MESES[m]+(y===h.slice(0,4)?"":" "+y)}
function porFecha(l,row,tot,nom){row=row||invRow;tot=tot||(x=>x.filter(i=>i.estado!=="anulada").reduce((a,i)=>a+i.total,0));nom=nom||["factura","facturas"];const g=[];l.slice().sort((a,b)=>a.fecha<b.fecha?1:a.fecha>b.fecha?-1:String(b.id).localeCompare(String(a.id))).forEach(i=>{const k=grupoFecha(i.fecha);let x=g[g.length-1];if(!x||x.k!==k)g.push(x={k,l:[]});x.l.push(i)});
  return g.map(x=>`<div class="fg-h"><b>${x.k}</b><span>${x.l.length} ${nom[x.l.length>1?1:0]} · ${cop(tot(x.l))}</span></div>${x.l.map(row).join("")}`).join("")}
let eFilter="todos";
let FQ="";
function aFact(){
  const cnt=k=>S.invoices.filter(i=>i.estado!=="anulada"&&envOf(i)===k).length,pc=S.invoices.filter(porCobrar);
  $("ab").innerHTML=`<div class="search cq-box"><span aria-hidden="true">🔍</span><input id="fq" type="search" placeholder="Buscar factura, cliente, celular o perfume" value="${esc(FQ)}" oninput="FQ=this.value;factList()" autocomplete="off" aria-label="Buscar factura"></div>
  <div class="toolbar"><button class="btn-line" onclick="formFactura()">Nueva factura</button><button class="btn-line" onclick="verRegistro()">Registro de cambios</button></div>
  <div class="chips" style="margin-top:12px">${[["todas","Todas"],["cobrar",`Por cobrar (${pc.length})`],["pagada","Pagadas"],["anulada","Anuladas"]].map(([k,t])=>`<button class="chip" aria-pressed="${fFilter===k}" onclick="fFilter='${k}';aFact()">${t}</button>`).join("")}</div>
  <p class="hint" style="margin:10px 0 4px">Envío</p><div class="chips">${[["todos","Todos",""],...envAll].map(([k,t])=>`<button class="chip" aria-pressed="${eFilter===k}" onclick="eFilter='${k}';aFact()">${t}${k==="pendiente"?` (${cnt(k)})`:""}</button>`).join("")}</div>
  <div id="fvl"></div>`;
  factList();
}
function factList(){const el=$("fvl");if(!el)return;
  const q=norm(FQ).trim().split(/\s+/).filter(Boolean);
  if(q.length){const r=S.invoices.filter(i=>{const n=String(i.id).replace(/\D/g,"").replace(/^0+/,""),t=norm(i.id+" "+n+" "+(i.cliente||"")+" "+(i.tel||"")+" "+(i.items||[]).map(x=>x.name||(P(x.pid)?P(x.pid).brand+" "+P(x.pid).name:"")).join(" "));return q.every(w=>t.includes(w))}).sort((a,b)=>String(b.id).localeCompare(String(a.id)));
    el.innerHTML=r.length?`<p class="hint" style="margin:10px 0 2px">${r.length} resultado${r.length===1?"":"s"} en todas las facturas</p>`+r.map(invRow).join(""):`<p class="empty">No hay facturas que coincidan con "${esc(FQ)}".</p>`;return}
  let l=S.invoices.filter(i=>(fFilter==="todas"||(fFilter==="cobrar"?porCobrar(i):i.estado===fFilter))&&(eFilter==="todos"||(i.estado!=="anulada"&&envOf(i)===eFilter)));
  if(fFilter==="cobrar")l=l.sort((a,b)=>(a.vence||"9999")<(b.vence||"9999")?-1:(a.vence||"9999")>(b.vence||"9999")?1:String(a.id).localeCompare(String(b.id)));
  const pc=S.invoices.filter(porCobrar);
  el.innerHTML=`${fFilter==="cobrar"?`<div class="pc-sum"><span>${pc.length} factura${pc.length===1?"":"s"} sin pagar</span><b>${cop(pc.reduce((a,i)=>a+saldo(i),0))}</b></div>`:""}
  ${l.length?(fFilter==="cobrar"?l.map(invRow).join(""):porFecha(l)):`<p class="empty">No hay facturas en esta vista. Los pedidos de la tienda llegan aquí como pendientes.</p>`}`}
let lines=[],FV={blob:null,url:null};
/* ===== Buscador de productos para facturas ===== */
const norm=t=>String(t||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
const PSCB={},PSN=5;
function psInner(key,ph){return `<div class="search ps-in"><span aria-hidden="true">🔍</span><input id="ps_${key}" placeholder="${ph}" autocomplete="off" aria-label="${ph}" oninput="psList('${key}')" onfocus="psList('${key}')" onkeydown="psKey(event,'${key}')" onblur="setTimeout(()=>psClose('${key}'),180)"></div><div class="ps-dd" id="psd_${key}" hidden></div>`}
function psBox(key,ph,cb,tipo){PSCB[key]={cb,tipo:tipo||"detal",ph,sel:0};return `<div class="ps">${psInner(key,ph)}</div>`}
function pickBtn(pid,key,cb,tipo){const p=P(pid);PSCB[key]={cb,tipo:tipo||"detal",ph:"Cambiar por…",sel:0};
  return `<div class="ps"><button type="button" class="f pick-btn" aria-label="Cambiar producto" onclick="psSwap(this,'${key}')">${p?`<span class="pb-th">${visual(p,20)}</span><span class="pb-nm">${esc(p.brand+" "+p.name)}</span><small>${p.ml} ml</small>`:`<span>Elegir producto</span>`}</button></div>`}
function psSwap(btn,key){const w=btn.parentNode;w.innerHTML=psInner(key,PSCB[key].ph);const i=$("ps_"+key);i.focus();i.addEventListener("blur",()=>setTimeout(()=>{if(PSCB[key]&&!PSCB[key].done&&document.activeElement!==i){if(EF&&$("eC"))drawEdit(1);else if($("vC"))drawFactura(fv())}},200),{once:true})}
function psRes(key){const raw=norm(($("ps_"+key)||{}).value).trim(),q=raw.split(/\s+/).filter(Boolean);if(!q.length)return S.products.slice().sort((a,b)=>(b.stock>0)-(a.stock>0));
  const rank=p=>{const n=norm(p.name),b=norm(p.brand);return n.startsWith(raw)?0:n.split(/\s+/).some(w=>w.startsWith(q[0]))?1:b.startsWith(q[0])?2:3};
  return S.products.map((p,i)=>({p,i,h:norm(p.brand+" "+p.name+" "+(p.cat||"")+" "+(p.g||""))})).filter(o=>q.every(w=>o.h.includes(w)))
    .map(o=>({...o,r:rank(o.p)})).sort((a,b)=>a.r-b.r||(b.p.stock>0)-(a.p.stock>0)||a.i-b.i).map(o=>o.p)}
const psLim=()=>1e9;
function psList(key){const d=$("psd_"+key),c=PSCB[key];if(!d||!c)return;const l=psRes(key),q=$("ps_"+key).value.trim(),n=psLim(key);
  c.sel=Math.min(c.sel,Math.max(0,Math.min(l.length,n)-1));d.hidden=false;d.classList.add("all");if(!d._wg){d._wg=1;d.addEventListener("wheel",e=>{const up=e.deltaY<0,top=d.scrollTop<=0,bot=d.scrollTop+d.clientHeight>=d.scrollHeight-1;if((up&&top)||(!up&&bot))e.preventDefault()},{passive:false})}
  d.innerHTML=l.length?l.slice(0,n).map((p,k)=>`<button type="button" class="${k===c.sel?"on ":""}${p.stock<=0&&!esServ(p)?"out":""}" onmousedown="event.preventDefault()" onclick="psPick('${key}',${p.id})"><span class="pb-th">${visual(p,20)}</span><span class="ps-tx"><b>${esc(p.name)}</b><small>${esServ(p)?"Servicio":`${esc(p.brand)} · ${p.ml} ml${p.stock<=0?" · Agotado":""}`}</small></span><span class="ps-pr">${cop(c.tipo==="mayor"?p.mayor:price(p))}</span></button>`).join(""):`<p class="ps-more">Sin resultados para "${esc(q)}"</p>`}
function psKey(e,key){const c=PSCB[key],l=psRes(key).slice(0,psLim(key));
  if(e.key==="ArrowDown"){e.preventDefault();c.sel=Math.min(l.length-1,c.sel+1);psList(key);psSee(key)}
  else if(e.key==="ArrowUp"){e.preventDefault();c.sel=Math.max(0,c.sel-1);psList(key);psSee(key)}
  else if(e.key==="Enter"){e.preventDefault();if(l[c.sel])psPick(key,l[c.sel].id)}
  else if(e.key==="Escape"){$("ps_"+key).value="";psClose(key);$("ps_"+key).blur()}
  else c.sel=0}
function psSee(key){const b=document.querySelector(`#psd_${key} button.on`);if(b)b.scrollIntoView({block:"nearest"})}
function psClose(key){const d=$("psd_"+key);if(d)d.hidden=true}
function psPick(key,id){const c=PSCB[key];c.done=true;c.cb(id)}
const psFocus=k=>setTimeout(()=>{const i=$("ps_"+k);if(i)i.focus()},40);
const fPr=(l,tipo)=>l.op&&l.price>0?l.price:listPrice(l.pid,tipo);
/* promo de la tienda (ej. Black Friday): en la factura sale el precio normal tachado */
function precioAntes(l,tipo){const p=P(l.pid);return !l.op&&tipo!=="mayor"&&p&&p.promo>0&&p.publico>price(p)?p.publico:0}
/* descuento por perfume en $ (c/u) o en % del precio */
function ddSet(l,val,base){const n=num(val||0);if(l.dt==="pct"){l.dv=Math.min(n,100);l.dd=Math.round(base*l.dv/100)}else{delete l.dv;l.dd=Math.min(n,base)}}
function formFactura(){leadConv=null;RSTOP=null;lines=[];FV={blob:null,url:null};drawFactura()}
function drawFactura(keep){
  const v=keep||{c:"",t:"",tipo:"detal",m:"Efectivo",e:"pendiente",n:"",nv:false};
  const pr=l=>fPr(l,v.tipo);lines.forEach(l=>{if(l.dt==="pct")ddSet(l,l.dv,pr(l))});
  const sub=lines.reduce((a,l)=>a+(pr(l)-(l.dd||0))*l.qty,0),dsc=descMonto(sub,{t:v.dt||"pct",v:num(v.dv||0)}),tot=sub-dsc;
  openSheet(`<h3 class="t">Nueva factura</h3>
  <div class="two"><div><label for="vC">Cliente</label><input class="f" id="vC" value="${esc(v.c)}"></div><div><label for="vT">Celular</label><input class="f" id="vT" inputmode="tel" value="${esc(v.t)}"></div></div>
  <label for="vDir">Dirección (opcional)</label><input class="f" id="vDir" placeholder="Ej: Cra 50 #38-20, apto 301, Niquía, Bello" value="${esc(v.dir||"")}">
  <div class="two"><div><label for="vTi">Tipo de venta</label><select class="f" id="vTi" onchange="drawFactura(fv())"><option value="detal" ${v.tipo==="detal"?"selected":""}>Detal</option><option value="mayor" ${v.tipo==="mayor"?"selected":""}>Por mayor</option></select></div>
  <div><label for="vE">Estado</label><select class="f" id="vE" onchange="drawFactura(fv())"><option value="pendiente" ${v.e!=="pagada"?"selected":""}>Pendiente</option><option value="pagada" ${v.e==="pagada"?"selected":""}>Pagada</option></select></div></div>
  <label>Productos</label>${lines.map((l,i)=>{const lp=listPrice(l.pid,v.tipo),esp=l.op&&l.price>0&&l.price!==lp;return `<div class="li-wrap${l.op?" op":""}"><div class="line-item">${pickBtn(l.pid,"fl"+i,id=>{const v=fv();lines[i].pid=id;lines[i].op=0;delete lines[i].price;drawFactura(v)},v.tipo)}<input class="f" inputmode="numeric" value="${l.qty}" aria-label="Cantidad" onchange="lines[${i}].qty=Math.max(1,num(this.value));drawFactura(fv())"><button class="x" aria-label="Quitar" onclick="lines.splice(${i},1);drawFactura(fv())">×</button></div>
   <div class="li-px">${l.op?`<span class="li-ed"><input class="f li-in" id="fp${i}" inputmode="numeric" aria-label="Precio unitario" value="${l.price||lp}" onchange="lines[${i}].price=num(this.value);drawFactura(fv())"><small>c/u</small>${esp?`<span class="li-tag">Especial</span>`:""}</span><button class="li-lk" onclick="lines[${i}].op=0;delete lines[${i}].price;drawFactura(fv())">Usar precio normal</button>`:`<span>${precioAntes(l,v.tipo)?`<s style="opacity:.6">${cop(precioAntes(l,v.tipo))}</s> `:""}${cop(lp)} c/u${precioAntes(l,v.tipo)?` <b class="g">−${P(l.pid).promo}%</b>`:""} ${libresTxt(l.pid)}</span><button class="li-lk" onclick="lines[${i}].op=1;lines[${i}].price=${lp};drawFactura(fv());setTimeout(()=>{const e=$('fp${i}');if(e){e.focus();e.select()}},60)">Precio diferente</button>`}</div>
   <div class="li-px li-dd"><span>Descuento a este perfume${l.dt==="pct"&&l.dd?` <b class="g">−${cop(l.dd)}</b>`:""}</span><span class="li-ed"><select class="f li-dt" aria-label="Tipo de descuento" onchange="lines[${i}].dt=this.value;lines[${i}].dv=0;lines[${i}].dd=0;drawFactura(fv())"><option value="val" ${l.dt!=="pct"?"selected":""}>$</option><option value="pct" ${l.dt==="pct"?"selected":""}>%</option></select><input class="f li-in" inputmode="numeric" aria-label="Descuento" placeholder="${l.dt==="pct"?"0%":"$0"}" value="${(l.dt==="pct"?l.dv:l.dd)||""}" onchange="ddSet(lines[${i}],this.value,fPr(lines[${i}],'${v.tipo}'));drawFactura(fv())"><small>${l.dt==="pct"?"%":"c/u"}</small></span></div></div>`}).join("")}
  ${lines.some(l=>l.op)?`<p class="hint li-note">🔒 Solo lo ves tú. El cliente ve únicamente el precio final, sin descuentos ni recargos.</p>`:""}
  ${psBox("fadd",lines.length?"Agregar otro producto…":"Buscar y agregar producto…",id=>{const v=fv();const e=lines.find(l=>l.pid===id);if(e)e.qty++;else lines.push({pid:id,qty:1});drawFactura(v);psFocus("fadd")},v.tipo)}
  ${v.e==="pagada"?`<div class="paid-box"><label for="vM">Método de pago</label><select class="f" id="vM">${["Efectivo","Transferencia","Nequi","Daviplata","Tarjeta"].map(o=>`<option ${o===v.m?"selected":""}>${o}</option>`).join("")}</select>
  <label>Foto del comprobante (opcional)</label>
  ${FV.url?`<img class="shot" src="${FV.url}" alt="Comprobante"><label class="btn-line fileb" style="margin-top:8px">Cambiar foto<input type="file" accept="image/*" onchange="pickFV(this)"></label>`:`<label class="upload"><input type="file" accept="image/*" onchange="pickFV(this)">📷 Subir foto (transferencia, recibo…)</label>`}</div>`:""}
  ${v.e!=="pagada"?`<label for="vV">Fecha de pago (si es a crédito, opcional)</label>${campoFecha("vV",v.vence||"")}`:""}
  <label for="vN">Notas adicionales (opcional)</label><textarea class="f nota-in" id="vN" rows="3" placeholder="Ej: entregar el viernes, abona la mitad el 15, va para regalo…">${esc(v.n||"")}</textarea>
  <label class="chk"><input type="checkbox" id="vNv" ${v.nv?"checked":""}> Mostrar la nota en la factura del cliente</label>
  <label for="vDv">Descuento a toda la factura (opcional)</label><div class="desc-row"><select class="f" id="vDt" onchange="drawFactura(fv())"><option value="pct" ${(v.dt||"pct")==="pct"?"selected":""}>%</option><option value="val" ${v.dt==="val"?"selected":""}>$</option></select><input class="f" id="vDv" inputmode="numeric" placeholder="${(v.dt||"pct")==="pct"?"Ej: 10":"Ej: 20.000"}" value="${v.dv?esc(String(v.dv)):""}" onchange="drawFactura(fv())"></div>
  ${dsc>0?`<div class="sub-row"><span>Subtotal</span><span>${cop(sub)}</span></div><div class="sub-row desc"><span>Descuento${(v.dt||"pct")==="pct"?` (${num(v.dv)}%)`:""}</span><span>− ${cop(dsc)}</span></div>`:""}
  <div class="total"><span>Total</span><b>${dsc>0?`<s style="color:var(--muted);font-weight:400;font-size:.8em;margin-right:8px">${cop(sub)}</s>`:""}${cop(tot)}</b></div><p class="err" id="err"></p>
  <div class="two"><button class="btn-line" style="margin:0" onclick="previewFactura()">👁 Previsualizar</button><button class="primary" style="margin:0" onclick="saveFactura()">Crear factura</button></div>`,!!keep);
}
const fv=()=>({c:$("vC").value,t:$("vT").value,dir:$("vDir")?$("vDir").value:"",tipo:$("vTi").value,m:$("vM")?(FVM=$("vM").value):FVM,e:$("vE").value,n:$("vN")?$("vN").value:"",nv:$("vNv")?$("vNv").checked:false,vence:$("vV")?$("vV").value:"",dt:$("vDt")?$("vDt").value:"pct",dv:$("vDv")?$("vDv").value.trim():""});let FVM="Efectivo";
let PVF=null;
function previewFactura(){const v=fv();if(!lines.length)return $("err").textContent="Agrega al menos un producto.";PVF=v;
  const i=aplicarDesc({id:"Vista previa",fecha:today(),cliente:v.c.trim()||"Cliente",tel:v.t,dir:(v.dir||"").trim(),tipo:v.tipo,metodo:v.e==="pagada"?v.m:"Por definir",estado:v.e,vence:v.e!=="pagada"&&v.vence?v.vence:undefined,notas:(v.n||"").trim(),notaCliente:v.nv,
    desc:num(v.dv)>0?{t:v.dt,v:num(v.dv)}:null,items:lines.map(l=>{const p=P(l.pid),b=fPr(l,v.tipo),dd=l.dd||0,po=precioAntes(l,v.tipo);return{pid:l.pid,name:p.brand+" "+p.name,qty:l.qty,price:b-dd,...(po||dd?{antes:po||b}:{})}})});
  openSheet(`<h3 class="t">Vista previa</h3><p class="hint">Así la verá el cliente. Todavía no se ha creado.</p>${paper(i)}
  <div class="two" style="margin-top:12px"><button class="btn-line" style="margin:0" onclick="drawFactura(PVF)">← Volver a editar</button><button class="primary" style="margin:0" onclick="saveFactura(PVF)">Crear factura</button></div>`)}
async function pickFV(inp){const f=inp.files&&inp.files[0];if(!f)return;try{FV.blob=await compress(f);FV.url=URL.createObjectURL(FV.blob);drawFactura(fv())}catch(e){toast("No se pudo leer esa imagen")}}
let FVK=null;
async function saveFactura(vv){
  const v=vv||fv(),E=m=>{if(!$("err")){drawFactura(v)}$("err").textContent=m};if(!v.c.trim())return E("Escribe el nombre del cliente.");
  if(!lines.length)return E("Agrega al menos un producto.");
  if(lines.some(l=>l.op&&!(l.price>0)))return E("Escribe el precio diferente o vuelve al precio normal.");
  if(lines.some(l=>(l.dd||0)>=fPr(l,v.tipo)))return E("El descuento de un perfume no puede ser igual o mayor a su precio.");
  if(num(v.dv)>0&&v.dt==="pct"&&num(v.dv)>=100)return E("El descuento en % debe ser menor a 100.");
  const need={};lines.forEach(l=>need[l.pid]=(need[l.pid]||0)+l.qty);
  for(const k in need){if(!esServ(P(k))&&P(k).stock<need[k])return E(`No hay stock suficiente de ${P(k).name} (quedan ${P(k).stock}).`)}
  let nid;try{nid=await nuevoIdFactura()}catch(e){return E("No se pudo crear el número de factura: "+sbErr(e))}
  const inv=makeInvoice({id:nid,cliente:v.c.trim(),tel:v.t,tipo:v.tipo,metodo:v.e==="pagada"?v.m:"Por definir",estado:v.e,desc:num(v.dv)>0?{t:v.dt,v:num(v.dv)}:null,items:lines.map(l=>{const lp=listPrice(l.pid,v.tipo),pr=fPr(l,v.tipo),dd=l.dd||0,po=precioAntes(l,v.tipo);return{pid:l.pid,qty:l.qty,price:pr-dd,antes:po||(dd?pr:0),lista:lp,especial:pr!==lp}})});
  if(v.vence&&v.e!=="pagada"){inv.vence=v.vence;save()}
  if((v.dir||"").trim()){inv.dir=v.dir.trim();save()}
  if(inv.estado==="pagada"){cajaMov("in",inv.total,`Factura ${inv.id} · ${inv.cliente} (pagada)`,{fv:inv.id,pago:1});save()}
  const nota=(v.n||"").trim();if(nota){inv.notas=nota;if(v.nv)inv.notaCliente=true;save()}
  if(FV.blob&&v.e==="pagada"){const id="v"+Date.now();if(await fotoPut(id,FV.blob)){inv.photoId=id;save()}}
  if(leadConv){S.leads=(S.leads||[]).filter(l=>l.id!==leadConv);leadConv=null;save()}
  if(RSTOP){const rr=(S.rutas||[]).find(x=>x.id===RSTOP.r);if(rr&&rr.paradas[RSTOP.i])rr.paradas[RSTOP.i].fv=inv.id;RSTOP=null;save()}
  inv.reserva=1;save();const rs=cuReservas().fv[inv.id]||{},nF=Object.values(rs).reduce((a,x)=>a+x.falta,0);
  atab="facturas";renderAdmin();toast("Factura "+inv.id+" creada"+(nF?" · falta comprar "+nF:" · todo en stock"));verFactura(inv.id);
}
const fdate=d=>new Date(d+"T12:00:00").toLocaleDateString("es-CO",{day:"2-digit",month:"long",year:"numeric"});
const stName=s=>s==="pagada"?"PAGADA":s==="pendiente"?"PENDIENTE DE PAGO":"ANULADA";
function paper(i){const C=S.company;
  const info=[C.nit&&"NIT/CC "+C.nit,C.telefono&&"Tel/WhatsApp "+C.telefono,C.email,[C.direccion,C.ciudad].filter(Boolean).join(", "),C.instagram&&"IG "+C.instagram].filter(Boolean);
  return `<div class="paper"><div class="pp-head"><div class="pp-logo"><span class="mono"><span class="u">U</span><span class="p">P</span></span><div><b>${esc((C.nombre||"Upperfumes").toUpperCase())}</b><small>fragancias que te elevan</small></div></div><div class="pp-no"><small>FACTURA DE VENTA</small><b>${i.id}</b></div></div>
  <div class="pp-body"><div class="pp-cols"><div><h5>EMITIDA POR</h5><b>${esc(C.nombre||"Upperfumes")}</b><br>${info.map(esc).join("<br>")}</div>
  <div><h5>CLIENTE</h5><b>${esc(i.cliente)}</b>${i.tel?"<br>"+esc(i.tel):""}${i.dir?"<br>"+esc(i.dir):""}<br>${fdate(i.fecha)}${[i.vence&&i.estado==="pendiente"&&"Fecha de pago: "+fdate(i.vence),i.tipo==="mayor"&&"Venta por mayor",i.metodo&&i.metodo!=="Por definir"&&"Pago: "+esc(i.metodo)].filter(Boolean).map(x=>"<br>"+x).join("")}</div></div>
  <table class="pp-t"><thead><tr><th>Producto</th><th class="r">Cant.</th><th class="r">Precio</th><th class="r">Subtotal</th></tr></thead><tbody>
  ${(()=>{return i.items.map((x,li)=>`<tr><td>${esc(x.name)}</td><td class="r">${x.qty}</td><td class="r">${x.antes>x.price?`<s class="pp-antes">${cop(x.antes)}</s><br>`:""}${cop(x.price)}</td><td class="r">${cop(x.qty*x.price)}</td></tr>`).join("")})()}</tbody></table>
  ${i.descuento>0?`<div class="pp-ab-s"><span>Subtotal</span><span>${cop(i.subtotal)}</span></div><div class="pp-ab-s pp-desc"><span>Descuento${i.desc&&i.desc.t==="pct"?` (${i.desc.v}%)`:""}</span><span>− ${cop(i.descuento)}</span></div>`:""}
  <div class="pp-total"><span>TOTAL</span><span>${i.descuento>0?`<s class="pp-antes">${cop(i.subtotal)}</s>`:""}${cop(i.total)}</span></div>
  ${(i.abonos||[]).length?`<div class="pp-ab"><h5>ABONOS</h5><table class="pp-t"><tbody>${(()=>{const L=fvLineas(i);return i.abonos.map((a,k)=>`<tr><td>${fdate(a.dia)}</td><td>${esc(a.metodo)}${(L.pz[k]||[]).length?`<small class="pp-li">${(L.pz[k]).map(([li])=>esc(i.items[li].name)).join(" + ")}</small>`:""}</td><td class="r">${cop(a.monto)}</td></tr>`).join("")})()}</tbody></table>
  <div class="pp-ab-s"><span>Total abonado</span><span>${cop(abonado(i))}</span></div><div class="pp-ab-s fuerte"><span>SALDO PENDIENTE</span><span>${cop(saldo(i))}</span></div></div>`:""}
  ${i.notas&&i.notaCliente?`<div class="pp-notas"><h5>NOTAS</h5>${esc(i.notas).replace(/\n/g,"<br>")}</div>`:""}
  <div style="text-align:right"><span class="pp-stamp">${stName(i.estado)}</span></div>
  <div class="pp-foot">${esc(C.pie||"")}<br>Documento interno de venta. No reemplaza la factura electrónica DIAN.</div></div></div>`}
const notaBox=i=>`<div class="nota-box" id="notaBox"><div class="nb-h"><b>Notas</b><span>${i.notas?(i.notaCliente?"salen en la factura del cliente":"solo las ves tú"):""}</span><button class="li-lk" onclick="editarNota('${i.id}')">${i.notas?"Editar":"Agregar nota"}</button></div>${i.notas?`<p>${esc(i.notas).replace(/\n/g,"<br>")}</p>`:""}</div>`;
function editarNota(id){const i=S.invoices.find(x=>x.id===id);$("notaBox").innerHTML=`<label for="nE" style="margin-top:0">Notas</label><textarea class="f nota-in" id="nE" rows="3" placeholder="Algo a tener en cuenta en esta venta…">${esc(i.notas||"")}</textarea>
  <label class="chk"><input type="checkbox" id="nEv" ${i.notaCliente?"checked":""}> Mostrar la nota en la factura del cliente</label>
  <div class="two"><button class="btn-gold" style="margin:0" onclick="guardarNota('${id}')">Guardar nota</button><button class="btn-line" onclick="verFactura('${id}',1)">Cancelar</button></div>`;setTimeout(()=>{const t=$("nE");t.focus();t.selectionStart=t.value.length},40)}
function guardarNota(id){const i=S.invoices.find(x=>x.id===id),n=$("nE").value.trim(),vis=$("nEv").checked&&!!n;
  if(n===(i.notas||"")&&vis===!!i.notaCliente)return verFactura(id,1);
  addLog(i,[!n?"Nota eliminada":!i.notas?"Nota agregada":n!==i.notas?"Nota editada":vis?"Nota visible en la factura del cliente":"Nota oculta para el cliente"]);
  if(n)i.notas=n;else delete i.notas;if(vis)i.notaCliente=true;else delete i.notaCliente;
  save();if(atab==="facturas")renderAdmin();verFactura(id,1);toast("Nota guardada")}
const espNote=i=>{const e=(i.items||[]).filter(x=>x.especial&&x.lista);return e.length?`<div class="esp-note"><p class="en-h"><b>🔒 Precio especial</b> · solo lo ves tú, no sale en la factura del cliente</p>${e.map(x=>`<div>${esc(x.name)}: ${cop(x.price)} <small>(normal ${cop(x.lista)})</small></div>`).join("")}</div>`:""};
const PMS={};
/* campo de fecha: se puede escribir o elegir en el calendario; al tocarlo arranca en hoy */
function campoFecha(id,val,sinAtajos){return `<div class="fecha-f"><input class="f" type="date" id="${id}" value="${esc(val)}" onclick="abrirFecha(this)"><button type="button" class="fecha-ic" aria-label="Abrir calendario" onclick="abrirFecha($('${id}'))"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg></button></div>
  ${sinAtajos?"":`<div class="fecha-q">${[["Hoy",0],["8 días",8],["15 días",15],["30 días",30]].map(([t,n])=>`<button type="button" class="chip" onclick="const e=$('${id}');e.value=masDias(hoyL(),${n});e.dispatchEvent(new Event('change'))">${t}</button>`).join("")}</div>`}`}
function abrirFecha(el){if(!el.value)el.value=hoyL();try{el.showPicker()}catch(e){el.focus()}}
function credBox(i){if(i.estado==="anulada"||(i.estado==="pagada"&&!(i.abonos||[]).length))return "";const v=venceInfo(i),pend=i.estado==="pendiente";
  return `<div class="cred-box" id="credBox">
  ${pend?`<div class="cb-h"><b>Fecha de pago</b>${i.vence?`<span>${fdate(i.vence)}</span>${v?`<span class="pill ${v.cls}">${v.txt}</span>`:""}`:`<span class="muted">Sin fecha</span>`}<button class="li-lk" onclick="editarVence('${i.id}')">${i.vence?"Cambiar":"Poner fecha"}</button></div>
  ${i.vence?`<a class="btn-line cal-b" target="_blank" rel="noopener" href="${calUrl(i)}" onclick="${correosRec().length?"":"toast('Agrega los correos para recordatorios en Empresa')"}">📅 Agregar al calendario (aviso el día antes)</a>`:""}`:""}
  <div class="cb-ab"><b>Abonos</b>${(i.abonos||[]).length?(()=>{const L=fvLineas(i);return i.abonos.map((a,k)=>`<div class="ab-r"><span>${fcorta(a.dia)}</span><span>${esc(a.metodo)}</span><b>${cop(a.monto)}</b><button class="x" aria-label="Eliminar abono" onclick="borrarAbono('${i.id}',${a.id})">×</button><small class="ab-d">${abDest(i,k,L)} <button class="li-lk" onclick="formDestino('${i.id}',${a.id})">Cambiar</button></small></div>`).join("")})():`<p class="hint" style="margin:4px 0 0">Aún no hay abonos.</p>`}</div>
  <div class="cb-t"><div><span>Total</span><b>${cop(i.total)}</b></div><div><span>Abonado</span><b>${cop(abonado(i))}</b></div><div><span>Saldo</span><b class="g">${cop(saldo(i))}</b></div></div>
  ${pend?`<div id="abForm"><button class="primary" style="margin-top:10px" onclick="formAbono('${i.id}')">Registrar abono</button></div>`:""}</div>`}
function formAbono(id){const i=S.invoices.find(x=>x.id===id);$("abForm").innerHTML=`<div class="two" style="margin-top:10px"><div><label for="abM" style="margin-top:0">Monto</label><input class="f" id="abM" inputmode="numeric" value="${saldo(i)}"></div>
  <div><label for="abP" style="margin-top:0">Método</label><select class="f" id="abP">${["Efectivo","Transferencia","Nequi","Daviplata","Tarjeta"].map(o=>`<option>${o}</option>`).join("")}</select></div></div>
  ${i.items.length>1?`<label for="abD">¿A qué va?</label>${abOpts(i,null)}`:""}
  <p class="err" id="abE"></p><div class="two"><button class="btn-gold" style="margin:0" onclick="guardarAbono('${id}')">Guardar abono</button><button class="btn-line" onclick="verFactura('${id}',1)">Cancelar</button></div>`;
  setTimeout(()=>{const e=$("abM");e.focus();e.select()},40)}
function guardarAbono(id){const i=S.invoices.find(x=>x.id===id),m=num($("abM").value),met=$("abP").value;
  if(m<=0)return $("abE").textContent="Escribe el monto del abono.";
  if(m>saldo(i))return $("abE").textContent=`El abono es mayor que el saldo (${cop(saldo(i))}).`;
  i.abonos=i.abonos||[];const ab={id:Date.now(),fecha:ahora(),dia:hoyL(),monto:m,metodo:met,usuario:quien()};if($("abD")&&$("abD").value)ab.pid=+$("abD").value;i.abonos.push(ab);cajaMov("in",m,`Abono ${i.id} · ${i.cliente} (${met})`,{fv:i.id,ab:ab.id});
  const ch=[`Abono de ${cop(m)} (${met})${ab.pid?" a "+cuNom(ab.pid):""} · saldo ${cop(saldo(i))}`];
  if(saldo(i)<=0&&i.estado==="pendiente"){i.estado="pagada";i.metodo=met;i.pagoAbonos=true;ch.push("Pagada con abonos")}
  addLog(i,ch);save();if(atab==="facturas"||atab==="resumen")renderAdmin();verFactura(id,1);toast(i.estado==="pagada"?"Abono registrado · factura pagada":"Abono registrado")}
function borrarAbono(id,aid){const i=S.invoices.find(x=>x.id===id),a=(i.abonos||[]).find(x=>x.id===aid);if(!a)return;
  i.abonos=i.abonos.filter(x=>x.id!==aid);S.caja=(S.caja||[]).filter(x=>!(x.ref&&x.ref.ab===aid));const ch=[`Abono eliminado: ${cop(a.monto)} (${a.metodo}) del ${fdate(a.dia)}`];
  if(i.estado==="pagada"&&i.pagoAbonos&&saldo(i)>0){i.estado="pendiente";delete i.pagoAbonos;ch.push("Vuelve a pendiente")}
  addLog(i,ch);save();if(atab==="facturas"||atab==="resumen")renderAdmin();verFactura(id,1);toast("Abono eliminado")}
function editarVence(id){const i=S.invoices.find(x=>x.id===id);$("credBox").querySelector(".cb-h").outerHTML=`<div class="cb-h"><b>Fecha de pago</b><div style="flex:1 1 100%">${campoFecha("vcE",i.vence||hoyL())}</div><button class="li-lk" onclick="guardarVence('${id}')">Guardar</button>${i.vence?`<button class="li-lk" onclick="guardarVence('${id}',1)">Quitar</button>`:""}</div>`}
function guardarVence(id,quitar){const i=S.invoices.find(x=>x.id===id),v=quitar?"":$("vcE").value;if(!quitar&&!v)return toast("Elige una fecha");
  if(v===(i.vence||""))return verFactura(id,1);addLog(i,[v?(i.vence?`Fecha de pago: ${fdate(i.vence)} → ${fdate(v)}`:`Fecha de pago: ${fdate(v)}`):"Fecha de pago quitada"]);
  if(v)i.vence=v;else delete i.vence;save();if(atab==="facturas"||atab==="resumen")renderAdmin();verFactura(id,1);toast("Fecha guardada")}
function verFactura(id,keep){
  const i=S.invoices.find(x=>x.id===id);
  openSheet(`${espNote(i)}${paper(i)}${notaBox(i)}${credBox(i)}
  <div class="two" style="margin-top:12px"><button class="btn-gold" style="margin:0" onclick="imgFactura('${i.id}')">Descargar imagen</button><button class="btn-line" onclick="sendInv('${i.id}')">Enviar por WhatsApp</button></div>
  ${i.photoId?`<button class="ghost" onclick="verFoto('${i.photoId}')">Ver foto adjunta</button>`:i.estado==="pagada"?`<label class="ghost fileb">📷 Adjuntar foto del comprobante<input type="file" accept="image/*" onchange="attachFV('${i.id}',this)"></label>`:""}
  ${i.estado==="pendiente"?`<label for="pm">Método de pago</label><select class="f" id="pm" onchange="PMS['${i.id}']=this.value;$('pmMore').hidden=!this.value"><option value="" ${PMS[i.id]?"":"selected"} disabled>Selecciona el método de pago</option>${["Efectivo","Transferencia","Nequi","Daviplata","Tarjeta"].map(o=>`<option ${o===PMS[i.id]?"selected":""}>${o}</option>`).join("")}</select><div id="pmMore" ${PMS[i.id]?"":"hidden"}>${i.photoId?"":`<label class="ghost fileb">📷 Foto del comprobante (opcional)<input type="file" accept="image/*" onchange="attachFV('${i.id}',this)"></label>`}<button class="primary" onclick="setEstado('${i.id}','pagada')">Marcar como pagada</button></div>`:""}
  ${i.estado!=="anulada"?trackHTML(i):""}
  <div class="two" style="margin-top:10px">${i.estado!=="anulada"?`<button class="btn-line" style="margin:0" onclick="formEditFactura('${i.id}')">✏️ Editar factura</button>`:"<span></span>"}<button class="btn-line" style="margin:0;color:var(--bad);border-color:var(--bad)" onclick="borrarFactura('${i.id}')">🗑 Eliminar factura</button></div>
  ${i.estado!=="anulada"?`<button class="ghost" style="color:var(--bad)" onclick="if(confirm('¿Anular ${i.id}? El stock vuelve al inventario.'))setEstado('${i.id}','anulada')">Anular factura</button>`:""}
  ${histHTML(i)}`,!!keep);
  /* La imagen para compartir se prepara solo en celular y cuando el celular está libre; en PC se genera al tocar el botón. Así la ventana no se traba al abrir o cerrar. */
  delete PRE[id];delete READY[id];if(matchMedia("(pointer:coarse)").matches)setTimeout(()=>{if(!$("sheet").classList.contains("open"))return;if($("sheet").classList.contains("open")&&!PRE[id])prepShare(id)},400);
}
async function attachFV(id,inp){const f=inp.files&&inp.files[0];if(!f)return;try{const b=await compress(f),pid="v"+Date.now();if(!await fotoPut(pid,b))return toast("No se pudo guardar la foto");S.invoices.find(x=>x.id===id).photoId=pid;save();verFactura(id);if(atab==="facturas")aFact();toast("Foto adjuntada")}catch(e){toast("No se pudo leer esa imagen")}}
function setEstado(id,e){const i=S.invoices.find(x=>x.id===id);
  if(e==="anulada")i.items.forEach(x=>{const p=P(x.pid);if(p&&!esServ(p))p.stock+=x.qty});
  if(e==="pagada"&&$("pm")){if(!$("pm").value)return toast("Selecciona el método de pago");i.metodo=$("pm").value}
  if(e==="pagada"&&i.estado!=="pagada"){const m=Math.max(0,i.total-abonado(i));if(m)cajaMov("in",m,`Factura ${i.id} · ${i.cliente} (${i.metodo})`,{fv:i.id,pago:1})}
  addLog(i,[e==="pagada"?`Marcada como pagada (${i.metodo})`:"Factura anulada, stock devuelto"]);
  i.estado=e;save();renderAdmin();verFactura(id);toast(e==="pagada"?"Factura pagada":"Factura anulada")}
/* ===== Edición y eliminación de facturas, con registro de cambios ===== */
const ahora=()=>new Date().toISOString();
const fdt=t=>new Date(t).toLocaleString("es-CO",{day:"2-digit",month:"short",year:"numeric",hour:"numeric",minute:"2-digit"});
const quien=()=>session?session.name:"Sin sesión";
const listPrice=(pid,tipo)=>{const p=P(pid);return p?(tipo==="mayor"?p.mayor:price(p)):0};
function addLog(i,cambios,motivo){if(!cambios.length)return;i.log=i.log||[];const e={fecha:ahora(),usuario:quien(),cambios,motivo:motivo||""};i.log.push(e);
  S.invLog=S.invLog||[];S.invLog.unshift({...e,factura:i.id,cliente:i.cliente,accion:"editada"})}
function histHTML(i){const l=i.log||[];if(!l.length)return "";
  return `<div class="sh" style="margin-top:14px"><h2 style="font-size:16px">Historial de cambios</h2></div>`+l.slice().reverse().map(e=>`<div class="row" style="align-items:flex-start"><div class="grow"><b style="font-weight:500">${fdt(e.fecha)} · ${esc(e.usuario)}</b><small>${e.cambios.map(esc).join("<br>")}${e.motivo?`<br><i>Motivo: ${esc(e.motivo)}</i>`:""}</small></div></div>`).join("")}
let EF=null;
function formEditFactura(id){const i=S.invoices.find(x=>x.id===id);
  EF={id,v:{c:i.cliente,t:i.tel||"",dir:i.dir||"",dt:(i.desc&&i.desc.t)||"pct",dv:i.desc&&i.desc.v?String(i.desc.v):"",tipo:i.tipo,m:i.metodo,e:i.estado,f:i.fecha,mot:""},lines:i.items.map(x=>({pid:x.pid,qty:x.qty,price:x.antes>x.price?x.antes:x.price,dd:x.antes>x.price?x.antes-x.price:0}))};drawEdit()}
function efv(){return{c:$("eC").value,t:$("eT").value,dir:$("eDir").value,dt:$("eDt").value,dv:$("eDv").value.trim(),tipo:$("eTi").value,m:$("eM").value,e:$("eE").value,f:$("eF").value,mot:$("eMo").value}}
function drawEdit(keep){const v=EF.v;EF.lines.forEach(l=>{if(l.dt==="pct")ddSet(l,l.dv,l.price)});
  const sub0=EF.lines.reduce((a,l)=>a+(l.price-(l.dd||0))*l.qty,0),tot=sub0-descMonto(sub0,{t:v.dt||"pct",v:num(v.dv||0)});
  openSheet(`<h3 class="t">Editar ${EF.id}</h3><p class="hint">Cada cambio queda guardado con fecha, hora y quién lo hizo.</p>
  <div class="two"><div><label for="eC">Cliente</label><input class="f" id="eC" value="${esc(v.c)}"></div><div><label for="eT">Celular</label><input class="f" id="eT" inputmode="tel" value="${esc(v.t)}"></div></div>
  <label for="eDir">Dirección (opcional)</label><input class="f" id="eDir" placeholder="Ej: Cra 50 #38-20, apto 301" value="${esc(v.dir||"")}">
  <div class="two"><div><label for="eTi">Tipo de venta</label><select class="f" id="eTi" onchange="EF.v=efv();EF.lines.forEach(l=>l.price=listPrice(l.pid,EF.v.tipo));drawEdit(1)"><option value="detal" ${v.tipo==="detal"?"selected":""}>Detal</option><option value="mayor" ${v.tipo==="mayor"?"selected":""}>Por mayor</option></select></div>
  <div><label for="eM">Método de pago</label><select class="f" id="eM">${["Efectivo","Transferencia","Nequi","Daviplata","Tarjeta","Por definir"].map(o=>`<option ${o===v.m?"selected":""}>${o}</option>`).join("")}</select></div></div>
  <div class="two"><div><label for="eE">Estado</label><select class="f" id="eE"><option value="pagada" ${v.e==="pagada"?"selected":""}>Pagada</option><option value="pendiente" ${v.e==="pendiente"?"selected":""}>Pendiente</option></select></div><div><label for="eF">Fecha de la factura</label><input class="f" id="eF" type="date" value="${v.f}"></div></div>
  <label>Productos y precios</label>
  ${EF.lines.map((l,k)=>{const lp=listPrice(l.pid,v.tipo),esp=l.price!==lp;return `<div class="panel" style="padding:10px;margin:6px 0">
   <div class="line-item">${pickBtn(l.pid,"el"+k,id=>{EF.v=efv();EF.lines[k].pid=id;EF.lines[k].price=listPrice(id,EF.v.tipo);drawEdit(1)},v.tipo)}
   <input class="f" inputmode="numeric" value="${l.qty}" aria-label="Cantidad" onchange="EF.v=efv();EF.lines[${k}].qty=Math.max(1,num(this.value));drawEdit(1)">
   <button class="x" aria-label="Quitar" onclick="EF.v=efv();EF.lines.splice(${k},1);if(!EF.lines.length)EF.lines.push({pid:S.products[0].id,qty:1,price:listPrice(S.products[0].id,EF.v.tipo)});drawEdit(1)">×</button></div>
   <div class="two" style="align-items:end"><div><label for="eP${k}">Precio unitario</label><input class="f" id="eP${k}" inputmode="numeric" value="${l.price}" onchange="EF.v=efv();EF.lines[${k}].price=num(this.value);drawEdit(1)"></div>
   <div><label for="eD${k}">Descuento${l.dt==="pct"&&l.dd?` (−${cop(l.dd)} c/u)`:" c/u"}</label><div class="desc-row"><select class="f" aria-label="Tipo de descuento" onchange="EF.v=efv();EF.lines[${k}].dt=this.value;EF.lines[${k}].dv=0;EF.lines[${k}].dd=0;drawEdit(1)"><option value="val" ${l.dt!=="pct"?"selected":""}>$</option><option value="pct" ${l.dt==="pct"?"selected":""}>%</option></select><input class="f" id="eD${k}" inputmode="numeric" placeholder="${l.dt==="pct"?"0%":"$0"}" value="${(l.dt==="pct"?l.dv:l.dd)||""}" onchange="EF.v=efv();ddSet(EF.lines[${k}],this.value,EF.lines[${k}].price);drawEdit(1)"></div></div></div>
   <div><small class="hint" style="display:block;margin:6px 0">${libresTxt(l.pid,EF.id)} Lista: ${cop(lp)}${esp?` · <b style="color:var(--gold)">Precio especial (${l.price<lp?"−":"+"}${cop(Math.abs(lp-l.price))})</b>`:""}</small></div>
   ${esp?`<button class="ghost" style="margin:0;padding:4px 0" onclick="EF.v=efv();EF.lines[${k}].price=${lp};drawEdit(1)">Volver al precio de lista</button>`:""}</div>`}).join("")}
  ${psBox("eadd","Agregar otro producto…",id=>{EF.v=efv();const e=EF.lines.find(l=>l.pid===id);if(e)e.qty++;else EF.lines.push({pid:id,qty:1,price:listPrice(id,EF.v.tipo)});drawEdit(1);psFocus("eadd")},v.tipo)}
  <label for="eDv">Descuento a toda la factura (déjalo vacío para quitarlo)</label><div class="desc-row"><select class="f" id="eDt" onchange="EF.v=efv();drawEdit(1)"><option value="pct" ${v.dt!=="val"?"selected":""}>%</option><option value="val" ${v.dt==="val"?"selected":""}>$</option></select><input class="f" id="eDv" inputmode="numeric" placeholder="${v.dt==="val"?"Ej: 20.000":"Ej: 10"}" value="${esc(v.dv||"")}" onchange="EF.v=efv();drawEdit(1)"></div>
  <label for="eMo">Motivo del cambio (opcional)</label><input class="f" id="eMo" placeholder="Ej: precio especial cliente frecuente" value="${esc(v.mot)}">
  <div class="total"><span>Nuevo total</span><b>${cop(tot)}</b></div><p class="err" id="err"></p>
  <button class="primary" onclick="saveEdit()">Guardar cambios</button><button class="ghost" onclick="verFactura('${EF.id}')">Cancelar</button>`,!!keep)}
function saveEdit(){const i=S.invoices.find(x=>x.id===EF.id),v=efv();EF.v=v;
  if(!v.c.trim())return $("err").textContent="Escribe el nombre del cliente.";
  if(EF.lines.some(l=>l.price-(l.dd||0)<=0))return $("err").textContent="Hay un producto con precio en cero.";
  // stock: devolvemos lo que tenía la factura y descontamos lo nuevo
  const back={},need={};i.items.forEach(x=>back[x.pid]=(back[x.pid]||0)+x.qty);EF.lines.forEach(l=>need[l.pid]=(need[l.pid]||0)+l.qty);
  for(const k in need){const disp=P(k).stock+(back[k]||0);if(!esServ(P(k))&&disp<need[k])return $("err").textContent=`No hay stock suficiente de ${P(k).name} (disponibles ${disp}).`}
  const ch=[];const nm=pid=>{const p=P(pid);return p?p.brand+" "+p.name:"Producto"};
  if(v.c.trim()!==i.cliente)ch.push(`Cliente: ${i.cliente} → ${v.c.trim()}`);
  if((v.t||"")!==(i.tel||""))ch.push(`Celular: ${i.tel||"—"} → ${v.t||"—"}`);
  if((v.dir||"").trim()!==(i.dir||""))ch.push(`Dirección: ${i.dir||"—"} → ${(v.dir||"").trim()||"—"}`);
  if(v.tipo!==i.tipo)ch.push(`Tipo: ${i.tipo} → ${v.tipo}`);
  if(v.m!==i.metodo)ch.push(`Método de pago: ${i.metodo} → ${v.m}`);
  if(v.e!==i.estado)ch.push(`Estado: ${i.estado} → ${v.e}`);
  if(v.f&&v.f!==i.fecha)ch.push(`Fecha: ${i.fecha} → ${v.f}`);
  const old={};i.items.forEach(x=>old[x.pid]=x);const nw={},ord=[];EF.lines.forEach(l=>{if(nw[l.pid]){nw[l.pid].qty+=l.qty}else{nw[l.pid]={...l,base:l.price,price:l.price-(l.dd||0)};ord.push(l.pid)}});
  for(const k in old){const o=old[k],n=nw[k];
    if(!n)ch.push(`Quitado: ${o.qty} x ${o.name}`);
    else{if(n.qty!==o.qty)ch.push(`${o.name}: cantidad ${o.qty} → ${n.qty}`);if(n.price!==o.price)ch.push(`${o.name}: precio ${cop(o.price)} → ${cop(n.price)}${n.dd?` (descuento ${cop(n.dd)})`:n.price!==listPrice(+k,v.tipo)?" (precio especial)":""}`)}}
  for(const k in nw)if(!old[k])ch.push(`Agregado: ${nw[k].qty} x ${nm(+k)} a ${cop(nw[k].price)}${nw[k].price!==listPrice(+k,v.tipo)?" (precio especial)":""}`);
  const dTxt=d=>d&&d.v>0?(d.t==="pct"?d.v+"%":cop(d.v)):"sin descuento",dvN=num(v.dv||0),dAnt=dTxt(i.desc),dNue=dTxt(dvN>0?{t:v.dt==="val"?"val":"pct",v:dvN}:null);
  if(dvN>0&&v.dt!=="val"&&dvN>=100)return $("err").textContent="El descuento en % debe ser menor a 100.";
  if(dAnt!==dNue)ch.push(`Descuento general: ${dAnt} → ${dNue}`);
  if(!ch.length){toast("No hiciste cambios");return verFactura(i.id)}
  const oldTot=i.total;
  for(const k in back){const p=P(k);if(p&&!esServ(p))p.stock+=back[k]}
  for(const k in need){if(!esServ(P(k)))P(k).stock-=need[k]}
  const estAntes=i.estado,salAntes=Math.max(0,oldTot-abonado(i));
  i.cliente=v.c.trim();i.tel=v.t;if((v.dir||"").trim())i.dir=v.dir.trim();else delete i.dir;i.tipo=v.tipo;i.metodo=v.m;i.estado=v.e;if(v.f)i.fecha=v.f;
  i.items=ord.map(k=>{const l=nw[k],p=P(k),prev=old[k];const lp=listPrice(+k,v.tipo);const o={pid:+k,name:nm(+k),qty:l.qty,price:l.price,cost:prev?prev.cost:p.compra,lista:lp,especial:l.base!==lp};if(l.dd>0)o.antes=l.base;return o});
  if(dvN>0)i.desc={t:v.dt==="val"?"val":"pct",v:dvN};else delete i.desc;
  aplicarDesc(i);
  if(i.total!==oldTot)ch.push(`Total: ${cop(oldTot)} → ${cop(i.total)}`);
  if(estAntes!=="pagada"&&i.estado==="pagada"){const m=Math.max(0,i.total-abonado(i));if(m)cajaMov("in",m,`Factura ${i.id} · ${i.cliente} (pagada)`,{fv:i.id,pago:1})}
  else if(estAntes==="pagada"&&i.estado!=="pagada")S.caja=(S.caja||[]).filter(x=>!(x.ref&&x.ref.fv===i.id&&x.ref.pago));
  i.editada=true;addLog(i,ch,v.mot.trim());cuSync();const asg=cuAuto(i);save();renderAdmin();toast("Factura actualizada"+(asg.length?" · "+asg.join(" · "):""));verFactura(i.id)}
function borrarFactura(id){const i=S.invoices.find(x=>x.id===id);
  const mot=prompt(`¿Eliminar ${id} de ${i.cliente} por ${cop(i.total)}?\n${i.estado!=="anulada"?"El stock vuelve al inventario.\n":""}Queda guardado en el registro de cambios.\n\nEscribe el motivo (o deja vacío) y presiona Aceptar:`,"");
  if(mot===null)return;
  if(i.estado!=="anulada")i.items.forEach(x=>{const p=P(x.pid);if(p&&!esServ(p))p.stock+=x.qty});
  S.invLog=S.invLog||[];S.invLog.unshift({fecha:ahora(),usuario:quien(),factura:i.id,cliente:i.cliente,accion:"eliminada",cambios:[`Factura eliminada (${stName(i.estado).toLowerCase()}, total ${cop(i.total)})`,...i.items.map(x=>`${x.qty} x ${x.name} a ${cop(x.price)}`)],motivo:(mot||"").trim(),copia:i});
  S.invoices=S.invoices.filter(x=>x.id!==id);S.caja=(S.caja||[]).filter(x=>!(x.ref&&x.ref.fv===id));save();closeSheet();renderAdmin();toast("Factura "+id+" eliminada")}
function trackHTML(i){const cur=envOf(i),ci=ENVIO.findIndex(e=>e[0]===cur),h=i.envioHist||[];
  const when=k=>{const e=h.slice().reverse().find(x=>x.estado===k);return e?fdt(e.fecha):""};
  const steps=ENVIO.map((e,k)=>{const done=ci>=0&&k<=ci;return `<button type="button" class="trk-step${k===ci?" cur":""}" ${k===ci?'aria-current="step" disabled':""} title="${k===ci?"Estado actual":"Marcar como "+e[1].toLowerCase()}" onclick="envioRapido('${i.id}','${e[0]}')"><div class="trk-dot" style="border-color:${done?"var(--gold)":"var(--line)"};background:${done?"rgba(201,162,92,.18)":"transparent"};opacity:${done?1:.45}">${e[2]}</div><small style="display:block;font-size:11px;color:${k===ci?"var(--gold)":"var(--muted)"};font-weight:${k===ci?600:400}">${e[1]}</small><small style="display:block;font-size:9.5px;color:var(--muted)">${done?when(e[0]):""}</small></button>`}).join("");
  return `<div class="panel" style="margin-top:14px;padding:12px"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><b>Seguimiento del pedido</b>${envPill(cur)}</div>
  ${ci>=0?`<div style="display:flex;gap:4px">${steps}</div><p class="hint" style="margin:8px 0 0;text-align:center;font-size:11px">Toca un paso para cambiar el estado</p>`:`<p class="hint" style="margin:0">Pedido ${envName(cur).toLowerCase()} · ${when(cur)}</p>`}
  ${i.guia||i.transp?`<p class="hint" style="margin:10px 0 0">🚚 ${esc(i.transp||"Transportadora")}${i.guia?` · Guía <b>${esc(i.guia)}</b>`:""}</p>`:""}
  <button class="primary" style="margin-top:12px" onclick="formEnvio('${i.id}')">📦 Cambiar estado del envío / guía</button>
  ${i.tel&&cur!=="pendiente"?`<a class="ghost" style="display:block;text-align:center;margin:0" target="_blank" rel="noopener" href="${waEnvio(i)}">💬 Avisar al cliente por WhatsApp</a>`:""}</div>`}
function waEnvio(i){const to=String(i.tel||"").replace(/\D/g,""),C=S.company,k=envOf(i);
  const t={proceso:"estamos preparando tu pedido",enviado:"tu pedido ya fue enviado",entregado:"tu pedido aparece como entregado. ¡Gracias por tu compra!",devuelto:"tu pedido fue devuelto",cancelado:"tu pedido fue cancelado"}[k]||"tu pedido está registrado";
  const m=`Hola ${i.cliente}, te escribimos de ${C.nombre||"Upperfumes"}: ${t}.\nPedido ${i.id}${k==="enviado"&&i.transp?`\nTransportadora: ${i.transp}`:""}${k==="enviado"&&i.guia?`\nNúmero de guía: ${i.guia}`:""}`;
  return `https://wa.me/${to?(to.startsWith("57")?to:"57"+to):""}?text=${encodeURIComponent(m)}`}
function formEnvio(id,pre){const i=S.invoices.find(x=>x.id===id),cur=pre||envOf(i);
  openSheet(`<h3 class="t">Envío de ${i.id}</h3><p class="hint">${esc(i.cliente)} · el cambio queda en el historial con fecha y hora.</p>
  <label for="nE">Estado del envío</label><select class="f" id="nE">${envAll.map(e=>`<option value="${e[0]}" ${e[0]===cur?"selected":""}>${e[2]} ${e[1]}</option>`).join("")}</select>
  <div class="two"><div><label for="nTr">Transportadora</label><input class="f" id="nTr" list="trL" value="${esc(i.transp||"")}" placeholder="Ej: Servientrega"><datalist id="trL">${["Servientrega","Interrapidísimo","Coordinadora","Envía","TCC","Domicilio propio","Recoge en tienda"].map(o=>`<option value="${o}">`).join("")}</datalist></div>
  <div><label for="nG">Número de guía</label><input class="f" id="nG" value="${esc(i.guia||"")}" placeholder="Opcional"></div></div>
  <label for="nN">Nota (opcional)</label><input class="f" id="nN" placeholder="Ej: entregado a portería">
  <button class="primary" onclick="saveEnvio('${id}')">Guardar</button><button class="ghost" onclick="verFactura('${id}')">Cancelar</button>`)}
function envioRapido(id,e){const i=S.invoices.find(x=>x.id===id),prev=envOf(i);if(!i||e===prev)return;
  i.envioHist=i.envioHist||[];i.envioHist.push({estado:e,fecha:ahora(),usuario:quien(),nota:""});i.envio=e;
  addLog(i,[`Envío: ${envName(prev)} → ${envName(e)}`]);cuEnvio(i);save();renderAdmin();toast("Envío: "+envName(e));verFactura(id,1)}
function saveEnvio(id){const i=S.invoices.find(x=>x.id===id),e=$("nE").value,tr=$("nTr").value.trim(),g=$("nG").value.trim(),n=$("nN").value.trim(),prev=envOf(i);
  const ch=[];if(e!==prev)ch.push(`Envío: ${envName(prev)} → ${envName(e)}`);if(tr!==(i.transp||""))ch.push(`Transportadora: ${i.transp||"—"} → ${tr||"—"}`);if(g!==(i.guia||""))ch.push(`Guía: ${i.guia||"—"} → ${g||"—"}`);
  if(!ch.length&&!n){return verFactura(id)}
  i.envioHist=i.envioHist||[];if(e!==prev)i.envioHist.push({estado:e,fecha:ahora(),usuario:quien(),nota:n});
  i.envio=e;i.transp=tr;i.guia=g;addLog(i,ch.length?ch:["Nota de envío"],n);cuEnvio(i);save();renderAdmin();toast("Envío: "+envName(e));verFactura(id)}
function verRegistro(){const l=S.invLog||[];
  openSheet(`<h3 class="t">Registro de cambios</h3><p class="hint">Ediciones, cambios de estado y facturas eliminadas, con fecha, hora y usuario.</p>
  ${l.length?l.map((e,k)=>`<div class="row" style="align-items:flex-start"><div class="grow"><b style="font-weight:500">${esc(e.factura)} · ${esc(e.cliente||"")} <span class="pill ${e.accion==="eliminada"?"bad":"warn"}">${e.accion==="eliminada"?"Eliminada":"Editada"}</span></b><small>${fdt(e.fecha)} · ${esc(e.usuario)}<br>${e.cambios.map(esc).join("<br>")}${e.motivo?`<br><i>Motivo: ${esc(e.motivo)}</i>`:""}</small>${e.accion==="eliminada"&&e.copia&&!S.invoices.some(x=>x.id===e.factura)?`<button class="ghost" style="margin:4px 0 0;padding:0" onclick="restaurarFactura(${k})">Restaurar esta factura</button>`:""}</div></div>`).join(""):`<p class="empty">Todavía no hay cambios registrados.</p>`}`)}
function restaurarFactura(k){const e=S.invLog[k],i=JSON.parse(JSON.stringify(e.copia));
  if(i.estado!=="anulada"){for(const x of i.items){const p=P(x.pid);if(!p||(!esServ(p)&&p.stock<x.qty))return toast(`No hay stock de ${x.name} para restaurarla`)}i.items.forEach(x=>{if(!esServ(P(x.pid)))P(x.pid).stock-=x.qty})}
  S.invoices.unshift(i);S.invoices.sort((a,b)=>b.id.localeCompare(a.id));addLog(i,["Factura restaurada después de eliminarla"]);cuAuto(i);save();renderAdmin();toast("Factura "+i.id+" restaurada");verFactura(i.id)}
const PRE={};
function invImage(id){const i=S.invoices.find(x=>x.id===id);
  return (async()=>{if(!window.html2canvas)throw new Error("h2c");
    const box=document.createElement("div");box.id="fvShot";box.style.cssText="position:fixed;left:-10000px;top:0;width:420px;background:#fff";box.innerHTML=paper(i);document.body.appendChild(box);
    /* solo se copia la factura: en iPhone, copiar toda la página (con todas las fotos) dejaba la imagen "preparando" para siempre */
    const base=new Set(["HTML","HEAD","BODY","STYLE","LINK","META","TITLE"]);
    try{if(document.fonts&&document.fonts.ready)await conLimite(document.fonts.ready,3000).catch(()=>{});
      const c=await html2canvas(box.firstElementChild,{scale:matchMedia("(pointer:coarse)").matches?2:2.5,backgroundColor:"#ffffff",logging:false,imageTimeout:4000,
        ignoreElements:el=>!base.has(el.tagName)&&!(el.closest&&el.closest("#fvShot"))});
      return await new Promise((r,j)=>c.toBlob(b=>b?r(b):j(new Error("png")),"image/png"))}finally{box.remove()}})()}
const READY={};
const conLimite=(p,ms)=>Promise.race([p,new Promise((_,j)=>setTimeout(()=>j(new Error("tiempo")),ms))]);
function prepShare(id){const i=S.invoices.find(x=>x.id===id);
  PRE[id]=Promise.all([conLimite(invImage(id),20000).catch(()=>null),i.photoId?conLimite(fotoGet(i.photoId),6000).catch(()=>null):null]).then(r=>{READY[id]=r;return r})}
/* En celular, compartir solo funciona si se llama justo al tocar el botón. Por eso la imagen se prepara antes;
   si todavía no está lista, se avisa y se toca otra vez. */
const esCel=()=>matchMedia("(pointer:coarse)").matches&&!!navigator.share;
function esperarImg(id,boton){if(!PRE[id])prepShare(id);toast("Preparando la imagen…");
  PRE[id].then(r=>{if($("sheet").classList.contains("open"))toast(r&&r[0]?`Lista. Toca otra vez "${boton}"`:"No se pudo generar la imagen")})}
async function compartir(files,text){try{await navigator.share(text?{files,text}:{files});return "ok"}catch(e){return e&&e.name==="AbortError"?"cancel":"fail"}}
function botonWA(i){const b=$("waOpen");if(b)return;const d=document.createElement("a");d.id="waOpen";d.className="btn-line";d.href=waLink(i);d.target="_blank";d.rel="noopener";
  d.style.cssText="display:block;text-align:center;margin-top:8px;text-decoration:none";d.textContent="Abrir chat de WhatsApp";
  const t=document.querySelector("#sheet .two");if(t)t.after(d)}
/* mensaje al enviar la factura: si hay uno guardado en Empresa (solo admins), se usa ese */
function invText(i){const mf=String(cfg("mensajeFactura").texto||"").trim();if(mf)return mf;
  return invTextDetalle(i)}
function invTextDetalle(i){const C=S.company;let m=`*${C.nombre||"Upperfumes"}* · Factura ${i.id}\nFecha: ${fdate(i.fecha)}\nCliente: ${i.cliente}\n\n`;i.items.forEach(x=>m+=`• ${x.qty} x ${x.name}: ${cop(x.qty*x.price)}\n`);return m+`${i.descuento>0?`\nSubtotal: ~${cop(i.subtotal)}~\nDescuento${i.desc&&i.desc.t==="pct"?` (${i.desc.v}%)`:""}: -${cop(i.descuento)}`:""}\n*Total: ${cop(i.total)}*\nEstado: ${stName(i.estado).toLowerCase()}${(i.abonos||[]).length?`\n\nAbonos:\n${i.abonos.map(a=>`• ${fdate(a.dia)} · ${a.metodo}: ${cop(a.monto)}`).join("\n")}\nTotal abonado: ${cop(abonado(i))}\n*Saldo pendiente: ${cop(saldo(i))}*`:""}${i.vence&&i.estado==="pendiente"?`\nFecha de pago: ${fdate(i.vence)}`:""}${i.notas&&i.notaCliente?`\n\nNotas: ${i.notas}`:""}\n\n${C.pie||""}`}
function waLink(i){const to=String(i.tel||"").replace(/\D/g,"");return `https://wa.me/${to?(to.startsWith("57")?to:"57"+to):""}?text=${encodeURIComponent(invText(i))}`}
async function sendInv(id){const i=S.invoices.find(x=>x.id===id);
  if(esCel()){const r=READY[id];if(!r)return esperarImg(id,"Enviar por WhatsApp");
    const files=[];if(r[0])files.push(new File([r[0]],`${i.id}-upperfumes.png`,{type:"image/png"}));if(r[1])files.push(new File([r[1]],`${i.id}-comprobante.jpg`,{type:"image/jpeg"}));
    if(files.length&&navigator.canShare&&navigator.canShare({files})){const s=await compartir(files,invText(i));if(s!=="fail")return;
      const s2=await compartir(files);if(s2!=="fail")return}
    if(r[0]){try{await guardar(`${i.id}-upperfumes.png`,r[0])}catch(e){}toast("Imagen guardada: adjúntala en el chat")}
    return botonWA(i)}
  if(!PRE[id])prepShare(id);
  const [img,foto]=await PRE[id];
  const files=[];if(img)files.push(new File([img],`${i.id}-upperfumes.png`,{type:"image/png"}));if(foto)files.push(new File([foto],`${i.id}-comprobante.jpg`,{type:"image/jpeg"}));
  if(files.length&&navigator.canShare&&navigator.canShare({files})){
    try{await navigator.share({files,text:invText(i)});return}catch(e){if(e&&e.name==="AbortError")return}}
  if(img){try{await guardar(`${i.id}-upperfumes.png`,img);toast("Imagen guardada: adjúntala en el chat de WhatsApp")}catch(e){if(e&&e.code==="cancelled")return}}
  else toast("Este navegador solo permite enviar el texto");
  window.open(waLink(i),"_blank");
}
async function imgFactura(id){const i=S.invoices.find(x=>x.id===id);
  if(!window.html2canvas)return toast("El generador de imágenes no cargó, revisa tu conexión");
  if(esCel()){const r=READY[id];if(!r)return esperarImg(id,"Descargar imagen");if(!r[0])return toast("No se pudo generar la imagen");
    const name=`${i.id}-upperfumes.png`,file=new File([r[0]],name,{type:"image/png"});
    if(navigator.canShare&&navigator.canShare({files:[file]})){const s=await compartir([file]);if(s!=="fail")return}
    try{await guardar(name,r[0]);toast("Imagen descargada")}catch(e){toast("No se pudo descargar")}return}
  toast("Generando imagen…");
  try{let img=PRE[id]?(await PRE[id])[0]:null;if(!img)img=await invImage(id);if(!img)throw new Error("img");
    const name=`${i.id}-${(S.company.nombre||"upperfumes").toLowerCase().replace(/\s+/g,"-")}.png`,file=new File([img],name,{type:"image/png"});
    if(matchMedia("(pointer:coarse)").matches&&navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file]});return}catch(e){if(e&&e.name==="AbortError")return}}
    await guardar(name,img);toast("Imagen descargada")}catch(e){if(e&&e.code!=="cancelled")toast("No se pudo generar la imagen")}}
/* empresa */
function aEmpresa(){const C=S.company,f=(k,l,ph,t)=>`<label for="e_${k}">${l}</label><input class="f" id="e_${k}" ${t||""} placeholder="${ph||""}" value="${esc(C[k]||"")}">`;
  $("ab").innerHTML=`<div class="sh"><h2 style="font-size:19px">Datos de la empresa</h2><p>Aparecen en las facturas y en el botón de WhatsApp de la tienda.</p></div><div class="panel">
  ${f("nombre","Nombre comercial","Upperfumes")}${f("nit","NIT o cédula","")}${f("telefono","Teléfono / WhatsApp","300 559 8061",'inputmode="tel"')}${f("email","Correo","","type=email")}${f("direccion","Dirección","")}${f("ciudad","Ciudad","")}${f("instagram","Instagram","@upperfumes")}${f("pie","Mensaje al pie de la factura","")}
  <button class="primary" onclick="saveEmpresa()">Guardar datos</button></div>
  <div class="sh"><h2 style="font-size:19px">Mensaje al enviar factura</h2><p>Es el texto que acompaña la imagen de la factura en WhatsApp. Si lo dejas vacío, se envía el detalle de los productos. Solo lo ven los administradores.</p></div><div class="panel">
  <label for="e_mf">Mensaje</label><textarea class="f nota-in" id="e_mf" rows="8" placeholder="Muchas gracias por su compra…">${esc(cfg("mensajeFactura").texto||"")}</textarea>
  <p class="hint" style="margin:6px 0 0">Para negrilla en WhatsApp usa asteriscos: *texto*</p>
  <button class="primary" onclick="setCfg('mensajeFactura',{texto:$('e_mf').value});save();toast('Mensaje guardado')">Guardar mensaje</button></div>
  <div class="sh"><h2 style="font-size:19px">Recordatorios de cobro</h2><p>El botón "Agregar al calendario" de cada factura a crédito crea el evento desde ${CAL_DESDE} e invita a estos correos. Solo los ven los administradores.</p></div><div class="panel">
  <label for="e_rec">Correos que reciben la invitación (separados por coma)</label><input class="f" id="e_rec" type="email" multiple placeholder="correo1@gmail.com, correo2@gmail.com" value="${esc(correosRec().join(", "))}">
  <button class="primary" onclick="setCfg('recordatorios',{correos:$('e_rec').value.trim()});save();toast('Correos guardados')">Guardar correos</button></div>
  <div class="sh"><h2 style="font-size:19px">Proveedores</h2></div>${S.providers.length?S.providers.map((p,i)=>`<div class="row"><div class="grow"><b>${esc(p)}</b></div><button class="x" aria-label="Quitar ${esc(p)}" onclick="if(confirm('¿Quitar este proveedor de la lista?')){S.providers.splice(${i},1);save();aEmpresa()}">×</button></div>`).join(""):`<p class="empty">Los proveedores se agregan al registrar compras.</p>`}
  <button class="ghost" onclick="logout()">Cerrar sesión</button>`}
function saveEmpresa(){["nombre","nit","telefono","email","direccion","ciudad","instagram","pie"].forEach(k=>S.company[k]=$("e_"+k).value.trim());save();toast("Datos guardados")}
/* contabilidad */
/* ---------- CUENTAS (liquidación entre socios + resumen del mes) ---------- */
let cMonth=null,CU={v:"liq",w:"P",d1:"",d2:""};
const cuF=d=>d?d.slice(8,10)+"/"+d.slice(5,7):"";
const SOCIOS=["Juan","Camilo","Nequi"];
const cobradoF=i=>i.estado==="anulada"?0:i.estado==="pagada"?i.total:Math.min(i.total,abonado(i));
/* Cada perfume vendido se asigna a la compra más antigua que tenga ese perfume (FIFO). */
function liqData(){
  const comp=S.purchases.slice().sort((a,b)=>(a.fecha||"").localeCompare(b.fecha||"")||a.id-b.id),slots=[];
  comp.forEach(c=>its(c).forEach(x=>slots.push({c:c.id,pid:x.pid,costo:x.costo,q:x.qty})));
  const inv=S.invoices.filter(i=>i.estado!=="anulada").slice().sort((a,b)=>(a.fecha||"").localeCompare(b.fecha||"")||String(a.id).localeCompare(String(b.id))),lines=[];
  inv.forEach(i=>{const sum=i.items.reduce((a,x)=>a+x.price*x.qty,0)||1,k=i.total/sum,fr=i.total?cobradoF(i)/i.total:1;
    i.items.forEach(x=>{for(let u=0;u<x.qty;u++){const s=slots.find(s=>s.pid===x.pid&&s.q>0);if(s)s.q--;
      lines.push({f:i.id,cl:i.cliente,n:x.name||(P(x.pid)?(P(x.pid).brand+" "+P(x.pid).name):"Producto"),c:s?s.c:null,costo:s?s.costo:(x.cost||0),p:x.price*k,fr})}})});
  return{lines,stock:slots.filter(s=>s.q>0)}}
function cuCompra(c,D){const L=D.lines.filter(x=>x.c===c.id),inv=pTotal(c),vend=L.reduce((a,x)=>a+x.p,0),cos=L.reduce((a,x)=>a+x.costo,0),cob=L.reduce((a,x)=>a+x.p*x.fr,0);
  return{L,inv,vend,gan:vend-cos,cob,deb:vend-cob,stock:D.stock.filter(s=>s.c===c.id)}}
const cuSel=(v,on)=>`<select class="cu-sel" onchange="${on}">${v?"":`<option value="">Elegir</option>`}${SOCIOS.map(o=>`<option ${o===v?"selected":""}>${o}</option>`).join("")}</select>`;
const cuIn=c=>(!CU.d1||c.fecha>=CU.d1)&&(!CU.d2||c.fecha<=CU.d2);
function cuRango(n){const h=today();if(n==="q"){const d=+h.slice(8);CU.d1=h.slice(0,8)+(d<=15?"01":"16");CU.d2=d<=15?h.slice(0,8)+"15":h.slice(0,8)+"31"}else if(n==="m"){CU.d1=h.slice(0,8)+"01";CU.d2=h.slice(0,8)+"31"}else{CU.d1="";CU.d2=""}aConta()}
function setPago(id,v){const c=S.purchases.find(x=>x.id===id);if(!c)return;c.pago=v;cajaCompras();save();if(atab==="contabilidad")aConta();else renderAdmin()}
function liqCompra(id,on){const c=S.purchases.find(x=>x.id===id);if(!c)return;if(on){if(!c.pago)return toast("Primero elige quién pagó la compra");c.liq=today()}else delete c.liq;save();aConta();toast(on?"Compra liquidada":"Compra devuelta a por liquidar")}
function gastoPago(id,v){const e=S.expenses.find(x=>x.id===id);if(!e)return;e.pago=v;save();aConta()}
function gastoPagado(id,on){const e=S.expenses.find(x=>x.id===id);if(!e)return;if(on)e.pagado=today();else delete e.pagado;save();aConta()}
/* gasto: si lo pagó la caja se resta de la caja; si lo puso un socio, la empresa se lo debe */
function addGasto(){const c=$("gaC").value.trim(),m=num($("gaM").value),b=document.querySelector('#gaP .chip[aria-pressed="true"]');
  if(!c||!m)return toast("Escribe concepto y valor");if(!b)return toast("Elige quién lo pagó");const p=b.textContent,id=Date.now();
  S.expenses.unshift({id,concepto:c,cat:"Otros",monto:m,fecha:today(),pago:p,nuevo:1});
  if(p==="Caja")cajaMov("out",m,"Gasto: "+c,{gasto:id});else socAdd(p,m,"Gasto: "+c,null,{gasto:id});
  save();aConta();toast(p==="Caja"?"Gasto registrado · salió de la caja":"Gasto registrado · la empresa le debe a "+p)}
function borrarGasto(id){if(!confirm("¿Eliminar este gasto?"))return;S.expenses=S.expenses.filter(x=>x.id!==id);
  S.caja=(S.caja||[]).filter(x=>!(x.ref&&x.ref.gasto===id));S.socios=(S.socios||[]).filter(x=>!(x.ref&&x.ref.gasto===id&&!x.pag));save();aConta()}
function aConta(){
  cajaInit();if(cajaCompras())save();$("ab").innerHTML=cajaHTML()+`<div class="sh"><h2 style="font-size:19px">Resumen del mes</h2></div>`+cuMes()}
function cuLiq(){const D=liqData(),all=S.purchases.filter(cuIn).sort((a,b)=>(a.fecha||"").localeCompare(b.fecha||"")||a.id-b.id),
  num_=new Map(S.purchases.slice().sort((a,b)=>(a.fecha||"").localeCompare(b.fecha||"")||a.id-b.id).map((c,k)=>[c.id,k+1])),
  nP=all.filter(c=>!c.liq).length,ks=all.filter(c=>CU.w==="L"?c.liq:!c.liq);
  const card=c=>{const r=cuCompra(c,D),lq=!!c.liq,who=c.pago||"",F={};r.L.forEach(x=>{const o=F[x.f]||(F[x.f]={f:x.f,cl:x.cl,n:[],v:0,ab:0});o.n.push(x.n);o.v+=x.p;o.ab+=x.p*x.fr});
    const extra=Math.max(0,r.cob-r.inv),brk=`<p class="cu-h">Cobrado <b>${cop(r.cob)}</b> = ${cop(Math.min(r.cob,r.inv))} capital ${lq?"devuelto a":"para"} ${who||"quien pagó"}${extra?` + <b class="cu-g">${cop(extra)} ganancia</b>`:""}${r.deb?`<br>Falta cobrar ${cop(r.deb)}: todo es ganancia.`:""}</p>`;
    return `<div class="cu-card"><div class="cu-hd"><span><b>Compra ${num_.get(c.id)}</b> <small>· ${cuF(c.fecha)} · <span style="color:var(--${lq?"ok":"warn"})">${lq?"Liquidada":"Por liquidar"}</span></small><small class="cu-prov">${esc(c.proveedor||"")}</small></span><label class="cu-pg">Pagó ${cuSel(who,`setPago(${c.id},this.value)`)}</label></div>
    <div class="cu-k"><div><span>Invertido</span><b>${cop(r.inv)}</b></div><div><span>Vendido</span><b>${cop(r.vend)}</b></div><div><span>Ganancia</span><b class="cu-g">${cop(r.gan)}</b></div><div><span>Cobrado</span><b style="color:var(--ok)">${cop(r.cob)}</b></div><div><span>Les deben</span><b style="${r.deb>0?"color:var(--bad)":""}">${cop(r.deb)}</b></div></div>
    <details class="cu-det"><summary>Ver detalle</summary>
    ${r.L.length?`<table class="cu-t"><tr><th>Factura</th><th>Venta</th><th>Abonado</th><th>Debe</th></tr>${Object.values(F).map(o=>`<tr><td><button class="cu-a" onclick="verFactura('${o.f}')">${esc(o.f)}</button> · ${esc(o.cl||"")}<small>${o.n.map(esc).join(", ")}</small></td><td>${cop(o.v)}</td><td style="color:var(--ok)">${cop(o.ab)}</td><td style="${o.v-o.ab>0.5?"color:var(--bad)":""}">${cop(o.v-o.ab)}</td></tr>`).join("")}</table>`:`<p class="cu-h">Aún no se ha vendido nada de esta compra.</p>`}
    ${r.stock.length?`<p class="cu-h">Sin vender: ${r.stock.map(s=>{const p=P(s.pid);return esc(p?p.name:"Producto")+(s.q>1?" ×"+s.q:"")}).join(", ")}</p>`:""}
    <div class="cu-foot">${lq?brk+`<button class="ghost" onclick="liqCompra(${c.id},false)">Volver a por liquidar</button>`
      :r.cob>=r.inv-0.5?brk+`<button class="primary" onclick="liqCompra(${c.id},true)">Marcar como liquidada</button>`
      :`<p class="cu-h">Faltan <b style="color:var(--warn)">${cop(r.inv-r.cob)}</b> para cubrir lo invertido. Se puede liquidar cuando se cobre.</p>`}</div></details></div>`};
  const ex=S.expenses.filter(e=>cuIn(e)),gp=ex.filter(e=>!e.pagado),gd=ex.filter(e=>e.pagado),sm=l=>cop(l.reduce((a,e)=>a+e.monto,0));
  const gas=CU.w==="L"?`<details class="cu-card cu-gas"><summary>Gastos pagados${gd.length?` · ${gd.length} (${sm(gd)})`:""}</summary>${gd.length?gd.map(e=>`<div class="cu-gr"><span>${esc(e.concepto)} <small>· se le pagó a ${esc(e.pago||"—")} · ${cuF(e.fecha)}</small></span><span>${cop(e.monto)} <button class="chip" onclick="gastoPagado(${e.id},false)">Deshacer</button></span></div>`).join(""):`<p class="cu-h">No hay gastos pagados en estas fechas.</p>`}</details>`
   :`<details class="cu-card cu-gas"><summary>Gastos${gp.length?` · ${gp.length} pendiente${gp.length>1?"s":""} (${sm(gp)})`:""}</summary>
   ${gp.map(e=>`<div class="cu-gr"><span>${esc(e.concepto)} <small>· ${cuF(e.fecha)}</small></span><span>${cuSel(e.pago||"",`gastoPago(${e.id},this.value)`)} ${cop(e.monto)} <button class="chip" onclick="gastoPagado(${e.id},true)">Pagado</button><button class="x" aria-label="Eliminar gasto" onclick="borrarGasto(${e.id})">×</button></span></div>`).join("")}
   ${gd.length?`<p class="cu-h">${gd.length} ya pagado${gd.length>1?"s":""}: se ven en Liquidadas y en el Resumen del mes.</p>`:""}
   <div class="cu-add"><input class="f" id="cuGn" placeholder="Concepto"><input class="f" id="cuGm" inputmode="numeric" placeholder="Monto">${cuSel("","").replace('class="cu-sel"','class="cu-sel" id="cuGp"')}<button class="chip" onclick="addGasto()">+ Agregar</button></div></details>`;
  let V=0,I=0,C=0;const PR={Juan:0,Camilo:0};ks.forEach(c=>{const r=cuCompra(c,D);V+=r.vend;I+=r.inv;C+=r.cob;if(!c.liq&&PR[c.pago]!=null)PR[c.pago]+=Math.max(0,r.inv-r.cob)});
  const l=(t,v,st="")=>`<div><span>${t}</span><b style="${st}">${v}</b></div>`;
  return `<div class="cu-card"><div class="two"><div><label for="cuD1">Desde</label><input class="f" type="date" id="cuD1" value="${CU.d1}" onchange="CU.d1=this.value;aConta()"></div><div><label for="cuD2">Hasta</label><input class="f" type="date" id="cuD2" value="${CU.d2}" onchange="CU.d2=this.value;aConta()"></div></div>
   <div class="fecha-q"><button class="chip" onclick="cuRango('q')">Esta quincena</button><button class="chip" onclick="cuRango('m')">Este mes</button><button class="chip" onclick="cuRango('t')">Todo</button></div></div>
   <div class="chips cu-tabs"><button class="chip" aria-pressed="${CU.w==="P"}" onclick="CU.w='P';aConta()">Por liquidar (${nP})</button><button class="chip" aria-pressed="${CU.w==="L"}" onclick="CU.w='L';aConta()">Liquidadas (${all.length-nP})</button></div>
   ${ks.length?ks.map(card).join(""):`<p class="empty">No hay compras ${CU.w==="L"?"liquidadas":"por liquidar"} en estas fechas.</p>`}
   ${gas}
   <div class="sh"><h2 style="font-size:19px">Total · ${CU.w==="L"?"Liquidadas":"Por liquidar"}</h2></div>
   <div class="cu-card cu-tot"><div class="pl">${l("Vendido (a nuestro precio)",cop(V))}${l("Lo que pagamos por esos perfumes",cop(I))}${l("Cobrado",cop(C),"color:var(--ok)")}${l("Por cobrar",cop(V-C),"color:var(--bad)")}</div>
   ${CU.w==="L"?`<div class="cu-gt"><span>Ganancia total<small>vendido − lo que pagamos</small></span><b>${cop(V-I)}</b></div>`
   :`<p class="cu-st">Capital por recuperar</p><table class="cu-t"><tr><th></th><th>Juan</th><th>Camilo</th></tr><tr><td>Falta por cobrar o vender</td><td style="color:var(--warn)">${cop(PR.Juan)}</td><td style="color:var(--warn)">${cop(PR.Camilo)}</td></tr></table>`}</div>`}
function cuMes(){cMonth=cMonth||month(today());const inM=f=>month(f||"")===cMonth,D=liqData(),iv=S.invoices.filter(i=>i.estado!=="anulada"&&inM(i.fecha)),ids=new Set(iv.map(i=>i.id));
  const ven=iv.reduce((a,i)=>a+i.total,0),cob=iv.reduce((a,i)=>a+cobradoF(i),0),cos=D.lines.filter(x=>ids.has(x.f)).reduce((a,x)=>a+x.costo,0),ex=S.expenses.filter(e=>inM(e.fecha)),gT=ex.reduce((a,e)=>a+e.monto,0),bru=ven-cos,net=bru-gT;
  const l=(t,v,cls="")=>`<div class="${cls}"><span>${t}</span><span>${v}</span></div>`;
  return `<label for="cm">Mes</label><input class="f" type="month" id="cm" value="${cMonth}" onchange="cMonth=this.value;aConta()">
  <div class="cu-k cu-k3"><div><span>Vendido (${iv.length} facturas)</span><b>${cop(ven)}</b></div><div><span>Cobrado (lo que tenemos)</span><b style="color:var(--ok)">${cop(cob)}</b></div><div><span>Por cobrar</span><b style="color:var(--bad)">${cop(ven-cob)}</b></div></div>
  <div class="sh"><h2 style="font-size:19px">Resultado del mes</h2></div>
  <div class="pl">${l("Vendido",cop(ven))}${l("Costo de lo vendido","− "+cop(cos))}${l("<b>Utilidad bruta</b>","<b>"+cop(bru)+"</b>")}${l("Gastos del mes","− "+cop(gT))}${l("Utilidad neta",cop(net),"t")}</div>
  <p class="hint">Margen ${ven?Math.round(net/ven*100):0}% · cada socio ${cop(net/2)} · incluye lo que falta por cobrar. Los gastos se anotan arriba, en Gastos.</p>
  <div class="toolbar"><button class="btn-line" onclick="exportConta()">Exportar CSV</button></div>`}
/* usuarios */
async function setRol(id,rol){const u=S.users.find(x=>x.id===id);if(!u)return;
  if(!confirm(rol==="admin"?`¿Dar acceso de ADMINISTRADOR a ${u.name} (${u.email})? Podrá ver y editar facturas, costos y todo el panel.`:`¿Quitarle el acceso de administrador a ${u.name}?`))return;
  const {error}=await sb.rpc("cambiar_rol",{p_id:id,p_rol:rol});if(error)return toast(sbErr(error));u.role=rol;
  if(id===session.id&&rol!=="admin"){location.reload();return}aUsers();toast("Rol actualizado")}
function aUsers(){$("ab").innerHTML=`<div class="kpis"><div class="kpi"><span>Clientes</span><b>${S.users.filter(u=>u.role==="cliente").length}</b></div><div class="kpi"><span>Administradores</span><b>${S.users.filter(u=>u.role==="admin").length}</b></div></div>
  ${S.users.map(u=>`<div class="row"><div class="av" style="width:38px;height:38px;font-size:16px">${esc(u.name[0])}</div><div class="grow"><b>${esc(u.name)}</b><small>${esc(u.email)}${u.phone?" · "+esc(u.phone):""}</small></div><span class="pill ${u.role==="admin"?"g":""}">${u.role==="admin"?"Admin":"Cliente"}</span>${CLOUD&&u.id?`<button class="ghost" style="margin:0 0 0 8px;padding:4px 8px;width:auto;font-size:12px" onclick="setRol('${u.id}','${u.role==="admin"?"cliente":"admin"}')">${u.role==="admin"?"Quitar admin":"Hacer admin"}</button>`:""}</div>`).join("")}
  ${CLOUD?`<p class="hint" style="margin-top:12px">Las cuentas nuevas siempre se crean como <b>Cliente</b>. Solo un administrador puede dar acceso de administrador desde aquí.</p>`:""}`}

/* ---------- CLIENTES ---------- */
let ctab="compradores",leadConv=null,LF=null;
const phoneKey=t=>{const d=String(t||"").replace(/\D/g,"");return d.length>=10?d.slice(-10):""};
const waTo=(tel,msg)=>{const d=String(tel||"").replace(/\D/g,"");return `https://wa.me/${d?(d.startsWith("57")?d:"57"+d):""}?text=${encodeURIComponent(msg)}`};
function buyers(){
  const m={};
  S.invoices.filter(i=>i.estado!=="anulada").forEach(i=>{
    const k=phoneKey(i.tel)||"n:"+String(i.cliente||"").trim().toLowerCase();if(k==="n:")return;
    const c=m[k]||(m[k]={k,nombre:i.cliente,tel:i.tel||"",inv:[],total:0,ult:""});
    c.inv.push(i);if(i.estado==="pagada")c.total+=i.total;
    if(i.fecha>=c.ult){c.ult=i.fecha;c.nombre=i.cliente||c.nombre;if(i.tel)c.tel=i.tel}
  });
  return Object.values(m).sort((a,b)=>b.ult.localeCompare(a.ult));
}
function aClientes(){
  const b=buyers(),L=S.leads||[];
  $("ab").innerHTML=`<div class="seg" style="margin-top:14px;grid-template-columns:1fr 1fr 1fr"><button aria-pressed="${ctab==="compradores"}" onclick="ctab='compradores';aClientes()">Compradores (${b.length})</button><button aria-pressed="${ctab==="interesados"}" onclick="ctab='interesados';aClientes()">Interesados (${L.filter(l=>!l.visita).length})</button><button aria-pressed="${ctab==="visitas"}" onclick="ctab='visitas';VSEL=null;aClientes()">Visitas (${visitas().length})${rutaActiva()?" 🗺️":""}</button></div>
  ${ctab==="compradores"?`<p class="hint" style="margin:0">Se llena solo con cada factura que generas.</p>
   <div class="search" style="margin-top:10px"><input id="cq" placeholder="Buscar por nombre o celular" oninput="cList()" aria-label="Buscar cliente"></div><div id="cl"></div>`
  :ctab==="visitas"?`<div id="cl"></div>`:`<div class="toolbar"><button class="btn-line" onclick="formLead()">Agregar interesado</button></div><div id="cl"></div>`}`;
  ctab==="compradores"?cList():ctab==="visitas"?vList():lList();
}
function cList(){
  const q=($("cq")&&$("cq").value||"").toLowerCase().trim(),b=buyers().filter(c=>!q||c.nombre.toLowerCase().includes(q)||String(c.tel).replace(/\D/g,"").includes(q.replace(/\D/g,"")||"~"));
  $("cl").innerHTML=b.length?b.map(c=>`<button class="row" style="width:100%;text-align:left" onclick="verCliente('${esc(c.k)}')"><div class="av" style="width:38px;height:38px;font-size:16px">${esc((c.nombre||"?")[0].toUpperCase())}</div><div class="grow"><b>${esc(c.nombre)}</b><small>${c.inv.length} compra${c.inv.length>1?"s":""} · última ${fdate(c.ult)}</small></div><b style="font-weight:500">${cop(c.total)}</b></button>`).join("")
  :`<p class="empty">${q?"No hay clientes con esa búsqueda.":"Aún no hay compradores. Aparecen aquí cuando generas una factura."}</p>`;
}
function verCliente(k){
  const c=buyers().find(x=>x.k===k);if(!c)return;
  const pend=c.inv.filter(i=>i.estado==="pendiente").reduce((a,i)=>a+i.total,0);
  const fav={};c.inv.forEach(i=>i.items.forEach(x=>fav[x.name]=(fav[x.name]||0)+x.qty));
  const top=Object.entries(fav).sort((a,b)=>b[1]-a[1])[0];
  const first=c.nombre.split(" ")[0];
  openSheet(`<h3 class="t">${esc(c.nombre)}</h3><p class="hint" style="margin:0">${c.tel?esc(c.tel):"Sin celular registrado"}</p>
  <div class="kpis"><div class="kpi"><span>Total comprado</span><b class="g">${cop(c.total)}</b></div><div class="kpi"><span>Compras</span><b>${c.inv.length}</b></div>
  <div class="kpi"><span>Última compra</span><b style="font-size:15px">${fdate(c.ult)}</b></div><div class="kpi"><span>Por cobrar</span><b style="font-size:15px">${cop(pend)}</b></div></div>
  ${top?`<p class="hint">Su perfume más comprado: <b style="color:var(--ink)">${esc(top[0])}</b></p>`:""}
  <label>Historial</label>${c.inv.map(i=>`<div class="cl-buy"><div style="display:flex;justify-content:space-between;gap:8px"><b style="font-weight:500">${fdate(i.fecha)}</b>${statePill(i.estado)}</div>
   ${i.items.map(x=>`<div>${x.qty} × ${esc(x.name)} · ${cop(x.price)} c/u</div>`).join("")}
   <small>${i.tipo==="mayor"?"Por mayor":"Detal"} · ${esc(i.metodo)} · Total ${cop(i.total)} · <a href="#" onclick="event.preventDefault();verFactura('${i.id}')" style="color:var(--gold)">${i.id}</a></small></div>`).join("")}
  ${c.tel?`<a class="wa" href="${waTo(c.tel,`Hola ${first}, te saluda ${S.company.nombre||"Upperfumes"}. `)}" target="_blank" rel="noopener">Escribir por WhatsApp</a>
  <a class="ghost" style="display:block;text-align:center" href="${waTo(c.tel,`Hola ${first}, te saluda ${S.company.nombre||"Upperfumes"}. ¿Cómo te ha ido con ${top?top[0]:"tu perfume"}? Nos ayudaría mucho tu opinión.`)}" target="_blank" rel="noopener">Pedir opinión por WhatsApp</a>`:""}`);
}
const MEDIOS=["Instagram","WhatsApp","Facebook","TikTok","Referido","En persona","Otro"];
function lList(){
  const L=(S.leads||[]).filter(l=>!l.visita);
  $("cl").innerHTML=L.length?L.map(l=>`<div class="row" style="align-items:flex-start"><div class="grow"><b>${esc(l.nombre)}</b><small>${l.tel?esc(l.tel)+" · ":""}${esc(l.medio)} · ${fdate(l.fecha)}</small>
   ${l.pids.length?`<div class="cl-sum">${l.pids.filter(id=>P(id)).map(id=>`<span class="pill g">${esc(P(id).name)}</span>`).join("")}</div>`:""}
   ${l.nota?`<small style="display:block;margin-top:4px">${esc(l.nota)}</small>`:""}
   ${l.seg?`<small style="display:block;margin-top:4px;color:${l.seg<=today()?"var(--warn)":"var(--muted)"}">📅 Volver a escribirle: ${esc(fDia(l.seg))}</small>`:""}${l.invitado?`<small style="display:block;margin-top:2px">Invitado a agendar el ${esc(fdate(l.invitado))}</small>`:""}
   <div style="display:flex;gap:14px;margin-top:8px;font-size:13px">
    ${l.tel?`<a href="${waTo(l.tel,leadMsg(l))}" target="_blank" rel="noopener" style="color:var(--gold)">WhatsApp</a>`:""}
    ${l.tel?`<button style="color:var(--gold)" onclick="invitarLead(${l.id})">Agendar visita</button>`:""}
    <button style="color:var(--gold)" onclick="convLead(${l.id})">Vendido</button>
    <button style="color:var(--muted)" onclick="formLead(${l.id})">Editar</button></div></div></div>`).join("")
  :`<p class="empty">No hay interesados. Agrega a quien te pregunte por un perfume y aún no haya comprado.</p>`;
}
function leadMsg(l){const n=l.pids.filter(id=>P(id)).map(id=>P(id).name);return `Hola ${l.nombre.split(" ")[0]}, te saluda ${S.company.nombre||"Upperfumes"}. ${n.length?`Te escribo por ${n.join(", ")}, `:""}¿todavía te interesa? Tenemos disponibilidad.`}
function formLead(id){
  const l=id?(S.leads||[]).find(x=>x.id===id):null;
  LF=l?{...l,pids:[...l.pids]}:{nombre:"",tel:"",medio:"Instagram",pids:[],nota:"",ok:false};LF.id=id||null;drawLead();
}
function drawLead(){
  openSheet(`<h3 class="t">${LF.id?"Editar interesado":"Nuevo interesado"}</h3>
  <div class="two"><div><label for="lN">Nombre</label><input class="f" id="lN" value="${esc(LF.nombre)}"></div><div><label for="lT">Celular</label><input class="f" id="lT" inputmode="tel" value="${esc(LF.tel)}"></div></div>
  <label for="lM">¿Cómo llegó?</label><select class="f" id="lM">${MEDIOS.map(o=>`<option ${o===LF.medio?"selected":""}>${o}</option>`).join("")}</select>
  <label for="lQ">Perfumes que le interesan</label><div id="lfSel" class="pick"></div>
  <div class="cp-search"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/></svg><input id="lQ" placeholder="Buscar perfume por marca o nombre" autocomplete="off" oninput="lfList()" onkeydown="if(event.key==='Enter'){event.preventDefault();const b=document.querySelector('#lfRes button');if(b)b.click()}" aria-label="Buscar perfume"></div>
  <div id="lfRes" class="lf-res"></div>
  <label for="lNo">Nota</label><input class="f" id="lNo" placeholder="Ej: busca algo dulce para regalar" value="${esc(LF.nota)}">
  <label class="chk"><input type="checkbox" id="lOk" ${LF.ok?"checked":""}> Autorizó que le escribamos con ofertas (Ley 1581)</label>
  <p class="err" id="err"></p><button class="primary" onclick="saveLead()">Guardar</button>
  ${LF.id?`<button class="ghost" style="color:var(--bad)" onclick="if(confirm('¿Eliminar este interesado?'))delLead(${LF.id})">Eliminar</button>`:""}`,true);
  lfSel();
}
function lfRead(){LF.nombre=$("lN").value;LF.tel=$("lT").value;LF.medio=$("lM").value;LF.nota=$("lNo").value;LF.ok=$("lOk").checked}
function lfTog(id){const i=LF.pids.indexOf(id);i<0?LF.pids.push(id):LF.pids.splice(i,1);lfSel();lfList()}
function lfSel(){const el=$("lfSel");if(!el)return;el.innerHTML=LF.pids.length?LF.pids.map(id=>{const p=P(id);return `<button type="button" class="chip" aria-pressed="true" onclick="lfTog(${id})" aria-label="Quitar ${esc(p?p.name:"")}">${esc(p?p.name:"Producto")} ✕</button>`}).join(""):`<p class="hint" style="margin:0">Aún no has agregado perfumes.</p>`}
function lfList(){const el=$("lfRes");if(!el)return;const q=norm($("lQ").value).trim().split(/\s+/).filter(Boolean);
  if(!q.length){el.innerHTML="";return}
  const r=S.products.filter(p=>!LF.pids.includes(p.id)&&q.every(w=>norm(p.brand+" "+p.name).includes(w))).slice(0,8);
  el.innerHTML=r.length?r.map(p=>`<button type="button" class="lf-it" onclick="lfTog(${p.id});$('lQ').value='';lfList();$('lQ').focus()"><span><b>${esc(p.name)}</b><small>${esc(p.brand)}</small></span><span class="lf-add">+ Agregar</span></button>`).join(""):`<p class="hint">No encontré perfumes con ese nombre.</p>`}
function saveLead(){
  lfRead();if(!LF.nombre.trim())return $("err").textContent="Escribe el nombre.";
  S.leads=S.leads||[];const d={nombre:LF.nombre.trim(),tel:LF.tel.trim(),medio:LF.medio,pids:LF.pids,nota:LF.nota.trim(),ok:LF.ok};
  if(LF.id)Object.assign(S.leads.find(x=>x.id===LF.id),d);else S.leads.unshift({...d,id:Date.now(),fecha:today()});
  save();closeSheet();ctab="interesados";aClientes();toast("Interesado guardado");
}
function delLead(id){S.leads=(S.leads||[]).filter(l=>l.id!==id);save();closeSheet();aClientes();toast("Eliminado")}
function convLead(id){
  const l=(S.leads||[]).find(x=>x.id===id);if(!l)return;
  const ps=l.pids.filter(i=>P(i));lines=ps.length?ps.map(pid=>({pid,qty:1})):[{pid:S.products[0].id,qty:1}];FV={blob:null,url:null};
  drawFactura({c:l.nombre,t:l.tel,tipo:"detal",m:"Efectivo",e:"pendiente"});leadConv=id;
}
/* export */
let DL=null;(async()=>{try{if(window.claude&&claude.use)DL=await claude.use("downloads")}catch(e){}})();
async function guardar(filename,blob){
  if(DL)return DL.save({filename,data:blob});
  const u=URL.createObjectURL(blob),a=document.createElement("a");a.href=u;a.download=filename;a.rel="noopener";
  document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000)}
async function dl(name,rows){const csv="\ufeff"+rows.map(r=>r.map(v=>`"${String(v).replace(/"/g,'""')}"`).join(";")).join("\n");
  try{await guardar(name,new Blob([csv],{type:"text/csv"}))}catch(e){if(e&&e.code!=="cancelled")toast("No se pudo descargar")}}
function exportInv(){dl("inventario-upperfumes.csv",[["Marca","Producto","ml","Stock","Precio compra","Precio público","Precio mayor","Proveedor","Valor inventario"],...S.products.map(p=>[p.brand,p.name,p.ml,p.stock,p.compra,p.publico,p.mayor,p.proveedor,p.stock*p.compra])])}
function exportConta(){const r=[["Fecha","Tipo","Documento","Detalle","Ingreso","Egreso"]];
  S.invoices.filter(i=>i.estado==="pagada"&&month(i.fecha)===cMonth).forEach(i=>r.push([i.fecha,"Venta",i.id,i.cliente,i.total,0]));
  S.purchases.filter(c=>month(c.fecha)===cMonth).forEach(c=>r.push([c.fecha,"Compra inventario",c.ref||"",c.proveedor+": "+its(c).map(x=>(P(x.pid)?.name||"")+" x"+x.qty).join(", "),0,pTotal(c)]));
  S.expenses.filter(e=>month(e.fecha)===cMonth).forEach(e=>r.push([e.fecha,"Gasto · "+e.cat,"",e.concepto,0,e.monto]));
  dl(`contabilidad-upperfumes-${cMonth}.csv`,r)}

function openSheet(h,keep){SLOCK=false;if($("agFab"))$("agFab").hidden=true;const st=$("sheet").scrollTop;$("sb").innerHTML=h;$("sheet").scrollTop=keep?st:0;$("sheet").classList.add("open");$("scrim").classList.add("open");document.documentElement.classList.add("sheet-on")}   // el fondo queda quieto mientras la ventana está abierta
var SLOCK=false;
function closeSheet(){if($("aN")&&AG&&!AG.enviado){try{agRead()}catch(e){}}SLOCK=false;setTimeout(agFab,350);const sh=$("sheet");sh.style.transform="";sh.style.transition="";
  /* si se abrió una factura o un cambio desde una compra, al cerrar se vuelve a esa compra */
  if(VOLVER!=null){const v=VOLVER;VOLVER=null;if(S.purchases.some(c=>c.id===v)&&isAdmin())return verCompra(v)}sh.classList.remove("open");$("scrim").classList.remove("open");document.documentElement.classList.remove("sheet-on")}
renderMenu();renderHome();renderShop();badge();loadClientes();route();cloudBoot();

/* ---------- banner principal: vitrina interactiva ---------- */
(function vitrina(){
  const V=$("vit"),B=$("vban"),tip=$("vtip"),img=$("vph");if(!V)return;
  const RMv=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let C=null,Z=[];
  const inf=v=>{const p=v.id&&P(v.id);return p?{p,brand:p.brand,name:p.name}:{brand:v.marca||"Upperfumes",name:v.nombre||"Fragancia de la vitrina"}};
  function build(){
    C={x:0,y:0,w:VFOTO.w,h:VFOTO.h};
    Z=VITRINA.map((v,i)=>{const [x1,y1,x2,y2]=v.z;return {i,v,x:x1/C.w*100,y:y1/C.h*100,w:(x2-x1)/C.w*100,h:(y2-y1)/C.h*100}});
    $("vspots").innerHTML=Z.map((z,k)=>{const o=inf(z.v);
      return `<button class="vhs" data-k="${k}" style="left:${z.x.toFixed(2)}%;top:${z.y.toFixed(2)}%;width:${z.w.toFixed(2)}%;height:${z.h.toFixed(2)}%" aria-label="${esc(o.brand+" "+o.name)}${o.p?", "+cop(price(o.p)):""}"></button>`}).join("");
    V.querySelectorAll(".vhs").forEach(b=>{const k=+b.dataset.k;
      b.addEventListener("pointerenter",()=>show(k));b.addEventListener("pointerleave",hide);b.addEventListener("focus",()=>show(k));b.addEventListener("blur",hide);
      b.addEventListener("click",()=>open(k))});
    const sc=$("vscroll");if(sc&&sc.scrollWidth>sc.clientWidth)sc.scrollLeft=(sc.scrollWidth-sc.clientWidth)*0.5;
  }
  function show(k){const z=Z[k],o=inf(z.v);
    tip.innerHTML=`<small>${esc(o.brand)}</small><b>${esc(o.name)}</b>${o.p?`<span>${cop(price(o.p))}${o.p.promo?`<s>${cop(o.p.publico)}</s>`:""}</span><em>Clic para ver detalles</em>`:`<em>Consulta precio y disponibilidad</em>`}`;
    const up=z.y<22;tip.classList.toggle("below",up);tip.style.left=Math.max(12,Math.min(88,z.x+z.w/2))+"%";tip.style.top=(up?z.y+z.h:z.y)+"%";tip.classList.add("show");lock={x:z.x+z.w/2,y:z.y+z.h/2};start()}
  function hide(){tip.classList.remove("show");lock=null}
  function open(k){hide();const v=Z[k].v,o=inf(v);if(o.p)return ficha(o.p.id);
    const [x1,y1,x2,y2]=v.z,pad=10,bx=Math.max(0,x1-pad),by=Math.max(0,y1-pad),bw=Math.min(VFOTO.w,x2+pad)-bx,bh=Math.min(VFOTO.h,y2+pad)-by;
    const nm=v.nombre?`${o.brand} ${o.name}`:"una fragancia que vi en la vitrina de la página";
    openSheet(`<div class="vbox"><span style="aspect-ratio:${(bw/bh).toFixed(3)};background-image:url('${VFOTO.src}');background-size:${(VFOTO.w/bw*100).toFixed(1)}% auto;background-position:${(bx/(VFOTO.w-bw)*100).toFixed(2)}% ${(by/(VFOTO.h-bh)*100).toFixed(2)}%"></span></div>
      <h3 class="t">${esc(o.name)}</h3><p class="hint">${esc(o.brand)}</p>
      <p style="margin-top:10px;opacity:.85">Esta fragancia está en nuestra vitrina. Escríbenos y te contamos su precio, presentación y disponibilidad.</p>
      <a class="wa" href="https://wa.me/${waNum()}?text=${encodeURIComponent("Hola Upperfumes, quiero saber el precio y la disponibilidad de "+nm+".")}" target="_blank" rel="noopener">Consultar por WhatsApp</a>`)}
  let tx=50,ty=55,cx=50,cy=55,last=-1e9,lock=null,run=false,vis=true;
  function aim(x,y){const r=V.getBoundingClientRect();tx=(x-r.left)/r.width*100;ty=(y-r.top)/r.height*100;last=performance.now();V.classList.add("exploring");B.classList.add("used");start()}
  B.addEventListener("pointermove",e=>aim(e.clientX,e.clientY));
  B.addEventListener("pointerleave",()=>V.classList.remove("exploring"));
  V.addEventListener("touchstart",e=>aim(e.touches[0].clientX,e.touches[0].clientY),{passive:true});
  V.addEventListener("touchmove",e=>aim(e.touches[0].clientX,e.touches[0].clientY),{passive:true});
  function frame(now){
    if(!vis||document.hidden||!$("v-tienda").classList.contains("active")){run=false;return}
    let gx=tx,gy=ty;
    if(lock){gx=lock.x;gy=lock.y}
    else if(now-last>2600){V.classList.remove("exploring");if(!RMv){gx=50+34*Math.sin(now/3800);gy=60+20*Math.sin(now/2600)}}  // sin interacción: la luz recorre las repisas sola
    cx+=(gx-cx)*.08;cy+=(gy-cy)*.08;
    V.style.setProperty("--x",cx.toFixed(2)+"%");V.style.setProperty("--y",cy.toFixed(2)+"%");
    requestAnimationFrame(frame)}
  function start(){if(!run){run=true;requestAnimationFrame(frame)}}
  build();addEventListener("load",()=>{const sc=$("vscroll");if(sc&&sc.scrollWidth>sc.clientWidth)sc.scrollLeft=(sc.scrollWidth-sc.clientWidth)*0.5});
  new IntersectionObserver(es=>{vis=es[0].isIntersecting;if(vis)start()}).observe(V);
  document.addEventListener("visibilitychange",()=>{if(!document.hidden)start()});
  window.vitrinaStart=start;start();
})();
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeSheet();closeSearch()}});


/* Cerrar ventanas: tecla Esc, tocar la barrita o deslizar hacia abajo en el celular */
(function(){const sh=$("sheet");if(!sh)return;let y0=null,dy=0,drag=false;
  const g=sh.querySelector(".grab");if(g)g.addEventListener("click",()=>{if(!SLOCK)closeSheet()});
  sh.addEventListener("touchstart",e=>{if(SLOCK){y0=null;return}const onGrab=e.target.closest(".grab");if(sh.scrollTop>0&&!onGrab){y0=null;return}y0=e.touches[0].clientY;dy=0;drag=false},{passive:true});
  sh.addEventListener("touchmove",e=>{if(y0==null)return;dy=e.touches[0].clientY-y0;if(dy>8&&sh.scrollTop<=0){drag=true;sh.style.transition="none";sh.style.transform=`translate(-50%,${dy}px)`}else if(dy<0){y0=null;sh.style.transform="";sh.style.transition=""}},{passive:true});
  sh.addEventListener("touchend",()=>{if(y0==null)return;y0=null;sh.style.transition="";if(drag&&dy>110)closeSheet();else sh.style.transform="";drag=false})})();

/* ---------- VISITAS CON MUESTRAS: agendar (formulario público), visitas y rutas ---------- */
const ZONAS=["Barbosa","Girardota","Copacabana","Bello","Medellín","Itagüí","Envigado","Sabaneta","La Estrella","Caldas","Otro"];
const FRANJAS=["Mañana","Tarde","Noche"];
const fDia=d=>d?new Date(d+"T12:00:00").toLocaleDateString("es-CO",{weekday:"long",day:"numeric",month:"short"}):"Sin fecha";
const lugar=v=>[v.dir,v.barrio,v.mun].filter(Boolean).join(", ");
const pNames=l=>(l.pids||[]).filter(id=>P(id)).map(id=>P(id).name);
const primer=n=>{const w=String(n||"").trim().split(" ")[0]||"";return w.charAt(0).toUpperCase()+w.slice(1).toLowerCase()};
var AG=null,RSTOP=null,VOLVER=null;let VSEL=null,RT=null;
const visitas=()=>(S.leads||[]).filter(l=>l.visita&&!l.visita.ruta).sort((a,b)=>(a.visita.fecha||"9").localeCompare(b.visita.fecha||"9")||FRANJAS.indexOf(a.visita.franja)-FRANJAS.indexOf(b.visita.franja));
const rutaActiva=()=>(S.rutas||[]).find(r=>r.estado==="curso");
const linkAgendar=l=>l?`https://upperfumes.com/?agendar=${l.id}&n=${encodeURIComponent(primer(l.nombre))}${l.tel?`&t=${encodeURIComponent(String(l.tel).replace(/\D/g,""))}`:""}`:"https://upperfumes.com/agendar";
function invitarMsg(l){return `Hola ${primer(l.nombre)}, soy ${primer(session&&session.name)||"Juan"} de *${S.company.nombre||"Upperfumes"}*.\n\nQueremos llevarte tus muestras y darte una *asesoría personalizada* para encontrar tu fragancia ideal.\n\nAgenda tu visita aquí, toma 1 minuto:\n${linkAgendar(l)}`}
function copiarLinkAgendar(){const u=linkAgendar(null);(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(()=>toast("Link copiado: pégalo en el sticker de enlace de tu historia")).catch(()=>prompt("Copia este link:",u))}

/* lista de visitas (Clientes → Visitas) */
function vList(){
  const V=visitas(),R=rutaActiva(),H=(S.rutas||[]).filter(r=>r.estado==="cerrada").slice(0,5);
  if(VSEL===null){const d=V[0]&&V[0].visita.fecha;VSEL=V.filter(l=>l.visita.fecha===d).map(l=>l.id)}
  VSEL=VSEL.filter(id=>V.some(l=>l.id===id));
  let last=null;
  $("cl").innerHTML=`${R?`<button class="vi-ruta" onclick="verRuta()"><span><b>🗺️ Ruta en curso · ${esc(fDia(R.fecha))}</b><small>${R.paradas.filter(p=>p.est&&p.est!=="camino").length} de ${R.paradas.length} visitadas · lleva ${esc(R.lleva||"")}</small></span><span class="lf-add">Abrir ›</span></button>`:""}
  <div class="toolbar" style="margin-top:${R?10:0}px"><button class="btn-line" onclick="copiarLinkAgendar()">Copiar link para historias de Instagram</button></div>
  ${V.length?`<p class="hint" style="margin:4px 0 0">Ya vienen marcadas las del día más próximo. Desmarca las que no vas a visitar.</p>`+V.map(l=>{const v=l.visita,h=v.fecha!==last?`<div class="vi-dia">${esc(fDia(v.fecha))}</div>`:"";last=v.fecha;
    return h+`<div class="row vi-row"><input type="checkbox" class="vi-chk" ${VSEL.includes(l.id)?"checked":""} onchange="vTog(${l.id})" aria-label="Incluir a ${esc(l.nombre)} en la ruta">
    <div class="grow"><b>${esc(l.nombre)}</b>${v.conf?'<span class="pill ok" style="margin-left:6px">Confirmada</span>':v.nuevo?'<span class="pill g" style="margin-left:6px">Nueva</span>':""}
    <small>${esc(v.franja||"")} · ${esc(lugar(v))}</small><small>${esc(pNames(l).join(", ")||"Sin perfumes")}${v.ases?" · Quiere asesoría":""}</small>${v.gusto?`<small>"${esc(v.gusto)}"</small>`:""}</div>
    <div class="vi-acc">${!v.conf&&l.tel?`<button class="btn-line" onclick="confVisita(${l.id})">Confirmar</button>`:""}<button class="btn-line vi-ed" onclick="editVisita(${l.id})">Editar</button></div></div>`}).join("")
   +`<button class="primary" ${VSEL.length&&!R?"":"disabled"} onclick="armarRuta()">🗺️ Armar ruta con ${VSEL.length} visita${VSEL.length===1?"":"s"}</button>${R?`<p class="hint">Termina o cierra la ruta en curso para armar otra.</p>`:""}`
  :`<p class="empty">No hay visitas por hacer. Invita a tus interesados a agendar desde la pestaña Interesados, o comparte el link para agendar.</p>`}
  ${H.length?`<div class="sh"><h2 style="font-size:17px">Rutas anteriores</h2></div>`+H.map(r=>{const c=r.paradas.filter(p=>p.est==="compro").length;return `<button class="row" style="width:100%;text-align:left" onclick="resumenRuta(${r.id})"><div class="grow"><b style="font-weight:500">${esc(fDia(r.fecha))}</b><small>${r.paradas.length} visitas · ${c} compraron</small></div><span class="lf-add">Ver ›</span></button>`}).join(""):""}`;
}
function vTog(id){const i=VSEL.indexOf(id);i<0?VSEL.push(id):VSEL.splice(i,1);vList()}
function invitarLead(id){const l=(S.leads||[]).find(x=>x.id===id);if(!l)return;window.open(waTo(l.tel,invitarMsg(l)),"_blank");l.invitado=today();save();if($("cl")&&ctab==="interesados")lList()}
function confVisita(id){const l=(S.leads||[]).find(x=>x.id===id);if(!l||!l.visita)return;const v=l.visita;
  window.open(waTo(l.tel,`¡Listo ${primer(l.nombre)}! Confirmamos tu visita:\nFecha: ${fDia(v.fecha)} · ${String(v.franja||"").toLowerCase()}\nDirección: ${lugar(v)}\nMuestras: ${pNames(l).join(", ")||"las que elijas"}${v.ases?"\nY te llevamos opciones según tus gustos":""}\n\nEl día de la visita te avisamos cuando vayamos en camino.\n\n¿Necesitas cambiar la fecha o algún dato? Hazlo aquí:\n${linkModificar(l)}`),"_blank");
  v.conf=true;v.nuevo=false;delete v.antes;save();renderAcc();toast("Visita confirmada")}
function editVisita(id){const l=(S.leads||[]).find(x=>x.id===id);if(!l)return;const v=l.visita||{};
  openSheet(`<h3 class="t">Visita de ${esc(l.nombre)}</h3>
  <div class="two"><div><label for="vF">Fecha</label>${campoFecha("vF",v.fecha||today(),1)}</div><div><label for="vH">Hora</label><select class="f" id="vH">${FRANJAS.map(x=>`<option ${x===v.franja?"selected":""}>${x}</option>`).join("")}</select></div></div>
  <label for="vD">Dirección</label><input class="f" id="vD" value="${esc(v.dir||"")}">
  <div class="two"><div><label for="vB">Barrio</label><input class="f" id="vB" value="${esc(v.barrio||"")}"></div><div><label for="vM">Municipio</label><select class="f" id="vM">${ZONAS.map(z=>`<option ${z===v.mun?"selected":""}>${z}</option>`).join("")}</select></div></div>
  <label for="vG">Lo que le gusta</label><input class="f" id="vG" value="${esc(v.gusto||"")}">
  <p class="err" id="err"></p><button class="primary" onclick="guardarVisita(${id})">Guardar</button>
  <button class="ghost" style="color:var(--bad)" onclick="if(confirm('¿Quitar esta visita? El cliente sigue en Interesados.'))quitarVisita(${id})">Quitar visita</button>`)}
function guardarVisita(id){const l=(S.leads||[]).find(x=>x.id===id);if(!l)return;const v=l.visita=l.visita||{},antes=(v.fecha||"")+(v.franja||"");
  if($("vF").value&&$("vF").value<hoyL()&&$("vF").value!==v.fecha)return $("err").textContent="La fecha no puede ser anterior a hoy.";
  Object.assign(v,{fecha:$("vF").value,franja:$("vH").value,dir:$("vD").value.trim(),barrio:$("vB").value.trim(),mun:$("vM").value,gusto:$("vG").value.trim(),nuevo:false,antes:undefined});
  if(!v.fecha||!v.dir)return $("err").textContent="Falta la fecha o la dirección.";
  const cambio=antes!==v.fecha+v.franja;save();closeSheet();renderAcc();toast("Visita actualizada");
  if(cambio&&l.tel&&confirm(`¿Le avisamos a ${primer(l.nombre)} el cambio por WhatsApp?`))window.open(waTo(l.tel,`Hola ${primer(l.nombre)}, te escribimos de *${S.company.nombre||"Upperfumes"}*. Movimos tu visita para el ${fDia(v.fecha)} en la ${String(v.franja).toLowerCase()}. ¿Te queda bien?`),"_blank")}
function quitarVisita(id){const l=(S.leads||[]).find(x=>x.id===id);if(l)delete l.visita;save();closeSheet();vList()}

/* armar la ruta */
function armarRuta(){const L=visitas().filter(l=>VSEL.includes(l.id));if(!L.length)return;
  RT={fecha:L.map(l=>l.visita.fecha).sort()[0]||today(),salida:cfg("ruta").salida||"Niquía, Bello",lleva:primer(session&&session.name)||"Juan",
    orden:L.slice().sort((a,b)=>ZONAS.indexOf(a.visita.mun)-ZONAS.indexOf(b.visita.mun)).map(l=>l.id)};drawArmar()}
function drawArmar(){const L=RT.orden.map(id=>(S.leads||[]).find(l=>l.id===id)).filter(Boolean),dias=new Set(L.map(l=>l.visita.fecha));
  openSheet(`<h3 class="t">Armar ruta</h3>${dias.size>1?`<p class="err">⚠ Elegiste visitas de días distintos.</p>`:""}
  <div class="two"><div><label for="rF">Fecha</label>${campoFecha("rF",RT.fecha,1)}</div><div><label for="rS">Salimos desde</label><input class="f" id="rS" value="${esc(RT.salida)}" oninput="RT.salida=this.value"></div></div>
  <label>¿Quién lleva la ruta?</label><div class="fecha-q">${["Juan","Camilo"].map(n=>`<button type="button" class="chip" aria-pressed="${RT.lleva===n}" onclick="RT.lleva='${n}';drawArmar()">${n}</button>`).join("")}</div>
  <div class="vi-stops"><div class="vi-stop"><span class="vi-n h">⌂</span><div class="grow"><b>Salida</b><small>${esc(RT.salida)}</small></div></div>
  ${L.map((l,k)=>`<div class="vi-stop"><span class="vi-n">${k+1}</span><div class="grow"><b>${esc(l.nombre)}</b><small>${esc(lugar(l.visita))}</small><small>${esc(l.visita.franja||"")} · ${esc(pNames(l).join(", "))}</small></div><button class="vi-mv" onclick="rtMv(${k},-1)" aria-label="Subir">↑</button><button class="vi-mv" onclick="rtMv(${k},1)" aria-label="Bajar">↓</button></div>`).join("")}</div>
  <p class="hint">Ordenada por zona, de norte a sur del valle. Ajusta con ↑↓.</p>
  <a class="btn-line" style="display:block;text-align:center;margin-top:10px" href="${mapsUrl(L.map(l=>l.visita),RT.salida)}" target="_blank" rel="noopener">Ver en Google Maps</a>
  <button class="primary" onclick="iniciarRuta()">Iniciar ruta y enviarla por WhatsApp</button>`,true);
  $("rF").addEventListener("change",e=>RT.fecha=e.target.value)}
function rtMv(k,d){const j=k+d;if(j<0||j>=RT.orden.length)return;[RT.orden[k],RT.orden[j]]=[RT.orden[j],RT.orden[k]];drawArmar()}
function mapsUrl(stops,origen){const e=encodeURIComponent,p=stops.map(v=>[v.dir,v.barrio,v.mun,"Antioquia"].filter(Boolean).join(", "));if(!p.length)return "#";
  return `https://www.google.com/maps/dir/?api=1${origen?`&origin=${e(origen+", Antioquia")}`:""}&destination=${e(p[p.length-1])}${p.length>1?`&waypoints=${e(p.slice(0,-1).join("|"))}`:""}&travelmode=driving`}
function rutaMsg(r){const pend=r.paradas.filter(p=>!p.est||p.est==="camino");
  return `*Ruta de muestras ${S.company.nombre||"Upperfumes"}*\nFecha: ${fDia(r.fecha)} · sale desde ${r.salida}\nLleva: ${r.lleva}\n\n`+
  pend.map((p,k)=>`*${k+1}. ${p.nombre}*${p.franja?` (${p.franja.toLowerCase()})`:""}\nDirección: ${lugar(p)}\nCel: ${p.tel||"—"}\nMuestras: ${p.ps.join(", ")||"—"}${p.ases?" + asesoría":""}${p.gusto?`\nNota: "${p.gusto}"`:""}`).join("\n\n")+
  `\n\nGoogle Maps:\n${mapsUrl(pend,r.paradas.some(p=>p.est&&p.est!=="camino")?"":r.salida)}`}
function iniciarRuta(){if(rutaActiva())return toast("Ya hay una ruta en curso");
  const L=RT.orden.map(id=>(S.leads||[]).find(l=>l.id===id)).filter(Boolean);
  const r={id:Date.now(),fecha:RT.fecha,salida:RT.salida.trim()||"Niquía, Bello",lleva:RT.lleva,estado:"curso",creada:today(),
    paradas:L.map(l=>({lid:l.id,nombre:l.nombre,tel:l.tel||"",dir:l.visita.dir||"",barrio:l.visita.barrio||"",mun:l.visita.mun||"",franja:l.visita.franja||"",ps:pNames(l),ases:!!l.visita.ases,gusto:l.visita.gusto||"",est:""}))};
  L.forEach(l=>l.visita.ruta=r.id);S.rutas=S.rutas||[];S.rutas.unshift(r);setCfg("ruta",{salida:r.salida});save();VSEL=null;
  window.open(`https://wa.me/?text=${encodeURIComponent(rutaMsg(r))}`,"_blank");verRuta();if(atab==="clientes")aClientes()}

/* ruta en curso: se guarda cada cosa que marques */
function verRuta(){const r=rutaActiva();if(!r){closeSheet();return}
  const pend=r.paradas.filter(p=>!p.est||p.est==="camino"),hechas=r.paradas.length-pend.length;
  const EST={compro:["ok","Compró"],pensar:["warn","Lo va a pensar"],reprog:["bad","No estaba · reprogramar"],camino:["g","En camino"]};
  openSheet(`<h3 class="t">Ruta · ${esc(fDia(r.fecha))}</h3><p class="hint" style="margin:0">${hechas} de ${r.paradas.length} visitadas · lleva ${esc(r.lleva)} · se guarda solo</p>
  <div class="vi-stops">${r.paradas.map((p,k)=>{const e=EST[p.est];const done=p.est&&p.est!=="camino";
   return `<div class="vi-stop${done?" done":""}"><span class="vi-n">${done?"✓":k+1}</span><div class="grow"><b>${esc(p.nombre)}</b>${e?` <span class="pill ${e[0]}">${e[1]}</span>`:""}<small>${esc(lugar(p))}</small><small>${esc(p.ps.join(", ")||"—")}${p.ases?" · asesoría":""}</small>${p.gusto&&!done?`<small>"${esc(p.gusto)}"</small>`:""}${p.est==="pensar"&&p.seg?`<small>Volver a escribir: ${esc(fDia(p.seg))}</small>`:""}
   ${!done?`<div class="vi-btns">${p.tel?`<button class="btn-line" onclick="enCamino(${k})">Voy en camino</button>`:""}<button class="btn-line" style="background:var(--gold);color:var(--onGold)" onclick="visitado(${k})">Visitado</button></div><div id="res${k}"></div>`:""}</div></div>`}).join("")}</div>
  ${pend.length?`<a class="btn-gold" style="display:block;text-align:center;margin-top:12px" href="${mapsUrl(pend,hechas?"":r.salida)}" target="_blank" rel="noopener">Abrir en Google Maps (${pend.length} pendiente${pend.length>1?"s":""})</a>
  <a class="btn-line" style="display:block;text-align:center;margin-top:8px" href="https://wa.me/?text=${encodeURIComponent(rutaMsg(r))}" target="_blank" rel="noopener">Reenviar ruta por WhatsApp</a>`:""}
  <button class="${pend.length?"ghost":"primary"}" onclick="cerrarRuta()">${pend.length?"Cerrar ruta sin terminar":"Cerrar ruta y ver resumen"}</button>
  ${pend.length?`<p class="hint">Si la cierras, las visitas pendientes vuelven a Visitas.</p>`:""}`,true)}
function enCamino(k){const r=rutaActiva(),p=r&&r.paradas[k];if(!p)return;
  window.open(waTo(p.tel,`Hola ${primer(p.nombre)}, somos ${S.company.nombre||"Upperfumes"}. ¡Vamos en camino con tus muestras! Llegamos en unos minutos.`),"_blank");p.est="camino";save();verRuta()}
function visitado(k){const el=$("res"+k);if(!el)return;
  el.innerHTML=`<div class="vi-res"><button class="btn-line" onclick="resVisita(${k},'compro')">🛍️ Compró</button><button class="btn-line" onclick="$('seg${k}').hidden=false">🤔 Lo va a pensar</button><button class="btn-line" onclick="resVisita(${k},'reprog')">🚪 No estaba / reprogramar</button>
  <div id="seg${k}" hidden><label>¿Cuándo le volvemos a escribir?</label><input class="f" type="date" id="sd${k}" value="${(()=>{const d=new Date();d.setDate(d.getDate()+3);return d.toISOString().slice(0,10)})()}"><button class="btn-line" style="margin-top:6px;width:100%" onclick="resVisita(${k},'pensar')">Guardar</button></div></div>`}
function resVisita(k,res){const r=rutaActiva(),p=r&&r.paradas[k];if(!p)return;const l=(S.leads||[]).find(x=>x.id===p.lid);
  p.est=res;p.hora=new Date().toISOString();
  if(res==="pensar"){p.seg=$("sd"+k)&&$("sd"+k).value||"";if(l){delete l.visita;l.seg=p.seg}}
  else if(res==="reprog"){if(l&&l.visita){delete l.visita.ruta;l.visita.conf=false}}
  else if(res==="compro"){if(l)delete l.visita}
  save();
  if(res==="compro"&&l){RSTOP={r:r.id,i:k};convLead(l.id);toast("Haz la factura de "+primer(p.nombre));return}
  if(res==="reprog")toast("Volvió a Visitas: cámbiale la fecha");
  verRuta()}
function cerrarRuta(){const r=rutaActiva();if(!r)return;const pend=r.paradas.filter(p=>!p.est||p.est==="camino");
  if(pend.length&&!confirm(`Quedan ${pend.length} visita${pend.length>1?"s":""} sin marcar. Vuelven a Visitas. ¿Cerrar la ruta?`))return;
  pend.forEach(p=>{p.est="pendiente";const l=(S.leads||[]).find(x=>x.id===p.lid);if(l&&l.visita)delete l.visita.ruta});
  r.estado="cerrada";r.cerrada=today();save();VSEL=null;resumenRuta(r.id);if(atab==="clientes")aClientes()}
function resumenRuta(id){const r=(S.rutas||[]).find(x=>x.id===id);if(!r)return;const n=e=>r.paradas.filter(p=>p.est===e).length;
  const fv=r.paradas.map(p=>p.fv&&S.invoices.find(i=>i.id===p.fv)).filter(Boolean),vend=fv.reduce((a,i)=>a+i.total,0),mu=r.paradas.filter(p=>p.est!=="pendiente"&&p.est!=="reprog").reduce((a,p)=>a+p.ps.length,0);
  openSheet(`<h3 class="t">Resumen de la ruta</h3><p class="hint" style="margin:0">${esc(fDia(r.fecha))} · lleva ${esc(r.lleva)}</p>
  <div class="kpis"><div class="kpi"><span>Visitas hechas</span><b>${r.paradas.length-n("pendiente")-n("reprog")}</b></div><div class="kpi"><span>Muestras entregadas</span><b>${mu}</b></div>
  <div class="kpi"><span>Compraron</span><b class="g">${n("compro")}</b></div><div class="kpi"><span>Vendido</span><b class="g">${cop(vend)}</b></div></div>
  ${r.paradas.map(p=>`<div class="row"><div class="grow"><b style="font-weight:500">${esc(p.nombre)}</b><small>${esc(p.mun||"")}${p.fv?` · <a href="#" style="color:var(--gold)" onclick="event.preventDefault();verFactura('${p.fv}')">${p.fv}</a>`:""}${p.est==="pensar"&&p.seg?` · escribirle el ${esc(fDia(p.seg))}`:""}</small></div><span class="pill ${p.est==="compro"?"ok":p.est==="pensar"?"warn":"bad"}">${{compro:"Compró",pensar:"Lo va a pensar",reprog:"Reprogramar",pendiente:"No se visitó"}[p.est]||p.est}</span></div>`).join("")}`)}

/* formulario público para agendar: upperfumes.com/?agendar=... */
function abrirAgendar(){const q=new URLSearchParams(location.search),g=k=>q.get(k)||"";
  AG={k:g("agendar")!=="1"?g("agendar"):"",mod:q.has("mod"),nombre:g("n"),tel:g("t"),dir:g("d"),barrio:g("b"),mun:g("m")||"Bello",fecha:g("f")&&g("f")>=hoyL()?g("f"):hoyL(),franja:g("h"),
    pids:g("p")?g("p").split(".").map(Number).filter(n=>P(n)):[],ases:q.has("mod")?q.get("a")==="1":true,gusto:"",ok:true,q:""};
  try{const b=JSON.parse(localStorage.getItem("ag_borrador")||"null");if(b&&b.k===AG.k&&!b.enviado&&!AG.mod)Object.assign(AG,b)}catch(e){}
  drawAgendar()}
function agGuardarBorrador(){try{localStorage.setItem("ag_borrador",JSON.stringify(AG))}catch(e){}}
function agFab(){let b=$("agFab");const show=AG&&!AG.enviado&&!$("sheet").classList.contains("open");
  if(!b){if(!show)return;b=document.createElement("button");b.id="agFab";b.className="ag-fab";b.setAttribute("aria-label","Volver a agendar mi visita");b.innerHTML=`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg><span>Agendar</span>`;b.onclick=drawAgendar;document.body.appendChild(b)}
  b.hidden=!show}
const linkModificar=l=>{const v=l.visita||{},e=encodeURIComponent;return `https://upperfumes.com/?agendar=${l.id}&mod=1&n=${e(primer(l.nombre))}&t=${e(String(l.tel||"").replace(/\D/g,""))}&f=${e(v.fecha||"")}&h=${e(v.franja||"")}&d=${e(v.dir||"")}&b=${e(v.barrio||"")}&m=${e(v.mun||"")}&a=${v.ases?1:0}${(l.pids||[]).length?`&p=${l.pids.join(".")}`:""}`}
function drawAgendar(){const A=AG,min=hoyL();
  openSheet(`<div class="ag-hd"><span class="serif">UPPERFUMES</span><small>Asesoría personalizada · Te llevamos las muestras</small></div>
  <h3 class="t" style="text-align:center">${A.mod?`${A.nombre?esc(A.nombre)+", m":"M"}odifica tu visita`:`${A.nombre?`Hola ${esc(A.nombre)} ✨ `:""}agenda tu visita`}</h3>
  <div class="two"><div><label for="aN">Nombre</label><input class="f" id="aN" value="${esc(A.nombre)}" autocomplete="name"></div><div><label for="aT">Celular</label><input class="f" id="aT" inputmode="tel" value="${esc(A.tel)}" autocomplete="tel"></div></div>
  <label for="aD">Dirección</label><input class="f" id="aD" placeholder="Ej: Cra 50 #38-20, apto 301" value="${esc(A.dir)}" autocomplete="street-address">
  <div class="two"><div><label for="aB">Barrio</label><input class="f" id="aB" placeholder="Ej: Niquía" value="${esc(A.barrio)}"></div><div><label for="aM">Municipio</label><select class="f" id="aM">${ZONAS.map(z=>`<option ${z===A.mun?"selected":""}>${z}</option>`).join("")}</select></div></div>
  <div class="two"><div><label for="aF">¿Qué día te queda bien?</label><input class="f" type="date" id="aF" min="${min}" value="${esc(A.fecha)}"></div><div><label>¿A qué hora?</label><div class="fecha-q" id="aH" style="margin:0">${FRANJAS.map(x=>`<button type="button" class="chip" aria-pressed="${A.franja===x}" onclick="agRead();AG.franja='${x}';drawAgendar()">${x}</button>`).join("")}</div></div></div>
  <label for="aQ">¿Qué perfumes quieres probar?</label><div id="aSel" class="pick"></div>
  <div class="cp-search"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/></svg><input id="aQ" placeholder="Busca por nombre o marca" autocomplete="off" oninput="agList()" aria-label="Buscar perfume"></div><div id="aRes" class="lf-res"></div>
  <label class="chk"><input type="checkbox" id="aA" ${A.ases?"checked":""}> Quiero asesoría: recomiéndenme según mis gustos</label>
  <label for="aG">Cuéntanos qué te gusta (opcional)</label><input class="f" id="aG" placeholder="Ej: dulce, para la noche, que dure mucho" value="${esc(A.gusto)}">
  <label class="chk"><input type="checkbox" id="aO" ${A.ok?"checked":""}> Autorizo a ${esc(S.company.nombre||"Upperfumes")} a contactarme por WhatsApp (Ley 1581)</label>
  <p class="err" id="err"></p><button class="primary" id="aBtn" onclick="enviarAgendar()">${A.mod?"Guardar cambios":"Agendar mi visita"}</button>${A.mod?`<button class="ghost" style="color:var(--bad)" onclick="cancelarAgendar()">Cancelar mi visita</button>`:""}`,true);SLOCK=true;agSel();agGuardarBorrador()}
function agRead(){if(!$("aN"))return;setTimeout(agGuardarBorrador,0);Object.assign(AG,{nombre:$("aN").value,tel:$("aT").value,dir:$("aD").value,barrio:$("aB").value,mun:$("aM").value,fecha:$("aF").value,ases:$("aA").checked,gusto:$("aG").value,ok:$("aO").checked})}
function agTog(id){const i=AG.pids.indexOf(id);i<0?AG.pids.push(id):AG.pids.splice(i,1);agSel();agList()}
function agSel(){const el=$("aSel");if(el)el.innerHTML=AG.pids.length?AG.pids.map(id=>`<button type="button" class="chip" aria-pressed="true" onclick="agTog(${id})">${esc(P(id)?P(id).name:"")} ✕</button>`).join(""):`<p class="hint" style="margin:0">Aún no has elegido perfumes.</p>`}
function agList(){const el=$("aRes");if(!el)return;const q=norm($("aQ").value).trim().split(/\s+/).filter(Boolean);if(!q.length){el.innerHTML="";return}
  const r=VIS().filter(p=>!AG.pids.includes(p.id)&&q.every(w=>norm(p.brand+" "+p.name).includes(w))).slice(0,6);
  el.innerHTML=r.length?r.map(p=>`<button type="button" class="lf-it" onclick="agTog(${p.id});$('aQ').value='';agList()"><span><b>${esc(p.name)}</b><small>${esc(p.brand)}</small></span><span class="lf-add">+ Agregar</span></button>`).join(""):`<p class="hint">No lo encontramos. Escríbelo en "qué te gusta".</p>`}
async function enviarAgendar(){agRead();const A=AG,err=m=>$("err").textContent=m;
  if(!A.nombre.trim())return err("Escribe tu nombre.");if(String(A.tel).replace(/\D/g,"").length<10)return err("Escribe tu celular.");
  if(!A.dir.trim())return err("Escribe tu dirección.");if(!A.fecha)return err("Escoge el día.");if(A.fecha<hoyL())return err("Escoge una fecha de hoy en adelante.");if(!A.franja)return err("Escoge a qué hora.");
  if(!A.pids.length&&!A.ases)return err("Escoge un perfume o pide asesoría.");if(!A.ok)return err("Necesitamos tu autorización para escribirte.");
  const data={mod:!!A.mod,k:A.k||null,nombre:A.nombre.trim().slice(0,60),tel:A.tel.trim().slice(0,20),dir:A.dir.trim().slice(0,120),barrio:A.barrio.trim().slice(0,60),mun:A.mun,fecha:A.fecha,franja:A.franja,pids:A.pids.slice(0,10),ases:A.ases,gusto:A.gusto.trim().slice(0,200),ok:true};
  $("aBtn").disabled=true;
  if(CLOUD){const {error}=await sb.from("solicitudes").insert({data});if(error){$("aBtn").disabled=false;return err("No se pudo enviar. Revisa tu conexión e intenta de nuevo.")}}
  else{S.leads=S.leads||[];agAplicar([{data,creado:new Date().toISOString()}]);save()}
  history.replaceState(null,"",location.pathname+location.hash);AG.enviado=true;try{localStorage.removeItem("ag_borrador")}catch(e){}
  openSheet(`<div style="text-align:center;padding:30px 0"><div style="font-size:44px">✨</div><h3 class="t">¡Listo, ${esc(primer(A.nombre))}!</h3><p class="hint">${A.mod?"Guardamos los cambios de tu visita":"Recibimos tu solicitud"} para el ${esc(fDia(A.fecha))} en la ${A.franja.toLowerCase()}.<br>Te escribimos por WhatsApp para confirmar.</p><button class="primary" onclick="closeSheet()">Ver el catálogo</button></div>`)}
async function cancelarAgendar(){if(!confirm("¿Seguro que quieres cancelar tu visita?"))return;agRead();const A=AG,data={cancelar:true,k:A.k||null,nombre:String(A.nombre).trim().slice(0,60),tel:String(A.tel).trim().slice(0,20)};
  if(CLOUD){const {error}=await sb.from("solicitudes").insert({data});if(error)return $("err").textContent="No se pudo enviar. Intenta de nuevo."}
  else{S.leads=S.leads||[];agAplicar([{data,creado:new Date().toISOString()}]);save()}
  history.replaceState(null,"",location.pathname+location.hash);AG.enviado=true;try{localStorage.removeItem("ag_borrador")}catch(e){}
  openSheet(`<div style="text-align:center;padding:30px 0"><h3 class="t">Visita cancelada</h3><p class="hint">Gracias por avisarnos, ${esc(primer(A.nombre))}. Cuando quieras, agenda de nuevo.</p><button class="primary" onclick="closeSheet()">Ver el catálogo</button></div>`)}
function agAplicar(rows){rows.forEach(r=>{const d=r.data||{};let l=d.k?(S.leads||[]).find(x=>String(x.id)===String(d.k)):null;
  if(!l&&d.tel)l=(S.leads||[]).find(x=>phoneKey(x.tel)&&phoneKey(x.tel)===phoneKey(d.tel));
  if(d.cancelar){if(l){const v=l.visita;l.cancelo={fecha:today(),antes:v?`${fDia(v.fecha)} · ${String(v.franja||"").toLowerCase()}`:""};delete l.visita}return}
  if(!l){l={id:Date.now()+Math.floor(Math.random()*1000),nombre:d.nombre||"Cliente",tel:d.tel||"",medio:"Formulario",pids:[],nota:"",ok:!!d.ok,fecha:today()};S.leads.unshift(l)}
  const prev=l.visita&&l.visita.fecha?`${fDia(l.visita.fecha)} · ${String(l.visita.franja||"").toLowerCase()}`:"",ruta=l.visita&&l.visita.ruta;delete l.cancelo;
  l.nombre=d.nombre||l.nombre;l.tel=d.tel||l.tel;l.ok=l.ok||!!d.ok;l.pids=l.pids||[];(d.pids||[]).forEach(p=>{if(P(p)&&!l.pids.includes(p))l.pids.push(p)});
  l.visita={dir:d.dir||"",barrio:d.barrio||"",mun:d.mun||"",fecha:d.fecha||"",franja:d.franja||"",ases:!!d.ases,gusto:d.gusto||"",nuevo:true,conf:false,recibida:r.creado||""};if(d.mod&&prev)l.visita.antes=prev;if(ruta)l.visita.ruta=ruta;delete l.seg})}
let solBusy=false;
async function importarSolicitudes(){if(!CLOUD||!isAdmin()||solBusy)return;solBusy=true;
  try{const {data:ids}=await sb.from("solicitudes").select("id");if(ids&&ids.length){
    const {data,error}=await sb.from("solicitudes").delete().in("id",ids.map(x=>x.id)).select();
    if(!error&&data&&data.length){S.leads=S.leads||[];agAplicar(data);save();VSEL=null;toast(`📅 ${data.length} visita${data.length>1?"s":""} nueva${data.length>1?"s":""} para revisar`);const vc=document.querySelector(".view.active");if(vc&&vc.id==="v-cuenta")renderAcc()}}}
  catch(e){console.warn("solicitudes",e)}solBusy=false}
if(new URLSearchParams(location.search).has("agendar"))setTimeout(abrirAgendar,700);

function avisoVisitas(){if(!isAdmin())return "";const l=(S.leads||[]).filter(x=>x.visita&&x.visita.nuevo&&!x.visita.ruta),c=(S.leads||[]).filter(x=>x.cancelo);if(!l.length&&!c.length)return "";
  return `<div class="cobro-av"><b>📅 Visitas para revisar (${l.length+c.length})</b>${l.map(x=>`<button onclick="revisarVisita(${x.id})"><span class="pill ${x.visita.antes?"warn":"g"}">${x.visita.antes?"Cambió":"Nueva"}</span><span class="grow">${esc(x.nombre)} · ${x.visita.antes?`antes ${esc(x.visita.antes)} → ahora `:""}${esc(fDia(x.visita.fecha))} · ${esc(x.visita.franja||"")}</span><b>Revisar ›</b></button>`).join("")}
  ${c.map(x=>`<button onclick="vistoCancelo(${x.id})"><span class="pill bad">Canceló</span><span class="grow">${esc(x.nombre)} canceló su visita${x.cancelo.antes?` (${esc(x.cancelo.antes)})`:""}</span><b>Entendido</b></button>`).join("")}</div>`}
function vistoCancelo(id){const l=(S.leads||[]).find(x=>x.id===id);if(l)delete l.cancelo;save();renderAcc()}
function revisarVisita(id){atab="clientes";ctab="visitas";VSEL=null;renderAcc();setTimeout(()=>editVisita(id),50)}

document.addEventListener("click",e=>{if(e.target&&e.target.id==="scrim"&&SLOCK){e.stopImmediatePropagation()}},true);
function cuGastos(){const gp=S.expenses.filter(e=>!e.pagado),sm=l=>cop(l.reduce((a,e)=>a+e.monto,0));
  return `<details class="cu-card cu-gas"${gp.length?" open":""}><summary>Gastos por pagar${gp.length?` · ${gp.length} (${sm(gp)})`:""}</summary>
   ${gp.map(e=>`<div class="cu-gr"><span>${esc(e.concepto)} <small>· ${cuF(e.fecha)}</small></span><span>${cuSel(e.pago||"",`gastoPago(${e.id},this.value)`)} ${cop(e.monto)} <button class="chip" onclick="gastoPagado(${e.id},true)">Pagado</button><button class="x" aria-label="Eliminar gasto" onclick="borrarGasto(${e.id})">×</button></span></div>`).join("")}
   <div class="cu-add"><input class="f" id="cuGn" placeholder="Concepto"><input class="f" id="cuGm" inputmode="numeric" placeholder="Monto">${cuSel("","").replace('class="cu-sel"','class="cu-sel" id="cuGp"')}<button class="chip" onclick="addGasto()">+ Agregar</button></div></details>`}
/* ===== Cuentas por compra: cada perfume de la compra sabe si se vendió, está en stock o salió como gasto ===== */
const cuSum=a=>a.reduce((x,y)=>x+y,0);
const cuOrd=()=>S.purchases.slice().sort((a,b)=>(a.fecha||"").localeCompare(b.fecha||"")||a.id-b.id);
const cuNom=pid=>{const p=P(pid);return p?p.name:"Producto"};
const cuVenta=pid=>{const p=P(pid);return p?Math.round(price(p)):0};
const cuFvOk=i=>i&&i.estado!=="anulada";
/* arma la lista de perfumes de cada compra (uno por unidad) y la repara si la compra se editó */
function cuUds(c){const ex=[];its(c).forEach(x=>{for(let k=0;k<(x.qty||0);k++)ex.push({pid:x.pid,c:x.costo||0})});
  let U=c.uds;if(!Array.isArray(U)||U.length!==ex.length||U.some((u,k)=>!u||u.pid!==ex[k].pid)){const old=(U||[]).slice();
    U=ex.map(e=>{const j=old.findIndex(o=>o&&o.pid===e.pid);return j>=0?old.splice(j,1)[0]:{pid:e.pid,e:"s",nv:1}});c.uds=U;c._cuMod=1}
  return ex}
/* revisa que cada perfume vendido siga en una factura válida; lo que sobre vuelve a stock */
function cuSync(){let mod=false;const cnt={};
  cuOrd().forEach(c=>{cuUds(c);if(c._cuMod){delete c._cuMod;mod=true}
    c.uds.forEach(u=>{if(u.e!=="v")return;const i=S.invoices.find(x=>x.id===u.fv),it=cuFvOk(i)&&i.items.find(x=>x.pid===u.pid&&!itServ(x)),k=u.fv+"|"+u.pid;
      if(!it||(cnt[k]||0)>=it.qty||(i.reserva&&!cuSale(i)&&!u.man)){u.e="s";delete u.fv;delete u.man;mod=true}else cnt[k]=(cnt[k]||0)+1})});
  const viejas=()=>S.invoices.filter(cuFvOk).slice().sort((a,b)=>(a.fecha||"").localeCompare(b.fecha||"")||String(a.id).localeCompare(String(b.id)));
  if(cfg("cuInit").v!==2&&cloudReady&&S.purchases.length&&S.invoices.length){if(cfg("cuInit").f===hoyL()||cfg("cuInit").f==="2026-10-22")S.purchases.forEach(c=>(c.uds||[]).forEach(u=>{if(u.e==="v"){u.e="s";delete u.fv}}));viejas().forEach(i=>cuAuto(i));setCfg("cuInit",{f:hoyL(),v:2});mod=true}
  /* perfumes nuevos de una compra: primero llenan las facturas que estaban esperando ese perfume */
  if(S.purchases.some(c=>(c.uds||[]).some(u=>u.nv))){if(cloudReady)viejas().forEach(i=>cuAuto(i,true));S.purchases.forEach(c=>(c.uds||[]).forEach(u=>delete u.nv));mod=true}
  if(mod)save()}
/* asigna sola cada línea de la factura al perfume en stock de la compra más vieja */
function cuAuto(i,ini){const msg=[];if(!cuFvOk(i)||(i.reserva&&!cuSale(i)))return msg;const O=cuOrd();O.forEach(cuUds);
  i.items.forEach(x=>{if(itServ(x))return;let ya=0;O.forEach(c=>c.uds.forEach(u=>{if(u.e==="v"&&u.fv===i.id&&u.pid===x.pid)ya++}));
    while(ya<x.qty){let hit=null;for(const c of O){const u=c.uds.find(u=>u.e==="s"&&u.pid===x.pid&&(!ini||u.nv));if(u){hit=[c,u];break}}
      if(!hit)break;hit[1].e="v";hit[1].fv=i.id;ya++;msg.push(cuNom(x.pid)+" → Compra "+cuNumDe(hit[0].id))}});
  return msg}
const cuNumDe=id=>{const k=cuOrd().findIndex(c=>c.id===id);return k+1};
/* reparte lo cobrado de una factura entre sus perfumes: primero los abonos dirigidos, luego el resto al de la compra más vieja */
function fvLineas(i){const it=i.items||[],br=it.map(x=>x.qty*x.price),sb=cuSum(br)||1,d=i.descuento||0,
  net=br.map(v=>Math.round(v-d*v/sb)),paid=net.map(()=>0),pz=(i.abonos||[]).map(()=>[]),pool=[];
  if(i.estado==="anulada")return{net,paid,pz};
  const vieja=li=>{let m="9999";cuOrd().forEach(c=>(c.uds||[]).forEach(u=>{if(u.e==="v"&&u.fv===i.id&&u.pid===it[li].pid&&(c.fecha||"")<m)m=c.fecha||""}));return m};
  const ord=it.map((_,k)=>k).sort((a,b)=>vieja(a).localeCompare(vieja(b))||a-b);
  (i.abonos||[]).forEach((a,k)=>{const li=a.pid!=null?it.findIndex(x=>x.pid===a.pid):-1;if(li<0)return pool.push([k,a.monto]);
    const t=Math.min(a.monto,net[li]-paid[li]);if(t>0){paid[li]+=t;pz[k].push([li,t])}if(a.monto-t>0)pool.push([k,a.monto-t])});
  const extra=cobradoF(i)-cuSum((i.abonos||[]).map(a=>a.monto));if(extra>0)pool.push([-1,extra]);
  pool.forEach(([k,r])=>{for(const li of ord){if(r<=0)break;const t=Math.min(r,net[li]-paid[li]);if(t>0){paid[li]+=t;r-=t;if(k>=0)pz[k].push([li,t])}}});
  return{net,paid,pz}}
function cuValor(u){const i=S.invoices.find(x=>x.id===u.fv);if(!cuFvOk(i))return{v:0,c:0};const li=i.items.findIndex(x=>x.pid===u.pid);if(li<0)return{v:0,c:0};
  const L=fvLineas(i),q=i.items[li].qty||1;return{v:L.net[li]/q,c:L.paid[li]/q,i}}
function cuDatos(c){const ex=cuUds(c),U=c.uds.map((u,k)=>({u,k,costo:ex[k].c})),V=U.filter(x=>x.u.e==="v").map(x=>({...x,...cuValor(x.u)})),St=U.filter(x=>x.u.e==="s"),G=U.filter(x=>x.u.e==="x");
  const inv=cuSum(U.filter(x=>x.u.e!=="x").map(x=>x.costo)),ven=cuSum(V.map(x=>x.v)),cob=cuSum(V.map(x=>x.c)),stv=cuSum(St.map(x=>cuVenta(x.u.pid)));
  return{U,V,St,G,inv,ven,cob,deb:ven-cob,gas:cuSum(G.map(x=>x.costo)),stv,gan:ven+stv-inv}}
const cuDias=f=>f?Math.max(0,difDias(hoyL(),f)):0;
function cuBloque(c){const r=cuDatos(c),R=Math.round;
  return `<div class="cu-k"><div><span>Compra</span><b>${cop(r.inv)}</b></div><div><span>Vendido</span><b>${cop(R(r.ven))}</b></div><div><span>Ganancia total</span><b class="cu-g">${cop(R(r.gan))}</b></div>
  <div><span>Cobrado</span><b>${cop(R(r.cob))}</b></div><div><span>Deben</span><b${r.deb>0.5?' class="cu-bad"':""}>${cop(R(r.deb))}</b></div><div><span>Gastos / regalos</span><b>${cop(r.gas)}</b></div></div>
  ${r.St.length?`<p class="cu-h">La ganancia incluye ${r.St.length} en stock que se vende${r.St.length>1?"n":""} en ${cop(r.stv)}</p>`:""}
  ${r.G.map(x=>`<p class="cu-gl">${esc(x.u.t||"Gasto")}: ${esc(cuNom(x.u.pid))} ${cop(x.costo)}${x.u.nota?" · "+esc(x.u.nota):""}</p>`).join("")}
  <label>Perfumes</label>
  ${r.U.map(x=>{const u=x.u;if(u.e==="v"){const v=cuValor(u);x.v=v;x.deb=v.v-v.c>0.5}return x}).sort((a,b)=>{const o=x=>x.u.e==="v"?(x.deb?0:1):x.u.e==="s"?2:3;return o(a)-o(b)}).map(x=>{const u=x.u;let info="",pill="",act=`cuCambiar(${c.id},${x.k});VOLVER=${c.id}`;
    if(u.e==="v"){const v=x.v,fi=v.i;info=` · ${esc(u.fv)} · ${x.deb?`<span class="cu-bad">${esc(fi?fi.cliente:"")} · ${cop(R(v.v))} · debe ${cop(R(v.v-v.c))}</span>`:`${esc(fi?fi.cliente:"")} · <span class="cu-ok">${cop(R(v.v))} · pagado</span>`}`;
      act=`verFactura('${u.fv}');VOLVER=${c.id}`;pill=`<span class="cu-r"><span class="pill g">Vendido</span><button class="li-lk" onclick="event.stopPropagation();cuCambiar(${c.id},${x.k});VOLVER=${c.id}">Cambiar</button></span>`}
    else if(u.e==="s"){info=` · se vende a ${cop(cuVenta(u.pid))} · hace ${cuDias(c.fecha)} días`;pill=`<span class="pill">En stock</span>`}
    else pill=`<span class="pill">${esc(u.t||"Gasto")}</span>`;
    return `<div class="cu-u" onclick="${act}"><div><b>${esc(cuNom(u.pid))}</b><small>Costó ${cop(x.costo)}${info}</small></div>${pill}</div>`}).join("")}
  <p class="cu-h">Toca un perfume vendido para ver su factura. "Cambiar" lo mueve de venta, a stock o a gasto.</p>`}
function cuStock(){cuSync();const RS=cuReservas(),L=[];cuOrd().forEach(c=>{const ex=cuUds(c);c.uds.forEach((u,k)=>{if(u.e==="s")L.push({c,u,k,costo:ex[k].c})})});
  return `<p class="cu-h">Perfumes que tienen en la mano, de qué compra salieron. No cambia el Inventario de la tienda.</p>`+(L.length?`<div class="cu-card">${L.map(x=>`<div class="cu-u" onclick="cuCambiar(${x.c.id},${x.k})"><div><b>${esc(cuNom(x.u.pid))}</b><small>Compra ${cuNumDe(x.c.id)} · costó ${cop(x.costo)} · se vende a ${cop(cuVenta(x.u.pid))} · hace ${cuDias(x.c.fecha)} días</small></div>${RS.un.get(x.u)?`<span class="pill g">Apartado · ${esc(RS.un.get(x.u))}</span>`:""}</div>`).join("")}</div>`:`<p class="empty">No hay perfumes en stock.</p>`)}
let CUS=null;
function cuCambiar(cid,k){const c=S.purchases.find(x=>x.id===cid);if(!c)return;const ex=cuUds(c),u=c.uds[k];CUS={cid,k};
  const fs=S.invoices.filter(i=>cuFvOk(i)&&i.items.some(x=>x.pid===u.pid));
  const tag=i=>{if(u.e==="v"&&u.fv===i.id)return "Esta";const q=i.items.find(x=>x.pid===u.pid).qty;let n=0,de=[];cuOrd().forEach(cc=>(cc.uds||[]).forEach(o=>{if(o.e==="v"&&o.fv===i.id&&o.pid===u.pid){n++;de.push("Compra "+cuNumDe(cc.id))}}));return n?de.join(", "):"Sin asignar"};
  openSheet(`<h3 class="t">${esc(cuNom(u.pid))}</h3><p class="hint">Compra ${cuNumDe(cid)} · costó ${cop(ex[k].c)}</p>
  <label>Ventas de ${esc(cuNom(u.pid))}</label>${fs.length?fs.map(i=>`<button class="cu-op${u.e==="v"&&u.fv===i.id?" on":""}" onclick="cuAsignar('${i.id}')"><span>${esc(i.id)} · ${esc(i.cliente)}</span><small>${tag(i)}</small></button>`).join(""):`<p class="hint">No hay ventas de este perfume.</p>`}
  ${u.e!=="s"?`<button class="btn-line" style="margin-top:10px" onclick="cuPoner('s')">Devolver a stock</button>`:""}
  <label>Sacar como gasto (sale de la compra, no da ganancia)</label>
  <div class="chips" id="cuT">${["Regalo","Garantía","Compra personal"].map(t=>`<button class="chip" aria-pressed="${u.e==="x"&&u.t===t}" onclick="cuTipo(this)">${t}</button>`).join("")}</div>
  <div id="cuGx" ${u.e==="x"?"":"hidden"}><input class="f" id="cuNo" placeholder="Nota (ej: regalo para publicidad)" value="${esc(u.nota||"")}" ${u.t==="Compra personal"?"hidden":""} style="margin-top:8px"><button class="primary" onclick="cuPoner('x')">Guardar</button></div>`)}
function cuTipo(b){document.querySelectorAll("#cuT .chip").forEach(x=>x.setAttribute("aria-pressed","false"));b.setAttribute("aria-pressed","true");$("cuGx").hidden=false;$("cuNo").hidden=b.textContent==="Compra personal"}
function cuRefresh(m){if(atab==="compras"&&CUS){renderAdmin();verCompra(CUS.cid)}else{closeSheet();if(atab==="inventario")aInv();else renderAdmin()}toast(m)}
function cuAsignar(fid){const c=S.purchases.find(x=>x.id===CUS.cid),u=c.uds[CUS.k],i=S.invoices.find(x=>x.id===fid);if(!i)return;
  const q=i.items.find(x=>x.pid===u.pid).qty;let ya=[];cuOrd().forEach(cc=>(cc.uds||[]).forEach(o=>{if(o!==u&&o.e==="v"&&o.fv===fid&&o.pid===u.pid)ya.push(o)}));
  if(ya.length>=q){const o=ya[ya.length-1];o.e="s";delete o.fv}
  delete u.t;delete u.nota;u.e="v";u.fv=fid;if(i.reserva&&!cuSale(i))u.man=1;save();cuRefresh("Asignado a "+fid)}
function cuPoner(e){const c=S.purchases.find(x=>x.id===CUS.cid),u=c.uds[CUS.k];
  if(e==="s"){u.e="s";delete u.fv;delete u.t;delete u.nota;delete u.man;save();return cuRefresh("Devuelto a stock")}
  const b=document.querySelector('#cuT .chip[aria-pressed="true"]');if(!b)return toast("Elige regalo, garantía o compra personal");
  const t=b.textContent,n=$("cuNo").value.trim();u.e="x";u.t=t;delete u.fv;if(t!=="Compra personal"&&n)u.nota=n;else delete u.nota;save();cuRefresh("Guardado como "+t.toLowerCase())}
/* texto del destino de un abono */
function abDest(i,k,L){L=L||fvLineas(i);const a=i.abonos[k],p=L.pz[k]||[];const n=p.map(([li,t])=>esc(cuNom(i.items[li].pid))+(p.length>1?" "+cop(t):"")).join(" + ");return (a.pid==null?"A la cuenta":"")+(n?(a.pid==null?" → ":"")+n:"")}
function formDestino(id,aid){const i=S.invoices.find(x=>x.id===id),a=(i.abonos||[]).find(x=>x.id===aid);if(!a)return;
  $("abForm").innerHTML=`<label style="margin-top:10px">Abono de ${cop(a.monto)} del ${fcorta(a.dia)}: ¿a qué va?</label>${abOpts(i,a.pid)}
  <div class="two" style="margin-top:8px"><button class="btn-gold" style="margin:0" onclick="guardarDestino('${id}',${aid})">Guardar</button><button class="btn-line" onclick="verFactura('${id}',1)">Cancelar</button></div>`;$("abForm").scrollIntoView({block:"nearest"})}
function abOpts(i,sel){return `<select class="f" id="abD"><option value="">A la cuenta (va al perfume más viejo)</option>${i.items.map(x=>`<option value="${x.pid}" ${sel===x.pid?"selected":""}>${esc(x.name)}</option>`).join("")}</select>`}
function guardarDestino(id,aid){const i=S.invoices.find(x=>x.id===id),a=(i.abonos||[]).find(x=>x.id===aid);if(!a)return;const v=$("abD").value;
  if(v)a.pid=+v;else delete a.pid;addLog(i,[`Abono de ${cop(a.monto)} va a: ${v?cuNom(+v):"la cuenta"}`]);save();verFactura(id,1);toast("Abono actualizado")}

/* ===== Caja y cuentas con socios ===== */
const ahoraISO=()=>new Date().toISOString();
const fHora=iso=>{const d=new Date(iso);return d.toLocaleDateString("es-CO",{day:"numeric",month:"short"})+" · "+d.toLocaleTimeString("es-CO",{hour:"numeric",minute:"2-digit"})};
function cajaMov(t,m,c,ref){S.caja=S.caja||[];S.caja.push({id:Date.now()+Math.floor(Math.random()*1000),f:ahoraISO(),t,m:Math.round(m),c,ref:ref||null,u:quien()})}
const cajaSaldo=()=>(S.caja||[]).reduce((a,x)=>a+(x.t==="in"?x.m:-x.m),0);
function socAdd(quien_,m,c,compra,ref){S.socios=S.socios||[];S.socios.push({id:Date.now()+Math.floor(Math.random()*1000),f:ahoraISO(),quien:quien_,m:Math.round(m),c,compra:compra||null,ref:ref||null,u:quien()})}
/* arranque (26/10): lo que la empresa les debe por las compras 8 y 9 */
function cajaInit(){if(cfg("cajaInit").f||!cloudReady||!isAdmin())return;const c8=1792553250305,c9=1792727902262,ok=id=>S.purchases.some(c=>c.id===id);
  if(ok(c8)){socAdd("Juan",20000,"Compra 8",c8);socAdd("Camilo",20000,"Compra 8",c8)}
  if(ok(c9)){socAdd("Juan",202500,"Compra 9",c9);socAdd("Camilo",202500,"Compra 9",c9)}
  setCfg("cajaInit",{f:hoyL()});save()}
let CJ={mv:false,form:null};
function cajaHTML(){const sal=cajaSaldo(),L=(S.caja||[]).slice().sort((a,b)=>b.f.localeCompare(a.f)),soc=S.socios||[],pend=soc.filter(x=>!x.pag),pagos=soc.filter(x=>x.pag).sort((a,b)=>b.pag.f.localeCompare(a.pag.f));
  const tq=n=>pend.filter(x=>x.quien===n).reduce((a,x)=>a+x.m,0);
  const mv=x=>`<div class="cj-r"><div><b>${esc(x.c)}</b><small>${fHora(x.f)}${x.u?" · "+esc(x.u):""}</small></div><span class="${x.t==="in"?"cu-ok":"cu-bad"}">${x.t==="in"?"+":"−"} ${cop(x.m)}</span>${x.ref?"":`<button class="x" aria-label="Quitar movimiento" onclick="cajaQuitar(${x.id})">×</button>`}</div>`;
  const gm=S.expenses.filter(e=>month(e.fecha||"")===month(today()));
  return `<div class="cj-top"><span>En caja</span><b class="${sal<0?"cu-bad":""}">${cop(sal)}</b>
   <div class="two" style="margin-top:10px"><button class="btn-line" style="margin:0" onclick="CJ.form=CJ.form==='in'?null:'in';aConta()">+ Entrada</button><button class="btn-line" style="margin:0" onclick="CJ.form=CJ.form==='out'?null:'out';aConta()">− Salida</button></div>
   ${CJ.form?`<div class="cj-f"><input class="f" id="cjC" placeholder="${CJ.form==="in"?"Concepto (ej: Camilo entrega plata)":"Concepto (ej: pago domicilio)"}"><input class="f" id="cjM" inputmode="numeric" placeholder="Valor"><button class="primary" style="margin:0" onclick="cajaManual()">Guardar ${CJ.form==="in"?"entrada":"salida"}</button></div>`:""}</div>
  <details class="cj-box cj-mv"${CJ.mv?" open":""} ontoggle="CJ.mv=this.open"><summary><h4>Movimientos${L.length?" ("+L.length+")":""}</h4></summary>${L.length?L.map(mv).join(""):`<p class="hint" style="margin:6px 0 0">Todavía no hay movimientos. Los abonos y pagos de facturas entran solos.</p>`}</details>
  <div class="cj-box"><div class="cj-hd"><h4>Cuentas con socios</h4><button class="btn-line cj-add" onclick="const f=$('soF');f.hidden=!f.hidden">+ Anotar</button></div>
   <div class="cj-f" id="soF" hidden><div class="chips" id="soQ"><button class="chip" aria-pressed="false" onclick="chipUno(this)">Juan</button><button class="chip" aria-pressed="false" onclick="chipUno(this)">Camilo</button></div><input class="f" id="soC" placeholder="Concepto (ej: puso plata para la compra 15)"><input class="f" id="soM" inputmode="numeric" placeholder="Valor"><button class="primary" style="margin:0" onclick="socNuevo()">Anotar</button></div>
   <div class="cu-k" style="grid-template-columns:1fr 1fr"><div><span>La empresa le debe a Juan</span><b class="${tq("Juan")?"cu-bad":""}">${cop(tq("Juan"))}</b></div><div><span>La empresa le debe a Camilo</span><b class="${tq("Camilo")?"cu-bad":""}">${cop(tq("Camilo"))}</b></div></div>
   ${pend.length?(()=>{const G=socGrupos(pend),V=CJ.mas?G:G.slice(0,5);CJ.ab=CJ.ab||{};return V.map(([c,l])=>`<div class="cj-g2${CJ.ab[c]?" open":""}"><button class="cj-gh2" onclick="CJ.ab['${esc(c).replace(/'/g,"")}']=!CJ.ab['${esc(c).replace(/'/g,"")}'];aConta()"><span class="ar">${CJ.ab[c]?"▾":"▸"}</span><span class="n">${esc(c)}</span><span class="who">${l.map(x=>esc(x.quien)).join(" · ")}</span><b>${cop(l.reduce((a,x)=>a+x.m,0))}</b></button>
     ${CJ.ab[c]?`<div class="cj-gb">${l.map(x=>`<div class="cj-r"><div><b>${esc(x.quien)}</b><small>Anotado ${fHora(x.f)}</small></div><span>${cop(x.m)}</span><button class="chip" onclick="socPagar(${x.id})">Pagado</button></div>`).join("")}</div>`:""}</div>`).join("")+(G.length>5?`<button class="li-lk" style="margin-top:10px" onclick="CJ.mas=!CJ.mas;aConta()">${CJ.mas?"Ver menos":"Ver más ("+(G.length-5)+")"}</button>`:"")})():`<p class="hint" style="margin:8px 0 0">La empresa no le debe nada a nadie.</p>`}
   ${pagos.length?`<details style="margin-top:8px"><summary class="li-lk">Pagados (${pagos.length})</summary>${pagos.map(x=>`<div class="cj-r cj-pag"><div><b>${esc(x.quien)} · ${esc(x.c)}</b><small>Pagado ${fHora(x.pag.f)}${x.pag.caja?" · salió de la caja":" · fuera de la caja"}</small></div><span>${cop(x.m)}</span><button class="li-lk" onclick="socDeshacer(${x.id})">Deshacer</button></div>`).join("")}</details>`:""}</div>
  <div class="cj-box"><h4>Gastos</h4>
   <div class="cj-f" style="margin-top:6px"><input class="f" id="gaC" placeholder="Concepto (ej: publicidad, domicilio)"><input class="f" id="gaM" inputmode="numeric" placeholder="Valor">
   <label style="margin:2px 0 0">¿Quién lo pagó?</label><div class="chips" id="gaP">${["Caja","Juan","Camilo"].map(o=>`<button class="chip" aria-pressed="false" onclick="chipUno(this)">${o}</button>`).join("")}</div>
   <button class="primary" style="margin:0" onclick="addGasto()">Anotar gasto</button></div>
   ${gm.length?`<p class="hint" style="margin:10px 0 0">Este mes</p>`+gm.map(e=>`<div class="cj-r"><div><b>${esc(e.concepto)}</b><small>${cuF(e.fecha)} · ${e.pago==="Caja"?"salió de la caja":"lo puso "+esc(e.pago||"—")}</small></div><span>${cop(e.monto)}</span><button class="x" aria-label="Eliminar gasto" onclick="borrarGasto(${e.id})">×</button></div>`).join(""):""}</div>`}
/* agrupa por compra o concepto: Compra 8 (Juan, Camilo), Compra 9 (Juan, Camilo)... */
function socGrupos(l){const g=new Map(),num_=x=>x.compra?cuNumDe(x.compra):1e6,ord=(a,b)=>num_(a)-num_(b)||a.f.localeCompare(b.f);
  l.slice().sort(ord).forEach(x=>{const k=x.compra?"Compra "+cuNumDe(x.compra):x.c;if(!g.has(k))g.set(k,[]);g.get(k).push(x)});
  g.forEach(v=>v.sort((a,b)=>(a.quien==="Juan"?0:1)-(b.quien==="Juan"?0:1)));return [...g]}
function chipUno(b){b.parentNode.querySelectorAll(".chip").forEach(x=>x.setAttribute("aria-pressed","false"));b.setAttribute("aria-pressed","true")}
function cajaManual(){const c=$("cjC").value.trim(),m=num($("cjM").value);if(!c||!m)return toast("Escribe concepto y valor");cajaMov(CJ.form,m,c,null);const t=CJ.form;CJ.form=null;save();aConta();toast(t==="in"?"Entrada guardada":"Salida guardada")}
function cajaQuitar(id){if(!confirm("¿Quitar este movimiento de la caja?"))return;S.caja=(S.caja||[]).filter(x=>x.id!==id);save();aConta()}
function socPagar(id){const x=(S.socios||[]).find(y=>y.id===id);if(!x)return;const deCaja=confirm(`¿Le pagaron a ${x.quien} ${cop(x.m)} (${x.c}) con plata de la caja?\n\nAceptar: sí, se resta de la caja.\nCancelar: se pagó por fuera de la caja.`);
  x.pag={f:ahoraISO(),caja:deCaja,u:quien()};if(deCaja)cajaMov("out",x.m,`Pago a ${x.quien} · ${x.c}`,{soc:id});save();aConta();toast("Marcado como pagado")}
function socDeshacer(id){const x=(S.socios||[]).find(y=>y.id===id);if(!x)return;delete x.pag;S.caja=(S.caja||[]).filter(m=>!(m.ref&&m.ref.soc===id));save();aConta()}
function socNuevo(){const b=document.querySelector('#soQ .chip[aria-pressed="true"]'),c=$("soC").value.trim(),m=num($("soM").value);if(!b)return toast("Elige Juan o Camilo");if(!c||!m)return toast("Escribe concepto y valor");socAdd(b.textContent,m,c,null);save();aConta();toast("Anotado")}
/* en cada compra: lo que la empresa debe por esa compra */
function socCompra(c){const L=(S.socios||[]).filter(x=>x.compra===c.id);
  return `${L.length?`<div class="ap-l">${L.map(x=>`<span class="${x.pag?"ap-pag":""}">Aporte ${esc(x.quien)} ${cop(x.m)}${x.pag?" · devuelto":""}</span>`).join("")}</div>`:""}
  <div class="ap-f" id="apF" hidden><div class="chips" id="scQ"><button class="chip" aria-pressed="false" onclick="chipUno(this)">Juan</button><button class="chip" aria-pressed="false" onclick="chipUno(this)">Camilo</button></div><input class="f" id="scM" inputmode="numeric" placeholder="Valor que puso"><button class="primary" style="margin:0" onclick="socCompraAdd(${c.id})">Anotar aporte</button></div>`}
function socCompraAdd(cid){const b=document.querySelector('#scQ .chip[aria-pressed="true"]'),m=num($("scM").value);if(!b)return toast("Elige Juan o Camilo");if(!m)return toast("Escribe el valor");
  socAdd(b.textContent,m,"Compra "+cuNumDe(cid),cid);cajaCompras();save();verCompra(cid);toast("Anotado: la empresa le debe a "+b.textContent)}

/* compras desde que arrancó la caja (26/10 10 pm): "Nequi" = la pagó la empresa y sale de la caja; Juan o Camilo = la empresa se la debe */
const CAJA_DESDE=Date.UTC(2026,9,27,3,0);
function cajaCompras(){if(!isAdmin()||!cloudReady)return false;let mod=false;S.caja=S.caja||[];S.socios=S.socios||[];
  S.purchases.filter(c=>c.id>=CAJA_DESDE).forEach(c=>{const tot=pTotal(c),nom="Compra "+cuNumDe(c.id),mv=S.caja.find(m=>m.ref&&m.ref.compra===c.id),so=S.socios.find(x=>x.ref&&x.ref.compraPago===c.id);
    if(c.pago==="Nequi"){/* si Juan o Camilo pusieron una parte ("Anotar quién puso plata"), de la caja sale solo el resto */
      const ap=S.socios.filter(x=>x.compra===c.id&&!(x.ref&&x.ref.compraPago)).reduce((a,x)=>a+x.m,0),out=Math.max(0,tot-ap),txt=`${nom} · ${c.proveedor||"proveedor"} (pagó la empresa${ap?" "+cop(out)+" de "+cop(tot):""})`;
      if(!out){if(mv){S.caja=S.caja.filter(m=>m!==mv);mod=true}}
      else if(!mv){S.caja.push({id:Date.now()+Math.floor(Math.random()*1000),f:new Date(c.id).toISOString(),t:"out",m:out,c:txt,ref:{compra:c.id},u:quien()});mod=true}
      else if(mv.m!==out||mv.c!==txt){mv.m=out;mv.c=txt;mod=true}
      if(so&&!so.pag){S.socios=S.socios.filter(x=>x!==so);mod=true}}
    else{if(mv){S.caja=S.caja.filter(m=>m!==mv);mod=true}
      if(c.pago==="Juan"||c.pago==="Camilo"){if(!so){S.socios.push({id:Date.now()+Math.floor(Math.random()*1000),f:new Date(c.id).toISOString(),quien:c.pago,m:tot,c:nom,compra:c.id,ref:{compraPago:c.id},u:quien()});mod=true}
        else if(!so.pag&&(so.quien!==c.pago||so.m!==tot)){so.quien=c.pago;so.m=tot;mod=true}}
      else if(so&&!so.pag){S.socios=S.socios.filter(x=>x!==so);mod=true}}});
  return mod}

/* facturas nuevas: el perfume queda apartado y solo sale del stock de la compra al marcar Enviado o Entregado */
const cuSale=i=>["enviado","entregado"].includes(envOf(i));
function cuEnvio(i){if(!i.reserva)return;cuSync();cuAuto(i)}
function cuReservas(){const fv={},un=new Map(),O=cuOrd();O.forEach(cuUds);
  const libres=[];O.forEach(c=>c.uds.forEach(u=>{if(u.e==="s")libres.push(u)}));
  S.invoices.filter(i=>i.reserva&&cuFvOk(i)&&!cuSale(i)).sort((a,b)=>(a.fecha||"").localeCompare(b.fecha||"")||String(a.id).localeCompare(String(b.id))).forEach(i=>{fv[i.id]={};
    i.items.forEach(x=>{if(itServ(x))return;let ya=0;O.forEach(c=>c.uds.forEach(u=>{if(u.e==="v"&&u.fv===i.id&&u.pid===x.pid)ya++}));let ok=ya,need=x.qty-ya;
      for(const u of libres){if(need<=0)break;if(u.pid===x.pid&&!un.has(u)){un.set(u,i.id);ok++;need--}}
      fv[i.id][x.pid]={ok,falta:Math.max(0,need)}})});
  return{fv,un}}
function reservaBox(i){if(!i.reserva||!cuFvOk(i)||cuSale(i)||!isAdmin())return "";const r=cuReservas().fv[i.id]||{};
  return `<div class="rs-box">${i.items.map(x=>{const v=r[x.pid]||{ok:0,falta:x.qty};return `<div class="rs-r"><span>${esc(x.name)}${x.qty>1?" ×"+x.qty:""}</span>${v.falta?`<span class="pill bad">Falta comprar${x.qty>1?" "+v.falta:""}</span>`:`<span class="pill ok">En stock</span>`}</div>`}).join("")}</div>`}

/* ¿lo tenemos en stock? (solo para pedidos sin enviar) */
let RSC=null,RST=0;const rsCache=()=>{if(!RSC||Date.now()-RST>1500){RSC=cuReservas();RST=Date.now()}return RSC};
/* por perfume: cuántos de esa factura tenemos (apartados o ya asignados de una compra) */
function stockItems(i){const r=rsCache().fv[i.id];return i.items.filter(x=>!itServ(x)).map(x=>{let ok;if(r&&r[x.pid])ok=r[x.pid].ok;else{ok=0;S.purchases.forEach(c=>(c.uds||[]).forEach(u=>{if(u.e==="v"&&u.fv===i.id&&u.pid===x.pid)ok++}))}return{name:x.name,qty:x.qty,ok:Math.min(ok,x.qty)}})}
function stockPill(i){if(!isAdmin()||i.estado==="anulada"||cuSale(i)||!S.purchases.length)return "";if(!stockItems(i).some(x=>x.ok))return "";
  return ` <span class="pill ok st-pill" role="button" tabindex="0" onclick="stockLista(event,'${i.id}')">En stock</span>`}
function stockLista(ev,id){ev.stopPropagation();const row=ev.target.closest(".row"),nx=row&&row.nextElementSibling;
  if(nx&&nx.classList.contains("st-list")){nx.remove();return}const i=S.invoices.find(x=>x.id===id);if(!i||!row)return;
  const d=document.createElement("div");d.className="st-list";d.innerHTML=stockItems(i).map(x=>`<div><span>${esc(x.name)}${x.qty>1?" ×"+x.qty:""}</span>${x.ok>=x.qty?`<b class="cu-ok">En stock</b>`:x.ok?`<b class="cu-ok">${x.ok} de ${x.qty} en stock</b>`:`<b class="st-no">Falta comprar</b>`}</div>`).join("");row.after(d)}
/* en el formulario: cuántos hay libres de ese perfume (sin apartar para otra factura) */
function libresDe(pid,fid){const R=rsCache();let n=0;S.purchases.forEach(c=>(c.uds||[]).forEach(u=>{if(u.pid!==pid)return;if(u.e==="s"&&(!R.un.get(u)||R.un.get(u)===fid))n++;else if(fid&&u.e==="v"&&u.fv===fid)n++}));return n}
const libresTxt=(pid,fid)=>{if(!isAdmin()||!S.purchases.length||esServ(P(pid)))return "";const n=libresDe(pid,fid);return `<small class="st-tag ${n?"ok":""}">${n?"En stock ("+n+")":"Sin stock"}</small>`};
