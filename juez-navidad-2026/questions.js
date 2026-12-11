// Banco definitivo aprobado por Carlos. No modificar el orden ni los textos.
const groups=[
['Calentamiento y situaciones divertidas',[
'¿Quién tarda más en arreglarse?','¿Quién habla más?','¿Quién se duerme primero?','¿Quién canta mejor?','¿Quién se perdería utilizando el GPS?','¿Quién se comería el último pedazo de torta?','¿Quién sobreviviría más tiempo sin teléfono?','¿Quién compra cosas que no están en la lista?','¿Quién canta más cuando está solo?','¿Quién olvida más las llaves?','¿Quién toma más fotos durante las vacaciones?']],
['Preguntas picosas y matrimoniales',[
'¿Quién es más consentido?','¿Quién pide perdón primero?','¿Quién es más dramático?','¿Quién roba más cobija?','¿Quién coqueteó primero?','¿Quién es más romántico?']],
['Conocimiento de la pareja',[
'¿Cuál es su comida favorita?','¿Cuál es su mayor talento?','¿Cuál sería su regalo ideal?','¿Cuál es su destino soñado?','¿Qué famoso le gustaría conocer?','¿Qué superpoder escogería?','¿Qué negocio abriría?','¿Qué compraría con mil dólares para sí mismo?','¿Qué comida podría comer durante toda una semana?','¿Qué aplicación utiliza más?','¿Qué actividad elegiría para disfrutar de un día libre?']],
['Historia matrimonial',[
'¿Dónde fue su primera cita?','¿Dónde fue su primer beso?','¿Cuál fue su primer viaje juntos?','¿Cuál es su canción como pareja?','¿Qué apodo cariñoso utilizan más?','¿Cuál fue la primera película que vieron juntos?']],
['Navidad',[
'¿Quién disfruta más la Navidad?','¿Quién comienza a decorar primero?','¿Quién abriría un regalo antes de Navidad?','¿Quién compraría regalos a última hora?','¿Cuál es su comida navideña favorita?','¿Cuál es su película navideña favorita?']],
['Iglesia, relaciones y crecimiento espiritual',[
'¿Quién faltaría primero al grupo de vida?','¿Quién invita más personas a la iglesia?','¿Quién se anima primero a servir?','¿Quién se emociona más durante la adoración?','¿Quién recuerda mejor la prédica del domingo?','¿Quién llegaría tarde al grupo de vida?','¿Cuál es su versículo favorito?','¿Cuál es su canción de adoración favorita?','¿Qué personaje bíblico admira más?','¿En qué ministerio le gustaría servir?','¿Qué cualidad admira más de su pareja?','¿Qué hábito espiritual le gustaría desarrollar?','¿Qué talento le gustaría utilizar para servir a Dios?','¿Qué actividad disfruta más del grupo de vida?','¿Quién se atrevería primero a compartir su testimonio?','¿Qué país escogería para un viaje misionero?']]];
let number=0;export const QUESTIONS=Object.freeze(groups.flatMap(([category,texts],categoryIndex)=>texts.map(text=>{const id=++number;return Object.freeze({id,code:'Q'+String(id).padStart(2,'0'),text,category,categoryIndex,about:categoryIndex===2||id===39||id===40});})));
export const CATEGORIES=Object.freeze(groups.map(([title])=>title));
export const question=id=>QUESTIONS.find(q=>q.id===Number(id));
export const usedRegular=s=>s.questions.filter(q=>q.presented||q.closed||Object.keys(q.answers).length).map(q=>q.id);
export function remainingQuestions(s){const used=new Set([...usedRegular(s),...(s.tiebreak?.rounds??[]).map(r=>r.questionId).filter(Boolean)]);return QUESTIONS.filter(q=>!used.has(q.id));}
