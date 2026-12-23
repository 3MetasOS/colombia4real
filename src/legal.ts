/* Privacy, terms and manifesto copy, EN + ES. Plain and honest:
   only practices that actually exist on this static site are stated. */
export interface LegalDoc {
  title: string;
  description: string;
  kicker: string;
  intro: string;
  sections: { h: string; p: string[] }[];
}
type DocKey = 'privacy' | 'terms' | 'manifesto';

export const LEGAL: Record<'en' | 'es', Record<DocKey, LegalDoc>> = {
  en: {
    privacy: {
      title: 'Privacy — Colombia4real',
      description: 'Colombia4real privacy policy: a static site with no accounts and no analytics. What little data exists, where it lives, and how to reach us.',
      kicker: 'Privacy',
      intro: 'Short version: this is a static website. There are no accounts, no analytics, no advertising trackers, and nothing to sign up for. Here is the whole picture, plainly.',
      sections: [
        { h: 'What we collect', p: [
          'Nothing directly. Colombia4real has no user accounts, no forms that send us your data, no newsletter signup on this site, and no analytics or advertising scripts. We do not sell or share personal data, because we do not have any.',
          'The one thing stored on your device is your language choice (English or Spanish), kept in your browser\u2019s localStorage under the key c4r-lang so the site remembers it. It never leaves your browser, and clearing your browser storage removes it.',
        ] },
        { h: 'Hosting logs', p: [
          'The site is hosted on Cloudflare Pages. Like any web host, Cloudflare processes technical request data (IP address, browser type, pages requested) to serve the site, protect it from abuse, and keep it fast. That processing is governed by Cloudflare\u2019s own privacy policy. We do not use those logs to profile visitors.',
        ] },
        { h: 'Downloads and share links', p: [
          'Sticker files and gallery images are plain downloads; downloading them tells us nothing about you beyond the hosting log above. The “Let me Colombia that for you” generator builds its link in your browser — the question you type goes into the link you copy, and nowhere else. If you send that link to someone, they see the question, because that is the joke working as intended.',
        ] },
        { h: 'GitHub', p: [
          'Colombia4real is open source on GitHub (3MetasOS/colombia4real). If you open an issue or pull request there — to contribute a phrase, report an error, or raise a rights concern — GitHub processes your account data under GitHub\u2019s privacy policy, and what you post is public. Contributor avatars shown on this site are loaded from GitHub.',
          'Gallery images come from Wikimedia Commons and are shown with their author and licence; the credit links take you to Commons.',
        ] },
        { h: 'Contact and takedown', p: [
          'Questions about privacy, or a rights/takedown concern about anything published here: open an issue on the GitHub repo. For rights claims we remove first and investigate second, per our content rules.',
          'If any of this changes — for example, if analytics are ever added — this page will say so before it happens, not after.',
        ] },
      ],
    },
    terms: {
      title: 'Terms of use — Colombia4real',
      description: 'Colombia4real terms of use: open licences (code MIT, content CC BY-SA), content rules, no warranty, generator acceptable use, and takedown.',
      kicker: 'Terms of use',
      intro: 'Plain terms for a plain site. Colombia4real is an open-source project sponsored by 3Metas. Using the site means accepting the following.',
      sections: [
        { h: 'Licences: take it, share it, credit it', p: [
          'The site\u2019s code is MIT-licensed. The content — phrases, facts, corrections, turnarounds, stickers and text — is licensed CC BY-SA 4.0: share it and adapt it, including commercially, with attribution and under the same licence.',
          'Gallery images and video keep their own licences (CC BY, CC BY-SA or public domain, via Wikimedia Commons). Each item shows its author, licence and source; follow that licence and keep the credit line.',
        ] },
        { h: 'Content rules govern contributions', p: [
          'Our CONTENT_RULES.md is part of these terms. The short version: the maintainers decide what publishes; all content must be free of rights problems; and if we cannot check the original source and the rights to use something, we will not publish it — no exceptions. Submitting content creates no right to be published.',
          'By contributing, you grant your contribution under the licences above and warrant you have the right to do so.',
        ] },
        { h: 'The generator and share links', p: [
          '“Let me Colombia that for you” links encode the question you type. Use them to answer ignorance with humour, not to harass a person. Do not use the site, its stickers or its generator to target, threaten or defame anyone, and do not present generated links as statements by Colombia4real or 3Metas.',
        ] },
        { h: 'Accuracy and no warranty', p: [
          'We check facts and carry sources (“receipts”), and we correct exaggerations in the entry itself. Even so, the site is provided as is, without warranty of any kind. Phrases come with register notes; if you use “¡qué chimba!” in a job interview, that one is on you.',
          'Screen corrections are criticism and commentary about published works, offered in good faith with sources. Trademarks and titles belong to their owners; naming a film to correct it is not an endorsement by or of anyone.',
        ] },
        { h: 'Takedown and changes', p: [
          'If you hold rights in something published here and believe it was used wrongly, open an issue on the GitHub repo. We remove first and investigate second.',
          'These terms may change as the project grows; the version on this page is the current one. The project is sponsored by 3Metas; sponsorship does not make 3Metas the author of community contributions.',
        ] },
      ],
    },
    manifesto: {
      title: 'Manifesto — Colombia4real',
      description: 'Why Colombia4real exists: the world met Colombia through a cartel. Meet the country — in its own words, open source, sponsored by 3Metas.',
      kicker: 'Manifesto',
      intro: 'The world met Colombia through a cartel. Meet the country.',
      sections: [
        { h: 'One story is not a country', p: [
          'For forty years, screens abroad have told one Colombian story: cocaine, violence, a kingpin with good lines. It is a small, old slice of a country of fifty million people — and it is the slice the world memorised. Ask a stranger about Colombia and you will hear a name we are tired of hearing, from a series we did not make.',
          'We decided to stop complaining about that story and start telling the rest of it.',
        ] },
        { h: 'Colombia, in its own words', p: [
          'The real Colombia is not a press release. It is a grandmother in Bogotá asking if you left on horseback. It is “no dar papaya” in Medellín, “¿ajá, y qué?” on the Caribbean coast, “mir\u00e1, ve” in Cali. It is a Nobel laureate and a NASA engineer, a pacemaker on a cart and cable cars as mass transit, a river of five colours and the tallest palm trees on Earth.',
          'So we collect it the way Colombians actually live it: region by region, phrase by phrase, joke by joke — each phrase with its animation, its English and French twin, and a sticker, because that is how people actually talk now.',
        ] },
        { h: 'And when the screen lies, we say so', p: [
          'Movies keep filming “Bogotá” in Mexico City, teaching tourists to say “Cartageña”, and introducing Colombians as cousins of a murderer. Our ¡No jodas! section corrects the record, with receipts: what they show, what is wrong, what is true. Fairly — when a Colombian defends the work, we say that too. And when a film gets Colombia right, we celebrate it louder.',
          'The same goes for the party, the office and passport control. “Say it back” exists so the next Colombian asked if they live in trees has the answer ready: funny first, firm if needed, fact if they actually want to learn.',
        ] },
        { h: 'Open source, because no one owns a country\u2019s story', p: [
          'Colombia4real is open source — the whole site, not just the sayings. Anyone can add a phrase from their region, a fact we missed, a correction with receipts, a photo with clean rights, a translation, a better design. Contributors are credited. The rules are clear and they do not bend: we decide what publishes, everything must be free of rights problems, and if the original source and rights cannot be checked, it does not go up.',
          'That openness is the point. A country\u2019s story told by one team is just another series. Told by everyone, corrected by everyone, it starts to be true.',
        ] },
        { h: 'Sponsored by 3Metas, built by Colombians', p: [
          'Colombia4real is sponsored by 3Metas, a Colombian company that builds technology and believes Colombia\u2019s best export was never what the series say it was. It is our people, our humour, our words.',
          '¿Qué más? Come in. The door is open — and yes, somebody left it that way on purpose this time.',
        ] },
      ],
    },
  },
  es: {
    privacy: {
      title: 'Privacidad — Colombia4real',
      description: 'Política de privacidad de Colombia4real: un sitio estático sin cuentas ni analítica. Qué datos existen, dónde viven y cómo contactarnos.',
      kicker: 'Privacidad',
      intro: 'Versión corta: este es un sitio web estático. No hay cuentas, no hay analítica, no hay rastreadores publicitarios y no hay nada a qué suscribirse. Aquí está el panorama completo, sin rodeos.',
      sections: [
        { h: 'Qué recogemos', p: [
          'Nada directamente. Colombia4real no tiene cuentas de usuario, ni formularios que nos envíen tus datos, ni suscripción a boletín en este sitio, ni scripts de analítica o publicidad. No vendemos ni compartimos datos personales, porque no tenemos ninguno.',
          'Lo único que se guarda en tu dispositivo es tu elección de idioma (inglés o español), en el localStorage de tu navegador bajo la clave c4r-lang, para que el sitio la recuerde. Nunca sale de tu navegador, y borrar el almacenamiento del navegador la elimina.',
        ] },
        { h: 'Registros del alojamiento', p: [
          'El sitio está alojado en Cloudflare Pages. Como cualquier alojamiento web, Cloudflare procesa datos técnicos de las solicitudes (dirección IP, tipo de navegador, páginas pedidas) para servir el sitio, protegerlo del abuso y mantenerlo rápido. Ese procesamiento se rige por la política de privacidad de Cloudflare. No usamos esos registros para perfilar visitantes.',
        ] },
        { h: 'Descargas y enlaces para compartir', p: [
          'Los stickers y las imágenes de la galería son descargas simples; descargarlos no nos dice nada de ti más allá del registro de alojamiento. El generador “Déjame Colombia eso por ti” construye su enlace en tu navegador: la pregunta que escribes va dentro del enlace que copias, y a ningún otro lugar. Si le envías ese enlace a alguien, verá la pregunta, porque así funciona el chiste.',
        ] },
        { h: 'GitHub', p: [
          'Colombia4real es código abierto en GitHub (3MetasOS/colombia4real). Si abres un issue o un pull request allí —para aportar una frase, reportar un error o plantear un reclamo de derechos— GitHub procesa los datos de tu cuenta bajo su política de privacidad, y lo que publiques es público. Los avatares de colaboradores que se muestran en este sitio se cargan desde GitHub.',
          'Las imágenes de la galería vienen de Wikimedia Commons y se muestran con su autor y su licencia; los enlaces de crédito te llevan a Commons.',
        ] },
        { h: 'Contacto y retiro de contenido', p: [
          'Preguntas sobre privacidad, o un reclamo de derechos sobre algo publicado aquí: abre un issue en el repositorio de GitHub. En reclamos de derechos retiramos primero e investigamos después, según nuestras reglas de contenido.',
          'Si algo de esto cambia —por ejemplo, si algún día se agrega analítica— esta página lo dirá antes de que ocurra, no después.',
        ] },
      ],
    },
    terms: {
      title: 'Términos de uso — Colombia4real',
      description: 'Términos de uso de Colombia4real: licencias abiertas (código MIT, contenido CC BY-SA), reglas de contenido, sin garantía, uso aceptable del generador y retiro de contenido.',
      kicker: 'Términos de uso',
      intro: 'Términos claros para un sitio claro. Colombia4real es un proyecto de código abierto patrocinado por 3Metas. Usar el sitio significa aceptar lo siguiente.',
      sections: [
        { h: 'Licencias: tómalo, compártelo, da el crédito', p: [
          'El código del sitio tiene licencia MIT. El contenido —frases, datos, correcciones, respuestas, stickers y texto— tiene licencia CC BY-SA 4.0: compártelo y adáptalo, incluso comercialmente, dando el crédito y bajo la misma licencia.',
          'Las imágenes y videos de la galería conservan sus propias licencias (CC BY, CC BY-SA o dominio público, vía Wikimedia Commons). Cada pieza muestra su autor, su licencia y su fuente; sigue esa licencia y conserva el crédito.',
        ] },
        { h: 'Las reglas de contenido rigen las contribuciones', p: [
          'Nuestro CONTENT_RULES.md hace parte de estos términos. La versión corta: los mantenedores deciden qué se publica; todo contenido debe estar libre de problemas de derechos; y si no podemos verificar la fuente original y los derechos de uso de algo, no lo publicamos, sin excepciones. Enviar contenido no crea ningún derecho a ser publicado.',
          'Al contribuir, otorgas tu contribución bajo las licencias anteriores y garantizas que tienes derecho a hacerlo.',
        ] },
        { h: 'El generador y los enlaces para compartir', p: [
          'Los enlaces de “Déjame Colombia eso por ti” llevan dentro la pregunta que escribes. Úsalos para responder a la ignorancia con humor, no para acosar a una persona. No uses el sitio, sus stickers ni su generador para atacar, amenazar o difamar a nadie, y no presentes los enlaces generados como declaraciones de Colombia4real o de 3Metas.',
        ] },
        { h: 'Exactitud y ausencia de garantía', p: [
          'Verificamos los datos y llevamos fuentes (“recibos”), y corregimos las exageraciones en la propia entrada. Aun así, el sitio se ofrece tal cual, sin garantía de ningún tipo. Las frases traen notas de registro; si usas “¡qué chimba!” en una entrevista de trabajo, eso va por tu cuenta.',
          'Las correcciones de pantalla son crítica y comentario sobre obras publicadas, ofrecidos de buena fe y con fuentes. Las marcas y títulos pertenecen a sus dueños; nombrar una película para corregirla no es un respaldo de nadie ni hacia nadie.',
        ] },
        { h: 'Retiro de contenido y cambios', p: [
          'Si tienes derechos sobre algo publicado aquí y crees que se usó mal, abre un issue en el repositorio de GitHub. Retiramos primero e investigamos después.',
          'Estos términos pueden cambiar a medida que crece el proyecto; la versión de esta página es la vigente. El proyecto está patrocinado por 3Metas; el patrocinio no convierte a 3Metas en autora de las contribuciones de la comunidad.',
        ] },
      ],
    },
    manifesto: {
      title: 'Manifiesto — Colombia4real',
      description: 'Por qué existe Colombia4real: el mundo conoció a Colombia por un cartel. Conoce el país, en sus propias palabras, código abierto, patrocinado por 3Metas.',
      kicker: 'Manifiesto',
      intro: 'El mundo conoció a Colombia por un cartel. Conoce el país.',
      sections: [
        { h: 'Una historia no es un país', p: [
          'Por cuarenta años, las pantallas de afuera han contado una sola historia colombiana: cocaína, violencia, un capo con buenas frases. Es una tajada pequeña y vieja de un país de cincuenta millones de personas, y es la tajada que el mundo memorizó. Pregúntale a un extraño por Colombia y oirás un nombre que estamos cansados de oír, de una serie que no hicimos nosotros.',
          'Decidimos dejar de quejarnos de esa historia y empezar a contar el resto.',
        ] },
        { h: 'Colombia, en sus propias palabras', p: [
          'La Colombia real no es un comunicado de prensa. Es una abuela en Bogotá preguntando si saliste a caballo. Es “no dar papaya” en Medellín, “¿ajá, y qué?” en la costa Caribe, “mirá, ve” en Cali. Es un premio Nobel y una ingeniera de la NASA, un marcapasos en un carrito y cable aéreo como transporte masivo, un río de cinco colores y las palmas más altas del planeta.',
          'Por eso la recogemos como la viven los colombianos: región por región, frase por frase, chiste por chiste, cada frase con su animación, su gemelo en inglés y francés, y un sticker, porque así habla la gente ahora.',
        ] },
        { h: 'Y cuando la pantalla miente, lo decimos', p: [
          'Las películas siguen filmando “Bogotá” en Ciudad de México, enseñando a los turistas a decir “Cartageña” y presentando a los colombianos como primos de un asesino. Nuestra sección ¡No jodas! corrige el registro, con recibos: lo que muestran, lo que está mal, lo que es verdad. Con justicia: cuando un colombiano defiende la obra, también lo decimos. Y cuando una película acierta con Colombia, la celebramos más duro.',
          'Lo mismo vale para la fiesta, la oficina y migración. “Respóndeles” existe para que el próximo colombiano al que le pregunten si vive en los árboles tenga la respuesta lista: graciosa primero, firme si hace falta, con el dato si de verdad quieren aprender.',
        ] },
        { h: 'Código abierto, porque la historia de un país no tiene dueño', p: [
          'Colombia4real es código abierto: todo el sitio, no solo los dichos. Cualquiera puede agregar una frase de su región, un dato que nos faltó, una corrección con recibos, una foto con derechos limpios, una traducción, un diseño mejor. Los colaboradores reciben crédito. Las reglas son claras y no se doblan: nosotros decidimos qué se publica, todo debe estar libre de problemas de derechos, y si no se puede verificar la fuente original y los derechos, no se publica.',
          'Esa apertura es el punto. La historia de un país contada por un solo equipo es otra serie más. Contada por todos, corregida por todos, empieza a ser verdad.',
        ] },
        { h: 'Patrocinado por 3Metas, hecho por colombianos', p: [
          'Colombia4real está patrocinado por 3Metas, una empresa colombiana que construye tecnología y cree que la mejor exportación de Colombia nunca fue lo que dicen las series. Es nuestra gente, nuestro humor, nuestras palabras.',
          '¿Qué más? Sigue. La puerta está abierta, y esta vez sí, alguien la dejó así a propósito.',
        ] },
      ],
    },
  },
};
