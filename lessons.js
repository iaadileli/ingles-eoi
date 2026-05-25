// Contenido de las 21 lecciones del plan EOI B1
// Cada lección tiene: dia, fecha, titulo, semana, tipo, porque, html
window.LESSONS = [

{
  dia: 1, fecha: "22 may", semana: 1, tipo: "leccion",
  titulo: "Present Simple vs Present Continuous",
  porque: "Es la confusión nº1 de los hispanohablantes y un B1 lo castiga sin piedad. En español usamos casi siempre el presente simple, pero en inglés hay que elegir entre dos formas.",
  html: `
<h3>1. Grammar Spot (15 min)</h3>
<h4>Present Simple → rutinas, verdades, hechos permanentes</h4>
<p><strong>Forma</strong>: sujeto + verbo (3ª persona singular → <code>+s/es</code>)</p>
<ul>
  <li>I <strong>work</strong> in Madrid.</li>
  <li>She <strong>works</strong> in Madrid. (con <code>-s</code>)</li>
  <li>They <strong>don't live</strong> in Barcelona.</li>
  <li><strong>Does</strong> he <strong>speak</strong> English?</li>
</ul>
<p><strong>Cuándo usarlo</strong>: rutinas, hechos generales, estados permanentes. Adverbios típicos: <em>always, usually, often, sometimes, never, every day</em>.</p>

<h4>Present Continuous → acciones AHORA o temporales</h4>
<p><strong>Forma</strong>: sujeto + <code>am/is/are</code> + verbo<code>-ing</code></p>
<ul>
  <li>I <strong>am working</strong> right now.</li>
  <li>She <strong>is studying</strong> for an exam this week.</li>
  <li>They <strong>aren't coming</strong> today.</li>
  <li><strong>Are</strong> you <strong>watching</strong> Netflix?</li>
</ul>
<p><strong>Cuándo usarlo</strong>: acción ahora, situación temporal, tendencia/cambio, planes futuros concretos (<em>I'm meeting Sumaya tomorrow at 7</em>).</p>

<h4>Comparación rápida</h4>
<table>
<thead><tr><th>Español</th><th>Inglés correcto</th><th>Error común</th></tr></thead>
<tbody>
<tr><td>Trabajo en una editorial</td><td>I <strong>work</strong> in a publishing house</td><td>~~I am working in...~~</td></tr>
<tr><td>Estoy trabajando ahora mismo</td><td>I <strong>am working</strong> right now</td><td>~~I work right now~~</td></tr>
<tr><td>¿Qué haces? (profesión)</td><td>What <strong>do</strong> you <strong>do</strong>?</td><td>~~What are you doing?~~</td></tr>
<tr><td>¿Qué estás haciendo? (ahora)</td><td>What <strong>are</strong> you <strong>doing</strong>?</td><td>—</td></tr>
</tbody>
</table>

<div class="callout warn">
<strong>⚠️ Verbos que NUNCA van en continuous</strong> (stative verbs): <em>know, want, like, love, hate, need, prefer, believe, understand, remember, own, belong</em>.<br>
✅ I <strong>know</strong> the answer. ❌ ~~I am knowing~~
</div>

<h3>2. Ejercicio Grammar</h3>
<p>Traduce estas 8 frases. Es normal dudar — eso es lo que estamos entrenando.</p>
<ol>
<li>Mi hermana vive en Madrid.</li>
<li>Estoy estudiando inglés esta semana.</li>
<li>¿Qué haces los fines de semana?</li>
<li>Él no entiende la pregunta.</li>
<li>Estamos viendo una serie ahora mismo.</li>
<li>Normalmente desayuno café y tostadas.</li>
<li>¿Estás trabajando este mes?</li>
<li>Ella no quiere salir hoy.</li>
</ol>

<h3>3. Vocab Boost · Verbos de uso diario</h3>
<table>
<thead><tr><th>Verbo</th><th>Significado</th><th>Ejemplo</th></tr></thead>
<tbody>
<tr><td><strong>to manage</strong></td><td>conseguir, gestionar</td><td>I managed to finish the report.</td></tr>
<tr><td><strong>to deal with</strong></td><td>lidiar con</td><td>I deal with customer complaints.</td></tr>
<tr><td><strong>to point out</strong></td><td>señalar, indicar</td><td>She pointed out the mistake.</td></tr>
<tr><td><strong>to figure out</strong></td><td>averiguar, entender</td><td>I can't figure out this problem.</td></tr>
<tr><td><strong>to look forward to</strong></td><td>tener ganas de</td><td>I'm looking forward to the weekend.</td></tr>
<tr><td><strong>to come up with</strong></td><td>ocurrírsele</td><td>He came up with a great idea.</td></tr>
<tr><td><strong>to give up</strong></td><td>rendirse</td><td>Don't give up so easily.</td></tr>
<tr><td><strong>to take care of</strong></td><td>cuidar de</td><td>She takes care of her grandmother.</td></tr>
<tr><td><strong>to keep on</strong></td><td>seguir haciendo</td><td>Keep on practicing every day.</td></tr>
<tr><td><strong>to set up</strong></td><td>montar, configurar</td><td>I set up a new email account.</td></tr>
<tr><td><strong>to look after</strong></td><td>cuidar (sinónimo)</td><td>Can you look after my dog?</td></tr>
<tr><td><strong>to put off</strong></td><td>posponer</td><td>They put off the meeting.</td></tr>
<tr><td><strong>to find out</strong></td><td>descubrir</td><td>I found out the truth yesterday.</td></tr>
<tr><td><strong>to go on</strong></td><td>continuar, suceder</td><td>What's going on here?</td></tr>
<tr><td><strong>to get along with</strong></td><td>llevarse bien con</td><td>I get along with my colleagues.</td></tr>
</tbody>
</table>
<p>Escribe <strong>5 frases tuyas</strong> usando 5 verbos diferentes de la lista.</p>

<h3>4. Output · Writing corto</h3>
<p><strong>Tarea</strong>: escribe un párrafo de <strong>60-90 palabras</strong> presentándote en inglés.</p>
<ul>
<li>Tu nombre y de dónde eres.</li>
<li>Dónde trabajas y qué haces (presente simple).</li>
<li>Algo que estás haciendo estos días (presente continuous).</li>
<li>Un hobby o algo que te gusta.</li>
</ul>
<p class="tip">Piensa frase a frase. No traduzcas párrafos enteros del español de cabeza.</p>
`
},

{
  dia: 2, fecha: "23 may", semana: 1, tipo: "leccion",
  titulo: "Past Simple vs Past Continuous",
  porque: "El pasado es donde más errores se cometen en B1. Confundir 'I was eating' con 'I ate' rompe la narración.",
  html: `
<h3>1. Grammar Spot (15 min)</h3>
<h4>Past Simple → acción terminada en un momento concreto del pasado</h4>
<p><strong>Forma</strong>: verbos regulares <code>+ed</code>; irregulares hay que memorizarlos.</p>
<ul>
  <li>I <strong>worked</strong> yesterday.</li>
  <li>She <strong>went</strong> to Sevilla last summer.</li>
  <li>They <strong>didn't see</strong> the film.</li>
  <li><strong>Did</strong> you <strong>finish</strong> the report?</li>
</ul>
<p><strong>Pistas</strong>: <em>yesterday, last week/year, in 2020, two hours ago, when I was a child</em>.</p>

<h4>Past Continuous → acción EN PROGRESO en un momento del pasado</h4>
<p><strong>Forma</strong>: <code>was/were</code> + verbo<code>-ing</code></p>
<ul>
  <li>I <strong>was working</strong> at 9pm yesterday.</li>
  <li>They <strong>weren't sleeping</strong> when I called.</li>
  <li><strong>Were</strong> you <strong>watching</strong> TV?</li>
</ul>

<h4>La combinación clave: WHILE / WHEN</h4>
<p>La estructura típica de B1:</p>
<ul>
<li><strong>While I was cooking</strong>, the phone <strong>rang</strong>. <em>(acción larga interrumpida por una corta)</em></li>
<li>I <strong>was reading</strong> <strong>when</strong> she <strong>arrived</strong>.</li>
<li>The kids <strong>were playing</strong> <strong>while</strong> their mother <strong>was working</strong>. <em>(dos acciones largas a la vez)</em></li>
</ul>

<div class="callout warn">
<strong>Trampa típica</strong>: en español usamos "estaba" para muchas cosas. En inglés, no todo es continuous. Si la acción ocurrió y terminó (un punto), va en past simple.<br>
<em>Ayer comí pizza</em> = I <strong>ate</strong> pizza yesterday (no <s>I was eating</s>).
</div>

<h3>2. Ejercicio Grammar</h3>
<ol>
<li>Mientras estaba duchándome, sonó el timbre.</li>
<li>¿Qué hiciste el fin de semana pasado?</li>
<li>No vi tu mensaje porque estaba conduciendo.</li>
<li>Estaban cenando cuando llegué a casa.</li>
<li>Ella no fue a la fiesta porque estaba cansada.</li>
<li>Estuvimos viviendo en Barcelona dos años.</li>
<li>Mientras él cocinaba, yo ponía la mesa.</li>
<li>¿Estabas trabajando ayer a las cinco?</li>
</ol>

<h3>3. Vocab Boost · Verbos irregulares top 15</h3>
<table>
<thead><tr><th>Infinitivo</th><th>Past simple</th><th>Past participle</th></tr></thead>
<tbody>
<tr><td>be</td><td>was/were</td><td>been</td></tr>
<tr><td>go</td><td>went</td><td>gone</td></tr>
<tr><td>do</td><td>did</td><td>done</td></tr>
<tr><td>have</td><td>had</td><td>had</td></tr>
<tr><td>say</td><td>said</td><td>said</td></tr>
<tr><td>see</td><td>saw</td><td>seen</td></tr>
<tr><td>get</td><td>got</td><td>got/gotten</td></tr>
<tr><td>make</td><td>made</td><td>made</td></tr>
<tr><td>know</td><td>knew</td><td>known</td></tr>
<tr><td>take</td><td>took</td><td>taken</td></tr>
<tr><td>come</td><td>came</td><td>come</td></tr>
<tr><td>think</td><td>thought</td><td>thought</td></tr>
<tr><td>give</td><td>gave</td><td>given</td></tr>
<tr><td>find</td><td>found</td><td>found</td></tr>
<tr><td>tell</td><td>told</td><td>told</td></tr>
</tbody>
</table>
<p>Escribe <strong>5 frases en past simple</strong> usando 5 de estos verbos.</p>

<h3>4. Output · Writing corto</h3>
<p><strong>Tarea</strong>: cuenta en <strong>70-100 palabras</strong> qué hiciste el sábado pasado. Usa al menos:</p>
<ul>
<li>3 verbos en past simple.</li>
<li>1 frase con past continuous + past simple (mientras/cuando).</li>
<li>Conectores: <em>first, then, after that, finally</em>.</li>
</ul>
`
},

{
  dia: 3, fecha: "24 may", semana: 1, tipo: "leccion",
  titulo: "Present Perfect (have/has + participio)",
  porque: "El present perfect no existe igual en español. Es el tiempo más mal usado por hispanohablantes y aparece en todo examen B1.",
  html: `
<h3>1. Grammar Spot (15 min)</h3>
<p><strong>Forma</strong>: <code>have/has</code> + participio pasado.</p>
<ul>
<li>I <strong>have lived</strong> in Madrid for 10 years.</li>
<li>She <strong>has finished</strong> the exam.</li>
<li>They <strong>haven't called</strong> yet.</li>
<li><strong>Have</strong> you <strong>ever been</strong> to London?</li>
</ul>

<h4>Cuándo usar present perfect</h4>
<ul>
<li><strong>Experiencias en la vida</strong> (sin tiempo concreto): <em>I have visited Paris.</em></li>
<li><strong>Algo que empezó en el pasado y sigue ahora</strong> → con <strong>for / since</strong>: <em>She has worked here for 5 years.</em></li>
<li><strong>Acciones recientes con efecto en el presente</strong>: <em>I've lost my keys</em> (no las tengo ahora).</li>
<li><strong>Con just, already, yet</strong>.</li>
</ul>

<h4>Palabras señal</h4>
<table>
<thead><tr><th>Palabra</th><th>Significado</th><th>Ejemplo</th></tr></thead>
<tbody>
<tr><td><strong>ever</strong></td><td>alguna vez (preg)</td><td>Have you ever tried sushi?</td></tr>
<tr><td><strong>never</strong></td><td>nunca</td><td>I have never been to Japan.</td></tr>
<tr><td><strong>just</strong></td><td>acabo de</td><td>She has just left.</td></tr>
<tr><td><strong>already</strong></td><td>ya (afirma)</td><td>I have already eaten.</td></tr>
<tr><td><strong>yet</strong></td><td>todavía/ya (neg/preg)</td><td>Have you finished yet?</td></tr>
<tr><td><strong>for</strong></td><td>durante (período)</td><td>for 3 years, for a long time</td></tr>
<tr><td><strong>since</strong></td><td>desde (punto)</td><td>since 2020, since Monday</td></tr>
</tbody>
</table>

<div class="callout warn">
<strong>FOR vs SINCE</strong>: <em>for</em> con duración (3 years, a week), <em>since</em> con punto de inicio (2020, Monday, I was a child).
</div>

<h3>2. Ejercicio Grammar</h3>
<ol>
<li>He vivido en esta ciudad desde 2018.</li>
<li>¿Alguna vez has probado la comida tailandesa?</li>
<li>Ella acaba de salir de la oficina.</li>
<li>Todavía no he terminado el libro.</li>
<li>Hemos trabajado juntos durante seis meses.</li>
<li>Nunca he montado a caballo.</li>
<li>¿Ya has comido?</li>
<li>Mi hermana ha perdido el móvil otra vez.</li>
</ol>

<h3>3. Vocab Boost · Participios irregulares importantes</h3>
<table>
<thead><tr><th>Infinitivo</th><th>Participio</th><th>Ejemplo</th></tr></thead>
<tbody>
<tr><td>be</td><td>been</td><td>I have been to Italy.</td></tr>
<tr><td>do</td><td>done</td><td>She has done her homework.</td></tr>
<tr><td>go</td><td>gone</td><td>They have gone home.</td></tr>
<tr><td>see</td><td>seen</td><td>I haven't seen him.</td></tr>
<tr><td>eat</td><td>eaten</td><td>Have you eaten?</td></tr>
<tr><td>write</td><td>written</td><td>I have written an email.</td></tr>
<tr><td>read</td><td>read (se lee "red")</td><td>I have read the book.</td></tr>
<tr><td>take</td><td>taken</td><td>She has taken my phone.</td></tr>
<tr><td>break</td><td>broken</td><td>He has broken his arm.</td></tr>
<tr><td>buy</td><td>bought</td><td>I have bought a car.</td></tr>
<tr><td>bring</td><td>brought</td><td>She has brought a gift.</td></tr>
<tr><td>lose</td><td>lost</td><td>I have lost my keys.</td></tr>
<tr><td>forget</td><td>forgotten</td><td>I have forgotten his name.</td></tr>
<tr><td>speak</td><td>spoken</td><td>Have you spoken to her?</td></tr>
<tr><td>drive</td><td>driven</td><td>I have never driven a truck.</td></tr>
</tbody>
</table>
<p>Escribe <strong>5 frases con present perfect</strong> sobre tu experiencia (cosas que has/no has hecho en la vida).</p>

<h3>4. Output · Writing corto</h3>
<p><strong>Tarea</strong>: en <strong>70-100 palabras</strong>, cuenta tres experiencias importantes de tu vida que has tenido (viajes, logros, encuentros…). Usa present perfect en cada frase. Añade detalle con <em>for/since/ever/never</em>.</p>
`
},

{
  dia: 4, fecha: "25 may", semana: 1, tipo: "leccion",
  titulo: "Present Perfect vs Past Simple",
  porque: "Decidir entre 'I lived' y 'I have lived' es EL clásico del B1. Una vez interiorizas la diferencia, ganas puntos en todo el examen.",
  html: `
<h3>1. Grammar Spot (15 min)</h3>
<h4>La regla de oro</h4>
<p><strong>¿Tiempo concreto y terminado?</strong> → Past simple.<br>
<strong>¿Sin tiempo concreto o conexión con el presente?</strong> → Present perfect.</p>

<table>
<thead><tr><th>Past Simple</th><th>Present Perfect</th></tr></thead>
<tbody>
<tr><td>I <strong>saw</strong> her yesterday.</td><td>I <strong>have seen</strong> her this week.</td></tr>
<tr><td>She <strong>lived</strong> in Paris in 2010.</td><td>She <strong>has lived</strong> in Madrid since 2020.</td></tr>
<tr><td>We <strong>went</strong> to the cinema last night.</td><td>We <strong>have already been</strong> to the cinema.</td></tr>
<tr><td>He <strong>called</strong> me at 5pm.</td><td>He <strong>has just called</strong> me.</td></tr>
</tbody>
</table>

<h4>Marcadores temporales</h4>
<ul>
<li><strong>Past simple</strong>: <em>yesterday, last week/month, in 2020, two days ago, when I was young</em>.</li>
<li><strong>Present perfect</strong>: <em>ever, never, just, already, yet, for, since, this week/year, recently, lately</em>.</li>
</ul>

<div class="callout warn">
<strong>This morning / today / this year</strong>: depende.<br>
Si todavía es por la mañana → <em>I have drunk three coffees this morning.</em><br>
Si ya es por la tarde → <em>I drank three coffees this morning.</em>
</div>

<h4>Trampa de hispanohablante</h4>
<p>En español decimos "He ido a Roma" cuando significa que fui (en algún momento). En inglés:</p>
<ul>
<li><em>I went to Rome last year.</em> (cuándo concreto) ✓</li>
<li><em>I have been to Rome.</em> (alguna vez en mi vida) ✓</li>
<li>~~I have gone to Rome last year.~~ ✗</li>
</ul>

<h3>2. Ejercicio Grammar — elige el tiempo correcto</h3>
<ol>
<li>I ___ (live) in this house since 2015.</li>
<li>She ___ (visit) Paris three times.</li>
<li>We ___ (go) to the beach yesterday.</li>
<li>___ you ever ___ (try) sushi?</li>
<li>He ___ (work) here for two years before he quit.</li>
<li>My parents ___ (just / arrive).</li>
<li>I ___ (not see) that film yet.</li>
<li>When ___ you ___ (start) studying English?</li>
</ol>

<h3>3. Vocab Boost · Time expressions</h3>
<table>
<thead><tr><th>Expresión</th><th>Significado</th><th>Tiempo verbal típico</th></tr></thead>
<tbody>
<tr><td><strong>a long time ago</strong></td><td>hace mucho tiempo</td><td>past simple</td></tr>
<tr><td><strong>recently / lately</strong></td><td>recientemente / últimamente</td><td>present perfect</td></tr>
<tr><td><strong>nowadays</strong></td><td>hoy en día</td><td>present simple</td></tr>
<tr><td><strong>so far</strong></td><td>hasta ahora</td><td>present perfect</td></tr>
<tr><td><strong>up to now</strong></td><td>hasta ahora</td><td>present perfect</td></tr>
<tr><td><strong>the other day</strong></td><td>el otro día</td><td>past simple</td></tr>
<tr><td><strong>at the moment</strong></td><td>en este momento</td><td>present continuous</td></tr>
<tr><td><strong>back then</strong></td><td>en aquella época</td><td>past simple</td></tr>
<tr><td><strong>in those days</strong></td><td>en aquellos días</td><td>past simple</td></tr>
<tr><td><strong>over the last few years</strong></td><td>en los últimos años</td><td>present perfect</td></tr>
</tbody>
</table>
<p>Escribe <strong>5 frases</strong> usando 5 de estas expresiones (cada una con su tiempo verbal correcto).</p>

<h3>4. Output · Writing corto</h3>
<p><strong>Tarea</strong>: <strong>80-100 palabras</strong> sobre tu carrera profesional / vida laboral. Mezcla:</p>
<ul>
<li>Pasado (lo que hiciste): <em>I studied X, I started working at Y in 2018…</em></li>
<li>Present perfect (lo que has hecho/llevas haciendo): <em>I have worked here for…, I have learned a lot…</em></li>
</ul>
`
},

{
  dia: 5, fecha: "26 may", semana: 1, tipo: "leccion",
  titulo: "Futuro: will / be going to / present continuous",
  porque: "En español todo es 'voy a' o futuro simple. En inglés tres formas, cada una con matiz distinto. Confundirlas es señal típica de pre-B1.",
  html: `
<h3>1. Grammar Spot (15 min)</h3>
<h4>WILL → decisiones espontáneas, predicciones, promesas, ofertas</h4>
<ul>
<li>The phone is ringing — I <strong>'ll get</strong> it. (decisión ahora mismo)</li>
<li>I think it <strong>will rain</strong> tomorrow. (predicción/opinión)</li>
<li>I <strong>'ll help</strong> you with that. (oferta)</li>
<li>I promise I <strong>won't tell</strong> anyone. (promesa)</li>
</ul>

<h4>BE GOING TO → intenciones decididas antes, predicciones con evidencia</h4>
<ul>
<li>I <strong>'m going to start</strong> the gym next week. (decisión tomada antes)</li>
<li>Look at those clouds — it <strong>'s going to rain</strong>. (evidencia visible)</li>
<li>We <strong>'re going to buy</strong> a new car.</li>
</ul>

<h4>PRESENT CONTINUOUS → planes futuros concretos (con fecha/hora/persona)</h4>
<ul>
<li>I <strong>'m meeting</strong> Sumaya tomorrow at 7.</li>
<li>We <strong>'re flying</strong> to Bangkok in August.</li>
<li>She <strong>'s starting</strong> a new job next Monday.</li>
</ul>

<h4>Comparación rápida</h4>
<table>
<thead><tr><th>Situación</th><th>Forma natural</th></tr></thead>
<tbody>
<tr><td>Suena el timbre, decides ir</td><td>I'll get it.</td></tr>
<tr><td>Ya tenías planeado pintar la casa</td><td>I'm going to paint the house.</td></tr>
<tr><td>Tienes cita con el dentista a las 5</td><td>I'm seeing the dentist at 5.</td></tr>
<tr><td>Crees que tu equipo ganará</td><td>I think we'll win.</td></tr>
<tr><td>Ves cielo negro y truenos</td><td>It's going to rain.</td></tr>
</tbody>
</table>

<div class="callout warn">
<strong>Truco</strong>: si puedes añadir "in my calendar" / "ya está arreglado", usa present continuous. Si solo es intención mental, going to. Si es decisión del momento, will.
</div>

<h3>2. Ejercicio Grammar</h3>
<ol>
<li>Voy a empezar inglés en serio este verano.</li>
<li>Mañana ceno con mi hermana a las 9.</li>
<li>Creo que va a hacer calor esta semana.</li>
<li>¡Mira esas nubes! Va a llover.</li>
<li>No te preocupes, te ayudaré con la mudanza.</li>
<li>El año que viene nos vamos a Tailandia.</li>
<li>¿A qué hora sale tu vuelo?</li>
<li>Te prometo que no diré nada.</li>
</ol>

<h3>3. Vocab Boost · Marcadores de futuro</h3>
<table>
<thead><tr><th>Expresión</th><th>Ejemplo</th></tr></thead>
<tbody>
<tr><td><strong>tomorrow</strong></td><td>I'll call you tomorrow.</td></tr>
<tr><td><strong>next week/month/year</strong></td><td>We're moving next month.</td></tr>
<tr><td><strong>in two days</strong></td><td>I'm leaving in two days.</td></tr>
<tr><td><strong>this weekend</strong></td><td>What are you doing this weekend?</td></tr>
<tr><td><strong>soon</strong></td><td>I'll see you soon.</td></tr>
<tr><td><strong>later</strong></td><td>I'll do it later.</td></tr>
<tr><td><strong>in the future</strong></td><td>In the future, cars will be electric.</td></tr>
<tr><td><strong>by Friday</strong></td><td>I'll finish it by Friday.</td></tr>
<tr><td><strong>the day after tomorrow</strong></td><td>We're flying the day after tomorrow.</td></tr>
<tr><td><strong>in a few minutes</strong></td><td>The show starts in a few minutes.</td></tr>
<tr><td><strong>tonight</strong></td><td>I'm staying in tonight.</td></tr>
<tr><td><strong>shortly</strong></td><td>We'll begin shortly.</td></tr>
<tr><td><strong>soon enough</strong></td><td>You'll find out soon enough.</td></tr>
<tr><td><strong>any minute now</strong></td><td>She'll arrive any minute now.</td></tr>
<tr><td><strong>from now on</strong></td><td>From now on, I'll study every day.</td></tr>
</tbody>
</table>
<p>Escribe <strong>5 frases</strong> sobre tus planes / predicciones / decisiones futuras combinando las tres formas (will, going to, present continuous).</p>

<h3>4. Output · Writing corto</h3>
<p><strong>Tarea</strong>: <strong>80-100 palabras</strong> sobre tus planes para el verano o el año que viene. Usa al menos una vez cada forma:</p>
<ul>
<li>Una predicción con <em>will</em>.</li>
<li>Una intención con <em>going to</em>.</li>
<li>Un plan concreto con present continuous.</li>
</ul>
`
},

{
  dia: 6, fecha: "27 may", semana: 1, tipo: "leccion",
  titulo: "Repaso tiempos verbales + writing largo",
  porque: "Día bisagra: consolidamos los 5 días anteriores con un writing más exigente antes del simulacro de mañana.",
  html: `
<h3>1. Grammar Spot (15 min) — Diagnóstico</h3>
<p>Identifica qué tiempo verbal usar en cada caso. <strong>Sin mirar atrás</strong>: piensa, decide, después comprueba.</p>

<ol>
<li>Ahora mismo, ¿qué <strong>estás haciendo</strong>?</li>
<li>De pequeño, <strong>vivía</strong> en Granada.</li>
<li><strong>He estado</strong> en Roma dos veces.</li>
<li>Mañana <strong>como</strong> con mi madre. (es plan)</li>
<li><strong>Acabo de</strong> terminar.</li>
<li>¿Cuántos años <strong>tienes</strong>?</li>
<li>Cuando llegué, <strong>estaba lloviendo</strong>.</li>
<li>Creo que <strong>vamos a ganar</strong>.</li>
<li><strong>Vivo</strong> en Madrid desde hace 10 años.</li>
<li>Si suena el timbre, <strong>iré</strong> yo.</li>
</ol>

<h4>Tabla maestra (foto mental)</h4>
<table>
<thead><tr><th>Uso</th><th>Tiempo</th><th>Ejemplo modelo</th></tr></thead>
<tbody>
<tr><td>Rutina / hecho permanente</td><td>Pres. simple</td><td>I work in publishing.</td></tr>
<tr><td>Acción ahora / situación temporal</td><td>Pres. continuous</td><td>I'm reading a book.</td></tr>
<tr><td>Acción terminada con tiempo</td><td>Past simple</td><td>I went there last year.</td></tr>
<tr><td>Acción en progreso en el pasado</td><td>Past continuous</td><td>I was sleeping at 11pm.</td></tr>
<tr><td>Experiencia / acción ligada al ahora</td><td>Pres. perfect</td><td>I've never been to Asia.</td></tr>
<tr><td>Predicción / decisión espontánea</td><td>will</td><td>I'll help you.</td></tr>
<tr><td>Intención / evidencia visible</td><td>be going to</td><td>I'm going to study tonight.</td></tr>
<tr><td>Plan concreto con fecha</td><td>Pres. continuous</td><td>I'm meeting her tomorrow.</td></tr>
</tbody>
</table>

<h3>2. Ejercicio Grammar (mezcla)</h3>
<ol>
<li>El sábado pasado fuimos al cine y luego cenamos en un japonés.</li>
<li>Mi prima lleva viviendo en Londres tres años.</li>
<li>Ahora mismo estoy intentando concentrarme.</li>
<li>Nunca he probado la cocina tailandesa, pero me gustaría.</li>
<li>Mientras yo cocinaba, mi pareja ponía la mesa.</li>
<li>Mañana a las seis tengo cita con el médico.</li>
<li>De pequeño jugaba al fútbol todos los días.</li>
<li>Creo que el año que viene aprenderé a programar.</li>
</ol>

<h3>3. Vocab Boost · Conectores básicos para writing</h3>
<table>
<thead><tr><th>Conector</th><th>Uso</th><th>Ejemplo</th></tr></thead>
<tbody>
<tr><td><strong>first / firstly</strong></td><td>introducir 1er punto</td><td>Firstly, I'd like to say…</td></tr>
<tr><td><strong>then / after that</strong></td><td>secuencia</td><td>Then we went home.</td></tr>
<tr><td><strong>also / in addition</strong></td><td>añadir</td><td>I also enjoy reading.</td></tr>
<tr><td><strong>however</strong></td><td>contraste</td><td>However, it was expensive.</td></tr>
<tr><td><strong>although</strong></td><td>aunque</td><td>Although it rained, we went.</td></tr>
<tr><td><strong>because</strong></td><td>porque (causa)</td><td>I left because I was tired.</td></tr>
<tr><td><strong>so</strong></td><td>así que (consecuencia)</td><td>It was late, so we left.</td></tr>
<tr><td><strong>for example</strong></td><td>ejemplo</td><td>I love sports, for example tennis.</td></tr>
<tr><td><strong>in my opinion</strong></td><td>opinión</td><td>In my opinion, it's worth it.</td></tr>
<tr><td><strong>finally / in the end</strong></td><td>cerrar</td><td>Finally, we agreed on a plan.</td></tr>
</tbody>
</table>

<h3>4. Output · Writing más largo</h3>
<p><strong>Tarea</strong>: <strong>120-150 palabras</strong>. Tema: <em>"A memorable trip"</em>.</p>
<p>Estructura recomendada (4 párrafos):</p>
<ol>
<li><strong>Introducción</strong>: cuándo y a dónde fue.</li>
<li><strong>Qué hiciste</strong> (past simple + past continuous).</li>
<li><strong>Lo más memorable</strong> y por qué (present perfect: "It's the best trip I have ever made").</li>
<li><strong>Conclusión</strong>: si volverías o lo recomendarías (will / going to).</li>
</ol>
<p class="tip">Mete al menos 3 conectores diferentes de la tabla.</p>
`
},

{
  dia: 7, fecha: "28 may", semana: 1, tipo: "simulacro",
  titulo: "🧪 SIMULACRO 1 · Grammar + Reading + Writing",
  porque: "Es el primer test bajo condiciones de examen. El objetivo no es la nota, es ver dónde fallas para reforzar la semana 2.",
  html: `
<p class="tip"><strong>Instrucciones</strong>: 45-60 min reloj. No mires apuntes mientras lo haces. Pega todo en el chat al terminar para corrección detallada.</p>

<h3>Parte 1 · Grammar (15 min, 15 puntos)</h3>
<p>Completa con el tiempo verbal correcto del verbo entre paréntesis.</p>
<ol>
<li>I ___ (live) in Madrid for 12 years.</li>
<li>Yesterday I ___ (meet) an old friend in the supermarket.</li>
<li>Look! The bus ___ (come)!</li>
<li>She ___ (not finish) her project yet.</li>
<li>When I was a child, I ___ (play) tennis every Saturday.</li>
<li>Tomorrow at 8pm I ___ (have) dinner with my parents.</li>
<li>It's cold. I think I ___ (close) the window.</li>
<li>While my mother ___ (cook), my father ___ (read) the newspaper.</li>
<li>___ you ever ___ (be) to Portugal?</li>
<li>Don't worry, I ___ (help) you tomorrow.</li>
<li>He always ___ (forget) my birthday.</li>
<li>We ___ (just / arrive) home.</li>
<li>She ___ (study) French since 2019.</li>
<li>What ___ you ___ (do) at 9pm last night?</li>
<li>I'm sure they ___ (love) the gift.</li>
</ol>

<h3>Parte 2 · Reading (15 min, 10 puntos)</h3>
<p>Lee el texto y responde.</p>
<blockquote>
<p>Maria has been working as a graphic designer for ten years. She studied Fine Arts in Valencia and then moved to Madrid in 2016. At first she found it hard to adapt: the city was bigger, faster and more expensive than her hometown. However, she gradually made new friends and joined a small studio that focuses on book covers. Last year she designed her first novel cover for a famous Spanish writer, and the book sold thousands of copies in only two months. Maria is currently preparing an exhibition with her colleagues. She is not sure when it will open, but she is going to invite all her family and friends. In her free time, she enjoys hiking and reading thrillers — she has already read more than fifteen books this year.</p>
</blockquote>

<p>Preguntas:</p>
<ol>
<li>How long has Maria been a graphic designer?</li>
<li>Where did she study?</li>
<li>Why was it difficult for her at the beginning in Madrid?</li>
<li>What does her studio specialize in?</li>
<li>What is she doing at the moment?</li>
<li>Is the date of her exhibition fixed yet?</li>
<li>What are her two hobbies?</li>
<li>How many books has she read this year?</li>
<li>True or false: <em>Maria designed a novel cover that became a bestseller.</em></li>
<li>True or false: <em>Maria is married and has two children.</em></li>
</ol>

<h3>Parte 3 · Writing (20 min, 15 puntos)</h3>
<p><strong>Tema</strong>: <em>"Describe your daily routine and your plans for next weekend"</em> (100-130 palabras).</p>
<p>Debe incluir:</p>
<ul>
<li>Present simple (rutina habitual).</li>
<li>Present continuous (algo que estás haciendo estos días).</li>
<li>Going to / present continuous (planes del fin de semana).</li>
<li>Mínimo 3 conectores diferentes.</li>
</ul>

<p class="tip">Cuando termines, pega las 3 partes en el chat. Te corrijo con: nota por parte, errores recurrentes, plan de refuerzo para semana 2.</p>
`
},

{
  dia: 8, fecha: "29 may", semana: 2, tipo: "leccion",
  titulo: "Modal verbs (can/could/must/should/might)",
  porque: "Los modales son omnipresentes en speaking y writing B1. Saber elegir entre 'should' y 'must' separa B1 de A2.",
  html: `
<h3>1. Grammar Spot (15 min)</h3>
<h4>Regla básica de los modales</h4>
<ul>
<li>NO cambian (no llevan -s en tercera persona): <em>She can swim</em> (no <s>She cans</s>).</li>
<li>Van seguidos de <strong>infinitivo sin to</strong>: <em>I should go</em> (no <s>I should to go</s>).</li>
<li>Negativa: modal + not. Pregunta: modal al principio.</li>
</ul>

<h4>Los 5 modales clave de B1</h4>
<table>
<thead><tr><th>Modal</th><th>Significado principal</th><th>Ejemplo</th></tr></thead>
<tbody>
<tr><td><strong>can</strong></td><td>habilidad / permiso / posibilidad</td><td>I can speak Spanish. Can I sit here?</td></tr>
<tr><td><strong>could</strong></td><td>habilidad pasada / petición cortés / posibilidad</td><td>I could swim at 5. Could you help me?</td></tr>
<tr><td><strong>must</strong></td><td>obligación fuerte / deducción casi segura</td><td>You must stop here. He must be tired.</td></tr>
<tr><td><strong>should</strong></td><td>consejo / recomendación</td><td>You should drink more water.</td></tr>
<tr><td><strong>might / may</strong></td><td>posibilidad incierta (quizás)</td><td>It might rain later.</td></tr>
</tbody>
</table>

<h4>Distinciones importantes</h4>
<ul>
<li><strong>must vs have to</strong>: <em>must</em> es obligación que sale del hablante; <em>have to</em> es obligación externa (norma, regla).
  <ul>
    <li><em>I must study tonight.</em> (me obligo)</li>
    <li><em>You have to wear a uniform at school.</em> (lo manda el cole)</li>
  </ul>
</li>
<li><strong>mustn't vs don't have to</strong>:
  <ul>
    <li><em>You mustn't smoke here.</em> = está prohibido.</li>
    <li><em>You don't have to come.</em> = no es obligatorio (pero puedes).</li>
  </ul>
</li>
<li><strong>can vs could</strong>:
  <ul>
    <li><em>Can you help me?</em> (informal)</li>
    <li><em>Could you help me?</em> (más educado)</li>
  </ul>
</li>
</ul>

<h3>2. Ejercicio Grammar</h3>
<ol>
<li>Deberías ir al médico, no tienes buena cara.</li>
<li>¿Podrías abrir la ventana, por favor?</li>
<li>No tienes que venir si no quieres.</li>
<li>Puede que llueva esta tarde.</li>
<li>Aquí no se puede fumar.</li>
<li>Cuando tenía 7 años, ya sabía nadar.</li>
<li>Tengo que terminar este informe antes de las 5.</li>
<li>Ella debe estar agotada, ha trabajado todo el día.</li>
</ol>

<h3>3. Vocab Boost · Verbos comunes con modales</h3>
<table>
<thead><tr><th>Verbo</th><th>Ejemplo con modal</th></tr></thead>
<tbody>
<tr><td><strong>borrow</strong> (pedir prestado)</td><td>Can I borrow your pen?</td></tr>
<tr><td><strong>lend</strong> (prestar)</td><td>Could you lend me 10 euros?</td></tr>
<tr><td><strong>afford</strong> (poder permitirse)</td><td>I can't afford a new car.</td></tr>
<tr><td><strong>complain</strong> (quejarse)</td><td>You should complain to the manager.</td></tr>
<tr><td><strong>apologize</strong> (disculparse)</td><td>He should apologize.</td></tr>
<tr><td><strong>warn</strong> (advertir)</td><td>I must warn you about the weather.</td></tr>
<tr><td><strong>book / reserve</strong></td><td>We should book the hotel soon.</td></tr>
<tr><td><strong>postpone</strong> (posponer)</td><td>We might postpone the meeting.</td></tr>
<tr><td><strong>suggest</strong> (sugerir)</td><td>Can I suggest something?</td></tr>
<tr><td><strong>recommend</strong> (recomendar)</td><td>Could you recommend a restaurant?</td></tr>
<tr><td><strong>allow</strong> (permitir)</td><td>They don't allow pets here.</td></tr>
<tr><td><strong>forbid</strong> (prohibir)</td><td>Smoking is forbidden inside.</td></tr>
<tr><td><strong>manage to</strong></td><td>I managed to finish on time.</td></tr>
<tr><td><strong>be able to</strong></td><td>I was able to fix it.</td></tr>
<tr><td><strong>have permission to</strong></td><td>I have permission to leave early.</td></tr>
</tbody>
</table>
<p>Escribe <strong>5 frases</strong> con 5 modales diferentes sobre tu vida.</p>

<h3>4. Output · Writing corto</h3>
<p><strong>Tarea</strong>: <strong>80-110 palabras</strong>. Imagina que un amigo extranjero va a visitar Madrid una semana. Escribe consejos. Usa <em>should</em>, <em>must</em>, <em>shouldn't</em>, <em>can</em>, <em>might</em>. Mínimo 5 modales distintos.</p>
`
},

{
  dia: 9, fecha: "30 may", semana: 2, tipo: "leccion",
  titulo: "First conditional (if + present, will)",
  porque: "Los condicionales aparecen en todos los exámenes B1. El first conditional es el más usado en la vida real: hablar de futuro probable.",
  html: `
<h3>1. Grammar Spot (15 min)</h3>
<h4>Forma del First Conditional</h4>
<p><strong>If + present simple, will + infinitivo</strong>. Para hablar de situaciones <strong>posibles/probables</strong> en el futuro.</p>
<ul>
<li>If it <strong>rains</strong>, we <strong>'ll stay</strong> at home.</li>
<li>If you <strong>study</strong>, you <strong>'ll pass</strong>.</li>
<li>I <strong>'ll call</strong> you if I <strong>finish</strong> early.</li>
<li>If she <strong>doesn't come</strong>, we <strong>'ll start</strong> without her.</li>
</ul>
<p>El orden se puede invertir sin cambiar el sentido. Si la oración empieza por <em>if</em>, se separa con coma. Si empieza por la principal, no.</p>

<h4>Variantes habituales</h4>
<ul>
<li><strong>If + present, imperative</strong>: <em>If you see him, tell him to call me.</em></li>
<li><strong>If + present, can/may/might</strong>: <em>If you finish early, you can leave.</em> / <em>If we don't hurry, we might miss the train.</em></li>
<li><strong>When vs if</strong>:
  <ul>
    <li><em>When I arrive, I'll call you.</em> (seguro que llego)</li>
    <li><em>If I arrive on time, I'll call you.</em> (no es seguro)</li>
  </ul>
</li>
<li><strong>Unless</strong> = if not: <em>I won't go unless you come</em> = <em>I won't go if you don't come.</em></li>
</ul>

<div class="callout warn">
<strong>Error clásico</strong>: NUNCA "will" en la parte del <em>if</em>.<br>
✅ If it <strong>rains</strong>, I'll stay home.<br>
❌ ~~If it will rain, I'll stay home.~~
</div>

<h3>2. Ejercicio Grammar</h3>
<ol>
<li>Si llueve mañana, no iremos al parque.</li>
<li>Si estudias, aprobarás el examen.</li>
<li>Te llamaré si llego antes de las ocho.</li>
<li>Si nos damos prisa, cogeremos el tren.</li>
<li>Si no me ayudas, no terminaré a tiempo.</li>
<li>Cuando llegue a casa, te mando un mensaje.</li>
<li>A menos que (unless) reserves ya, no habrá sitio.</li>
<li>Si tienes hambre, hay pizza en la nevera.</li>
</ol>

<h3>3. Vocab Boost · Verbos típicos en condicionales</h3>
<table>
<thead><tr><th>Verbo</th><th>Ejemplo</th></tr></thead>
<tbody>
<tr><td><strong>arrive / get there</strong></td><td>If we arrive late, they won't let us in.</td></tr>
<tr><td><strong>miss</strong> (perder un tren/cita)</td><td>If we don't hurry, we'll miss the bus.</td></tr>
<tr><td><strong>catch</strong> (coger a tiempo)</td><td>If we run, we'll catch the train.</td></tr>
<tr><td><strong>pass / fail</strong></td><td>If you don't study, you'll fail the test.</td></tr>
<tr><td><strong>save money</strong></td><td>If I save enough, I'll buy a car.</td></tr>
<tr><td><strong>spend</strong></td><td>If we spend too much, we'll run out.</td></tr>
<tr><td><strong>get angry / upset</strong></td><td>If you're late again, he'll get angry.</td></tr>
<tr><td><strong>make a mistake</strong></td><td>If you rush, you'll make a mistake.</td></tr>
<tr><td><strong>cause</strong></td><td>If we don't act, it'll cause problems.</td></tr>
<tr><td><strong>solve</strong></td><td>If we talk, we'll solve it.</td></tr>
<tr><td><strong>change one's mind</strong></td><td>If she calls, I might change my mind.</td></tr>
<tr><td><strong>find out</strong></td><td>If he finds out, he'll be upset.</td></tr>
<tr><td><strong>give up</strong></td><td>If you give up now, you'll regret it.</td></tr>
<tr><td><strong>try harder</strong></td><td>If you try harder, you'll improve.</td></tr>
<tr><td><strong>regret</strong> (arrepentirse)</td><td>If you don't go, you'll regret it.</td></tr>
</tbody>
</table>
<p>Escribe <strong>5 frases first conditional</strong> sobre tu vida (planes, miedos, decisiones próximas).</p>

<h3>4. Output · Writing corto</h3>
<p><strong>Tarea</strong>: <strong>80-110 palabras</strong>. Tema: <em>"My plans for the weekend depending on the weather"</em>. Mínimo 5 first conditionals. Incluye <em>unless</em> y <em>when</em> al menos una vez.</p>
`
},

{
  dia: 10, fecha: "31 may", semana: 2, tipo: "leccion",
  titulo: "Second conditional (if + past, would)",
  porque: "El second conditional es hipotético / irreal. Es la diferencia entre 'Si llueve, no iré' (probable) y 'Si fuera rico, viajaría' (imaginario). Aparece sí o sí en el writing B1.",
  html: `
<h3>1. Grammar Spot (15 min)</h3>
<h4>Forma del Second Conditional</h4>
<p><strong>If + past simple, would + infinitivo</strong>. Para hablar de situaciones <strong>hipotéticas, imaginarias o improbables</strong>.</p>
<ul>
<li>If I <strong>had</strong> more time, I <strong>would travel</strong>.</li>
<li>If she <strong>were</strong> here, she <strong>'d help</strong> us.</li>
<li>I <strong>'d buy</strong> a house if I <strong>won</strong> the lottery.</li>
<li>If you <strong>didn't work</strong> so much, you <strong>'d be</strong> happier.</li>
</ul>

<h4>Detalles que diferencian B1 de A2</h4>
<ul>
<li><strong>If I were</strong> (no <em>was</em>) en lenguaje cuidado: <em>If I were you, I'd take the job.</em></li>
<li><strong>Could y might</strong> también funcionan en lugar de <em>would</em>: <em>If we left now, we could catch the train.</em></li>
<li><strong>"If I were you"</strong> es la fórmula clásica para dar consejos: <em>If I were you, I'd apologize.</em></li>
</ul>

<h4>First vs Second Conditional</h4>
<table>
<thead><tr><th>Situación</th><th>Tipo</th><th>Ejemplo</th></tr></thead>
<tbody>
<tr><td>Posible / probable</td><td>First</td><td>If it rains, I'll take an umbrella.</td></tr>
<tr><td>Hipotético / improbable</td><td>Second</td><td>If I had a yacht, I'd sail to Greece.</td></tr>
<tr><td>Imposible (gramatical)</td><td>Second</td><td>If I were a bird, I'd fly.</td></tr>
<tr><td>Consejos (formal)</td><td>Second</td><td>If I were you, I would talk to her.</td></tr>
</tbody>
</table>

<div class="callout warn">
<strong>Error típico</strong>: usar <em>would</em> en la parte del <em>if</em>.<br>
✅ If I <strong>had</strong> money, I'd travel.<br>
❌ ~~If I would have money, I would travel.~~
</div>

<h3>2. Ejercicio Grammar</h3>
<ol>
<li>Si tuviera más tiempo, aprendería piano.</li>
<li>Si fuera tú, no aceptaría ese trabajo.</li>
<li>Si ella supiera la verdad, se enfadaría.</li>
<li>¿Qué harías si te tocara la lotería?</li>
<li>Si viviera en el campo, sería más feliz.</li>
<li>Si no trabajara tanto, podría ver más a mi familia.</li>
<li>Si yo fuera presidente, bajaría los impuestos.</li>
<li>Iríamos a la playa si hiciera mejor tiempo.</li>
</ol>

<h3>3. Vocab Boost · Verbos de hipótesis / deseo</h3>
<table>
<thead><tr><th>Verbo / expresión</th><th>Ejemplo</th></tr></thead>
<tbody>
<tr><td><strong>wish + past</strong> (ojalá)</td><td>I wish I had more time.</td></tr>
<tr><td><strong>imagine</strong></td><td>Imagine you won the lottery.</td></tr>
<tr><td><strong>dream of</strong></td><td>I dream of travelling the world.</td></tr>
<tr><td><strong>consider</strong></td><td>I'd consider moving abroad.</td></tr>
<tr><td><strong>quit / leave</strong></td><td>If I had savings, I'd quit my job.</td></tr>
<tr><td><strong>move abroad</strong></td><td>I'd move abroad if I could.</td></tr>
<tr><td><strong>support (a family)</strong></td><td>If I earned more, I'd support my family.</td></tr>
<tr><td><strong>retire</strong> (jubilarse)</td><td>If I were 60, I'd retire.</td></tr>
<tr><td><strong>volunteer</strong></td><td>I'd volunteer if I had free time.</td></tr>
<tr><td><strong>donate</strong></td><td>I'd donate part of the money.</td></tr>
<tr><td><strong>invest</strong></td><td>I'd invest some money.</td></tr>
<tr><td><strong>set up a business</strong></td><td>I'd set up a small business.</td></tr>
<tr><td><strong>turn down</strong> (rechazar)</td><td>I wouldn't turn down that offer.</td></tr>
<tr><td><strong>accept</strong></td><td>I'd accept the job tomorrow.</td></tr>
<tr><td><strong>regret</strong></td><td>I'd regret not trying.</td></tr>
</tbody>
</table>
<p>Escribe <strong>5 frases</strong> con second conditional sobre tu vida ideal o sobre lo que harías en situaciones imaginarias.</p>

<h3>4. Output · Writing corto</h3>
<p><strong>Tarea</strong>: <strong>100-130 palabras</strong>. Tema: <em>"If I won 500,000 euros tomorrow…"</em>. Mínimo 6 second conditionals. Incluye <em>If I were you…</em> dando un consejo a alguien sobre qué hacer con el dinero.</p>
`
},

{
  dia: 11, fecha: "1 jun", semana: 2, tipo: "leccion",
  titulo: "Pasiva (is/are/was/were + participio)",
  porque: "En español usamos mucho 'se' impersonal ('se hablan dos idiomas aquí'). En inglés se usa la pasiva. Cae fijo en el reading y conviene producirla en writing.",
  html: `
<h3>1. Grammar Spot (15 min)</h3>
<h4>Forma de la pasiva</h4>
<p><strong>be (en el tiempo correspondiente) + participio pasado</strong>.</p>
<table>
<thead><tr><th>Tiempo</th><th>Activa</th><th>Pasiva</th></tr></thead>
<tbody>
<tr><td>Pres. simple</td><td>They <strong>make</strong> cars in Germany.</td><td>Cars <strong>are made</strong> in Germany.</td></tr>
<tr><td>Pres. continuous</td><td>They <strong>are building</strong> a road.</td><td>A road <strong>is being built</strong>.</td></tr>
<tr><td>Past simple</td><td>Picasso <strong>painted</strong> Guernica.</td><td>Guernica <strong>was painted</strong> by Picasso.</td></tr>
<tr><td>Past continuous</td><td>They <strong>were repairing</strong> it.</td><td>It <strong>was being repaired</strong>.</td></tr>
<tr><td>Pres. perfect</td><td>Someone <strong>has stolen</strong> my bike.</td><td>My bike <strong>has been stolen</strong>.</td></tr>
<tr><td>Futuro (will)</td><td>They <strong>will deliver</strong> it tomorrow.</td><td>It <strong>will be delivered</strong> tomorrow.</td></tr>
<tr><td>Con modales</td><td>You <strong>must wear</strong> a helmet.</td><td>A helmet <strong>must be worn</strong>.</td></tr>
</tbody>
</table>

<h4>¿Cuándo usar pasiva?</h4>
<ul>
<li>El sujeto activo no es importante o no se sabe: <em>My phone has been stolen.</em></li>
<li>Quieres poner el foco en la acción o el receptor: <em>The Mona Lisa was painted in the 16th century.</em></li>
<li>Estilo formal / impersonal: instrucciones, normas, noticias.</li>
</ul>

<h4>By + agente (cuando interesa decir quién)</h4>
<ul>
<li><em>The book was written <strong>by</strong> Cervantes.</em></li>
<li><em>This song is loved <strong>by</strong> everyone.</em></li>
</ul>

<div class="callout warn">
<strong>Truco español→inglés</strong>: "se" impersonal → pasiva.<br>
<em>Aquí se habla inglés</em> → <strong>English is spoken here.</strong><br>
<em>Se construyó en 1900</em> → <strong>It was built in 1900.</strong>
</div>

<h3>2. Ejercicio Grammar — pasa de activa a pasiva</h3>
<ol>
<li>Shakespeare wrote Hamlet.</li>
<li>They are repairing the road.</li>
<li>Someone has broken the window.</li>
<li>The teacher will explain the lesson tomorrow.</li>
<li>You must finish the homework by Friday.</li>
<li>People speak Catalan in Barcelona.</li>
<li>They built this church in 1850.</li>
<li>Police are investigating the case.</li>
</ol>

<h3>3. Vocab Boost · Verbos típicos en pasiva</h3>
<table>
<thead><tr><th>Verbo</th><th>Ejemplo en pasiva</th></tr></thead>
<tbody>
<tr><td><strong>build</strong></td><td>This house was built in 1920.</td></tr>
<tr><td><strong>invent</strong></td><td>The telephone was invented by Bell.</td></tr>
<tr><td><strong>discover</strong></td><td>Penicillin was discovered by Fleming.</td></tr>
<tr><td><strong>steal</strong></td><td>My bag has been stolen.</td></tr>
<tr><td><strong>damage</strong></td><td>The car was damaged in the accident.</td></tr>
<tr><td><strong>repair</strong></td><td>The road is being repaired.</td></tr>
<tr><td><strong>deliver</strong></td><td>The package will be delivered tomorrow.</td></tr>
<tr><td><strong>cancel</strong></td><td>The meeting has been cancelled.</td></tr>
<tr><td><strong>postpone</strong></td><td>The exam was postponed.</td></tr>
<tr><td><strong>announce</strong></td><td>A new policy has been announced.</td></tr>
<tr><td><strong>elect</strong></td><td>She was elected mayor.</td></tr>
<tr><td><strong>award</strong></td><td>He was awarded a prize.</td></tr>
<tr><td><strong>publish</strong></td><td>The book was published in 2010.</td></tr>
<tr><td><strong>translate</strong></td><td>It has been translated into 12 languages.</td></tr>
<tr><td><strong>require</strong></td><td>A passport is required.</td></tr>
</tbody>
</table>
<p>Escribe <strong>5 frases en pasiva</strong> sobre tu ciudad, tu trabajo o cosas conocidas.</p>

<h3>4. Output · Writing corto</h3>
<p><strong>Tarea</strong>: <strong>80-110 palabras</strong>. Describe un monumento, edificio u objeto famoso (cuándo fue construido, por quién, dónde está, qué se hace con él hoy). Mínimo 5 verbos en pasiva.</p>
`
},

{
  dia: 12, fecha: "2 jun", semana: 2, tipo: "leccion",
  titulo: "Comparativos y superlativos",
  porque: "Comparar es el bloque más fácil del B1, pero también el que más se castiga si cometes errores básicos ('more better', 'the most fast'…).",
  html: `
<h3>1. Grammar Spot (15 min)</h3>
<h4>Reglas según longitud del adjetivo</h4>
<table>
<thead><tr><th>Tipo de adjetivo</th><th>Comparativo</th><th>Superlativo</th></tr></thead>
<tbody>
<tr><td>1 sílaba (tall, fast)</td><td>+er → taller, faster</td><td>the + -est → the tallest</td></tr>
<tr><td>1 sílaba + vocal/consonante (big, hot)</td><td>doble consonante: bigger, hotter</td><td>the biggest, the hottest</td></tr>
<tr><td>Acaba en -y (happy, easy)</td><td>-y → -ier: happier, easier</td><td>the happiest, the easiest</td></tr>
<tr><td>2+ sílabas (modern, beautiful)</td><td>more + adj: more modern</td><td>the most + adj: the most modern</td></tr>
</tbody>
</table>

<h4>Irregulares (memorizar)</h4>
<table>
<thead><tr><th>Adjetivo</th><th>Comparativo</th><th>Superlativo</th></tr></thead>
<tbody>
<tr><td>good</td><td>better</td><td>the best</td></tr>
<tr><td>bad</td><td>worse</td><td>the worst</td></tr>
<tr><td>far</td><td>farther / further</td><td>the farthest / furthest</td></tr>
<tr><td>much / many</td><td>more</td><td>the most</td></tr>
<tr><td>little</td><td>less</td><td>the least</td></tr>
</tbody>
</table>

<h4>Estructuras</h4>
<ul>
<li><strong>Comparativo + than</strong>: <em>She is taller <strong>than</strong> me.</em></li>
<li><strong>Igualdad: as + adj + as</strong>: <em>He is <strong>as tall as</strong> his brother.</em></li>
<li><strong>Desigualdad neg: not as + adj + as</strong>: <em>It's not <strong>as cold as</strong> yesterday.</em></li>
<li><strong>Superlativo + in/of</strong>: <em>The tallest building <strong>in</strong> the city.</em></li>
</ul>

<div class="callout warn">
<strong>Errores típicos</strong>:<br>
❌ <s>more better</s> → ✅ better<br>
❌ <s>the most fast</s> → ✅ the fastest<br>
❌ <s>more tall that me</s> → ✅ taller than me
</div>

<h3>2. Ejercicio Grammar</h3>
<ol>
<li>Madrid es más grande que Sevilla.</li>
<li>Esta película es la mejor que he visto.</li>
<li>Mi hermana es tan alta como yo.</li>
<li>Hoy hace menos frío que ayer.</li>
<li>El monte Everest es la montaña más alta del mundo.</li>
<li>Este restaurante es más caro pero peor que el otro.</li>
<li>La gramática es la parte más difícil del inglés para mí.</li>
<li>Pedro no es tan tímido como parece.</li>
</ol>

<h3>3. Vocab Boost · Adjetivos descriptivos B1</h3>
<table>
<thead><tr><th>Adjetivo</th><th>Significado</th><th>Comparativo</th></tr></thead>
<tbody>
<tr><td><strong>crowded</strong></td><td>abarrotado</td><td>more crowded</td></tr>
<tr><td><strong>quiet</strong></td><td>tranquilo, silencioso</td><td>quieter</td></tr>
<tr><td><strong>noisy</strong></td><td>ruidoso</td><td>noisier</td></tr>
<tr><td><strong>polluted</strong></td><td>contaminado</td><td>more polluted</td></tr>
<tr><td><strong>safe / unsafe</strong></td><td>seguro / inseguro</td><td>safer / less safe</td></tr>
<tr><td><strong>boring / exciting</strong></td><td>aburrido / emocionante</td><td>more boring / more exciting</td></tr>
<tr><td><strong>tasty / tasteless</strong></td><td>sabroso / soso</td><td>tastier / more tasteless</td></tr>
<tr><td><strong>healthy / unhealthy</strong></td><td>saludable / no saludable</td><td>healthier / less healthy</td></tr>
<tr><td><strong>affordable</strong></td><td>asequible</td><td>more affordable</td></tr>
<tr><td><strong>convenient</strong></td><td>conveniente, cómodo</td><td>more convenient</td></tr>
<tr><td><strong>reliable</strong></td><td>fiable</td><td>more reliable</td></tr>
<tr><td><strong>stressful</strong></td><td>estresante</td><td>more stressful</td></tr>
<tr><td><strong>tiring</strong></td><td>cansado (que cansa)</td><td>more tiring</td></tr>
<tr><td><strong>helpful</strong></td><td>útil</td><td>more helpful</td></tr>
<tr><td><strong>impressive</strong></td><td>impresionante</td><td>more impressive</td></tr>
</tbody>
</table>
<p>Escribe <strong>5 comparaciones</strong> usando 5 adjetivos diferentes (puedes comparar ciudades, trabajos, personas, comida…).</p>

<h3>4. Output · Writing corto</h3>
<p><strong>Tarea</strong>: <strong>100-130 palabras</strong>. Compara dos ciudades, dos trabajos o dos formas de vida (Madrid vs un pueblo, por ejemplo). Usa al menos 4 comparativos, 2 superlativos y la estructura <em>as…as</em> una vez.</p>
`
},

{
  dia: 13, fecha: "3 jun", semana: 2, tipo: "leccion",
  titulo: "Conectores y estructura de párrafo (writing)",
  porque: "Un B1 con buenas ideas pero mal estructurado pierde puntos. Hoy aprendes a darle forma al writing como esperan los correctores.",
  html: `
<h3>1. Writing Spot (15 min)</h3>
<h4>Estructura ganadora B1</h4>
<p>Un writing B1 corto (120-150 palabras) suele tener 3 partes claras:</p>
<ol>
<li><strong>Introducción</strong> (1-2 frases): presenta el tema.</li>
<li><strong>Desarrollo</strong> (2-3 párrafos cortos): puntos principales con ejemplos.</li>
<li><strong>Conclusión</strong> (1-2 frases): opinión final / cierre.</li>
</ol>

<h4>Conectores por categoría</h4>
<table>
<thead><tr><th>Función</th><th>Conectores</th><th>Ejemplo</th></tr></thead>
<tbody>
<tr><td><strong>Añadir</strong></td><td>also, in addition, moreover, besides, what is more</td><td>Madrid has great food. <strong>In addition</strong>, it has nightlife.</td></tr>
<tr><td><strong>Contrastar</strong></td><td>however, but, although, on the other hand, despite</td><td>It's expensive. <strong>However</strong>, it's worth it.</td></tr>
<tr><td><strong>Causa</strong></td><td>because, as, since, due to</td><td>I left <strong>because</strong> I was tired.</td></tr>
<tr><td><strong>Consecuencia</strong></td><td>so, therefore, as a result, that's why</td><td>It rained, <strong>so</strong> we stayed in.</td></tr>
<tr><td><strong>Ejemplificar</strong></td><td>for example, for instance, such as</td><td>I like sports, <strong>for example</strong> tennis.</td></tr>
<tr><td><strong>Secuencia</strong></td><td>first, then, after that, finally</td><td><strong>First</strong>, we went to the museum. <strong>Then</strong>, we had lunch.</td></tr>
<tr><td><strong>Opinión</strong></td><td>in my opinion, I think, I believe, personally</td><td><strong>In my opinion</strong>, it's a great idea.</td></tr>
<tr><td><strong>Concluir</strong></td><td>in conclusion, to sum up, all in all, overall</td><td><strong>To sum up</strong>, I'd recommend it.</td></tr>
</tbody>
</table>

<h4>Errores típicos de organización</h4>
<ul>
<li>Empezar a escribir sin idea de la estructura → texto que va saltando.</li>
<li>Repetir el mismo conector 5 veces (<em>and… and… and…</em>).</li>
<li>Párrafos de una sola frase.</li>
<li>Conclusión que repite la introducción literalmente.</li>
</ul>

<h3>2. Ejercicio Grammar / Writing — une las frases con el conector correcto</h3>
<ol>
<li>The weather was bad. We went to the beach. (despite)</li>
<li>I love Italian food. Pizza is my favourite. (for example)</li>
<li>She studied hard. She passed the exam. (so)</li>
<li>I want to travel. I don't have money. (however)</li>
<li>He is intelligent. He works very hard. (in addition)</li>
<li>It started raining. We took an umbrella. (so)</li>
<li>I didn't go out. I was sick. (because)</li>
<li>The film was long. It was boring. (and also / moreover)</li>
</ol>

<h3>3. Vocab Boost · Frases de plantilla para writing</h3>
<table>
<thead><tr><th>Función</th><th>Frase modelo</th></tr></thead>
<tbody>
<tr><td>Empezar una opinión</td><td>In my opinion, … / I strongly believe that…</td></tr>
<tr><td>Reforzar opinión</td><td>What is more, … / Furthermore, …</td></tr>
<tr><td>Citar a otros</td><td>Many people say that… / It is often said that…</td></tr>
<tr><td>Reconocer otra postura</td><td>It is true that… / On the other hand, …</td></tr>
<tr><td>Cerrar argumento</td><td>For these reasons, … / All in all, …</td></tr>
<tr><td>Empezar un email informal</td><td>Hi Sarah, How are you? Thanks for your last message…</td></tr>
<tr><td>Cerrar un email informal</td><td>Write back soon! / Take care.</td></tr>
<tr><td>Empezar email formal</td><td>Dear Sir / Madam, I am writing to…</td></tr>
<tr><td>Cerrar email formal</td><td>I look forward to hearing from you. / Yours faithfully,</td></tr>
<tr><td>Dar un ejemplo</td><td>A clear example of this is… / Take, for instance, …</td></tr>
<tr><td>Volver al tema</td><td>Going back to my main point, …</td></tr>
<tr><td>Generalizar</td><td>In general, … / On the whole, …</td></tr>
<tr><td>Matizar</td><td>To some extent, … / It depends on…</td></tr>
<tr><td>Decir tu experiencia</td><td>From my own experience, …</td></tr>
<tr><td>Sugerir solución</td><td>One solution could be… / I would suggest…</td></tr>
</tbody>
</table>
<p>Escribe <strong>5 frases</strong> usando 5 plantillas distintas.</p>

<h3>4. Output · Writing largo</h3>
<p><strong>Tarea</strong>: <strong>140-170 palabras</strong>. Opina sobre: <em>"Living in a big city vs a small town: pros and cons"</em>.</p>
<p>Estructura obligatoria:</p>
<ul>
<li><strong>Párrafo 1</strong>: introducción del tema.</li>
<li><strong>Párrafo 2</strong>: ventajas de la ciudad grande (2-3 ideas, conectores).</li>
<li><strong>Párrafo 3</strong>: ventajas del pueblo (2-3 ideas).</li>
<li><strong>Párrafo 4</strong>: tu opinión personal y conclusión.</li>
</ul>
<p class="tip">Mínimo 6 conectores diferentes. No repitas <em>and</em> ni <em>but</em> más de 2 veces.</p>
`
},

{
  dia: 14, fecha: "4 jun", semana: 2, tipo: "simulacro",
  titulo: "🧪 SIMULACRO 2 · Grammar + Writing + Speaking",
  porque: "Segundo control. Si el simulacro 1 reveló debilidades concretas, hoy mides el progreso real.",
  html: `
<p class="tip"><strong>Instrucciones</strong>: 50-60 min. Speaking se hace en voz alta y grabándote (móvil) o describiendo por escrito. Pega todo en el chat.</p>

<h3>Parte 1 · Grammar (15 min, 15 puntos)</h3>
<p>Pon el verbo en la forma correcta. Mezcla todo lo visto.</p>
<ol>
<li>If it ___ (be) sunny tomorrow, we ___ (go) to the park.</li>
<li>This book ___ (write) by a Spanish author in 2010.</li>
<li>She is ___ (tall) than her brother but ___ (short) than her sister.</li>
<li>You ___ (should / not) eat so much sugar.</li>
<li>If I ___ (be) you, I ___ (apologize) immediately.</li>
<li>The new bridge ___ (build) at the moment.</li>
<li>You ___ (must / not) park here, it's forbidden.</li>
<li>This is ___ (good) restaurant in town.</li>
<li>Unless we ___ (hurry), we ___ (miss) the train.</li>
<li>The phone ___ (invent) by Bell in the 19th century.</li>
<li>If I ___ (have) more money, I ___ (travel) to Japan.</li>
<li>This jacket isn't as ___ (warm) as the other one.</li>
<li>Smoking ___ (forbid) inside the building.</li>
<li>You ___ (might / want) to check the schedule first.</li>
<li>The package ___ (deliver) next Monday.</li>
</ol>

<h3>Parte 2 · Writing (20 min, 15 puntos)</h3>
<p><strong>Email a un amigo</strong> que va a visitar Madrid. <strong>130-160 palabras</strong>.</p>
<p>Debe incluir:</p>
<ul>
<li>Saludo informal.</li>
<li>Recomendaciones de qué hacer (modales: <em>should, can, must</em>).</li>
<li>Comparaciones (<em>X is better than Y</em>, <em>the most…</em>).</li>
<li>Planes para cuando llegue (present continuous / will).</li>
<li>Despedida.</li>
</ul>

<h3>Parte 3 · Speaking (15 min, 10 puntos)</h3>
<p>Habla en voz alta <strong>1 minuto por pregunta</strong>. Si quieres, grábate. Si no, escríbelo como si lo dijeras.</p>
<ol>
<li>Describe tu trabajo o tus estudios actuales.</li>
<li>¿Qué hiciste el fin de semana pasado?</li>
<li>¿Cuál ha sido el mejor viaje de tu vida? ¿Por qué?</li>
<li>¿Qué harías si pudieras vivir un año fuera de España?</li>
<li>¿Cómo crees que será tu vida dentro de 5 años?</li>
</ol>

<p class="tip">Al terminar, pega: respuestas grammar, email completo y las respuestas de speaking. Te corrijo todo con feedback específico.</p>
`
},

{
  dia: 15, fecha: "5 jun", semana: 3, tipo: "leccion",
  titulo: "Reported speech (estilo indirecto)",
  porque: "Reportar lo que alguien dijo aparece sí o sí en B1. Una vez sabes los 4-5 cambios mecánicos, deja de dar miedo.",
  html: `
<h3>1. Grammar Spot (15 min)</h3>
<h4>La regla del retroceso temporal (backshift)</h4>
<p>Cuando reportas lo que alguien dijo, <strong>los tiempos verbales retroceden un paso</strong>.</p>
<table>
<thead><tr><th>Directo</th><th>Reportado</th></tr></thead>
<tbody>
<tr><td>Present simple → "I work"</td><td>Past simple → He said he worked</td></tr>
<tr><td>Present continuous → "I am working"</td><td>Past continuous → He said he was working</td></tr>
<tr><td>Past simple → "I worked"</td><td>Past perfect → He said he had worked</td></tr>
<tr><td>Present perfect → "I have worked"</td><td>Past perfect → He said he had worked</td></tr>
<tr><td>Will → "I will work"</td><td>Would → He said he would work</td></tr>
<tr><td>Can → "I can work"</td><td>Could → He said he could work</td></tr>
<tr><td>Must → "I must work"</td><td>Had to → He said he had to work</td></tr>
</tbody>
</table>

<h4>Cambios de pronombres y referencias temporales</h4>
<table>
<thead><tr><th>Directo</th><th>Reportado</th></tr></thead>
<tbody>
<tr><td>I</td><td>he / she</td></tr>
<tr><td>my</td><td>his / her</td></tr>
<tr><td>now</td><td>then</td></tr>
<tr><td>today</td><td>that day</td></tr>
<tr><td>tomorrow</td><td>the next day / the following day</td></tr>
<tr><td>yesterday</td><td>the day before / the previous day</td></tr>
<tr><td>here</td><td>there</td></tr>
<tr><td>this</td><td>that</td></tr>
</tbody>
</table>

<h4>Reportar preguntas</h4>
<ul>
<li><strong>Sí/no</strong>: usa <strong>if / whether</strong>: <em>"Are you happy?" → He asked <strong>if</strong> I was happy.</em></li>
<li><strong>Wh-questions</strong>: mantén la palabra wh-, sin auxiliar y orden normal: <em>"Where do you live?" → She asked where I lived.</em></li>
</ul>

<h4>Verbos típicos para reportar</h4>
<p><em>say, tell, ask, answer, explain, suggest, admit, deny, complain, promise, warn, advise…</em></p>
<div class="callout warn">
<strong>say vs tell</strong>: <em>tell</em> SIEMPRE necesita persona (<em>tell ME</em>), <em>say</em> no (<em>say TO me</em> o sin persona).<br>
✅ She <strong>told me</strong> the truth. — ✅ She <strong>said</strong> the truth. — ❌ <s>She told the truth to me.</s> es válido pero menos natural.
</div>

<h3>2. Ejercicio Grammar — pasa a estilo indirecto</h3>
<ol>
<li>"I'm tired," she said.</li>
<li>"I live in Madrid," he told me.</li>
<li>"I have finished my homework," he said.</li>
<li>"Do you speak English?" she asked.</li>
<li>"Where do you work?" he asked me.</li>
<li>"I will call you tomorrow," she said.</li>
<li>"I can't come tonight," he told her.</li>
<li>"I saw him yesterday," she said.</li>
</ol>

<h3>3. Vocab Boost · Verbos de reporte (más allá de say/tell)</h3>
<table>
<thead><tr><th>Verbo</th><th>Estructura</th><th>Ejemplo</th></tr></thead>
<tbody>
<tr><td><strong>explain</strong></td><td>explain (to sb) that…</td><td>He explained that he was busy.</td></tr>
<tr><td><strong>admit</strong></td><td>admit (that)…</td><td>She admitted she had lied.</td></tr>
<tr><td><strong>deny</strong></td><td>deny + -ing / that…</td><td>He denied stealing the money.</td></tr>
<tr><td><strong>complain</strong></td><td>complain about / that…</td><td>She complained about the noise.</td></tr>
<tr><td><strong>promise</strong></td><td>promise (sb) to / that…</td><td>He promised to help.</td></tr>
<tr><td><strong>warn</strong></td><td>warn sb (not) to…</td><td>She warned me not to be late.</td></tr>
<tr><td><strong>advise</strong></td><td>advise sb to…</td><td>He advised me to rest.</td></tr>
<tr><td><strong>suggest</strong></td><td>suggest + -ing / that…</td><td>She suggested going for a walk.</td></tr>
<tr><td><strong>offer</strong></td><td>offer to…</td><td>He offered to give me a lift.</td></tr>
<tr><td><strong>insist</strong></td><td>insist on + -ing</td><td>She insisted on paying.</td></tr>
<tr><td><strong>apologize</strong></td><td>apologize for + -ing</td><td>He apologized for being late.</td></tr>
<tr><td><strong>refuse</strong></td><td>refuse to…</td><td>He refused to answer.</td></tr>
<tr><td><strong>agree</strong></td><td>agree to / that…</td><td>They agreed to meet later.</td></tr>
<tr><td><strong>announce</strong></td><td>announce (that)…</td><td>She announced she was pregnant.</td></tr>
<tr><td><strong>confess</strong></td><td>confess (that) / to + -ing</td><td>He confessed to the crime.</td></tr>
</tbody>
</table>
<p>Escribe <strong>5 frases en reported speech</strong> sobre cosas reales que te han dicho recientemente.</p>

<h3>4. Output · Writing corto</h3>
<p><strong>Tarea</strong>: <strong>90-120 palabras</strong>. Reporta una conversación reciente con un amigo / compañero / familiar. Usa al menos 5 verbos de reporte diferentes (no solo <em>said</em> y <em>told</em>).</p>
`
},

{
  dia: 16, fecha: "6 jun", semana: 3, tipo: "leccion",
  titulo: "Phrasal verbs frecuentes B1",
  porque: "Los phrasal verbs son la diferencia entre sonar a libro de texto y sonar a hablante natural. El B1 espera dominar unos 30-40 imprescindibles.",
  html: `
<h3>1. Grammar Spot (15 min)</h3>
<h4>Qué es un phrasal verb</h4>
<p>Verbo + preposición/adverbio. El significado total NO suele ser la suma de las partes. <em>Look</em> = mirar; <em>look after</em> = cuidar; <em>look up</em> = buscar (en diccionario); <em>look forward to</em> = tener ganas de.</p>

<h4>Separables vs inseparables</h4>
<ul>
<li><strong>Separables</strong>: pronombre va EN MEDIO.
  <ul>
    <li>Turn the TV <strong>off</strong>. / Turn <strong>it</strong> off. ✅ — Turn off it ❌</li>
    <li>Pick the kids <strong>up</strong>. / Pick <strong>them</strong> up. ✅</li>
  </ul>
</li>
<li><strong>Inseparables</strong>: nunca se separan.
  <ul>
    <li>Look after <strong>him</strong>. ✅ — Look <strong>him</strong> after ❌</li>
  </ul>
</li>
</ul>

<h4>Lista B1 (memoriza por bloques)</h4>
<table>
<thead><tr><th>Phrasal</th><th>Significado</th><th>Ejemplo</th></tr></thead>
<tbody>
<tr><td><strong>get up</strong></td><td>levantarse</td><td>I get up at 7.</td></tr>
<tr><td><strong>wake up</strong></td><td>despertarse</td><td>I woke up at 6.</td></tr>
<tr><td><strong>get on / off</strong> (bus/train)</td><td>subir / bajar</td><td>Get off at the next stop.</td></tr>
<tr><td><strong>get in / out</strong> (car)</td><td>entrar / salir (coche)</td><td>Get in the car!</td></tr>
<tr><td><strong>put on / take off</strong></td><td>ponerse / quitarse (ropa)</td><td>Put your coat on.</td></tr>
<tr><td><strong>turn on / off</strong></td><td>encender / apagar</td><td>Turn off the light.</td></tr>
<tr><td><strong>turn up / down</strong></td><td>subir / bajar (volumen)</td><td>Turn the music down.</td></tr>
<tr><td><strong>look for</strong></td><td>buscar</td><td>I'm looking for my keys.</td></tr>
<tr><td><strong>look after</strong></td><td>cuidar</td><td>Look after the baby.</td></tr>
<tr><td><strong>look up</strong></td><td>buscar (info)</td><td>Look it up online.</td></tr>
<tr><td><strong>look forward to</strong></td><td>tener ganas de</td><td>I look forward to the weekend.</td></tr>
<tr><td><strong>find out</strong></td><td>descubrir, enterarse</td><td>I'll find out the answer.</td></tr>
<tr><td><strong>give up</strong></td><td>rendirse, dejar</td><td>Don't give up!</td></tr>
<tr><td><strong>go on</strong></td><td>continuar, pasar</td><td>What's going on?</td></tr>
<tr><td><strong>come back</strong></td><td>volver</td><td>I'll come back tomorrow.</td></tr>
<tr><td><strong>go out</strong></td><td>salir (a divertirse)</td><td>We're going out tonight.</td></tr>
<tr><td><strong>hang out</strong></td><td>pasar el rato</td><td>I hang out with friends.</td></tr>
<tr><td><strong>run out of</strong></td><td>quedarse sin</td><td>We've run out of milk.</td></tr>
<tr><td><strong>throw away</strong></td><td>tirar (basura)</td><td>Throw it away.</td></tr>
<tr><td><strong>pick up</strong></td><td>recoger</td><td>Pick me up at 8.</td></tr>
<tr><td><strong>drop off</strong></td><td>dejar (a alguien)</td><td>I'll drop you off at home.</td></tr>
<tr><td><strong>break down</strong></td><td>averiarse</td><td>The car broke down.</td></tr>
<tr><td><strong>set up</strong></td><td>montar, configurar</td><td>Set up the printer.</td></tr>
<tr><td><strong>fill in / out</strong></td><td>rellenar</td><td>Fill in the form.</td></tr>
<tr><td><strong>get along with</strong></td><td>llevarse bien con</td><td>I get along with him.</td></tr>
</tbody>
</table>

<h3>2. Ejercicio Grammar — completa con un phrasal verb</h3>
<ol>
<li>Could you ___ the light? It's too dark.</li>
<li>I'm ___ my glasses. Have you seen them?</li>
<li>My grandmother is sick. We need to ___ her ___.</li>
<li>The party was great. We didn't ___ ___ until 3am.</li>
<li>I have to ___ the kids ___ from school at 4.</li>
<li>I really ___ ___ ___ our holiday next month!</li>
<li>If you don't understand a word, ___ it ___ in the dictionary.</li>
<li>We've ___ ___ ___ sugar. Can you buy some?</li>
</ol>

<h3>3. Vocab Boost · 15 phrasals más</h3>
<table>
<thead><tr><th>Phrasal</th><th>Significado</th></tr></thead>
<tbody>
<tr><td><strong>take off</strong> (avión)</td><td>despegar</td></tr>
<tr><td><strong>land</strong> / <strong>get in</strong></td><td>aterrizar / llegar</td></tr>
<tr><td><strong>show up</strong></td><td>aparecer</td></tr>
<tr><td><strong>turn up</strong> (aparecer)</td><td>presentarse</td></tr>
<tr><td><strong>turn out</strong></td><td>resultar (ser)</td></tr>
<tr><td><strong>work out</strong></td><td>salir bien / hacer ejercicio</td></tr>
<tr><td><strong>find out</strong></td><td>averiguar</td></tr>
<tr><td><strong>figure out</strong></td><td>entender, descifrar</td></tr>
<tr><td><strong>make up</strong></td><td>inventar / reconciliarse</td></tr>
<tr><td><strong>break up (with)</strong></td><td>romper (con alguien)</td></tr>
<tr><td><strong>get over</strong></td><td>superar (algo)</td></tr>
<tr><td><strong>put off</strong></td><td>posponer</td></tr>
<tr><td><strong>put up with</strong></td><td>aguantar, soportar</td></tr>
<tr><td><strong>go through</strong></td><td>pasar por (experiencia)</td></tr>
<tr><td><strong>come up with</strong></td><td>ocurrírsele (una idea)</td></tr>
</tbody>
</table>
<p>Escribe <strong>5 frases</strong> con 5 phrasal verbs distintos sobre tu día a día.</p>

<h3>4. Output · Writing corto</h3>
<p><strong>Tarea</strong>: <strong>80-110 palabras</strong>. Cuenta un día típico tuyo metiendo <strong>mínimo 8 phrasal verbs</strong> distintos. Subráyalos.</p>
`
},

{
  dia: 17, fecha: "7 jun", semana: 3, tipo: "leccion",
  titulo: "Question tags + preguntas indirectas",
  porque: "Las question tags ('isn't it?', 'don't you?') y las preguntas indirectas son marcadores claros de B1. Sin ellas suenas a A2.",
  html: `
<h3>1. Grammar Spot (15 min)</h3>
<h4>Question tags — la coletilla "¿no?"</h4>
<p>Pequeña pregunta al final para confirmar. Si la frase es afirmativa, el tag es negativo. Si es negativa, el tag es afirmativo.</p>
<table>
<thead><tr><th>Frase</th><th>Question tag</th></tr></thead>
<tbody>
<tr><td>You are tired,</td><td>aren't you?</td></tr>
<tr><td>She isn't coming,</td><td>is she?</td></tr>
<tr><td>You speak French,</td><td>don't you?</td></tr>
<tr><td>He doesn't like coffee,</td><td>does he?</td></tr>
<tr><td>They went to the party,</td><td>didn't they?</td></tr>
<tr><td>You have finished,</td><td>haven't you?</td></tr>
<tr><td>You'll come, </td><td>won't you?</td></tr>
<tr><td>You can swim,</td><td>can't you?</td></tr>
</tbody>
</table>

<h4>Excepciones útiles</h4>
<ul>
<li><strong>I am → aren't I</strong>: <em>I'm right, aren't I?</em></li>
<li><strong>Let's…, shall we?</strong>: <em>Let's go, shall we?</em></li>
<li><strong>Imperativo → will you / won't you</strong>: <em>Open the door, will you?</em></li>
</ul>

<h4>Preguntas indirectas (más educadas / más B1)</h4>
<p>Sirven para suavizar una pregunta. El orden del verbo NO se invierte.</p>
<table>
<thead><tr><th>Pregunta directa</th><th>Pregunta indirecta</th></tr></thead>
<tbody>
<tr><td>Where is the station?</td><td>Could you tell me <strong>where the station is</strong>?</td></tr>
<tr><td>What time does it open?</td><td>Do you know <strong>what time it opens</strong>?</td></tr>
<tr><td>Is this the right bus?</td><td>Can you tell me <strong>if this is the right bus</strong>?</td></tr>
<tr><td>Do you speak English?</td><td>I was wondering <strong>if you speak English</strong>.</td></tr>
</tbody>
</table>

<div class="callout warn">
<strong>Trampa</strong>: en preguntas indirectas, NO uses <em>do/does/did</em> auxiliar y NO inviertas sujeto-verbo.<br>
✅ Could you tell me <strong>where she works</strong>?<br>
❌ <s>Could you tell me where does she work?</s>
</div>

<h4>Inicios típicos de pregunta indirecta</h4>
<ul>
<li>Could you tell me…</li>
<li>Do you know…</li>
<li>Can you tell me…</li>
<li>I was wondering…</li>
<li>Do you have any idea…</li>
<li>Would you mind telling me…</li>
</ul>

<h3>2. Ejercicio Grammar</h3>
<p>Parte A · Añade la question tag correcta:</p>
<ol>
<li>You live in Madrid, ___?</li>
<li>She isn't your sister, ___?</li>
<li>They went home, ___?</li>
<li>You'll help me, ___?</li>
<li>I'm late, ___?</li>
</ol>
<p>Parte B · Pasa a pregunta indirecta:</p>
<ol start="6">
<li>Where is the bathroom? → Could you tell me ___?</li>
<li>What time does the museum open? → Do you know ___?</li>
<li>Is this seat free? → Can you tell me ___?</li>
</ol>

<h3>3. Vocab Boost · Frases educadas para speaking</h3>
<table>
<thead><tr><th>Función</th><th>Frase</th></tr></thead>
<tbody>
<tr><td>Pedir info</td><td>Excuse me, could you tell me…?</td></tr>
<tr><td>Pedir repetición</td><td>Sorry, could you say that again?</td></tr>
<tr><td>Pedir aclaración</td><td>What do you mean by…?</td></tr>
<tr><td>Confirmar entendido</td><td>So, you mean that…?</td></tr>
<tr><td>Dar tiempo a pensar</td><td>Let me think for a moment.</td></tr>
<tr><td>No saber la palabra</td><td>I can't remember the word, but it's like…</td></tr>
<tr><td>Pedir ayuda con vocabulario</td><td>How do you say "X" in English?</td></tr>
<tr><td>Mostrar acuerdo</td><td>I totally agree. / That's a good point.</td></tr>
<tr><td>Mostrar desacuerdo educado</td><td>I see what you mean, but…</td></tr>
<tr><td>Pedir opinión</td><td>What do you think?</td></tr>
<tr><td>Dar opinión</td><td>In my opinion, … / Personally, I'd say…</td></tr>
<tr><td>Cerrar el turno</td><td>That's all I wanted to say.</td></tr>
<tr><td>Aceptar</td><td>That's fine by me. / Sounds good.</td></tr>
<tr><td>Rechazar educadamente</td><td>I'm afraid I can't.</td></tr>
<tr><td>Disculparse</td><td>Sorry about that. / I apologize.</td></tr>
</tbody>
</table>
<p>Escribe <strong>5 frases</strong> que dirías como turista en Londres (preguntas indirectas y educadas).</p>

<h3>4. Output · Writing corto</h3>
<p><strong>Tarea</strong>: <strong>80-100 palabras</strong>. Imagina que estás en una entrevista de trabajo en inglés. Escribe 8 preguntas que harías al entrevistador (mezcla directas e indirectas, con tono educado).</p>
`
},

{
  dia: 18, fecha: "8 jun", semana: 3, tipo: "leccion",
  titulo: "Speaking: describir persona / lugar / foto",
  porque: "En la EOI suelen pedirte que describas una foto o lugar. Aquí entrenas las plantillas para producir 1-2 minutos seguidos sin trabarte.",
  html: `
<h3>1. Speaking Spot (15 min)</h3>
<h4>Descripción de foto / lugar — estructura ganadora</h4>
<ol>
<li><strong>Apertura</strong>: tipo de imagen y dónde es. <em>This is a photo of… It seems to be taken in…</em></li>
<li><strong>Primer plano</strong>: qué hay en el centro. <em>In the foreground, I can see…</em></li>
<li><strong>Fondo / lados</strong>: el resto. <em>In the background / on the right, there is…</em></li>
<li><strong>Personas y acciones</strong>: usa present continuous. <em>The woman is wearing… She seems to be smiling…</em></li>
<li><strong>Conjetura</strong>: qué crees que pasa o pasará. <em>I think they might be… Maybe they are about to…</em></li>
<li><strong>Opinión / cierre</strong>: cómo te hace sentir. <em>This image reminds me of… It makes me feel…</em></li>
</ol>

<h4>Frases plantilla (memoriza 8-10)</h4>
<table>
<thead><tr><th>Función</th><th>Frase</th></tr></thead>
<tbody>
<tr><td>Empezar</td><td>This picture shows… / In this image, we can see…</td></tr>
<tr><td>Localizar</td><td>In the foreground / background / in the middle / on the left / right</td></tr>
<tr><td>Describir personas</td><td>There's a man / woman / group of… who looks like…</td></tr>
<tr><td>Ropa</td><td>She's wearing a red coat. He's dressed casually / formally.</td></tr>
<tr><td>Edad aproximada</td><td>He looks about 30. She seems to be in her 50s.</td></tr>
<tr><td>Expresión / estado de ánimo</td><td>She looks happy / tired / worried.</td></tr>
<tr><td>Acción</td><td>They are talking / laughing / having lunch.</td></tr>
<tr><td>Conjetura</td><td>It might / could be… They might be friends.</td></tr>
<tr><td>Lugar/ambiente</td><td>The atmosphere is relaxed / busy / quiet.</td></tr>
<tr><td>Opinión personal</td><td>What I like most about this image is…</td></tr>
<tr><td>Cerrar</td><td>To sum up, this image makes me think of…</td></tr>
</tbody>
</table>

<h4>Describir una persona (no foto)</h4>
<ul>
<li><strong>Físico</strong>: <em>She is tall and slim. He has dark hair and brown eyes. She is in her late 30s.</em></li>
<li><strong>Carácter</strong>: <em>He is kind, hard-working and a bit shy.</em></li>
<li><strong>Relación</strong>: <em>She is my older sister. We get along really well.</em></li>
<li><strong>Anécdota</strong>: añade una historia corta para subir nota.</li>
</ul>

<h3>2. Ejercicio Speaking — describe en voz alta</h3>
<p>Imagina las siguientes fotos. Habla 1 minuto seguido por cada una. Si no puedes hablar, escribe la descripción.</p>
<ol>
<li>Una <strong>familia desayunando</strong> en la cocina un sábado por la mañana.</li>
<li>Un <strong>mercado callejero</strong> en una ciudad mediterránea.</li>
<li><strong>Estudiantes</strong> en un parque haciendo trabajo en grupo.</li>
<li>Un <strong>aeropuerto</strong> lleno de gente esperando.</li>
</ol>

<h3>3. Vocab Boost · Adjetivos de personalidad y físico</h3>
<table>
<thead><tr><th>Categoría</th><th>Adjetivos</th></tr></thead>
<tbody>
<tr><td>Físico - altura</td><td>tall, short, medium height</td></tr>
<tr><td>Físico - complexión</td><td>slim, slender, well-built, plump</td></tr>
<tr><td>Pelo</td><td>straight, curly, wavy, blonde, brunette, grey, bald</td></tr>
<tr><td>Edad</td><td>in her 20s/30s, middle-aged, elderly, young</td></tr>
<tr><td>Personalidad positiva</td><td>kind, friendly, generous, hard-working, reliable, easy-going, cheerful</td></tr>
<tr><td>Personalidad negativa</td><td>shy, lazy, stubborn, moody, selfish, arrogant</td></tr>
<tr><td>Carácter neutral</td><td>quiet, serious, thoughtful, sensitive, ambitious</td></tr>
<tr><td>Habilidades</td><td>talented, creative, intelligent, practical</td></tr>
<tr><td>Estilo</td><td>casual, elegant, smart, sporty</td></tr>
<tr><td>Estado de ánimo</td><td>happy, sad, worried, excited, bored, surprised, nervous</td></tr>
</tbody>
</table>
<p>Describe a alguien que conoces <strong>en 5 frases</strong> usando al menos 5 adjetivos de la tabla.</p>

<h3>4. Output · Speaking grabado o escrito</h3>
<p><strong>Tarea A</strong>: graba una descripción de <strong>1:30 minutos</strong> de tu lugar favorito (un parque, una cafetería, tu habitación…). Sin pausas largas.</p>
<p><strong>Tarea B</strong>: si no quieres grabar, escríbelo (140-170 palabras) y léelo en voz alta dos veces.</p>
<p class="tip">Para subir nota: 1 comparativo, 1 superlativo, 1 present perfect, 1 frase con "I would say…".</p>
`
},

{
  dia: 19, fecha: "9 jun", semana: 3, tipo: "leccion",
  titulo: "Speaking: opinión y agree/disagree",
  porque: "Defender una opinión con argumentos es la prueba reina del speaking B1. Hay 6-7 fórmulas que, bien usadas, te llevan al aprobado.",
  html: `
<h3>1. Speaking Spot (15 min)</h3>
<h4>Estructura para defender opinión (formato monólogo 1-2 min)</h4>
<ol>
<li><strong>Posicionamiento</strong>: <em>In my opinion, … I strongly believe that…</em></li>
<li><strong>Razón 1 + ejemplo</strong>: <em>First of all, … For instance, …</em></li>
<li><strong>Razón 2 + ejemplo</strong>: <em>What is more, … This means that…</em></li>
<li><strong>Reconocer otra postura</strong>: <em>Of course, some people argue that…</em></li>
<li><strong>Refutar y concluir</strong>: <em>However, I still think… To sum up, …</em></li>
</ol>

<h4>Frases imprescindibles</h4>
<table>
<thead><tr><th>Función</th><th>Frase</th></tr></thead>
<tbody>
<tr><td>Dar opinión fuerte</td><td>I strongly believe that… / I'm convinced that…</td></tr>
<tr><td>Dar opinión moderada</td><td>I'd say that… / In my view, …</td></tr>
<tr><td>Personal</td><td>From my own experience, … / Personally, …</td></tr>
<tr><td>Estar muy de acuerdo</td><td>I totally agree. / You're absolutely right.</td></tr>
<tr><td>De acuerdo con matiz</td><td>I agree up to a point, but…</td></tr>
<tr><td>En desacuerdo educado</td><td>I'm afraid I can't agree. / I see your point, but…</td></tr>
<tr><td>Pedir opinión</td><td>What's your view? / How do you see it?</td></tr>
<tr><td>Ejemplo</td><td>Let me give you an example. / Take… for instance.</td></tr>
<tr><td>Reformular</td><td>What I mean is… / In other words, …</td></tr>
<tr><td>Generalizar</td><td>On the whole, … / Generally speaking, …</td></tr>
<tr><td>Concluir</td><td>So, all things considered, …</td></tr>
</tbody>
</table>

<h4>Temas típicos B1 — entrena cabeza</h4>
<ul>
<li>Estudiar en otro país: ¿buena idea?</li>
<li>¿El teletrabajo es bueno o malo?</li>
<li>¿Hay que tener móvil antes de los 16?</li>
<li>¿Vivir en ciudad grande o pueblo?</li>
<li>¿Aprender inglés es útil o necesario?</li>
<li>¿Los exámenes orales son justos?</li>
<li>¿Las redes sociales unen o aíslan?</li>
</ul>

<h3>2. Ejercicio Speaking — defiende esta opinión 1 minuto</h3>
<p><em>"Working from home is better than working in an office."</em></p>
<p>Sigue la estructura: opinión + 2 razones con ejemplo + reconocer la otra postura + cerrar.</p>

<h3>3. Vocab Boost · Vocabulario para argumentar</h3>
<table>
<thead><tr><th>Categoría</th><th>Vocabulario</th></tr></thead>
<tbody>
<tr><td>Ventajas</td><td>advantage, benefit, pro, strength, plus point</td></tr>
<tr><td>Desventajas</td><td>disadvantage, drawback, con, weakness, downside</td></tr>
<tr><td>Causa</td><td>because of, due to, owing to, as a result of</td></tr>
<tr><td>Consecuencia</td><td>therefore, consequently, as a result, that's why</td></tr>
<tr><td>Comparar</td><td>compared to, in contrast, whereas, while</td></tr>
<tr><td>Importancia</td><td>important, essential, vital, crucial, key, significant</td></tr>
<tr><td>Frecuencia</td><td>often, usually, rarely, hardly ever, occasionally</td></tr>
<tr><td>Probabilidad</td><td>certain, likely, possible, unlikely, doubtful</td></tr>
<tr><td>Cantidad</td><td>most, the majority, many, several, a few, hardly any</td></tr>
<tr><td>Verbos útiles</td><td>argue, claim, suggest, point out, mention, support, oppose</td></tr>
</tbody>
</table>
<p>Escribe <strong>5 frases de opinión</strong> sobre temas distintos usando vocabulario de la tabla.</p>

<h3>4. Output · Speaking grabado o escrito</h3>
<p><strong>Tarea</strong>: elige UNO de estos temas y argumenta <strong>2 minutos</strong> (graba o escribe 150-180 palabras):</p>
<ol>
<li>"Social media does more harm than good."</li>
<li>"Travelling is the best way to learn about life."</li>
<li>"Schools should teach more about real-life skills."</li>
</ol>
<p class="tip">Incluye: 1 frase de opinión inicial, 2 razones con ejemplo, 1 reconocimiento de otra postura, 1 conclusión. Mínimo 4 conectores diferentes.</p>
`
},

{
  dia: 20, fecha: "10 jun", semana: 3, tipo: "simulacro",
  titulo: "🧪 SIMULACRO 3 · Examen completo",
  porque: "Última prueba en condiciones de examen. Si llegas aquí cómodo, mañana solo toca repaso ligero y dormir bien.",
  html: `
<p class="tip"><strong>Instrucciones</strong>: 60 min reloj. Sin apuntes. Pega TODO en el chat al final para corrección completa con nota orientativa.</p>

<h3>Parte 1 · Grammar (15 min, 20 puntos)</h3>
<ol>
<li>This church ___ (build) in the 15th century.</li>
<li>If I ___ (be) you, I ___ (apply) for that job.</li>
<li>She ___ (work) here since 2018.</li>
<li>The package ___ (deliver) tomorrow afternoon.</li>
<li>You ___ (must / not) tell anyone about this.</li>
<li>If it ___ (rain), the match ___ (cancel).</li>
<li>This is ___ (interesting) book I've ever read.</li>
<li>She is ___ (intelligent) than her cousin.</li>
<li>"I'll come tomorrow," he said. → He said ___.</li>
<li>"Do you speak French?" she asked. → She asked ___.</li>
<li>You ___ (should) drink more water.</li>
<li>I ___ (live) in Madrid for 12 years.</li>
<li>While I ___ (cook), the phone ___ (ring).</li>
<li>Could you tell me where ___ (the museum / be)?</li>
<li>This essay ___ (write) by my brother last week.</li>
<li>If I ___ (have) more time, I ___ (study) Italian.</li>
<li>She isn't from Madrid, ___?</li>
<li>Don't ___ (give up) — you can do it!</li>
<li>I'm ___ (look) ___ ___ (look forward) the weekend.</li>
<li>He said he ___ (already / finish) his homework.</li>
</ol>

<h3>Parte 2 · Reading (15 min, 10 puntos)</h3>
<blockquote>
<p>Anna had always dreamed of becoming a chef. When she was seven, she used to spend hours watching her grandmother cook traditional dishes in their small flat in Lisbon. After finishing school, she moved to Madrid to study at a famous culinary academy. The first year was hard: she didn't speak Spanish well, she lived with three strangers, and she could barely afford rent. However, she didn't give up. She found a part-time job in a tapas bar and, while she was washing dishes, she also picked up the language and learned recipes from the head chef. Three years later, she opened her own restaurant near Malasaña. It is currently being expanded because the demand has been growing fast. Anna says she will never forget her grandmother, who passed away in 2020 and who has been her biggest inspiration. If she could give one piece of advice to young cooks, it would be this: "Patience is the most important ingredient."</p>
</blockquote>

<p>Responde:</p>
<ol>
<li>What was Anna's childhood dream?</li>
<li>Why did she move to Madrid?</li>
<li>Name three difficulties she had during her first year.</li>
<li>How did the tapas bar job help her in two ways?</li>
<li>Where is her restaurant?</li>
<li>What is happening to the restaurant now?</li>
<li>When did her grandmother die?</li>
<li>What is Anna's advice to young cooks?</li>
<li>True or false: <em>Anna lived alone during her first year.</em></li>
<li>True or false: <em>Anna's grandmother was Spanish.</em></li>
</ol>

<h3>Parte 3 · Writing (20 min, 15 puntos)</h3>
<p><strong>Elige UNO</strong> (140-170 palabras):</p>
<ul>
<li><strong>A</strong>: Un email a un amigo contándole un viaje reciente y cómo te fue.</li>
<li><strong>B</strong>: Tu opinión sobre si los exámenes orales son justos para todos los estudiantes.</li>
</ul>
<p>Debe incluir: present perfect, past simple, modal, conditional y mínimo 4 conectores.</p>

<h3>Parte 4 · Speaking (10 min, 10 puntos)</h3>
<p>Graba (o escribe) tus respuestas. <strong>1 min por pregunta</strong>:</p>
<ol>
<li>Háblame de tu rutina diaria y de algo nuevo que estés haciendo últimamente.</li>
<li>Cuéntame el viaje más memorable de tu vida.</li>
<li>¿Qué harías si tuvieras un año libre sin obligaciones?</li>
<li>¿Crees que el inglés es importante para tu carrera? ¿Por qué?</li>
</ol>

<p class="tip">Al terminar, pega absolutamente todo en el chat. Te doy: nota orientativa por parte, errores recurrentes priorizados, lista corta de cosas que pulir en las últimas 24h.</p>
`
},

{
  dia: 21, fecha: "11 jun", semana: 3, tipo: "leccion",
  titulo: "Repaso ligero · Mañana es el examen",
  porque: "Hoy NO se aprende nada nuevo. Solo se consolidan los errores típicos y se descansa. Estudiar mucho la víspera baja el rendimiento.",
  html: `
<h3>1. Diagnóstico final (10 min)</h3>
<p>Repasa mentalmente:</p>
<ul>
<li>¿Qué tiempo verbal me sigue costando?</li>
<li>¿Qué conector usaba ayer en vez de "and"?</li>
<li>¿Cuál era la diferencia entre <em>mustn't</em> y <em>don't have to</em>?</li>
<li>¿Cómo se reportaba una pregunta sí/no?</li>
<li>¿Qué frase plantilla voy a usar para empezar el writing?</li>
<li>¿Y para empezar el speaking?</li>
</ul>

<h3>2. Cheat sheet del examen</h3>
<table>
<thead><tr><th>Apartado</th><th>Tres reglas oro</th></tr></thead>
<tbody>
<tr><td><strong>Grammar test</strong></td><td>1. Lee la frase entera antes de decidir tiempo verbal. 2. Si dudas, escribe pista temporal en lápiz al lado. 3. Si una opción es claramente rara → suele ser la incorrecta.</td></tr>
<tr><td><strong>Reading</strong></td><td>1. Lee primero las preguntas. 2. Subraya la parte del texto que responde. 3. No traduzcas literal — interpreta.</td></tr>
<tr><td><strong>Writing</strong></td><td>1. 2 min de plan antes de escribir (3 puntos clave en una esquina). 2. Párrafos cortos y conectores variados. 3. Releer al final para artículos (a/the), pronombres y -s en 3ª persona.</td></tr>
<tr><td><strong>Speaking</strong></td><td>1. No te quedes callado: una frase regular > silencio. 2. Si no sabes una palabra, descríbela ("it's like…"). 3. Cierra tu turno con "That's all I wanted to say."</td></tr>
</tbody>
</table>

<h3>3. Recordatorio de plantillas (memoria visual)</h3>
<h4>Para abrir writing</h4>
<ul>
<li>"Nowadays, many people wonder whether…"</li>
<li>"In recent years, more and more people have…"</li>
<li>"I am writing to tell you about…"</li>
</ul>
<h4>Para abrir speaking</h4>
<ul>
<li>"Well, that's a good question. Let me think for a moment."</li>
<li>"From my own experience, I would say that…"</li>
<li>"In my opinion, …"</li>
</ul>
<h4>Para cerrar</h4>
<ul>
<li>"To sum up, …"</li>
<li>"All things considered, …"</li>
<li>"That's why I think…"</li>
</ul>

<h3>4. Rutina del último día</h3>
<ol>
<li><strong>Mañana</strong>: 30 min repasando este cheat sheet. <strong>Nada más</strong>.</li>
<li><strong>Tarde</strong>: salir a andar, descansar la vista, no más ejercicios.</li>
<li><strong>Cena</strong>: ligera, hidratarte.</li>
<li><strong>Noche</strong>: cero pantallas estudiando. Cama temprano.</li>
<li><strong>Día del examen</strong>: desayuno tranquilo. Llega con 20 min de margen. Respira hondo antes de cada parte.</li>
</ol>

<div class="callout success">
<strong>Recuerda</strong>: clasificar B1 no es ser perfecto. Es producir frases comprensibles, variar tiempos verbales y demostrar que entiendes el texto/audio. Tienes 21 días invertidos. <strong>Confía en lo que has hecho.</strong>
</div>

<h3>5. Output (opcional, último ejercicio)</h3>
<p>Escribe 6-8 frases finales: una con cada tiempo verbal que has estudiado (presente simple, presente continuous, past simple, past continuous, present perfect, future will, going to, second conditional). Es tu chequeo personal de que están vivos en la memoria.</p>
`
}

];
