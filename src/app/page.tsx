import React from 'react';
import { Tweet } from 'react-tweet';
import IntroWrapper from '@/components/IntroWrapper';

export default function Home() {
  const points = [
    {
      id: 1,
      content: "Judea era provincia de Roma en el tiempo de Jesús: así que no pertenecía a los judíos, sino a los Romanos."
    },
    {
      id: 2,
      content: "Cinco siglos antes, el historiador griego Heródoto, en su obra fundamental Las Historias , que aún se estudia en la mayoría de las universidades hoy, llama a Judea Palestina."
    },
    {
      id: 3,
      content: "Doce siglos antes, los egipcios se referían a ella como Peleset, nombre que todavía se encuentra en las inscripciones que se conservan del reinado de Ramsés III (c. 1186-1155 a. C.) en Medinet Habu."
    },
    {
      id: 4,
      content: "Por lo tanto, cuando los romanos cambiaron oficialmente el nombre de la provincia de Judea a Siria Palestina en el año 135 d. C., 1) tenían la autoridad legal para hacerlo y 2) no estaban haciendo nada innovador, ya que ese era el nombre original de la región."
    },
    {
      id: 5,
      content: `Jesús no es un judío en el sentido moderno: Él no es asquenazí, ni sefardí, ni mizrají, y ciertamente no es talmúdico. Es judío en el sentido del Antiguo Testamento: de la tribu de Judá, de la familia de David. La mayoría de los judíos de hoy son descendientes de conversos gentiles al judaísmo talmúdico, o una mezcla híbrida a tal grado que tienen poca consanguinidad con los antiguos israelitas. De hecho, el pueblo palestino, al que el estado moderno de Israel está masacrando e intentando borrar de la tierra, tiene un mayor vínculo genético con los antiguos israelitas que la mayoría de los judíos de la diáspora. Así que, los "judíos" de hoy, son realmente los antisemitas.`
    },
    {
      id: 6,
      content: `Jesús condenó a los fariseos, los padres del judaísmo. Jesús condenó al Sanedrín, la autoridad religiosa del pueblo judío. Jesús profetizó la destrucción del templo, el centro de la religión judía. ¿Por qué? Porque Jesús no es simplemente "un judío", sino el Mesías, el Hijo de Dios encarnado, y vino para hacer todas las cosas nuevas. Ya no importa ser judío según la carne; lo que importa es la fe en Él (Gálatas 3:28-29). Ya Dios no busca adoración en un templo físico en Jerusalén; sino la adoración por el Espíritu (Juan 4:23). Y todos los "judíos" de hoy que rechazan a Jesús como el Mesías e Hijo de Dios, no forman parte del pueblo elegido de Dios, sino que son la sinagoga de Satanás (Apocalipsis 2:9).`
    },
    {
      id: 7,
      content: `Así que, vuestra maniobra política es nula. Son ustedes los que están tratando de politizar a Jesucristo, pintándolo como si fuera un sionista pro-Israel dispuesto a matar a palestinos para reconquistar Judea de Palestina: nada más lejos de la realidad. El reino de Jesucristo es universal, no racial, y se gana no con tanques y bombas de guerra, sino con la proclamación del Evangelio. Ustedes ni creen en Él, y por eso, en lugar de gloriarse en Él como el Hijo de Dios encarnado, se glorían en que "era judío". Vuestra jactancia es la misma que la de los fariseos.\n\n– " ¡Raza de víboras! ¿Quién os enseñó a huir de la ira que vendrá? Por tanto, dad frutos dignos de arrepentimiento; y no comencéis a deciros a vosotros mismos: «Tenemos a Abraham por padre», porque os digo que Dios puede levantar hijos a Abraham de estas piedras " (S. Lucas 3:7-8).`
    }
  ];

  return (
    <IntroWrapper tweetNode={<Tweet id="2003098147120164992" />}>
      <main className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-12">
          <header className="text-center space-y-4">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-gray-100 sm:text-5xl">
            Entendiendo la Situación Histórica
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Judea, Palestina y el Contexto Histórico de Jesús
          </p>
        </header>

        <div className="space-y-8">
          {points.map((point) => (
            <div 
              key={point.id} 
              className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden border-l-4 border-blue-600 dark:border-blue-400"
            >
              <div className="p-6 sm:p-8">
                <div className="flex items-start">
                  <span className="flex-shrink-0 flex items-center justify-center h-10 w-10 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 font-bold text-xl mr-4">
                    {point.id}
                  </span>
                  <div className="flex-1">
                    <p className="text-lg text-gray-800 dark:text-gray-200 whitespace-pre-wrap leading-relaxed">
                      {point.content}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <section className="bg-amber-50 dark:bg-amber-900/20 rounded-xl p-8 border border-amber-200 dark:border-amber-800/50">
          <h2 className="text-2xl font-bold text-amber-900 dark:text-amber-100 mb-6 border-b border-amber-200 dark:border-amber-700 pb-2">
            Por último
          </h2>
          
          <div className="space-y-6 text-lg text-gray-800 dark:text-gray-200 leading-relaxed">
            <p className="font-medium">
              No se dice &quot;felices fiestas&quot;.
            </p>
            <p>
              Se dice feliz y santa Navidad: Jesús el Mesías, el Hijo de Dios eterno, os ha nacido hoy en Belen de Judea, tierra palestina.
            </p>
            
            <div className="mt-8 pl-6 border-l-4 border-amber-400 dark:border-amber-600 italic text-gray-700 dark:text-gray-300 bg-white/50 dark:bg-black/20 p-4 rounded-r-lg">
              <p className="font-semibold mb-2">– Isaías 9:1, 6:</p>
              <p>
                &quot; Pero no habrá más lobreguez para la que estaba en angustia. Como en tiempos pasados Él trató con desprecio a la tierra de Zabulón y a la tierra de Neftalí, pero después la hará gloriosa por el camino del mar al otro lado del Jordán, Galilea de los gentiles. Porque un niño nos ha nacido, un hijo nos ha sido dado, y la soberanía reposará sobre sus hombros; y se llamará su nombre Admirable Consejero, Dios Poderoso, Padre Eterno, Príncipe de Paz &quot;.
              </p>
            </div>
          </div>
        </section>
      </div>
      </main>
    </IntroWrapper>
  );
}
