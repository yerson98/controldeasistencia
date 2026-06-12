const LS='citas_medicas_corregido_funciona_v6';
const COSTOS_AUTOMATICOS={"Medicina General": 30, "Pediatría": 35, "Ginecología": 50, "Odontología": 40, "Ecografía": 50, "Laboratorio Clínico": 25, "Cardiología": 60, "Psicología": 50, "Traumatología": 60, "Enfermería": 20, "Dermatología": 50, "Nutrición": 40, "Oftalmología": 50, "Otorrinolaringología": 55, "Medicina Interna": 60, "Emergencia Menor": 70, "Vacunación": 30, "Certificado Médico": 25, "Control Prenatal": 45, "Chequeo Preventivo": 80};
const CLINICA={nombre:'Clínica San Gabriel',direccion:'Av. Principal N.° 123',telefono:'987 654 321',nota:'Llegar 15 minutos antes de su cita portando su DNI.'};
const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);
const hoy=()=>new Date().toISOString().slice(0,10);
const uid=p=>p+'-'+Math.random().toString(36).slice(2,6).toUpperCase()+Date.now().toString(36).slice(-4).toUpperCase();
const fFecha=v=>{if(!v)return'';let [y,m,d]=v.split('-');return `${d}/${m}/${y}`};
const money=v=>`S/ ${Number(v||0).toFixed(2)}`;
const areaPorNombre=n=>db.areas.find(a=>a.nombre===n);
const diaNom=d=>['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'][Number(d)];
const diaFecha=v=>{let [y,m,d]=v.split('-').map(Number);return new Date(y,m-1,d).getDay()};
const cleanPhone=p=>{let n=String(p||'').replace(/\D/g,'');return n.length===9?'51'+n:n};
const estadoPagoTexto=e=>e==='Pagado'?'Pagó / Pagado':e==='Exonerado'?'Exonerado':'No pagó / Pendiente';
const badgePago=e=>e==='Pagado'?'<span class="badge ok">Pagó / Pagado</span>':e==='Exonerado'?'<span class="badge info">Exonerado</span>':'<span class="badge warn">No pagó / Pendiente</span>';
const code=(p,list)=>`${p}-${String(list.length+1).padStart(3,'0')}`;
const nextDateForDay=d=>{let n=new Date(),dif=(d+7-n.getDay())%7||7;n.setDate(n.getDate()+dif);return n.toISOString().slice(0,10)};
const base={
 pacientes:[
  {id:uid('PAC'),codigo:'PAC-001',dni:'71234567',nombre:'Juan Pérez Quispe',celular:'987654321',edad:35,sexo:'Masculino',correo:'juan@gmail.com',direccion:'Jr. Los Pinos 123',registro:hoy()},
  {id:uid('PAC'),codigo:'PAC-002',dni:'73456789',nombre:'María Torres Rojas',celular:'976543210',edad:28,sexo:'Femenino',correo:'maria@gmail.com',direccion:'Av. Grau 456',registro:hoy()},
  {id:uid('PAC'),codigo:'PAC-003',dni:'74561230',nombre:'Luis Ramírez Soto',celular:'965432100',edad:42,sexo:'Masculino',correo:'',direccion:'Psje. Central 789',registro:hoy()}
 ],
 areas:[
  {id:uid('ARE'),codigo:'ARE-001',nombre:"Medicina General",consultorio:"Consultorio 101",piso:"Piso 1",costo:30,descripcion:"Atención médica básica para fiebre, gripe, dolor de cabeza, presión alta, infecciones leves y chequeos preventivos.",estado:'Activa'},
  {id:uid('ARE'),codigo:'ARE-002',nombre:"Pediatría",consultorio:"Consultorio 102",piso:"Piso 1",costo:35,descripcion:"Atención para niños y adolescentes: controles de crecimiento, fiebre, tos, vacunas y seguimiento del desarrollo infantil.",estado:'Activa'},
  {id:uid('ARE'),codigo:'ARE-003',nombre:"Ginecología",consultorio:"Consultorio 201",piso:"Piso 2",costo:50,descripcion:"Atención especializada para mujeres: control ginecológico, embarazo, planificación familiar e infecciones.",estado:'Activa'},
  {id:uid('ARE'),codigo:'ARE-004',nombre:"Odontología",consultorio:"Consultorio 202",piso:"Piso 2",costo:40,descripcion:"Atención dental: limpieza, curaciones, extracción, dolor de muela, revisión bucal y tratamiento de caries.",estado:'Activa'},
  {id:uid('ARE'),codigo:'ARE-005',nombre:"Ecografía",consultorio:"Sala de Ecografía",piso:"Piso 1",costo:50,descripcion:"Examen de imagen para embarazo, abdomen, pelvis, riñones, hígado, vesícula y otros controles médicos.",estado:'Activa'},
  {id:uid('ARE'),codigo:'ARE-006',nombre:"Laboratorio Clínico",consultorio:"Laboratorio",piso:"Piso 1",costo:25,descripcion:"Análisis de sangre, orina, glucosa, colesterol, hemoglobina, pruebas rápidas y otros exámenes médicos.",estado:'Activa'},
  {id:uid('ARE'),codigo:'ARE-007',nombre:"Cardiología",consultorio:"Consultorio 301",piso:"Piso 3",costo:60,descripcion:"Evaluación del corazón y presión arterial: palpitaciones, dolor de pecho, hipertensión y controles cardíacos.",estado:'Activa'},
  {id:uid('ARE'),codigo:'ARE-008',nombre:"Psicología",consultorio:"Consultorio 302",piso:"Piso 3",costo:50,descripcion:"Atención de salud emocional: estrés, ansiedad, depresión, problemas familiares, conducta y autoestima.",estado:'Activa'},
  {id:uid('ARE'),codigo:'ARE-009',nombre:"Traumatología",consultorio:"Consultorio 401",piso:"Piso 4",costo:60,descripcion:"Atención de huesos, músculos y articulaciones: golpes, fracturas, esguinces y lesiones deportivas.",estado:'Activa'},
  {id:uid('ARE'),codigo:'ARE-010',nombre:"Enfermería",consultorio:"Tópico de Enfermería",piso:"Piso 1",costo:20,descripcion:"Curaciones, inyectables, control de presión, control de glucosa, retiro de puntos y nebulizaciones.",estado:'Activa'},
  {id:uid('ARE'),codigo:'ARE-011',nombre:"Dermatología",consultorio:"Consultorio 303",piso:"Piso 3",costo:50,descripcion:"Atención de enfermedades de la piel: acné, manchas, alergias, hongos, caída del cabello y lunares.",estado:'Activa'},
  {id:uid('ARE'),codigo:'ARE-012',nombre:"Nutrición",consultorio:"Consultorio 304",piso:"Piso 3",costo:40,descripcion:"Planes alimenticios para sobrepeso, bajo peso, diabetes, colesterol alto y mejora de hábitos nutricionales.",estado:'Activa'},
  {id:uid('ARE'),codigo:'ARE-013',nombre:"Oftalmología",consultorio:"Consultorio 305",piso:"Piso 3",costo:50,descripcion:"Evaluación visual: problemas de visión, dolor ocular, irritación, uso de lentes e infecciones oculares.",estado:'Activa'},
  {id:uid('ARE'),codigo:'ARE-014',nombre:"Otorrinolaringología",consultorio:"Consultorio 306",piso:"Piso 3",costo:55,descripcion:"Atención de oído, nariz y garganta: otitis, rinitis, sinusitis, dolor de garganta y problemas auditivos.",estado:'Activa'},
  {id:uid('ARE'),codigo:'ARE-015',nombre:"Medicina Interna",consultorio:"Consultorio 307",piso:"Piso 3",costo:60,descripcion:"Atención de adultos con enfermedades complejas o crónicas como diabetes, hipertensión, anemia y problemas renales.",estado:'Activa'},
  {id:uid('ARE'),codigo:'ARE-016',nombre:"Emergencia Menor",consultorio:"Área de Emergencia",piso:"Piso 1",costo:70,descripcion:"Atención rápida para heridas leves, fiebre alta, golpes, quemaduras menores o malestares repentinos no graves.",estado:'Activa'},
  {id:uid('ARE'),codigo:'ARE-017',nombre:"Vacunación",consultorio:"Área de Vacunación",piso:"Piso 1",costo:30,descripcion:"Aplicación de vacunas para niños y adultos, control de dosis y campañas preventivas.",estado:'Activa'},
  {id:uid('ARE'),codigo:'ARE-018',nombre:"Certificado Médico",consultorio:"Consultorio 108",piso:"Piso 1",costo:25,descripcion:"Evaluación para certificados de salud, aptitud física, constancias médicas o documentos para estudios y trabajo.",estado:'Activa'},
  {id:uid('ARE'),codigo:'ARE-019',nombre:"Control Prenatal",consultorio:"Consultorio 203",piso:"Piso 2",costo:45,descripcion:"Seguimiento del embarazo: control de peso, presión, orientación, ecografías y evaluación del bebé.",estado:'Activa'},
  {id:uid('ARE'),codigo:'ARE-020',nombre:"Chequeo Preventivo",consultorio:"Consultorio 109",piso:"Piso 1",costo:80,descripcion:"Evaluación general para detectar enfermedades a tiempo mediante consulta, análisis, control de presión y recomendaciones.",estado:'Activa'}
 ],
 turnos:[
  {id:uid('TUR'),codigo:'MED-001',medico:"Dr. Carlos Díaz",area:"Medicina General",dia:1,inicio:'08:00',fin:'13:00',consultorio:"Consultorio 101",estado:'Activo'},
  {id:uid('TUR'),codigo:'MED-002',medico:"Dra. Rosa Medina",area:"Pediatría",dia:2,inicio:'14:00',fin:'18:00',consultorio:"Consultorio 102",estado:'Activo'},
  {id:uid('TUR'),codigo:'MED-003',medico:"Dra. Gabriela Ruiz",area:"Ginecología",dia:3,inicio:'08:00',fin:'13:00',consultorio:"Consultorio 201",estado:'Activo'},
  {id:uid('TUR'),codigo:'MED-004',medico:"Dra. Ana Flores",area:"Odontología",dia:4,inicio:'14:00',fin:'18:00',consultorio:"Consultorio 202",estado:'Activo'},
  {id:uid('TUR'),codigo:'MED-005',medico:"Dr. Luis Herrera",area:"Ecografía",dia:5,inicio:'08:00',fin:'13:00',consultorio:"Sala de Ecografía",estado:'Activo'},
  {id:uid('TUR'),codigo:'MED-006',medico:"Lic. Karen Poma",area:"Laboratorio Clínico",dia:6,inicio:'14:00',fin:'18:00',consultorio:"Laboratorio",estado:'Activo'},
  {id:uid('TUR'),codigo:'MED-007',medico:"Dr. Miguel Salas",area:"Cardiología",dia:1,inicio:'08:00',fin:'13:00',consultorio:"Consultorio 301",estado:'Activo'},
  {id:uid('TUR'),codigo:'MED-008',medico:"Ps. Valeria Ramos",area:"Psicología",dia:2,inicio:'14:00',fin:'18:00',consultorio:"Consultorio 302",estado:'Activo'},
  {id:uid('TUR'),codigo:'MED-009',medico:"Dr. Renato Torres",area:"Traumatología",dia:3,inicio:'08:00',fin:'13:00',consultorio:"Consultorio 401",estado:'Activo'},
  {id:uid('TUR'),codigo:'MED-010',medico:"Lic. Carmen Soto",area:"Enfermería",dia:4,inicio:'14:00',fin:'18:00',consultorio:"Tópico de Enfermería",estado:'Activo'},
  {id:uid('TUR'),codigo:'MED-011',medico:"Dra. Lucía Vega",area:"Dermatología",dia:5,inicio:'08:00',fin:'13:00',consultorio:"Consultorio 303",estado:'Activo'},
  {id:uid('TUR'),codigo:'MED-012',medico:"Lic. Mariana Paredes",area:"Nutrición",dia:6,inicio:'14:00',fin:'18:00',consultorio:"Consultorio 304",estado:'Activo'},
  {id:uid('TUR'),codigo:'MED-013',medico:"Dr. Diego Ríos",area:"Oftalmología",dia:1,inicio:'08:00',fin:'13:00',consultorio:"Consultorio 305",estado:'Activo'},
  {id:uid('TUR'),codigo:'MED-014',medico:"Dr. Andrés Silva",area:"Otorrinolaringología",dia:2,inicio:'14:00',fin:'18:00',consultorio:"Consultorio 306",estado:'Activo'},
  {id:uid('TUR'),codigo:'MED-015',medico:"Dr. Jorge Medina",area:"Medicina Interna",dia:3,inicio:'08:00',fin:'13:00',consultorio:"Consultorio 307",estado:'Activo'},
  {id:uid('TUR'),codigo:'MED-016',medico:"Dr. Víctor Salas",area:"Emergencia Menor",dia:4,inicio:'14:00',fin:'18:00',consultorio:"Área de Emergencia",estado:'Activo'},
  {id:uid('TUR'),codigo:'MED-017',medico:"Lic. Teresa Núñez",area:"Vacunación",dia:5,inicio:'08:00',fin:'13:00',consultorio:"Área de Vacunación",estado:'Activo'},
  {id:uid('TUR'),codigo:'MED-018',medico:"Dr. Fernando Campos",area:"Certificado Médico",dia:6,inicio:'14:00',fin:'18:00',consultorio:"Consultorio 108",estado:'Activo'},
  {id:uid('TUR'),codigo:'MED-019',medico:"Dra. Patricia León",area:"Control Prenatal",dia:1,inicio:'08:00',fin:'13:00',consultorio:"Consultorio 203",estado:'Activo'},
  {id:uid('TUR'),codigo:'MED-020',medico:"Dr. Ricardo Peña",area:"Chequeo Preventivo",dia:2,inicio:'14:00',fin:'18:00',consultorio:"Consultorio 109",estado:'Activo'}
 ],
 citas:[],
 notificaciones:[]
};
let db=load(), reporteActual=[];
db.areas.forEach(a=>{if(COSTOS_AUTOMATICOS[a.nombre]!==undefined)a.costo=COSTOS_AUTOMATICOS[a.nombre];if(a.costo===undefined)a.costo=0;if(a.descripcion===undefined)a.descripcion='Servicio médico disponible para reserva de cita.'});
db.citas.forEach(c=>{if(c.costo===undefined)c.costo=Number(areaPorNombre(c.area)?.costo||0);if(c.estadoPago===undefined)c.estadoPago='Pendiente';if(c.montoPagado===undefined)c.montoPagado=0;if(c.medioPago===undefined)c.medioPago='Pendiente';if(c.operacion===undefined)c.operacion='';if(c.voucherNombre===undefined)c.voucherNombre='';if(c.voucherData===undefined)c.voucherData='';});
if(!db.notificaciones)db.notificaciones=[];
localStorage.setItem(LS,JSON.stringify(db));
function load(){try{return JSON.parse(localStorage.getItem(LS))||structuredClone(base)}catch{return structuredClone(base)}}
function save(msg='Actualizado correctamente'){localStorage.setItem(LS,JSON.stringify(db));renderAll();toast(msg)}
function toast(m){let t=$('#toast');t.textContent=m;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1700)}
function badge(x){let v=String(x).toLowerCase(),c=v.includes('activa')||v.includes('activo')||v.includes('confirmada')||v.includes('atendida')?'ok':v.includes('pendiente')?'warn':v.includes('cancelada')||v.includes('inactiva')||v.includes('inactivo')?'bad':'info';return `<span class="badge ${c}">${x}</span>`}
function buscar(){return $('#buscar').value.trim().toLowerCase()}
function match(arr){let q=buscar();return !q||arr.join(' ').toLowerCase().includes(q)}
function paciente(id){return db.pacientes.find(x=>x.id===id)}
function cita(id){return db.citas.find(x=>x.id===id)}
function medicoDisponible(area,fecha,hora,ignorar=''){
 let d=diaFecha(fecha);
 let posibles=db.turnos.filter(t=>t.area===area&&Number(t.dia)===d&&t.estado==='Activo'&&t.inicio<=hora&&hora<t.fin);
 for(let t of posibles){
  let ocupado=db.citas.some(c=>c.fecha===fecha&&c.hora===hora&&c.codigoMedico===t.codigo&&c.estado!=='Cancelada'&&c.id!==ignorar);
  if(!ocupado)return t;
 }
 return null;
}
$$('.nav').forEach(b=>b.onclick=()=>ir(b.dataset.page));
$$('.go').forEach(b=>b.onclick=()=>ir(b.dataset.go));
function ir(p){$$('.page').forEach(x=>x.classList.remove('active'));$('#'+p).classList.add('active');$$('.nav').forEach(b=>b.classList.toggle('active',b.dataset.page===p));$('#sidebar').classList.remove('open')}
$('#btnMenu').onclick=()=>$('#sidebar').classList.toggle('open');
$('#buscar').oninput=()=>{renderAll();renderResultadosBusqueda();};
$('#demo').onclick=()=>{if(confirm('Esto reemplazará los datos actuales por datos de ejemplo. ¿Continuar?')){localStorage.setItem(LS,JSON.stringify(base));db=load();agregarDemo();save('Datos de ejemplo cargados')}};
function agregarDemo(){
 const datos=[
  [db.pacientes[0],'Medicina General',nextDateForDay(1),'09:00','Consulta general','Confirmada'],
  [db.pacientes[1],'Pediatría',nextDateForDay(2),'15:00','Control pediátrico','Pendiente'],
  [db.pacientes[2],'Odontología',nextDateForDay(4),'10:00','Dolor dental','Atendida']
 ];
 datos.forEach(([p,a,f,h,m,e])=>{let d=medicoDisponible(a,f,h);if(d)db.citas.unshift({id:uid('CIT'),codigo:code('CIT',db.citas),fecha:f,hora:h,dni:p.dni,paciente:p.nombre,celular:p.celular,area:a,codigoMedico:d.codigo,medico:d.medico,consultorio:d.consultorio,motivo:m,estado:e,costo:Number(areaPorNombre(a)?.costo||0),estadoPago:e==='Atendida'?'Pagado':'Pendiente',montoPagado:e==='Atendida'?Number(areaPorNombre(a)?.costo||0):0,medioPago:e==='Atendida'?'Efectivo':'Pendiente',operacion:e==='Atendida'?'OP-DEMO':'',voucherNombre:'',voucherData:'',registro:hoy()})})
}
$('#formPaciente').onsubmit=e=>{e.preventDefault();let id=$('#pacienteId').value,p={dni:pacienteDni.value.trim(),nombre:pacienteNombre.value.trim(),celular:pacienteCelular.value.trim(),edad:+pacienteEdad.value,sexo:pacienteSexo.value,correo:pacienteCorreo.value.trim(),direccion:pacienteDireccion.value.trim()};if(!/^\d{8,12}$/.test(p.dni))return alert('Ingrese un DNI válido.');if(!/^\d{9,12}$/.test(p.celular.replace(/\D/g,'')))return alert('Ingrese un celular válido.');if(db.pacientes.some(x=>x.dni===p.dni&&x.id!==id))return alert('Ya existe un paciente con ese DNI.');if(id){let i=db.pacientes.findIndex(x=>x.id===id);db.pacientes[i]={...db.pacientes[i],...p};save('Paciente editado')}else{db.pacientes.push({id:uid('PAC'),codigo:code('PAC',db.pacientes),...p,registro:hoy()});save('Paciente registrado')}limpiarPaciente()};
$('#limpiarPaciente').onclick=limpiarPaciente;
function limpiarPaciente(){formPaciente.reset();pacienteId.value=''}
function editPaciente(id){let p=paciente(id);pacienteId.value=p.id;pacienteDni.value=p.dni;pacienteNombre.value=p.nombre;pacienteCelular.value=p.celular;pacienteEdad.value=p.edad;pacienteSexo.value=p.sexo;pacienteCorreo.value=p.correo;pacienteDireccion.value=p.direccion;ir('pacientes');scrollTo(0,0)}
function delPaciente(id){let p=paciente(id);if(db.citas.some(c=>c.dni===p.dni))return alert('No se puede eliminar porque tiene citas registradas.');if(confirm('¿Eliminar paciente?')){db.pacientes=db.pacientes.filter(x=>x.id!==id);save('Paciente eliminado')}}
$('#formArea').onsubmit=e=>{e.preventDefault();let id=areaId.value,a={codigo:areaCodigo.value.trim().toUpperCase(),nombre:areaNombre.value.trim(),consultorio:areaConsultorio.value.trim(),piso:areaPiso.value.trim(),costo:Number(areaCosto.value||0),descripcion:areaDescripcion.value.trim(),estado:areaEstado.value};if(db.areas.some(x=>(x.codigo===a.codigo||x.nombre.toLowerCase()===a.nombre.toLowerCase())&&x.id!==id))return alert('Ya existe esta área.');if(id){let i=db.areas.findIndex(x=>x.id===id),old=db.areas[i].nombre;db.areas[i]={...db.areas[i],...a};db.turnos.forEach(t=>{if(t.area===old)t.area=a.nombre});db.citas.forEach(c=>{if(c.area===old)c.area=a.nombre});save('Área editada')}else{db.areas.push({id:uid('ARE'),...a});save('Área registrada')}limpiarArea()};
$('#limpiarArea').onclick=limpiarArea;function limpiarArea(){formArea.reset();areaId.value=''}
function editArea(id){let a=db.areas.find(x=>x.id===id);areaId.value=a.id;areaCodigo.value=a.codigo;areaNombre.value=a.nombre;areaConsultorio.value=a.consultorio;areaPiso.value=a.piso;areaCosto.value=a.costo||0;areaDescripcion.value=a.descripcion||'';areaEstado.value=a.estado;ir('areas');scrollTo(0,0)}
function delArea(id){let a=db.areas.find(x=>x.id===id);if(db.turnos.some(t=>t.area===a.nombre)||db.citas.some(c=>c.area===a.nombre))return alert('No se puede eliminar porque tiene turnos o citas.');if(confirm('¿Eliminar área?')){db.areas=db.areas.filter(x=>x.id!==id);save('Área eliminada')}}
$('#formTurno').onsubmit=e=>{e.preventDefault();let id=turnoId.value,t={codigo:medicoCodigo.value.trim().toUpperCase(),medico:medicoNombre.value.trim(),area:medicoArea.value,dia:+medicoDia.value,inicio:medicoInicio.value,fin:medicoFin.value,consultorio:medicoConsultorio.value.trim(),estado:medicoEstado.value};if(t.inicio>=t.fin)return alert('La hora de inicio debe ser menor que la hora fin.');if(id){let i=db.turnos.findIndex(x=>x.id===id);db.turnos[i]={...db.turnos[i],...t};save('Turno editado')}else{db.turnos.push({id:uid('TUR'),...t});save('Turno registrado')}limpiarTurno()};
$('#limpiarTurno').onclick=limpiarTurno;function limpiarTurno(){formTurno.reset();turnoId.value=''}
function editTurno(id){let t=db.turnos.find(x=>x.id===id);turnoId.value=t.id;medicoCodigo.value=t.codigo;medicoNombre.value=t.medico;medicoArea.value=t.area;medicoDia.value=t.dia;medicoInicio.value=t.inicio;medicoFin.value=t.fin;medicoConsultorio.value=t.consultorio;medicoEstado.value=t.estado;ir('medicos');scrollTo(0,0)}
function delTurno(id){if(confirm('¿Eliminar turno médico?')){db.turnos=db.turnos.filter(x=>x.id!==id);save('Turno eliminado')}}
citaPacienteSelect.onchange=()=>{let p=paciente(citaPacienteSelect.value);if(p){citaDni.value=p.dni;citaPaciente.value=p.nombre;citaCelular.value=p.celular}};
['citaFecha','citaHora','citaArea'].forEach(id=>$('#'+id).onchange=()=>{actualizarCosto();previewMedico()});
citaEstadoPago.onchange=manejarPagoOpcional;
function manejarPagoOpcional(){
  if(citaEstadoPago.value==='Pendiente'){
    citaMontoPagado.value='0.00';
    citaMedioPago.value='Pendiente';
    citaOperacion.value='';
  }
  if(citaEstadoPago.value==='Exonerado'){
    citaMontoPagado.value='0.00';
    citaMedioPago.value='Pendiente';
    citaOperacion.value='';
  }
  if(citaEstadoPago.value==='Pagado'){
    if(Number(citaMontoPagado.value||0)===0)citaMontoPagado.value=Number(citaCosto.value||0).toFixed(2);
    if(citaMedioPago.value==='Pendiente')citaMedioPago.value='Efectivo';
  }
}

function actualizarCosto(){
 let a=areaPorNombre(citaArea.value);
 let costo=a?Number(a.costo||0):0;
 citaCosto.value=a?costo.toFixed(2):'';
 if(a&&citaMotivo.value.trim()==='')citaMotivo.value=a.descripcion||'';
 if(citaEstadoPago.value==='Pagado'&&Number(citaMontoPagado.value||0)===0)citaMontoPagado.value=costo.toFixed(2);
}
function previewMedico(){let id=citaId.value,d=medicoDisponible(citaArea.value,citaFecha.value,citaHora.value,id),box=asignacion;if(!citaArea.value||!citaFecha.value||!citaHora.value){box.className='auto full';box.textContent='Seleccione fecha, hora y área médica para asignar médico automáticamente.';return}if(d){box.className='auto full ok';box.innerHTML=`<b>Médico asignado automáticamente:</b><br>${d.medico} · ${d.area}<br>${diaNom(d.dia)} ${d.inicio} - ${d.fin}<br>${d.consultorio}`}else{box.className='auto full bad';box.innerHTML='<b>No hay médico disponible.</b><br>Seleccione otra fecha/hora o registre un turno médico.'}}
citaVoucher.onchange=()=>{let f=citaVoucher.files[0]; if(!f){voucherPreview.textContent='No hay voucher cargado.'; return;} if(f.type.startsWith('image/')){let r=new FileReader();r.onload=()=>voucherPreview.innerHTML=`Voucher cargado: <b>${f.name}</b><img src="${r.result}">`;r.readAsDataURL(f);}else{voucherPreview.innerHTML=`Voucher cargado: <b>${f.name}</b>`;}};
function leerVoucher(){return new Promise(resolve=>{let f=citaVoucher.files[0];if(!f)return resolve({nombre:'',data:''});let r=new FileReader();r.onload=()=>resolve({nombre:f.name,data:r.result});r.readAsDataURL(f);});}
$('#formCita').onsubmit=async e=>{e.preventDefault();let id=citaId.value;if(citaFecha.value<hoy())return alert('No puede registrar citas en una fecha anterior.');let m=medicoDisponible(citaArea.value,citaFecha.value,citaHora.value,id);if(!m)return alert('No hay médico disponible para esa área, fecha y hora.');if(db.citas.some(c=>c.fecha===citaFecha.value&&c.hora===citaHora.value&&c.dni===citaDni.value.trim()&&c.estado!=='Cancelada'&&c.id!==id))return alert('El paciente ya tiene una cita en esa fecha y hora.');let voucher=await leerVoucher();let old=id?cita(id):null;let c={fecha:citaFecha.value,hora:citaHora.value,dni:citaDni.value.trim(),paciente:citaPaciente.value.trim(),celular:citaCelular.value.trim(),area:citaArea.value,codigoMedico:m.codigo,medico:m.medico,consultorio:m.consultorio,motivo:citaMotivo.value.trim(),estado:citaEstado.value,costo:Number(citaCosto.value||0),estadoPago:citaEstadoPago.value,montoPagado:Number(citaMontoPagado.value||0),medioPago:citaMedioPago.value,operacion:citaOperacion.value.trim(),voucherNombre:voucher.nombre||(old?old.voucherNombre:''),voucherData:voucher.data||(old?old.voucherData:'')};if(c.estadoPago==='Pagado'&&c.montoPagado<=0)return alert('Si marca como Pagó / Pagado, debe colocar un monto pagado mayor a 0.');
if(c.estadoPago!=='Pagado'){c.montoPagado=0;c.medioPago='Pendiente';c.operacion='';}let guardada;if(id){let i=db.citas.findIndex(x=>x.id===id);db.citas[i]={...db.citas[i],...c};guardada=db.citas[i];save('Cita editada')}else{guardada={id:uid('CIT'),codigo:code('CIT',db.citas),...c,registro:hoy()};db.citas.unshift(guardada);crearNotificacionCita(guardada);save('Cita médica registrada y notificación creada')}limpiarCita();if(confirm('Cita guardada. ¿Abrir WhatsApp con el mensaje para el paciente?'))whatsapp(guardada.id)};
$('#limpiarCita').onclick=limpiarCita;function limpiarCita(){formCita.reset();citaId.value='';citaFecha.value=hoy();asignacion.className='auto full';asignacion.textContent='Seleccione fecha, hora y área médica para asignar médico automáticamente.';voucherPreview.textContent='No hay voucher cargado.';citaCosto.value='';citaEstadoPago.value='Pendiente';citaMontoPagado.value='0.00';citaMedioPago.value='Pendiente';citaOperacion.value=''}
function editCita(id){let c=cita(id);citaId.value=c.id;citaPacienteSelect.value='';citaDni.value=c.dni;citaPaciente.value=c.paciente;citaCelular.value=c.celular;citaFecha.value=c.fecha;citaHora.value=c.hora;citaArea.value=c.area;citaEstado.value=c.estado;citaMotivo.value=c.motivo;citaCosto.value=Number(c.costo||0).toFixed(2);citaEstadoPago.value=c.estadoPago||'Pendiente';citaMontoPagado.value=c.montoPagado||0;citaMedioPago.value=c.medioPago||'Pendiente';citaOperacion.value=c.operacion||'';voucherPreview.innerHTML=c.voucherNombre?`Voucher guardado: <b>${c.voucherNombre}</b>${c.voucherData&&String(c.voucherData).startsWith('data:image')?`<img src="${c.voucherData}">`:''}`:'No hay voucher cargado.';previewMedico();ir('citas');scrollTo(0,0)}
function estadoCita(id,estado){let c=cita(id);c.estado=estado;save('Estado actualizado')}
function delCita(id){if(confirm('¿Eliminar cita médica?')){db.citas=db.citas.filter(x=>x.id!==id);save('Cita eliminada')}}
function mensaje(c){return `Hola ${c.paciente}, ya sacaste una cita médica.\n\nFecha: ${fFecha(c.fecha)}\nHora: ${c.hora}\nÁrea médica: ${c.area}\nMédico encargado: ${c.medico}\nConsultorio: ${c.consultorio}\nCódigo de cita: ${c.codigo}\n\n${CLINICA.nota}\nGracias por reservar en ${CLINICA.nombre}.`}
function whatsapp(id){let c=cita(id);window.open(`https://wa.me/${cleanPhone(c.celular)}?text=${encodeURIComponent(mensaje(c))}`,'_blank')}
function sms(id){let c=cita(id);location.href=`sms:+${cleanPhone(c.celular)}?&body=${encodeURIComponent(mensaje(c))}`}
function copiar(id){navigator.clipboard.writeText(mensaje(cita(id))).then(()=>toast('Mensaje copiado'))}
function imprimir(id){let c=cita(id),html=`<html><head><meta charset="UTF-8"><title>Boleta</title><style>body{font-family:Arial;background:#eef4fb;padding:24px}.ticket{max-width:460px;margin:auto;background:white;padding:24px;border-radius:16px;border:2px solid #14213d}h1{text-align:center;font-size:22px;margin-bottom:4px}.sub{text-align:center;font-size:13px;color:#555;margin-bottom:16px;line-height:1.4}.code{background:#dbeafe;color:#1e40af;padding:12px;text-align:center;font-size:20px;font-weight:bold;border-radius:10px;margin-bottom:16px}.row{display:flex;justify-content:space-between;gap:16px;border-bottom:1px dashed #cbd5e1;padding:9px 0;font-size:14px}.note{margin-top:16px;background:#f8fafc;border-radius:10px;padding:13px;font-size:13px;line-height:1.5}.footer{text-align:center;margin-top:16px;font-size:12px;color:#555}button{display:block;margin:18px auto 0;border:0;padding:10px 18px;border-radius:10px;background:#2563eb;color:white;font-weight:bold}@media print{body{background:white;padding:0}button{display:none}.ticket{border:1px solid #111}}</style></head><body><div class="ticket"><h1>${CLINICA.nombre}</h1><div class="sub">${CLINICA.direccion}<br>Teléfono: ${CLINICA.telefono}</div><div class="code">BOLETA DE CITA: ${c.codigo}</div><div class="row"><b>Paciente:</b><span>${c.paciente}</span></div><div class="row"><b>DNI:</b><span>${c.dni}</span></div><div class="row"><b>Celular:</b><span>${c.celular}</span></div><div class="row"><b>Fecha:</b><span>${fFecha(c.fecha)}</span></div><div class="row"><b>Hora:</b><span>${c.hora}</span></div><div class="row"><b>Área:</b><span>${c.area}</span></div><div class="row"><b>Médico:</b><span>${c.medico}</span></div><div class="row"><b>Consultorio:</b><span>${c.consultorio}</span></div><div class="row"><b>Motivo:</b><span>${c.motivo||'-'}</span></div><div class="row"><b>Estado:</b><span>${c.estado}</span></div><div class="row"><b>Costo:</b><span>${money(c.costo)}</span></div><div class="row"><b>Estado de pago:</b><span>${estadoPagoTexto(c.estadoPago)}</span></div><div class="row"><b>Monto pagado:</b><span>${money(c.montoPagado)}</span></div><div class="row"><b>Medio de pago:</b><span>${c.medioPago||'-'}</span></div><div class="row"><b>N.° operación:</b><span>${c.operacion||'-'}</span></div><div class="row"><b>Voucher:</b><span>${c.voucherNombre||'No cargado'}</span></div><div class="row"><b>Emisión:</b><span>${fFecha(hoy())}</span></div><div class="note"><b>Nota:</b><br>${CLINICA.nota}</div><div class="footer">Presentar esta boleta al momento de la atención.</div></div><button onclick="window.print()">Imprimir boleta</button><script>window.onload=()=>setTimeout(()=>window.print(),400)<\/script></body></html>`;let w=window.open('','_blank','width=560,height=760');w.document.write(html);w.document.close()}
$('#formReporte').onsubmit=e=>{e.preventDefault();renderReporte();toast('Reporte actualizado')};
$('#exportarExcel').onclick=exportar;
function filtrarReporte(){let de=repDesde.value,hasta=repHasta.value,area=repArea.value,med=repMedico.value,est=repEstado.value;return db.citas.filter(c=>(!de||c.fecha>=de)&&(!hasta||c.fecha<=hasta)&&(!area||c.area===area)&&(!med||c.medico===med)&&(!est||c.estado===est))}
function renderReporte(){reporteActual=filtrarReporte();tablaReporte.innerHTML=reporteActual.length?reporteActual.map(c=>`<tr><td>${c.codigo}</td><td>${fFecha(c.fecha)}</td><td>${c.hora}</td><td>${c.paciente}</td><td>${c.dni}</td><td>${c.celular}</td><td>${c.area}</td><td>${c.medico}</td><td>${c.consultorio}</td><td>${c.motivo||'-'}</td><td>${c.estado}</td><td>${money(c.costo||0)}</td><td>${estadoPagoTexto(c.estadoPago)}</td><td>${money(c.montoPagado||0)}</td><td>${c.medioPago||'-'}</td><td>${c.operacion||'-'}</td><td>${c.voucherNombre||'-'}</td><td>${fFecha(c.registro)}</td></tr>`).join(''):`<tr><td colspan="17" class="empty">No hay citas para los filtros seleccionados.</td></tr>`;repTotal.textContent=reporteActual.length;repAtendidas.textContent=reporteActual.filter(c=>c.estado==='Atendida').length;repPendientes.textContent=reporteActual.filter(c=>['Pendiente','Confirmada'].includes(c.estado)).length;repCanceladas.textContent=reporteActual.filter(c=>c.estado==='Cancelada').length;repPagos.textContent=money(reporteActual.filter(c=>c.estadoPago==='Pagado').reduce((s,c)=>s+Number(c.montoPagado||0),0))}
function exportar(){let rows=filtrarReporte();if(!rows.length)return alert('No hay datos para exportar.');let head=['Código','Fecha','Hora','Paciente','DNI','Celular','Área','Médico','Consultorio','Motivo','Estado','Costo','Estado pago','Monto pagado','Medio','N.° operación','Voucher','Registro'];let body=rows.map(c=>[c.codigo,fFecha(c.fecha),c.hora,c.paciente,c.dni,c.celular,c.area,c.medico,c.consultorio,c.motivo||'',c.estado,money(c.costo||0),estadoPagoTexto(c.estadoPago),money(c.montoPagado||0),c.medioPago||'',c.operacion||'',c.voucherNombre||'',fFecha(c.registro)]);let html=`<html><head><meta charset="UTF-8"></head><body><table border="1"><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr>${body.map(r=>`<tr>${r.map(x=>`<td>${String(x).replace(/</g,'&lt;')}</td>`).join('')}</tr>`).join('')}</table></body></html>`;let blob=new Blob([html],{type:'application/vnd.ms-excel;charset=utf-8;'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=`reporte_citas_medicas_${hoy()}.xls`;a.click();URL.revokeObjectURL(url);toast('Reporte exportado a Excel')}

function crearNotificacionCita(c){
  db.notificaciones.unshift({
    id: uid('NOT'),
    citaId: c.id,
    fecha: new Date().toLocaleString('es-PE'),
    leida: false,
    titulo: 'Nueva cita registrada',
    mensaje: `${c.paciente} sacó una cita para ${c.area} el ${fFecha(c.fecha)} a las ${c.hora}. Pago: ${estadoPagoTexto(c.estadoPago)}.`
  });
}

function renderNotificaciones(){
  if(!db.notificaciones)db.notificaciones=[];
  const sinLeer=db.notificaciones.filter(n=>!n.leida).length;
  contadorNotificaciones.textContent=sinLeer;
  contadorNotificaciones.classList.toggle('show',sinLeer>0);
  if(document.getElementById('campana')) document.getElementById('campana').textContent=sinLeer>0?'🔔':'🔕';

  listaNotificaciones.innerHTML=db.notificaciones.length?db.notificaciones.slice(0,20).map(n=>`
    <div class="notif-item ${n.leida?'':'unread'}" onclick="abrirNotificacion('${n.id}')">
      <strong>${n.titulo}</strong>
      <p>${n.mensaje}</p>
      <small>${n.fecha}</small>
    </div>
  `).join(''):`<div class="search-empty">No hay notificaciones registradas.</div>`;
}

function abrirNotificacion(id){
  const n=db.notificaciones.find(x=>x.id===id);
  if(!n)return;
  n.leida=true;
  save('Notificación revisada');
  panelNotificaciones.classList.remove('show');
  if(n.citaId && cita(n.citaId)) editCita(n.citaId);
}

btnNotificaciones.onclick=()=>{
  panelNotificaciones.classList.toggle('show');
  resultadosBusqueda.classList.remove('show');
};

marcarLeidas.onclick=()=>{
  db.notificaciones.forEach(n=>n.leida=true);
  save('Notificaciones marcadas como leídas');
};

document.addEventListener('click', e=>{
  if(!e.target.closest('.icons')) panelNotificaciones.classList.remove('show');
  if(!e.target.closest('.search')) resultadosBusqueda.classList.remove('show');
});

function renderResultadosBusqueda(){
  const q=buscar();
  if(q.length<2){
    resultadosBusqueda.classList.remove('show');
    resultadosBusqueda.innerHTML='';
    return;
  }

  const pacientes=db.pacientes
    .filter(p=>[p.dni,p.nombre,p.celular,p.codigo].join(' ').toLowerCase().includes(q))
    .slice(0,5);

  const citas=db.citas
    .filter(c=>[c.codigo,c.dni,c.paciente,c.celular,c.area,c.medico].join(' ').toLowerCase().includes(q))
    .slice(0,5);

  let html='';

  pacientes.forEach(p=>{
    html+=`
      <button class="search-item" onclick="seleccionarPacienteBusqueda('${p.id}')">
        <strong>Paciente: ${p.nombre}</strong>
        <span>DNI: ${p.dni} · Celular: ${p.celular} · Código: ${p.codigo}</span>
      </button>
    `;
  });

  citas.forEach(c=>{
    html+=`
      <button class="search-item" onclick="verCitaBusqueda('${c.id}')">
        <strong>Cita: ${c.codigo} · ${c.paciente}</strong>
        <span>DNI: ${c.dni} · ${fFecha(c.fecha)} ${c.hora} · ${c.area} · ${c.medico}</span>
      </button>
    `;
  });

  resultadosBusqueda.innerHTML=html||`<div class="search-empty">No se encontraron pacientes ni citas con ese dato.</div>`;
  resultadosBusqueda.classList.add('show');
}

function seleccionarPacienteBusqueda(id){
  const p=paciente(id);
  if(!p)return;
  ir('citas');
  citaPacienteSelect.value=p.id;
  citaDni.value=p.dni;
  citaPaciente.value=p.nombre;
  citaCelular.value=p.celular;
  resultadosBusqueda.classList.remove('show');
  toast('Paciente encontrado y cargado en la cita');
  window.scrollTo({top:0,behavior:'smooth'});
}

function verCitaBusqueda(id){
  resultadosBusqueda.classList.remove('show');
  editCita(id);
}


function renderSelects(){let optsPac='<option value="">Escribir manualmente o seleccionar paciente</option>'+db.pacientes.map(p=>`<option value="${p.id}">${p.dni} - ${p.nombre}</option>`).join('');citaPacienteSelect.innerHTML=optsPac;let areas=db.areas.filter(a=>a.estado==='Activa').map(a=>a.nombre);let optArea='<option value="">Seleccione área</option>'+areas.map(a=>`<option>${a}</option>`).join('');citaArea.innerHTML=optArea;medicoArea.innerHTML=optArea;repArea.innerHTML='<option value="">Todas</option>'+areas.map(a=>`<option>${a}</option>`).join('');let med=[...new Set(db.turnos.map(t=>t.medico))].sort();repMedico.innerHTML='<option value="">Todos</option>'+med.map(m=>`<option>${m}</option>`).join('')}
function renderPacientes(){let r=db.pacientes.filter(p=>match([p.codigo,p.dni,p.nombre,p.celular,p.edad,p.sexo,p.correo,p.direccion]));tablaPacientes.innerHTML=r.length?r.map(p=>`<tr><td><b>${p.codigo}</b></td><td>${p.dni}</td><td>${p.nombre}</td><td>${p.celular}</td><td>${p.edad}</td><td>${p.sexo}</td><td>${p.correo||'-'}</td><td>${p.direccion||'-'}</td><td><div class="actions"><button class="btn small primary" onclick="editPaciente('${p.id}')">Editar</button><button class="btn small danger" onclick="delPaciente('${p.id}')">Eliminar</button></div></td></tr>`).join(''):`<tr><td colspan="9" class="empty">No hay pacientes registrados.</td></tr>`}
function renderAreas(){let r=db.areas.filter(a=>match([a.codigo,a.nombre,a.descripcion,a.consultorio,a.piso,a.estado]));tablaAreas.innerHTML=r.length?r.map(a=>`<tr><td><b>${a.codigo}</b></td><td>${a.nombre}</td><td><div class="service-description">${a.descripcion||'-'}</div></td><td>${a.consultorio}</td><td>${a.piso}</td><td>${money(a.costo||0)}</td><td>${badge(a.estado)}</td><td><div class="actions"><button class="btn small primary" onclick="editArea('${a.id}')">Editar</button><button class="btn small danger" onclick="delArea('${a.id}')">Eliminar</button></div></td></tr>`).join(''):`<tr><td colspan="8" class="empty">No hay áreas registradas.</td></tr>`}
function renderTurnos(){let r=db.turnos.filter(t=>match([t.codigo,t.medico,t.area,diaNom(t.dia),t.inicio,t.fin,t.consultorio,t.estado]));tablaTurnos.innerHTML=r.length?r.map(t=>`<tr><td><b>${t.codigo}</b></td><td>${t.medico}</td><td>${t.area}</td><td>${diaNom(t.dia)}</td><td>${t.inicio} - ${t.fin}</td><td>${t.consultorio}</td><td>${badge(t.estado)}</td><td><div class="actions"><button class="btn small primary" onclick="editTurno('${t.id}')">Editar</button><button class="btn small danger" onclick="delTurno('${t.id}')">Eliminar</button></div></td></tr>`).join(''):`<tr><td colspan="8" class="empty">No hay turnos registrados.</td></tr>`}
function accionesMsg(c){return `<div class="actions"><button class="btn small success" onclick="whatsapp('${c.id}')">WhatsApp</button><button class="btn small primary" onclick="sms('${c.id}')">SMS</button><button class="btn small light" onclick="copiar('${c.id}')">Copiar</button><button class="btn small warning" onclick="imprimir('${c.id}')">Imprimir</button></div>`}
function renderCitas(){let r=db.citas.filter(c=>match([c.codigo,c.fecha,c.hora,c.paciente,c.dni,c.celular,c.area,c.medico,c.consultorio,c.estado]));tablaCitas.innerHTML=r.length?r.map(c=>`<tr><td><b>${c.codigo}</b></td><td>${fFecha(c.fecha)}</td><td>${c.hora}</td><td>${c.paciente}</td><td>${c.celular}</td><td>${c.area}</td><td>${c.medico}</td><td>${c.consultorio}</td><td>${badge(c.estado)}</td><td>${badgePago(c.estadoPago)}</td><td>${money(c.montoPagado||0)}</td><td>${accionesMsg(c)}</td><td><div class="actions"><button class="btn small primary" onclick="editCita('${c.id}')">Editar</button><button class="btn small success" onclick="estadoCita('${c.id}','Atendida')">Atendida</button><button class="btn small danger" onclick="delCita('${c.id}')">Eliminar</button></div></td></tr>`).join(''):`<tr><td colspan="13" class="empty">No hay citas registradas.</td></tr>`}
function renderDashboard(){let pend=db.citas.filter(c=>['Pendiente','Confirmada'].includes(c.estado)).length;kpiHoy.textContent=db.citas.filter(c=>c.fecha===hoy()).length;kpiPacientes.textContent=db.pacientes.length;kpiPendientes.textContent=pend;kpiMedicos.textContent=new Set(db.turnos.filter(t=>t.estado==='Activo').map(t=>t.codigo)).size;if(document.getElementById('campana')) document.getElementById('campana').textContent=pend?'🔔':'🔕';let prox=[...db.citas].filter(c=>['Pendiente','Confirmada'].includes(c.estado)).filter(c=>match([c.codigo,c.fecha,c.hora,c.paciente,c.dni,c.celular,c.area,c.medico,c.consultorio,c.estado])).sort((a,b)=>(a.fecha+a.hora).localeCompare(b.fecha+b.hora)).slice(0,8);tablaDashboard.innerHTML=prox.length?prox.map(c=>`<tr><td><b>${c.codigo}</b></td><td>${fFecha(c.fecha)}</td><td>${c.hora}</td><td>${c.paciente}</td><td>${c.celular}</td><td>${c.area}</td><td>${c.medico}</td><td>${c.consultorio}</td><td>${badge(c.estado)}</td><td>${badgePago(c.estadoPago)}</td><td><button class="btn small warning" onclick="imprimir('${c.id}')">Imprimir</button></td></tr>`).join(''):`<tr><td colspan="11" class="empty">No hay próximas citas.</td></tr>`;renderBarras();renderLinea()}
function renderBarras(){let map={};db.citas.forEach(c=>map[c.area]=(map[c.area]||0)+1);let top=Object.entries(map).map(([area,n])=>({area,n})).sort((a,b)=>b.n-a.n).slice(0,5),max=Math.max(...top.map(x=>x.n),1);graficoAreas.innerHTML=top.length?top.map(x=>`<div class="bar-item"><div class="bar" style="height:${Math.max(26,x.n/max*245)}px">${x.n}</div><div class="bar-label">${x.area.split(' ').slice(0,2).join(' ')}</div></div>`).join(''):`<div class="empty">Aún no hay citas registradas. Registra una cita o pulsa “Cargar datos de ejemplo”.</div>`}
function renderLinea(){let lab=['Ene','Feb','Mar','Abr','May','Jun','Jul'],prog=[12,18,25,32,35,Math.max(38,db.citas.length*10),42],ate=[8,12,19,24,27,Math.max(24,db.citas.filter(c=>c.estado==='Atendida').length*10),30],W=720,H=340,P=48,cw=W-P*2,ch=H-P*2,max=Math.max(55,...prog,...ate);let pt=(v,i)=>[P+cw/(lab.length-1)*i,P+ch-v/max*ch],path=d=>d.map((v,i)=>{let [x,y]=pt(v,i);return `${i?'L':'M'} ${x} ${y}`}).join(' ');let labels=lab.map((m,i)=>`<text x="${pt(0,i)[0]}" y="318" text-anchor="middle" fill="#475569" font-size="13">${m}</text>`).join('');graficoLineal.innerHTML=`<defs><linearGradient id="fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stop-color="#2563eb" stop-opacity=".32"/><stop offset="100%" stop-color="#2563eb" stop-opacity=".03"/></linearGradient></defs><path d="${path(prog)} L ${P+cw} ${P+ch} L ${P} ${P+ch} Z" fill="url(#fill)"></path><path d="${path(prog)}" fill="none" stroke="#2563eb" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"></path><path d="${path(ate)}" fill="none" stroke="#16a34a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"></path>${prog.map((v,i)=>`<circle cx="${pt(v,i)[0]}" cy="${pt(v,i)[1]}" r="5" fill="#2563eb"></circle>`).join('')}${ate.map((v,i)=>`<circle cx="${pt(v,i)[0]}" cy="${pt(v,i)[1]}" r="5" fill="#16a34a"></circle>`).join('')}${labels}`}
function renderAll(){renderSelects();renderPacientes();renderAreas();renderTurnos();renderCitas();renderDashboard();renderReporte();renderNotificaciones();if(!citaFecha.value)citaFecha.value=hoy()}
renderAll();
