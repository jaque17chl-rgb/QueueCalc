/*
Copyright 2023 Alexander Herzog

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.
*/

export {parseFloatStrict, getFloat, getFloatFromString, getPositiveFloat, getNotNegativeFloat, getInt, getPositiveInt, getNotNegativeInt, isVariabel, factorial, powerFactorial, binom, setValid, notacionInge, estabilidad, marcarMinimos}

/**
 * Converts a string to a floating point number.
 * A comma has to be used a decimal separator.
 * @param {String} value String value to be converted to a floating point number
 * @returns {Number} Floating point number or NaN if the string could not be interpreted as a number
 */
function parseFloatStrict(value) {
  value=value.trim();
  if(/^(\-|\+)?([0-9]+(\.[0-9]+)?|Infinity)$/
    .test(value))
    return Number(value);
  /* Mejora: aceptar fracciones como 1/60 (tiempo medio = 1/tasa) */
  const frac=value.match(/^([0-9]+(\.[0-9]+)?)\s*\/\s*([0-9]+(\.[0-9]+)?)$/);
  if (frac!=null && Number(frac[3])!=0) return Number(frac[1])/Number(frac[3]);
return NaN;
}

/**
 * Converts a number in a string to a floating point number.
 * The string can also represent a percent value (i.e. ends with "%").
 * @param {String} s String containing the number
 * @returns Floating point number or null if the string could not be interpreted as a number
 */
function getFloatFromString(s) {
  if (typeof(s.replaceAll)=='function') s=s.replaceAll(",",".");
  let scale=1;
  if (s.endsWith('%')) {
    scale=0.01;
    s=s.substring(0,s.length-1);
  }
  const num=parseFloatStrict(s);
  if (isNaN(num)) {
    return null;
  }
  return num*scale;

}

/**
 * Converts a number in a html input element to a floating point number.
 * The string can also represent a percent value (i.e. ends with "%").
 * @param {String} id Value of the ID attribute of the input element
 * @returns Floating point number or null if the string in the input field could not be interpreted as a number
 */
function getFloat(id) {
  const element=document.getElementById(id);
  if (element==null) console.log("element id='"+id+"' is null.");
  let s=element.value;
  if (typeof(s.replaceAll)=='function') s=s.replaceAll(",",".");
  let scale=1;
  if (s.endsWith('%')) {
    scale=0.01;
    s=s.substring(0,s.length-1);
  }
  const num=parseFloatStrict(s);
  if (isNaN(num)) {
    setValid(id,false);
    return null;
  }
  setValid(id,true);
  return num*scale;
}

/**
 * Converts a positive number in a html input element to a floating point number.
 * The string can also represent a percent value (i.e. ends with "%").
 * @param {String} id Value of the ID attribute of the input element
 * @returns Floating point number or null if the string in the input field could not be interpreted as a positive number
 */
function getPositiveFloat(id) {
  let result=getFloat(id);
  if (result==null) return null;
  if (result<=0) {
    setValid(id,false);
    return null;
  }
  return result;
}

/**
 * Converts a non-negative number in a html input element to a floating point number.
 * The string can also represent a percent value (i.e. ends with "%").
 * @param {String} id Value of the ID attribute of the input element
 * @returns Floating point number or null if the string in the input field could not be interpreted as a non-negative number
 */
function getNotNegativeFloat(id) {
  let result=getFloat(id);
  if (result==null) return null;
  if (result<0) {
    setValid(id,false);
    return null;
  }
  return result;
}

/**
 * Converts a string to an integer number.
 * @param {String} value String value to be converted to an integer number
 * @returns {Number} Integer number or NaN if the string could not be interpreted as a number
 */
function parseIntStrict(value) {
if(/^(\-|\+)?([0-9]+|Infinity)$/.test(value))
  return Number(value);
return NaN;
}

/**
 * Converts a number in a html input element to an integer number.
 * @param {String} id Value of the ID attribute of the input element
 * @returns Integer number or null if the string in the input field could not be interpreted as an integer number
 */
function getInt(id) {
const element=document.getElementById(id);
if (element==null) console.log("element id='"+id+"' is null.");
const num=parseIntStrict(element.value);
if (isNaN(num)) {
  setValid(id,false);
  return null;
}
setValid(id,true);
return num;
}

/**
 * Converts a positive number in a html input element to an integer number.
 * @param {String} id Value of the ID attribute of the input element
 * @returns Integer number or null if the string in the input field could not be interpreted as a positive integer number
 */
function getPositiveInt(id) {
  let result=getInt(id);
  if (result==null) return null;
  if (result<=0) {
    setValid(id,false);
    return null;
  }
  return result;
}

/**
 * Converts a non-negative number in a html input element to an integer number.
 * @param {String} id Value of the ID attribute of the input element
 * @returns Integer number or null if the string in the input field could not be interpreted as a non-negative integer number
 */
function getNotNegativeInt(id) {
  let result=getInt(id);
  if (result==null) return null;
  if (result<0) {
    setValid(id,false);
    return null;
  }
  return result;
}

/**
 * Marks a html input element as valid or nor valid (via a css class)
 * @param {String} id Value of the ID attribute of the input element
 * @param {Boolean} valid Is the content of the input element valid?
 */
function setValid(id, valid) {
  const element=document.getElementById(id);
  if (element==null) console.log("element id='"+id+"' is null.");
  if (valid) element.classList.remove('is-invalid'); else element.classList.add('is-invalid');
}

/**
 * Returns if the input element is in range mode (true) or in fixed value mode (false)
 * @param {String} id Value of the ID attribute of the input element
 * @returns Is the input element used as the range for the x-axis / the changing input value in the table
 */
function isVariabel(id) {
  const element=document.getElementById(id+'_Variabel');
  if (element==null) console.log("element id='"+id+"' is null.");
  return element.classList.contains("active");
}

/**
 * Calculates n!.
 * @param {Number} n n
 * @returns n!
 */
function factorial(n) {
  let result=1;
  for (let i=2;i<=n;i++) result*=i;
  return result;
}

/**
 * Calculates a^c/c!.
 * @param {Number} a a
 * @param {Number} c c
 * @returns a^c/c!
 */
function powerFactorial(a, c) {
	let result=1;
	for (let i=1;i<=c;i++) result*=(a/i);
	return result;
}

/**
 * Calculates the binomial coefficient binom(n,k).
 * @param {Number} n n in binom(n,k)
 * @param {Number} k k in binom(n,k)
 * @returns Binomial coefficient binom(n,k)
 */
function binom(n,k) {
  let prod=1;
  for (let i=1;i<=k;i++) prod*=(n-i+1)/i;
  return prod;
}

/**
 * Mejora: recuadro "Resultados".
 * Genera un recuadro con los resultados escritos con los simbolos
 * usados en clase (lambda, mu, rho, Lq, Wq, W, L, Po, Pw, U) y con unidades.
 * @param {Object} data Resultados calculados por el modelo (calcErlangC o calcPC)
 * @param {String} tipo "MMs" (Erlang-C) o "MG1" (Pollaczek-Chintschin)
 * @returns {String} Codigo HTML con el boton y el recuadro
 */
function notacionInge(data, tipo, costos) {
  const f=x=>(x==null || isNaN(x))?"-":x.toLocaleString(undefined,{maximumFractionDigits:4});
  const lambda=1/data.EI;
  const mu=1/data.ES;
  const s=(tipo=="MG1")?1:data.c;
  const id="ingeBox_"+tipo;
  window["qcData_"+tipo]=data; /* se guarda para poder recalcular al cambiar la unidad */
  window["qcCostos_"+tipo]=costos;

  /* Unidad de tiempo de lambda y mu */
  const unidades={
    hora: {plural: "horas", por: "hora", min: 60},
    minuto: {plural: "minutos", por: "minuto", min: 1},
    segundo: {plural: "segundos", por: "segundo", min: 1/60},
    dia: {plural: "d&iacute;as", por: "d&iacute;a", min: 1440}
  };
  const uKey=(window.qcUnidad && unidades[window.qcUnidad])?window.qcUnidad:"hora";
  const u=unidades[uKey];

  const clientes=x=>f(x)+" clientes";
  const tiempo=x=>{
    let t=f(x)+" "+u.plural;
    if (uKey=="hora" || uKey=="dia") t+=" <small>(= "+f(x*u.min)+" minutos)</small>";
    if (uKey=="segundo") t+=" <small>(= "+f(x*u.min)+" minutos)</small>";
    return t;
  };
  const prob=x=>f(x)+" <small>("+f(x*100)+" %)</small>";

  let modelo;
  if (tipo=="MG1") modelo=(data.CVS==0)?"M/D/1 (servicio constante, &sigma; = 0)":"M/G/1";
  else modelo=(s==1)?"M/M/1":("M/M/s con s = "+s);

  const estable=(lambda<s*mu);

  const filas=[];
  filas.push(["Intensidad de tr&aacute;fico","&rho; = &lambda; / &mu;",f(lambda/mu)]);
  if (estable) {
    if (tipo=="MG1") filas.push(["Probabilidad de que el sistema est&eacute; vac&iacute;o","Po = 1 &minus; &rho;",prob(1-data.rho)]);
    else filas.push(["Probabilidad de que el sistema est&eacute; vac&iacute;o","Po",prob(data.PNeq0)]);
    filas.push(["N&uacute;mero promedio de clientes en la cola","Lq",clientes(data.ENQ)]);
    filas.push(["N&uacute;mero promedio de clientes en el sistema","L = Lq + &lambda;/&mu;",clientes(data.EN)]);
    filas.push(["Tiempo promedio de espera en la cola","Wq = Lq / &lambda;",tiempo(data.EW)]);
    filas.push(["Tiempo promedio en el sistema","W = Wq + 1/&mu;",tiempo(data.EV)]);
    if (tipo=="MG1") filas.push(["Probabilidad de que el cliente tenga que esperar","Pw = &rho;",prob(data.rho)]);
    else filas.push(["Probabilidad de que el cliente tenga que esperar","Pw",prob(data.PWgt0)]);
    filas.push(["Factor de utilizaci&oacute;n","U = &lambda; / (s&middot;&mu;)",prob(data.rho)]);
    if (costos!=null && costos.Cs!=null && costos.Cw!=null) {
      const dinero=x=>"$ "+f(x)+" por "+u.por;
      filas.push(["<b>Costos</b> (Cs = "+f(costos.Cs)+", Cw = "+f(costos.Cw)+" por "+u.por+")","",""]);
      filas.push(["Costo de los servidores","s &middot; Cs",dinero(s*costos.Cs)]);
      filas.push(["Costo de espera (clientes en el sistema)","L &middot; Cw",dinero(data.EN*costos.Cw)]);
      filas.push(["<b>Costo total</b>","CT = s&middot;Cs + L&middot;Cw",dinero(s*costos.Cs+data.EN*costos.Cw)]);
      filas.push(["Costo total si la espera se cobra solo en la cola","CT = s&middot;Cs + Lq&middot;Cw",dinero(s*costos.Cs+data.ENQ*costos.Cw)]);
    }
  }

  const visible=(window["qcInge_"+tipo]===true);
  let html="<div id=\"ingeWrap_"+tipo+"\" class=\"notranslate\" translate=\"no\" lang=\"es\">"; /* evita que el traductor del navegador cambie Po, Pw, etc. */
  html+="<p><button type=\"button\" class=\"btn btn-success my-1\" onclick=\"window.qcInge_"+tipo+"=!window.qcInge_"+tipo+"; document.getElementById('"+id+"').style.display=window.qcInge_"+tipo+"?'block':'none';\">Resultados</button></p>\n";
  html+="<div id=\""+id+"\" class=\"border rounded p-3 mb-3\" style=\"display: "+(visible?"block":"none")+";\">\n";

  html+="<p><label for=\"ingeUnidad_"+tipo+"\">Unidad de tiempo de &lambda; y &mu;:</label> ";
  html+="<select id=\"ingeUnidad_"+tipo+"\" class=\"form-select form-select-sm d-inline-block w-auto\" onchange=\"window.qcUnidad=this.value; document.getElementById('ingeWrap_"+tipo+"').outerHTML=window.qcNotacionInge(window.qcData_"+tipo+",'"+tipo+"',window.qcCostos_"+tipo+");\">";
  for (const k of Object.keys(unidades)) html+="<option value=\""+k+"\""+((k==uKey)?" selected":"")+">clientes por "+unidades[k].por+"</option>";
  html+="</select></p>\n";

  html+="<p>Modelo: <b>"+modelo+"</b><br>\n";
  html+="Datos: <b>&lambda; = "+f(lambda)+"</b> clientes/"+u.por+", <b>&mu; = "+f(mu)+"</b> clientes/"+u.por;
  if (tipo=="MG1") html+=", <b>&sigma; = "+f(data.CVS*data.ES)+"</b> "+u.plural;
  else html+=", <b>s = "+s+"</b> "+((s==1)?"servidor":"servidores");
  html+="</p>\n";
  html+="<p><b>1er PASO:</b> verificar que el sistema sea estable: &lambda; &lt; s&middot;&mu; &rarr; "+f(lambda)+(estable?" &lt; ":" &ge; ")+f(s*mu);
  html+=estable?" &rarr; <b>El sistema es estable</b>":" &rarr; <b>El sistema NO es estable</b>";
  html+="</p>\n";
  if (!estable) {
    html+="<div class=\"alert alert-danger\" role=\"alert\">";
    html+="<b>El sistema no es estable:</b> llegan m&aacute;s clientes de los que se pueden atender, la cola crece sin l&iacute;mite y no se pueden calcular Lq, L, Wq, W, Po ni Pw.<br>";
    if (tipo=="MG1") html+="Para que sea estable, la tasa de servicio debe ser mayor que la de llegada: <b>&mu; &gt; "+f(lambda)+"</b> clientes/"+u.por+".";
    else html+="Para que sea estable se necesitan <b>al menos "+(Math.floor(lambda/mu)+1)+" servidores</b> (s &gt; &lambda;/&mu; = "+f(lambda/mu)+").";
    html+="</div>\n";
  }
  if (estable) {
  html+="<table class=\"table table-sm\"><thead><tr><th>Medida de rendimiento</th><th>F&oacute;rmula</th><th>Resultado</th></tr></thead><tbody>\n";
  for (const r of filas) html+="<tr><td>"+r[0]+"</td><td>"+r[1]+"</td><td><b>"+r[2]+"</b></td></tr>\n";
  html+="</tbody></table>\n";
  }
  if (tipo=="MG1" && estable) html+="<p><small>Lq por la f&oacute;rmula de Pollaczek-Khinchine: Lq = (&lambda;&sup2;&sigma;&sup2; + &rho;&sup2;) / (2(1 &minus; &rho;)).</small></p>\n";
  html+="</div>\n";
  html+="</div>\n";
  return html;
}
window.qcNotacionInge=notacionInge;


/**
 * Mejora: texto de la columna "Estable?" del modo tabla.
 * @param {Number} lambda Tasa de llegada
 * @param {Number} capacidad Capacidad total de servicio (s*mu)
 * @returns {String} "Si (...)" o "No (...)"
 */
function estabilidad(lambda, capacidad) {
  const f=x=>x.toLocaleString(undefined,{maximumFractionDigits:4});
  if (lambda<capacidad) return "S&iacute; ("+f(lambda)+" &lt; "+f(capacidad)+")";
  return "No ("+f(lambda)+" &ge; "+f(capacidad)+")";
}

/**
 * Mejora: marca en el modo tabla la fila con el menor costo total.
 * @param {Object} table Tabla (objeto Table)
 * @param {Array} costos Lista de {fila, ctL, ctLq, col}
 */
function marcarMinimos(table, costos) {
  if (costos.length<2) return;
  const filaDe=k=>(k<table.rows.length)?table.rows[k]:table.cols;
  for (const campo of ["ctL","ctLq"]) {
    let mejor=costos[0];
    for (const c of costos) if (c[campo]<mejor[campo]) mejor=c;
    const fila=filaDe(mejor.fila);
    const col=mejor.col+((campo=="ctL")?0:1);
    if (fila!=null && fila.length>col) fila[col]=fila[col]+" &larr; m&iacute;nimo";
  }
}
