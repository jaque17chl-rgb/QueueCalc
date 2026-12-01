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

export {tilesPC};

import {TilesBuilder, Table} from './tools_gui.js';
import {language} from './Language.js';
import {notacionInge, estabilidad, marcarMinimos} from './tools.js';

/**
 * Input tiles for the Pollaczek-Chintschin formula
 */
const tilesPC=new TilesBuilder('PC');

tilesPC.add(
  language.model.inputArrivalRate,
  "&lambda;",
  "EI",
  60,
  1,
  65,
  language.model.invalidPositiveFloat,
  language.model.invalidPositiveFloat,
  language.model.inputArrivalRateInfo1,
  language.model.inputArrivalRateInfo2,
  "PositiveFloat"
);

tilesPC.add(
  language.model.inputServiceRate,
  "&mu;",
  "ES",
  66,
  1,
  70,
  language.model.invalidPositiveFloat,
  language.model.invalidPositiveFloat,
  language.model.inputServiceRateInfo1,
  language.model.inputServiceRateInfo2,
  "PositiveFloat"
);

tilesPC.add(
  language.model.inputServiceTimeCV,
  "CV[S]",
  "CVS",
  1,
  0.1,
  0,
  language.model.invalidNotNegativeFloat,
  language.model.invalidPositiveFloat,
  language.model.inputServiceTimeCVInfo1,
  language.model.inputServiceTimeCVInfo2,
  "NotNegativeFloat"
);

/* Mejora: costos opcionales */
tilesPC.add(
  "Costo por servidor (opcional)",
  "Cs",
  "Cs",
  "",
  1,
  "",
  language.model.invalidNotNegativeFloat,
  language.model.invalidNotNegativeFloat,
  "Costo de un servidor por unidad de tiempo (en la misma unidad de tiempo que &lambda; y &mu;, por ejemplo $ por hora). Si se llenan Cs y Cw se calcula el costo total.",
  "",
  "NotNegativeFloat",
  true,
  false
);

tilesPC.add(
  "Costo de espera por cliente (opcional)",
  "Cw",
  "Cw",
  "",
  1,
  "",
  language.model.invalidNotNegativeFloat,
  language.model.invalidNotNegativeFloat,
  "Costo de tener un cliente esperando por unidad de tiempo (por ejemplo $ por hora). CT = s&middot;Cs + L&middot;Cw (y tambi&eacute;n con Lq).",
  "",
  "NotNegativeFloat",
  true,
  false
);

/**
 * Mejora: los campos de entrada son tasas (lambda, mu).
 * Convierte las tasas en tiempos medios E[I]=1/lambda y E[S]=1/mu,
 * que es lo que usan internamente las formulas originales.
 * @param {Array} input Input values [lambda, mu, ...]
 * @returns {Array} Input values [E[I], E[S], ...]
 */
function ratesToTimes(input) {
  const values=input.slice();
  values[0]=1/values[0];
  values[1]=1/values[1];
  return values;
}

/**
 * Calculates the Pollaczek-Chintschin formula results for an individual set of input parameters.
 * @param {Object} input Input values
 * @returns {Object} Results
 */
function calcPC(input) {
  const result={};

  result.EI=input[0];
  result.ES=input[1];
  result.CVS=input[2];

  const lambda=(1/result.EI);
  const mu=1/result.ES;
  result.c=1;
  result.a=lambda/mu;
  result.rho=result.a;

  /* CV=Std/E => Std=CV*E => Var=(CV*E)^2 */
  const varS=(result.CVS*result.ES)**2;

  if (result.rho<1) {
    /*
    E[NQ]=(rho^2+lambda^2*Var[S])/(2(1-rho))
    E[N]=E[NQ]+rho
    E[W]=E[NQ]/lambda
    E[V]=E[W]+1/mu
    */
    result.ENQ=(result.rho**2+lambda**2*varS)/(2*(1-result.rho));
    result.EN=result.ENQ+result.rho;
    result.EW=result.ENQ/lambda;
    result.EV=result.EW+1/mu;
    result.ENS=result.rho;
  } else {
    result.EW=null;
    result.EV=null;
    result.ENQ=null;
    result.EN=null;
    result.ENS=null;
  }

  return result;
}

/**
 * Generates a results table based on the input values in table or diagram mode.
 * @param {String} mode Which input elements are to be used ("Table" or "Diagram")?
 * @returns {Object} Table object with the calculated values.
 */
function calcPCTable(mode) {
  const input=tilesPC.rangeValues(mode);
  if (input==null) return null;

  let table=new Table(language.GUI.formulaPCLong+" - "+language.GUI.results);

  /* Mejora: columnas con la notacion del curso */
  table.addHeading('&lambda;','Tasa de llegada (clientes por unidad de tiempo)');
  table.addHeading('&mu;','Tasa de servicio (clientes por unidad de tiempo)');
  table.addHeading('CV','Coeficiente de variaci&oacute;n del servicio CV = &sigma;&middot;&mu; (0 = M/D/1)');
  table.addHeading('&iquest;Estable?','Condici&oacute;n de estabilidad &lambda; &lt; &mu;');
  table.addHeading('&rho;','Intensidad de tr&aacute;fico &rho; = &lambda;/&mu;');
  table.addHeading('U','Factor de utilizaci&oacute;n U = &lambda;/&mu;');
  table.addHeading('Po','Probabilidad de que el sistema est&eacute; vac&iacute;o Po = 1 &minus; &rho;');
  table.addHeading('Lq','N&uacute;mero promedio de clientes en la cola (clientes)');
  table.addHeading('L','N&uacute;mero promedio de clientes en el sistema (clientes)');
  table.addHeading('Wq','Tiempo promedio de espera en la cola (en la unidad de tiempo de &lambda; y &mu;: si &lambda; es por hora, en horas)');
  table.addHeading('W','Tiempo promedio en el sistema (en la unidad de tiempo de &lambda; y &mu;)');
  table.addHeading('Pw','Probabilidad de que el cliente tenga que esperar Pw = &rho;');
  const conCostos=(input[3]!=null && input[4]!=null && typeof(input[3])!='object' && typeof(input[4])!='object');
  if (conCostos) {
    table.addHeading('CT (con L)','Costo total CT = Cs + L&middot;Cw (costo de espera de los clientes en el sistema)');
    table.addHeading('CT (con Lq)','Costo total CT = Cs + Lq&middot;Cw (costo de espera solo de los clientes en la cola)');
  }
  const costos=[];

  table.calc(input,function(table,input) {
    const data=calcPC(ratesToTimes(input));
    table.addCol(1/data.EI);
    table.addCol(1/data.ES);
    table.addCol(data.CVS);
    table.addCol(estabilidad(1/data.EI,1/data.ES));
    table.addCol(data.a);
    table.addCol(data.rho);
    if (data.rho<1) {
      table.addCol(1-data.rho);
      table.addCol(data.ENQ);
      table.addCol(data.EN);
      table.addCol(data.EW);
      table.addCol(data.EV);
      table.addCol(data.rho);
      if (conCostos) {
        const ctL=input[3]+data.EN*input[4];
        const ctLq=input[3]+data.ENQ*input[4];
        table.addCol(ctL);
        table.addCol(ctLq);
        costos.push({fila: table.rows.length, ctL: ctL, ctLq: ctLq, col: 12});
      }
    }
  });
  if (conCostos) marcarMinimos(table,costos);

  return table;
}

/* Individual values */

/**
 * Callback for updating the individual values results.
 */
function updatePCValues() {
  const input=tilesPC.valuesValues;
  if (input==null) return;
  const data=calcPC(ratesToTimes(input));

  let result='';
  result+="<h4 class='h5'>"+language.statistics.headingInputParameters+"</h4>\n";
  result+="<p>\n";
  result+=language.statistics.arrivalRate+': <b>&lambda;='+(1/data.EI).toLocaleString()+"</b> <small>("+language.statistics.arrivalRateInfo+" E[I]="+data.EI.toLocaleString()+")</small><br>\n";
  result+=language.statistics.serviceRate+': <b>&mu;='+(1/data.ES).toLocaleString()+"</b> <small>("+language.statistics.serviceRateInfo+" E[S]="+data.ES.toLocaleString()+")</small><br>\n";
  if (data.CVS!=1) result+=language.model.inputServiceTimeCV+': <b>CV[S]='+data.CVS.toLocaleString()+"</b><br>\n";
  result+=language.statistics.NumberOfOperators+': <b>c=1</b><br>\n';
  result+="</p>\n";

  result+="<h4 class='h5'>"+language.statistics.headingDirectCalculableParameters+"</h4>\n";
  result+="<p>\n";
  result+=language.statistics.Workload+": <b>a="+data.a.toLocaleString()+" "+language.statistics.WorkloadErlang+"</b><br>\n";
  result+=language.statistics.Utilization+": <b>&rho;="+(data.rho*100).toLocaleString()+"%</b>\n";
  result+="</p>\n";

  result+="<h4 class='h5'>"+language.statistics.headingPCResults+"</h4>\n";
  result+="<p>\n";
  if (data.rho>=1) {
      result+=language.statistics.rhoError;
  } else {
      result+=language.statistics.averageWaitingTime+": <b>E[W]="+data.EW.toLocaleString()+"</b><br>\n";
      result+=language.statistics.averageResidenceTime+": <b>E[V]="+data.EV.toLocaleString()+"</b> <small>(=E[W]+E[S])</small><br>\n";
      result+=language.statistics.flowFactor+": <b>E[V]/E[S]="+(data.EV/data.ES).toLocaleString()+"</b><br>\n";
      result+=language.statistics.averageNQ+": <b>E[N<sub>Q</sub>]="+data.ENQ.toLocaleString()+"</b><br>\n";
      result+=language.statistics.averageNS+": <b>E[N<sub>S</sub>]="+data.ENS.toLocaleString()+"</b><br>\n";
      result+=language.statistics.averageN+": <b>E[N]="+data.EN.toLocaleString()+"</b> <small>(=E[N<sub>Q</sub>]+E[N<sub>S</sub>])</small><br>\n";
  }
  result+="</p>\n";

  /* Mejora: se muestran primero los resultados con la notacion del curso;
     los resultados originales (en ingles) ya no se muestran. */
  document.getElementById('PCValues_results').innerHTML=notacionInge(data,'MG1',{Cs: input[3], Cw: input[4]});
}

/* Table */

/**
 * Callback to notify the tiles system that a fix/range tab has changed (in table mode).
 * @param {Object} sender Tab which was changed
 */
function changeTabPCTable(sender) {
  tilesPC.updateTabs(sender,'Table');
  updatePCTable();
}

/**
 * Callback for updating the table results.
 */
function updatePCTable() {
  let table=calcPCTable('Table');
  if (table!=null) document.getElementById('PCTable_results').innerHTML=table.html+table.buttons;
}

/* Diagram */

/**
 * Callback to notify the tiles system that a fix/range tab has changed (in diagram mode).
 * @param {Object} sender Tab which was changed
 */
function changeTabPCDiagram(sender) {
  tilesPC.updateTabs(sender,'Diagram');
  updatePCDiagram();
}

/**
 * Callback for updating the diagram results.
 */
function updatePCDiagram() {
  const table=calcPCTable('Diagram');
  if (table==null) return;

  let xAxisTitle='';
  switch (table.xValuesCol) {
    case 0: xAxisTitle='\u03BB (clientes por unidad de tiempo)'; break;
    case 1: xAxisTitle='\u03BC (clientes por unidad de tiempo)'; break;
    case 2: xAxisTitle='CV'; break;
  }

  const ySetup=[
    {columnIndex: 9, color: 'red', mode: 'time'}, /* Wq */
    {columnIndex: 10, color: 'green', mode: 'time'}, /* W */
    {columnIndex: 7, color: 'orange', mode: 'number'}, /* Lq */
    {columnIndex: 8, color: 'blue', mode: 'number'}, /* L */
    {columnIndex: 5, color: 'gray', mode: 'percent'}, /* U */
    {columnIndex: 6, color: 'lightgray', mode: 'percent'} /* Po */
  ];

  table.diagram('PCDiagram_results',table.xValuesCol,xAxisTitle,ySetup);
}

/* General setup */

window.updatePCValues=updatePCValues;
window.updatePCTable=updatePCTable;
window.updatePCDiagram=updatePCDiagram;
window.changeTabPCTable=changeTabPCTable;
window.changeTabPCDiagram=changeTabPCDiagram;
