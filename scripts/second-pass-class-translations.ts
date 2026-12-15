// Temporary draft-branch importer for the four reviewed classroom notes.
// Run after i18n:sync and remove after the generated catalogues are committed.
import { readFileSync, writeFileSync } from 'node:fs';
import { po } from 'gettext-parser';
import { slots } from './i18n/catalog';
const translations = {
  "ca": [
    [
      "Seqüenciar un registre de desplaçament",
      "Quina gota ha d'entrar primer per escriure una fila?",
      "Vols que 5 cel·les mostrin 10110 d'esquerra a dreta, amb 1 per a una gota i 0 per a un buit. Cada volta del camp desplaça la fila 1 cel·la a la dreta i admet la tria següent a l'esquerra. En quin ordre has d'introduir gotes i buits en una fila buida?",
      "Introdueix 0, 1, 1, 0, 1. La primera tria arriba més a la dreta. Després de 5 voltes la fila mostra 10110. El camp giratori mou les gotes juntes. El selector decideix quines gotes entren. El model amplia i alenteix el moviment i no simula les forces del líquid."
    ],
    [
      "Comparar l'eficiència de difracció",
      "Quanta llum es perd si només reculls un ordre?",
      "L'article de 1994 indica un 42% de la llum incident en cadascun dels 2 primers ordres de difracció del seu exemple. El teu disseny necessita almenys un 60% de la llum incident. Pots recollir només un ordre? Quin marge de pèrdues a la resta de l'òptica tindries si els recollissis tots dos?",
      "Un ordre aporta un 42%. Tots dos aporten un 84% en l'exemple de l'article. El marge restant és 84 menys 60, és a dir, 24 punts percentuals de la llum incident. No és una eficiència mesurada al model del museu. Les cintes mòbils ampliades il·lustren el canvi entre reflexió i difracció."
    ],
    [
      "Comparar els temps d'exposició i d'esvaïment",
      "Quin extrem d'un missatge escrit desapareix primer?",
      "Les imatges d'UbiChromics poden durar fins a 16 minuts. Imagina que escrius la paraula de l'esquerra al minut 0 i la de la dreta al minut 3. En el teu exemple totes dues són llegibles exactament 16 minuts. Quan desapareix cadascuna? Podries garantir aquesta durada en un missatge real?",
      "La paraula de l'esquerra desapareix al minut 16 i la de la dreta al 19. L'exposició més antiga arriba abans al seu límit. El model mostra aquesta seqüència a una escala temporal accelerada. L'article indica una durada màxima, no una garantia per a tota superfície, exposició o condició de visió."
    ],
    [
      "Simetria respecte d'un pla i profunditat invertida",
      "Quin extrem d'un objecte flotant és més a prop de la placa?",
      "Situes la punta d'una joguina 12 cm darrere d'una placa d'imatge aèria ideal i la cua 18 cm darrere. Dibuixa la placa de cantell. La imatge ocupa la posició simètrica respecte de la placa. Marca els dos punts de la imatge. A quina distància es troben en la direcció perpendicular?",
      "La punta apareix 12 cm davant de la placa i la cua 18 cm davant. La separació perpendicular és de 6 cm. La profunditat s'inverteix respecte de la joguina original. L'article descriu simetria plana, no ampliació. El model utilitza una representació òptica ampliada i no traça cada raig."
    ]
  ],
  "de": [
    [
      "Ein Schieberegister programmieren",
      "Welcher Tropfen muss zuerst hinein, um eine Zeile zu schreiben?",
      "Du möchtest, dass 5 Zellen von links nach rechts 10110 anzeigen. 1 steht für einen Tropfen, 0 für eine Lücke. Jede Feldumdrehung verschiebt die Zeile um 1 Zelle nach rechts und lässt links den nächsten Wert hinein. In welcher Reihenfolge führst du Tropfen und Lücken in eine leere Zeile ein?",
      "Gib 0, 1, 1, 0, 1 ein. Der erste Wert wandert am weitesten nach rechts. Nach 5 Umdrehungen steht dort 10110. Das rotierende Feld bewegt die Tropfen gemeinsam. Der Wahlschalter bestimmt, welche Tropfen hineingelangen. Das Modell vergrössert und verlangsamt die Bewegung und simuliert die Flüssigkeitskräfte nicht."
    ],
    [
      "Beugungseffizienzen vergleichen",
      "Wie viel Licht geht bei nur einer Beugungsordnung verloren?",
      "Die Arbeit von 1994 nennt für ihr Beispiel 42% des einfallenden Lichts in jeder der 2 ersten Beugungsordnungen. Dein Entwurf benötigt mindestens 60% des einfallenden Lichts. Reicht es, nur eine Ordnung zu sammeln? Wie viel darf in der übrigen Optik verloren gehen, wenn du beide sammelst?",
      "Eine Ordnung liefert 42%. Beide liefern im Beispiel der Arbeit 84%. Es bleiben 84 minus 60, also 24 Prozentpunkte des einfallenden Lichts für Verluste. Das ist kein gemessener Wirkungsgrad des Museumsmodells. Die vergrösserten beweglichen Bänder zeigen den Wechsel zwischen Reflexion und Beugung."
    ],
    [
      "Belichtungsdauer und Verblassen vergleichen",
      "Welches Ende einer geschriebenen Nachricht verschwindet zuerst?",
      "UbiChromics Bilder können bis zu 16 Minuten bestehen bleiben. Stell dir vor, du schreibst das linke Wort bei Minute 0 und das rechte bei Minute 3. Beide bleiben in deinem Beispiel genau 16 Minuten lesbar. Wann verschwindet jedes Wort? Könntest du diese Dauer für eine echte Nachricht garantieren?",
      "Das linke Wort verschwindet bei Minute 16, das rechte bei Minute 19. Die frühere Belichtung erreicht ihre Grenze zuerst. Das Modell zeigt den Ablauf im Zeitraffer. Die Arbeit nennt eine Höchstdauer, keine Garantie für jede Oberfläche, Belichtung oder Betrachtungsbedingung."
    ],
    [
      "Ebenensymmetrie und umgekehrte Tiefe",
      "Welches Ende eines schwebenden Objekts liegt näher an der Platte?",
      "Du platzierst die Spitze eines Spielzeugs 12 cm hinter einer idealen Luftbildplatte und sein Ende 18 cm dahinter. Zeichne die Platte von der Seite. Das Bild liegt spiegelbildlich auf der anderen Seite der Platte. Markiere beide Bildpunkte. Wie weit liegen sie in senkrechter Richtung auseinander?",
      "Die Spitze erscheint 12 cm vor der Platte, das Ende 18 cm davor. Der senkrechte Abstand beträgt 6 cm. Die Tiefe ist gegenüber dem Spielzeug umgekehrt. Die Arbeit beschreibt Ebenensymmetrie, keine Vergrösserung. Das Modell nutzt eine vergrösserte optische Darstellung und verfolgt nicht jeden Strahl."
    ]
  ],
  "eo": [
    [
      "Sekvencado de ŝovregistro",
      "Kiu guto devas eniri unue por skribi vicon?",
      "Vi volas, ke 5 ĉeloj montru 10110 de maldekstre dekstren, kun 1 por guto kaj 0 por malplena loko. Ĉiu turno de la kampo ŝovas la vicon 1 ĉelon dekstren kaj enlasas la sekvan elekton maldekstre. En kiu ordo vi enlasu gutojn kaj malplenajn lokojn en malplenan vicon?",
      "Enlasu 0, 1, 1, 0, 1. La unua elekto atingas la plej dekstran lokon. Post 5 turnoj la vico montras 10110. La turniĝanta kampo movas la gutojn kune. La elektilo decidas kiuj gutoj eniras. La modelo pligrandigas kaj malrapidigas la movon kaj ne simulas la fortojn en la likvaĵo."
    ],
    [
      "Komparado de difrakta efikeco",
      "Kiom da lumo perdiĝas kolektante nur unu ordon?",
      "La artikolo de 1994 donas 42% de la eniranta lumo en ĉiu el 2 unuaj difraktaj ordoj en sia ekzemplo. Via projekto bezonas almenaŭ 60% de la eniranta lumo. Ĉu vi povas kolekti nur unu ordon? Kiom da perdoj en la cetera optiko eblus kolektante ambaŭ?",
      "Unu ordo liveras 42%. Ambaŭ liveras 84% en la ekzemplo de la artikolo. Restas 84 minus 60, do 24 elcentaj punktoj de la eniranta lumo por perdoj. Tio ne estas mezurita efikeco de la muzea modelo. La pligrandigitaj moviĝantaj rubandoj montras la ŝanĝon inter reflekto kaj difrakto."
    ],
    [
      "Komparado de ekspozicio kaj paliĝo",
      "Kiu fino de skribita mesaĝo malaperas unue?",
      "Bildoj de UbiChromics povas daŭri ĝis 16 minutojn. Imagu, ke vi skribas la maldekstran vorton je minuto 0 kaj la dekstran je minuto 3. Ambaŭ restas legeblaj precize 16 minutojn en via ekzemplo. Kiam ĉiu malaperas? Ĉu vi povus garantii tian daŭron por vera mesaĝo?",
      "La maldekstra vorto malaperas je minuto 16 kaj la dekstra je minuto 19. La pli frua ekspozicio atingas sian limon unue. La modelo montras la sekvencon en akcelita tempo. La artikolo raportas maksimuman daŭron, ne garantion por ĉiu surfaco, ekspozicio aŭ vidkondiĉo."
    ],
    [
      "Ebena simetrio kaj inversa profundo",
      "Kiu fino de ŝvebanta objekto plej proksimas al la plato?",
      "Vi metas la pinton de ludilo 12 cm malantaŭ ideala aerbilda plato kaj ĝian voston 18 cm malantaŭ ĝi. Desegnu la platon de la rando. La bildo situas simetrie trans la plato. Marku ambaŭ bildpunktojn. Kiom ili distancas laŭ la perpendikulara direkto?",
      "La pinto aperas 12 cm antaŭ la plato kaj la vosto 18 cm antaŭ ĝi. Ilia perpendikulara distanco estas 6 cm. La profundo inversiĝas rilate al la ludilo. La artikolo priskribas ebenan simetrion, ne pligrandigon. La modelo uzas pligrandigitan optikan reprezenton kaj ne spuras ĉiun radion."
    ]
  ],
  "es": [
    [
      "Secuenciar un registro de desplazamiento",
      "¿Qué gota debe entrar primero para escribir una fila?",
      "Quieres que 5 celdas muestren 10110 de izquierda a derecha, con 1 para una gota y 0 para un hueco. Cada vuelta del campo desplaza la fila 1 celda a la derecha y admite la siguiente elección a la izquierda. ¿En qué orden debes introducir gotas y huecos en una fila vacía?",
      "Introduce 0, 1, 1, 0, 1. La primera elección llega más a la derecha. Tras 5 vueltas la fila muestra 10110. El campo giratorio mueve las gotas juntas. El selector decide qué gotas entran. El modelo amplía y ralentiza el movimiento y no simula las fuerzas del líquido."
    ],
    [
      "Comparar la eficiencia de difracción",
      "¿Cuánta luz pierdes si recoges un solo orden?",
      "El artículo de 1994 indica un 42% de la luz incidente en cada uno de los 2 primeros órdenes de difracción de su ejemplo. Tu diseño necesita al menos el 60% de la luz incidente. ¿Puedes recoger solo un orden? ¿Qué margen de pérdidas tendrías en el resto de la óptica al recoger ambos?",
      "Un orden aporta el 42%. Ambos aportan el 84% en el ejemplo del artículo. Queda un margen de 84 menos 60, es decir, 24 puntos porcentuales de la luz incidente. No es una eficiencia medida en el modelo del museo. Las cintas móviles ampliadas ilustran el cambio entre reflexión y difracción."
    ],
    [
      "Comparar los tiempos de exposición y desvanecimiento",
      "¿Qué extremo de un mensaje escrito desaparece primero?",
      "Las imágenes de UbiChromics pueden durar hasta 16 minutos. Imagina que escribes la palabra izquierda en el minuto 0 y la derecha en el minuto 3. Ambas son legibles exactamente 16 minutos en tu ejemplo. ¿Cuándo desaparece cada una? ¿Podrías garantizar esa duración para un mensaje real?",
      "La palabra izquierda desaparece en el minuto 16 y la derecha en el 19. La exposición más antigua llega antes a su límite. El modelo muestra la secuencia a una escala temporal acelerada. El artículo indica una duración máxima, no una garantía para cada superficie, exposición o condición de visión."
    ],
    [
      "Simetría respecto a un plano y profundidad invertida",
      "¿Qué extremo de un objeto flotante queda más cerca de la placa?",
      "Colocas la punta de un juguete 12 cm detrás de una placa de imagen aérea ideal y su cola 18 cm detrás. Dibuja la placa de canto. La imagen ocupa la posición simétrica al otro lado de la placa. Marca los dos puntos de la imagen. ¿Qué distancia los separa en la dirección perpendicular?",
      "La punta aparece 12 cm delante de la placa y la cola 18 cm delante. Su separación perpendicular es de 6 cm. La profundidad se invierte respecto al juguete original. El artículo describe simetría plana, no ampliación. El modelo usa una representación óptica ampliada y no traza cada rayo."
    ]
  ],
  "fr": [
    [
      "Séquencer un registre à décalage",
      "Quelle goutte doit entrer en premier pour écrire une rangée ?",
      "Tu veux que 5 cellules affichent 10110 de gauche à droite, avec 1 pour une goutte et 0 pour un vide. Chaque tour du champ décale la rangée de 1 cellule vers la droite et admet le choix suivant à gauche. Dans quel ordre introduis-tu les gouttes et les vides dans une rangée vide ?",
      "Introduis 0, 1, 1, 0, 1. Le premier choix va le plus loin à droite. Après 5 tours, la rangée affiche 10110. Le champ tournant déplace les gouttes ensemble. Le sélecteur détermine les gouttes admises. Le modèle agrandit et ralentit le mouvement sans simuler les forces dans le liquide."
    ],
    [
      "Comparer le rendement de diffraction",
      "Combien de lumière perd-on en ne collectant qu'un ordre ?",
      "L'article de 1994 indique que 42% de la lumière incidente se trouve dans chacun des 2 premiers ordres de diffraction de son exemple. Ton dispositif a besoin d'au moins 60% de la lumière incidente. Peux-tu collecter un seul ordre ? Quelle marge de pertes reste dans le reste de l'optique si tu collectes les deux ?",
      "Un ordre fournit 42%. Les deux fournissent 84% dans l'exemple de l'article. Il reste 84 moins 60, soit 24 points de pourcentage de la lumière incidente pour les pertes. Ce n'est pas un rendement mesuré sur le modèle du musée. Les rubans mobiles agrandis illustrent le passage entre réflexion et diffraction."
    ],
    [
      "Comparer les durées d'exposition et d'effacement",
      "Quel bout d'un message écrit disparaît en premier ?",
      "Les images d'UbiChromics peuvent durer jusqu'à 16 minutes. Imagine que tu écris le mot de gauche à la minute 0 et celui de droite à la minute 3. Dans ton exemple, les deux restent lisibles exactement 16 minutes. Quand chacun disparaît-il ? Pourrais-tu garantir cette durée pour un vrai message ?",
      "Le mot de gauche disparaît à la minute 16 et celui de droite à la minute 19. L'exposition la plus ancienne atteint sa limite en premier. Le modèle accélère la séquence. L'article rapporte une durée maximale, sans garantie pour chaque surface, exposition ou condition de vision."
    ],
    [
      "Symétrie plane et profondeur inversée",
      "Quel bout d'un objet flottant est le plus proche de la plaque ?",
      "Tu places la pointe d'un jouet à 12 cm derrière une plaque d'imagerie aérienne idéale et sa queue à 18 cm derrière. Dessine la plaque de profil. L'image se trouve en position symétrique de l'autre côté de la plaque. Marque les deux points de l'image. Quelle distance les sépare perpendiculairement à la plaque ?",
      "La pointe apparaît à 12 cm devant la plaque et la queue à 18 cm. Leur écart perpendiculaire est de 6 cm. La profondeur s'inverse par rapport au jouet original. L'article décrit une symétrie plane, pas un grossissement. Le modèle emploie une représentation optique agrandie et ne trace pas chaque rayon."
    ]
  ],
  "it": [
    [
      "Sequenziare un registro a scorrimento",
      "Quale goccia deve entrare per prima per scrivere una riga?",
      "Vuoi che 5 celle mostrino 10110 da sinistra a destra, con 1 per una goccia e 0 per uno spazio vuoto. Ogni giro del campo sposta la riga di 1 cella a destra e ammette la scelta successiva a sinistra. In quale ordine devi inserire gocce e spazi in una riga vuota?",
      "Inserisci 0, 1, 1, 0, 1. La prima scelta arriva più a destra. Dopo 5 giri la riga mostra 10110. Il campo rotante sposta insieme le gocce. Il selettore decide quali gocce entrano. Il modello ingrandisce e rallenta il movimento e non simula le forze del liquido."
    ],
    [
      "Confrontare l'efficienza di diffrazione",
      "Quanta luce perdi raccogliendo un solo ordine?",
      "L'articolo del 1994 indica il 42% della luce incidente in ciascuno dei 2 primi ordini di diffrazione del suo esempio. Il tuo progetto richiede almeno il 60% della luce incidente. Puoi raccogliere un solo ordine? Quanto margine per le perdite nel resto dell'ottica avresti raccogliendoli entrambi?",
      "Un ordine fornisce il 42%. Entrambi forniscono l'84% nell'esempio dell'articolo. Rimane un margine di 84 meno 60, cioè 24 punti percentuali della luce incidente. Non è un'efficienza misurata sul modello del museo. I nastri mobili ingranditi illustrano il passaggio tra riflessione e diffrazione."
    ],
    [
      "Confrontare i tempi di esposizione e dissolvenza",
      "Quale estremità di un messaggio scritto scompare per prima?",
      "Le immagini di UbiChromics possono durare fino a 16 minuti. Immagina di scrivere la parola a sinistra al minuto 0 e quella a destra al minuto 3. Nel tuo esempio entrambe rimangono leggibili esattamente 16 minuti. Quando scompare ciascuna? Potresti garantire questa durata per un messaggio reale?",
      "La parola a sinistra scompare al minuto 16 e quella a destra al minuto 19. L'esposizione precedente raggiunge per prima il limite. Il modello mostra la sequenza in tempi accelerati. L'articolo riporta una durata massima, non una garanzia per ogni superficie, esposizione o condizione di visione."
    ],
    [
      "Simmetria rispetto a un piano e profondità invertita",
      "Quale estremità di un oggetto sospeso è più vicina alla piastra?",
      "Metti la punta di un giocattolo 12 cm dietro una piastra ideale per immagini aeree e la coda 18 cm dietro. Disegna la piastra di taglio. L'immagine si trova nella posizione simmetrica dall'altro lato della piastra. Segna entrambi i punti dell'immagine. Quanto distano nella direzione perpendicolare?",
      "La punta appare 12 cm davanti alla piastra e la coda 18 cm davanti. La distanza perpendicolare è di 6 cm. La profondità si inverte rispetto al giocattolo originale. L'articolo descrive la simmetria rispetto a un piano, non l'ingrandimento. Il modello usa una rappresentazione ottica ingrandita e non traccia ogni raggio."
    ]
  ],
  "ja": [
    [
      "シフトレジスタの入力順序",
      "1列を書くにはどの液滴を最初に入れる？",
      "5個のセルに左から右へ10110を表示したいとします。1は液滴、0は空きを表します。磁場が1回転するたびに列が右へ1セルずれ、左から次の選択が入ります。空の列に液滴と空きをどの順序で入れればよいでしょうか？",
      "0、1、1、0、1の順に入れる。最初の選択が最も右まで移動する。5回転後に10110と表示される。回転磁場は液滴を一緒に動かす。選択器が入る液滴を決める。模型は動きを拡大して遅くしており、液体に働く力は再現していない。"
    ],
    [
      "回折効率を比較する",
      "1つの回折次数だけ集めるとどれだけ光が失われる？",
      "1994年の論文の例では、入射光の42%が2つの一次回折光のそれぞれに入ります。あなたの設計では入射光の60%以上が必要です。片方だけを集めれば足りますか？ 両方を集めると、残りの光学系でどれだけの損失を許容できますか？",
      "片方からは42%を得る。論文の例では両方で84%になる。残りの許容損失は84から60を引いた24パーセントポイントで、入射光を基準とする。博物館の模型で測った効率ではない。拡大した可動リボンは反射と回折の切り替えを示す。"
    ],
    [
      "露光と退色の時間を比較する",
      "書いたメッセージのどちらの端が先に消える？",
      "UbiChromicsの画像は最大16分間残ることがあります。左の単語を0分、右の単語を3分に書くと想像してください。この例では両方が正確に16分間読めるとします。それぞれ何分に消えますか？ 本物のメッセージでもその時間を保証できますか？",
      "左の単語は16分、右の単語は19分に消える。先に露光した方が早く限界に達する。模型はこの順序を時間を早めて示す。論文は最長時間を報告しており、あらゆる表面、露光、観察条件での保証ではない。"
    ],
    [
      "面対称と奥行きの反転",
      "空中に浮かぶ物体のどちらの端がプレートに近い？",
      "理想的な空中結像プレートの12 cm後ろにおもちゃの先端、18 cm後ろに尾を置きます。プレートを横から描いてください。像はプレートの反対側の面対称の位置にできます。像の2点に印をつけ、垂直方向にどれだけ離れているか求めてください。",
      "先端はプレートの12 cm前、尾は18 cm前に見える。垂直方向の間隔は6 cm。元のおもちゃに対して奥行きが反転する。論文が述べるのは面対称であり、拡大ではない。模型は拡大した光学的表現を用いており、光線を1本ずつ追跡してはいない。"
    ]
  ],
  "ko": [
    [
      "시프트 레지스터의 입력 순서 정하기",
      "한 줄을 쓰려면 어느 액적이 먼저 들어가야 할까?",
      "5개 셀에 왼쪽부터 오른쪽으로 10110을 표시하려 합니다. 1은 액적, 0은 빈칸입니다. 자기장이 한 바퀴 돌 때마다 줄이 오른쪽으로 1칸 이동하고 왼쪽으로 다음 선택이 들어옵니다. 빈 줄에 액적과 빈칸을 어떤 순서로 넣어야 할까요?",
      "0, 1, 1, 0, 1 순서로 넣는다. 첫 선택이 가장 오른쪽까지 이동한다. 5회전 후 줄에는 10110이 표시된다. 회전 자기장은 액적을 함께 이동시킨다. 선택기가 어떤 액적이 들어갈지 정한다. 모형은 움직임을 확대하고 늦추며 액체의 힘을 시뮬레이션하지 않는다."
    ],
    [
      "회절 효율 비교하기",
      "회절 차수 하나만 모으면 빛이 얼마나 손실될까?",
      "1994년 논문의 예에서는 입사광의 42%가 2개의 1차 회절광 각각에 들어갑니다. 여러분의 설계에는 입사광의 60% 이상이 필요합니다. 한 차수만 모아도 될까요? 둘 다 모으면 나머지 광학계에서 얼마나 손실을 허용할 수 있나요?",
      "한 차수는 42%를 제공한다. 논문의 예에서는 둘이 84%를 제공한다. 허용 손실은 입사광 기준 84에서 60을 뺀 24%포인트이다. 박물관 모형에서 측정한 효율은 아니다. 확대된 움직이는 리본은 반사와 회절 사이의 전환을 보여 준다."
    ],
    [
      "노출 시간과 퇴색 시간 비교하기",
      "쓰인 메시지의 어느 끝이 먼저 사라질까?",
      "UbiChromics의 영상은 최대 16분 동안 남을 수 있습니다. 왼쪽 단어를 0분에, 오른쪽 단어를 3분에 쓴다고 상상해 보세요. 이 예에서 두 단어는 정확히 16분 동안 읽을 수 있습니다. 각각 언제 사라질까요? 실제 메시지에도 그 시간을 보장할 수 있을까요?",
      "왼쪽 단어는 16분에, 오른쪽 단어는 19분에 사라진다. 먼저 노출된 쪽이 한계에 먼저 도달한다. 모형은 이 순서를 빠르게 보여 준다. 논문은 최대 지속 시간을 보고하며 모든 표면, 노출, 관찰 조건에서의 지속을 보장하지 않는다."
    ],
    [
      "면대칭과 깊이 반전",
      "공중에 떠 있는 물체의 어느 끝이 판에 더 가까울까?",
      "이상적인 공중 결상판 뒤 12 cm에 장난감의 끝을, 뒤 18 cm에 꼬리를 놓습니다. 판을 옆에서 그려 보세요. 영상은 판 반대편의 대칭 위치에 생깁니다. 영상의 두 점을 표시하세요. 수직 방향으로 얼마나 떨어져 있나요?",
      "끝은 판 앞 12 cm에, 꼬리는 앞 18 cm에 나타난다. 수직 방향 간격은 6 cm이다. 원래 장난감에 비해 깊이가 반전된다. 논문은 확대가 아닌 면대칭을 설명한다. 모형은 확대된 광학적 표현을 사용하며 광선을 하나씩 추적하지 않는다."
    ]
  ],
  "nl": [
    [
      "Een schuifregister vullen",
      "Welke druppel moet eerst naar binnen om een rij te schrijven?",
      "Je wilt dat 5 cellen van links naar rechts 10110 tonen, met 1 voor een druppel en 0 voor een lege plek. Elke omwenteling van het veld schuift de rij 1 cel naar rechts en laat links de volgende keuze binnen. In welke volgorde voer je druppels en lege plekken in een lege rij in?",
      "Voer 0, 1, 1, 0, 1 in. De eerste keuze komt het verst rechts. Na 5 omwentelingen staat er 10110. Het draaiende veld beweegt de druppels samen. De kiezer bepaalt welke druppels binnenkomen. Het model vergroot en vertraagt de beweging en simuleert de vloeistofkrachten niet."
    ],
    [
      "Diffractie-efficiëntie vergelijken",
      "Hoeveel licht verlies je als je maar één orde opvangt?",
      "Het artikel uit 1994 geeft voor zijn voorbeeld 42% van het invallende licht in elk van 2 eerste diffractieordes. Je ontwerp heeft minstens 60% van het invallende licht nodig. Kun je slechts één orde opvangen? Hoeveel verlies mag de overige optiek hebben als je beide opvangt?",
      "Eén orde levert 42%. Beide leveren 84% in het voorbeeld uit het artikel. Er blijft 84 min 60, dus 24 procentpunt van het invallende licht over voor verliezen. Dit is geen gemeten efficiëntie van het museummodel. De uitvergrote bewegende linten tonen de overgang tussen reflectie en diffractie."
    ],
    [
      "Belichtingsduur en vervaging vergelijken",
      "Welk uiteinde van een geschreven bericht verdwijnt het eerst?",
      "UbiChromics-beelden kunnen tot 16 minuten blijven bestaan. Stel dat je het linkerwoord op minuut 0 schrijft en het rechterwoord op minuut 3. In jouw voorbeeld blijven beide precies 16 minuten leesbaar. Wanneer verdwijnt elk woord? Kun je die duur voor een echt bericht garanderen?",
      "Het linkerwoord verdwijnt op minuut 16 en het rechterwoord op minuut 19. De eerdere belichting bereikt haar grens het eerst. Het model toont dit verloop versneld. Het artikel meldt een maximale duur, geen garantie voor elk oppervlak, elke belichting of elke kijkomstandigheid."
    ],
    [
      "Vlakspiegeling en omgekeerde diepte",
      "Welk uiteinde van een zwevend voorwerp ligt het dichtst bij de plaat?",
      "Je plaatst de punt van een speelgoedvoorwerp 12 cm achter een ideale luchtbeeldplaat en de staart 18 cm erachter. Teken de plaat van opzij. Het beeld ligt gespiegeld aan de andere kant van de plaat. Markeer beide beeldpunten. Hoe ver liggen ze in de loodrechte richting uit elkaar?",
      "De punt verschijnt 12 cm voor de plaat en de staart 18 cm ervoor. Hun loodrechte afstand is 6 cm. De diepte keert om ten opzichte van het speelgoed. Het artikel beschrijft vlakspiegeling, geen vergroting. Het model gebruikt een uitvergrote optische voorstelling en volgt niet elke lichtstraal."
    ]
  ],
  "pl": [
    [
      "Ustalanie kolejności w rejestrze przesuwnym",
      "Która kropla musi wejść pierwsza, aby zapisać wiersz?",
      "Chcesz, by 5 komórek wyświetlało od lewej do prawej 10110, gdzie 1 to kropla, a 0 to puste miejsce. Każdy obrót pola przesuwa wiersz o 1 komórkę w prawo i wprowadza kolejny wybór z lewej. W jakiej kolejności wprowadzisz krople i puste miejsca do pustego wiersza?",
      "Wprowadź 0, 1, 1, 0, 1. Pierwszy wybór dociera najdalej w prawo. Po 5 obrotach wiersz pokazuje 10110. Wirujące pole przesuwa krople razem. Selektor decyduje, które krople wchodzą. Model powiększa i spowalnia ruch, lecz nie symuluje sił działających w cieczy."
    ],
    [
      "Porównywanie wydajności dyfrakcji",
      "Ile światła tracisz, zbierając tylko jeden rząd?",
      "Artykuł z 1994 r. podaje dla swojego przykładu 42% światła padającego w każdym z 2 pierwszych rzędów dyfrakcyjnych. Twój projekt wymaga co najmniej 60% światła padającego. Czy wystarczy zebrać jeden rząd? Na jakie straty w pozostałym układzie optycznym pozwala zebranie obu?",
      "Jeden rząd daje 42%. Oba dają 84% w przykładzie z artykułu. Pozostaje 84 minus 60, czyli 24 punkty procentowe światła padającego na straty. Nie jest to wydajność zmierzona w modelu muzealnym. Powiększone ruchome wstążki pokazują przejście między odbiciem a dyfrakcją."
    ],
    [
      "Porównywanie czasu naświetlania i blaknięcia",
      "Który koniec napisanego komunikatu znika pierwszy?",
      "Obrazy UbiChromics mogą utrzymywać się do 16 minut. Wyobraź sobie, że piszesz lewe słowo w minucie 0, a prawe w minucie 3. W twoim przykładzie oba pozostają czytelne dokładnie przez 16 minut. Kiedy każde znika? Czy możesz zagwarantować taki czas dla prawdziwego komunikatu?",
      "Lewe słowo znika w minucie 16, a prawe w 19. Wcześniejsze naświetlenie osiąga granicę pierwsze. Model pokazuje przebieg w przyspieszonym czasie. Artykuł podaje maksymalny czas, a nie gwarancję dla każdej powierzchni, ekspozycji i warunków obserwacji."
    ],
    [
      "Symetria płaszczyznowa i odwrócona głębia",
      "Który koniec unoszącego się obiektu jest bliżej płyty?",
      "Umieszczasz czubek zabawki 12 cm za idealną płytą obrazowania w powietrzu, a ogon 18 cm za nią. Narysuj płytę z boku. Obraz leży w położeniu symetrycznym po drugiej stronie płyty. Zaznacz oba punkty obrazu. Jak daleko są od siebie w kierunku prostopadłym?",
      "Czubek pojawia się 12 cm przed płytą, a ogon 18 cm przed nią. Odległość w kierunku prostopadłym wynosi 6 cm. Głębia odwraca się względem zabawki. Artykuł opisuje symetrię płaszczyznową, nie powiększenie. Model używa powiększonej reprezentacji optycznej i nie śledzi każdego promienia."
    ]
  ],
  "pt_BR": [
    [
      "Sequenciar um registrador de deslocamento",
      "Qual gota deve entrar primeiro para escrever uma linha?",
      "Você quer que 5 células mostrem 10110 da esquerda para a direita, com 1 para uma gota e 0 para um espaço vazio. Cada volta do campo desloca a linha 1 célula à direita e admite a próxima escolha à esquerda. Em que ordem você deve inserir gotas e espaços em uma linha vazia?",
      "Insira 0, 1, 1, 0, 1. A primeira escolha chega mais à direita. Após 5 voltas, a linha mostra 10110. O campo giratório move as gotas juntas. O seletor determina quais gotas entram. O modelo amplia e desacelera o movimento e não simula as forças do líquido."
    ],
    [
      "Comparar a eficiência da difração",
      "Quanta luz se perde ao coletar apenas uma ordem?",
      "O artigo de 1994 indica 42% da luz incidente em cada uma das 2 primeiras ordens de difração do seu exemplo. Seu projeto precisa de pelo menos 60% da luz incidente. Você pode coletar apenas uma ordem? Qual margem de perdas no restante da óptica teria ao coletar ambas?",
      "Uma ordem fornece 42%. Ambas fornecem 84% no exemplo do artigo. A margem restante é 84 menos 60, ou seja, 24 pontos percentuais da luz incidente. Não é uma eficiência medida no modelo do museu. As fitas móveis ampliadas ilustram a mudança entre reflexão e difração."
    ],
    [
      "Comparar os tempos de exposição e desbotamento",
      "Qual ponta de uma mensagem escrita desaparece primeiro?",
      "As imagens do UbiChromics podem durar até 16 minutos. Imagine que você escreva a palavra da esquerda no minuto 0 e a da direita no minuto 3. No seu exemplo, ambas ficam legíveis por exatamente 16 minutos. Quando cada uma desaparece? Você poderia garantir esse tempo para uma mensagem real?",
      "A palavra da esquerda desaparece no minuto 16 e a da direita no 19. A exposição anterior atinge o limite primeiro. O modelo mostra a sequência em tempo acelerado. O artigo relata uma duração máxima, não uma garantia para toda superfície, exposição ou condição de visualização."
    ],
    [
      "Simetria em relação a um plano e profundidade invertida",
      "Qual extremidade de um objeto flutuante fica mais perto da placa?",
      "Você coloca a ponta de um brinquedo 12 cm atrás de uma placa de imagem aérea ideal e a cauda 18 cm atrás. Desenhe a placa de perfil. A imagem fica na posição simétrica do outro lado da placa. Marque os dois pontos da imagem. Qual é a distância entre eles na direção perpendicular?",
      "A ponta aparece 12 cm à frente da placa e a cauda 18 cm à frente. A separação perpendicular é de 6 cm. A profundidade se inverte em relação ao brinquedo original. O artigo descreve simetria plana, não ampliação. O modelo usa uma representação óptica ampliada e não traça cada raio."
    ]
  ],
  "ru": [
    [
      "Последовательность ввода в сдвиговый регистр",
      "Какая капля должна войти первой, чтобы записать строку?",
      "Вы хотите, чтобы 5 ячеек показывали 10110 слева направо, где 1 означает каплю, а 0 пустое место. Каждый оборот поля сдвигает строку на 1 ячейку вправо и вводит следующее значение слева. В каком порядке нужно вводить капли и пропуски в пустую строку?",
      "Введите 0, 1, 1, 0, 1. Первое значение перемещается дальше всего вправо. После 5 оборотов строка показывает 10110. Вращающееся поле перемещает капли вместе. Переключатель определяет, какие капли входят. Модель увеличивает и замедляет движение, но не моделирует силы в жидкости."
    ],
    [
      "Сравнение эффективности дифракции",
      "Сколько света теряется при сборе только одного порядка?",
      "В статье 1994 года для приведённого примера указано 42% падающего света в каждом из 2 первых порядков дифракции. Вашей конструкции нужно не менее 60% падающего света. Достаточно ли собрать один порядок? Какой запас на потери в остальной оптике останется, если собрать оба?",
      "Один порядок даёт 42%. Оба дают 84% в примере из статьи. На потери остаётся 84 минус 60, то есть 24 процентных пункта от падающего света. Это не эффективность, измеренная на музейной модели. Увеличенные движущиеся ленты показывают переключение между отражением и дифракцией."
    ],
    [
      "Сравнение времени экспозиции и обесцвечивания",
      "Какой конец написанного сообщения исчезнет первым?",
      "Изображения UbiChromics могут сохраняться до 16 минут. Представьте, что вы пишете левое слово на минуте 0, а правое на минуте 3. В вашем примере каждое слово читается ровно 16 минут. Когда исчезнет каждое из них? Можно ли гарантировать такое время для настоящего сообщения?",
      "Левое слово исчезает на минуте 16, правое на минуте 19. Более ранняя экспозиция первой достигает предела. Модель показывает последовательность в ускоренном времени. В статье указана максимальная длительность, а не гарантия для любой поверхности, экспозиции или условий просмотра."
    ],
    [
      "Симметрия относительно плоскости и обращённая глубина",
      "Какой конец парящего предмета ближе к пластине?",
      "Вы размещаете кончик игрушки в 12 см за идеальной пластиной воздушного изображения, а хвост в 18 см за ней. Нарисуйте пластину сбоку. Изображение находится в симметричном положении по другую сторону пластины. Отметьте обе точки изображения. Каково расстояние между ними в перпендикулярном направлении?",
      "Кончик виден в 12 см перед пластиной, а хвост в 18 см перед ней. Перпендикулярное расстояние составляет 6 см. Глубина обращается относительно исходной игрушки. В статье описана плоскостная симметрия, а не увеличение. Модель использует увеличенное оптическое представление и не прослеживает каждый луч."
    ]
  ],
  "zh_Hans": [
    [
      "移位寄存器的输入顺序",
      "要写出一行，哪颗液滴必须先进入？",
      "你想让5个单元从左到右显示10110，1代表液滴，0代表空位。磁场每旋转一周，整行向右移动1个单元，并从左侧接收下一个选择。你应该按什么顺序向空行输入液滴和空位？",
      "输入0、1、1、0、1。最先输入的选择移动到最右边。旋转5周后，整行显示10110。旋转磁场使液滴一起移动。选择器决定哪些液滴进入。模型放大并减慢运动，不模拟液体中的作用力。"
    ],
    [
      "比较衍射效率",
      "只收集一个衍射级次会损失多少光？",
      "1994年的论文给出的例子中，2个一级衍射光束各占入射光的42%。你的设计至少需要入射光的60%。只收集其中一个级次够吗？如果两个都收集，其余光学系统还能允许多少损耗？",
      "一个级次提供42%。论文的例子中两个共提供84%。剩余损耗额度是84减60，即入射光的24个百分点。这不是博物馆模型的实测效率。放大的可动条带展示反射与衍射之间的切换。"
    ],
    [
      "比较曝光与褪色时间",
      "写出的信息哪一端先消失？",
      "UbiChromics图像可持续最长16分钟。假设你在第0分钟写左边的词，在第3分钟写右边的词。在你的例子中，两者都恰好能阅读16分钟。它们分别何时消失？你能保证真实信息持续这么久吗？",
      "左边的词在第16分钟消失，右边在第19分钟消失。较早的曝光先达到极限。模型以加速的时间展示这一过程。论文报告的是最长持续时间，不是对每种表面、曝光或观看条件的保证。"
    ],
    [
      "平面对称与深度反转",
      "悬浮物体的哪一端离成像板更近？",
      "你把玩具的尖端放在理想空中成像板后方12 cm处，尾端放在后方18 cm处。从侧面画出成像板。图像位于成像板另一侧的对称位置。标出图像的两个点。它们沿垂直方向相距多远？",
      "尖端出现在板前12 cm处，尾端出现在板前18 cm处。两点沿垂直方向相距6 cm。相对于原玩具，深度发生反转。论文描述的是平面对称，而非放大。模型采用放大的光学示意，不逐条追踪光线。"
    ]
  ],
  "zh_Hant": [
    [
      "移位暫存器的輸入順序",
      "要寫出一列，哪顆液滴必須先進入？",
      "你想讓5個單元從左到右顯示10110，1代表液滴，0代表空位。磁場每旋轉一周，整列向右移動1個單元，並從左側接收下一個選擇。你應該按什麼順序向空列輸入液滴和空位？",
      "輸入0、1、1、0、1。最先輸入的選擇移動到最右邊。旋轉5周後，整列顯示10110。旋轉磁場使液滴一起移動。選擇器決定哪些液滴進入。模型放大並減慢運動，不模擬液體中的作用力。"
    ],
    [
      "比較繞射效率",
      "只收集一個繞射級次會損失多少光？",
      "1994年的論文給出的例子中，2個一階繞射光束各佔入射光的42%。你的設計至少需要入射光的60%。只收集其中一個級次夠嗎？如果兩個都收集，其餘光學系統還能允許多少損耗？",
      "一個級次提供42%。論文的例子中兩個共提供84%。剩餘損耗額度是84減60，即入射光的24個百分點。這不是博物館模型的實測效率。放大的可動帶狀元件展示反射與繞射之間的切換。"
    ],
    [
      "比較曝光與褪色時間",
      "寫出的訊息哪一端先消失？",
      "UbiChromics影像可持續最長16分鐘。假設你在第0分鐘寫左邊的詞，在第3分鐘寫右邊的詞。在你的例子中，兩者都恰好能閱讀16分鐘。它們分別何時消失？你能保證真實訊息持續這麼久嗎？",
      "左邊的詞在第16分鐘消失，右邊在第19分鐘消失。較早的曝光先達到極限。模型以加速的時間展示這一過程。論文報告的是最長持續時間，不是對每種表面、曝光或觀看條件的保證。"
    ],
    [
      "平面對稱與深度反轉",
      "懸浮物體的哪一端離成像板更近？",
      "你把玩具的尖端放在理想空中成像板後方12 cm處，尾端放在後方18 cm處。從側面畫出成像板。影像位於成像板另一側的對稱位置。標出影像的兩個點。它們沿垂直方向相距多遠？",
      "尖端出現在板前12 cm處，尾端出現在板前18 cm處。兩點沿垂直方向相距6 cm。相對於原玩具，深度發生反轉。論文描述的是平面對稱，而非放大。模型採用放大的光學示意，不逐條追蹤光線。"
    ]
  ]
} as Record<string,string[][]>;
const ids = ['ferrofluid-display','grating-light-valve','photochromic-paint','aerial-imaging-plate'];
const fields = ['practice','hook','pupil','teacher'];
const languages = readFileSync('po/LINGUAS','utf8').split('\n').map(s=>s.replace(/#.*/,'').trim()).filter(Boolean);
if (languages.length !== 14 || Object.keys(translations).length !== languages.length) throw Error('language count');
const list = new Map(slots().map(s=>[s.key,s]));
for (const lang of languages) {
  const path = 'po/'+lang+'.po', data = po.parse(readFileSync(path));
  const rows = translations[lang];
  if (rows?.length !== ids.length) throw Error(path+': note count');
  for (let i=0;i<ids.length;i++) {
    if (rows[i].length !== fields.length) throw Error(path+': field count');
    for(let j=0;j<fields.length;j++) {
      const key = 'piece.'+ids[i]+'.class.work.'+fields[j], slot=list.get(key);
      const entries=Object.values(data.translations[key]??{});
      if(!slot || entries.length!==1 || entries[0].msgid!==slot.en || !rows[i][j].trim()) throw Error(path+': source mismatch '+key);
      const e=entries[0];
      if(e.msgstr[0]?.trim() && e.msgstr[0]!==rows[i][j]) throw Error(path+': refuse to replace existing translation '+key);
      e.msgstr=[rows[i][j]];
      if(e.comments?.flag?.includes('fuzzy')) throw Error(path+': unexpected fuzzy '+key);
    }
  }
  writeFileSync(path,po.compile(data,{foldLength:0,sort:false}));
}
console.log('Imported 224 classroom translations for 14 languages.');
