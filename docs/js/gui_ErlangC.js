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

export {tilesErlangC, tilesErlangC2, calcErlangC};

import {TilesBuilder, Table} from './tools_gui.js';
import {MMcZustandsP, ErlangC, ErlangC_P1} from './Erlang.js';
import {language} from './Language.js';
import {notacionInge, estabilidad, marcarMinimos} from './tools.js';

/**
 * Input tiles for the Erlang C formula
 */
const tilesErlangC=new TilesBuilder('ErlangC');
const tilesErlangC2=new TilesBuilder('ErlangC2');

tilesErlangC.add(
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

tilesErlangC.add(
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

tilesErlangC.add(
  language.model.inputNumberOfOperators,
  "s",
  "c",
  1,
  1,
  10,
  language.model.invalidPositiveInt,
  language.model.invalidPositiveInt,
  language.model.inputNumberOfOperatorsInfo1,
  language.model.inputNumberOfOperatorsInfo2,
  "PositiveInt"
);

tilesErlangC.add(
  language.model.inputServiceLevel,
  "t",
  "t",
  "",
  1,
  0,
  language.model.invalidNotNegativeFloat,
  language.model.invalidPositiveFloat,
  language.model.inputServiceLevelInfo1,
  language.model.inputServiceLevelInfo2,
  "NotNegativeFloat",
  true,
);

/* Mejora: costos opcionales */
tilesErlangC.add(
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

tilesErlangC.add(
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

tilesErlangC2.add(
  language.model.inputArrivalRate,
  "&lambda;",
  "EI",
  8,
  1,
  12,
  language.model.invalidPositiveFloat,
  language.model.invalidPositiveFloat,
  language.model.inputArrivalRateInfo1,
  language.model.inputArrivalRateInfo2,
  "PositiveFloat"
);

tilesErlangC2.add(
  language.model.inputServiceRate,
  "&mu;",
  "ES",
  5,
  1,
  10,
  language.model.invalidPositiveFloat,
  language.model.invalidPositiveFloat,
  language.model.inputServiceRateInfo1,
  language.model.inputServiceRateInfo2,
  "PositiveFloat"
);

tilesErlangC2.add(
  language.model.inputServiceLevelSeconds,
  "t",
  "t",
  0.25,
  0.05,
  0,
  language.model.invalidNotNegativeFloat,
  language.model.invalidPositiveFloat,
  language.model.inputServiceLevelInfo3t,
  "",
  "NotNegativeFloat"
);

tilesErlangC2.add(
  language.model.inputServiceLevel,
  "P(W&\le;t)",
  "servicelevel",
  0.8,
  0.1,
  0.2,
  language.model.invalidPercent,
  language.model.invalidPositiveFloat,
  language.model.inputServiceLevelInfo3P,
  "",
  "servicelevel"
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
 * Calculates the Erlang C formula results for an individual set of input parameters.
 * @param {Object} input Input values
 * @returns {Object} Results
 */
function calcErlangC(input) {
  const result={};

  result.EI=input[0];
  result.ES=input[1];
  result.c=input[2];
  result.t=input[3];

  result.a=result.ES/result.EI;
  result.rho=result.a/result.c;

  if (result.rho<1) {
    result.P1=ErlangC_P1(result.a,result.c);
    const lambda=1/result.EI;
    const mu=1/result.ES;
    result.EW=result.P1/(result.c*mu-lambda);
    result.EV=result.EW+result.ES;
    result.ENQ=result.EW/result.EI;
    result.EN=result.EV/result.EI;
    result.ENS=result.EN-result.ENQ;
    result.PNeq0=MMcZustandsP(result.a,result.c,0);
    result.PWgt0=1-ErlangC(lambda,mu,result.c,0);
    if (result.t==null) result.PWlet=null; else result.PWlet=ErlangC(lambda,mu,result.c,result.t);
    result.VarW=(2*result.P1-result.P1**2)/(result.c*mu-lambda)**2;
    result.CVW=Math.sqrt(result.VarW)/result.EW;
    result.VarV=result.VarW+result.ES**2;
    result.CVV=Math.sqrt(result.VarV)/result.EV;
    if (result.c==1) {
      result.VarN=result.rho/(1-result.rho)**2; /* Var[N]=rho/(1-rho)^2 */
      result.CVN=Math.sqrt(result.VarN)/result.EN;
      result.VarNQ=result.rho**2*(1+result.rho-result.rho**2)/(1-result.rho)**2; /* Var[NQ]=rho^2(1+rho-rho^2)/(1-rho)^2 */
      result.CVNQ=Math.sqrt(result.VarNQ)/result.ENQ;
    }
  } else {
    result.EW=null;
    result.EV=null;
    result.ENQ=null;
    result.EN=null;
    result.ENS=null;
    result.PNeq0=0;
    result.PWgt0=null;
    result.PWlet=null;
  }

  return result;
}

/**
 * Generates a results table based on the input values in table or diagram mode.
 * @param {String} mode Which input elements are to be used ("Table" or "Diagram")?
 * @returns {Object} Table object with the calculated values.
 */
function calcErlangCTable(mode) {
  const input=tilesErlangC.rangeValues(mode);
  if (input==null) return null;

  let table=new Table(language.GUI.formulaErlangCLong+" - "+language.GUI.results);

  /* Mejora: columnas con la notacion del curso */
  table.addHeading('&lambda;','Tasa de llegada (clientes por unidad de tiempo)');
  table.addHeading('&mu;','Tasa de servicio (clientes por unidad de tiempo)');
  table.addHeading('s','N&uacute;mero de servidores');
  table.addHeading('t','Tiempo l&iacute;mite para P(W&le;t)');
  table.addHeading('&iquest;Estable?','Condici&oacute;n de estabilidad &lambda; &lt; s&middot;&mu;');
  table.addHeading('&rho;','Intensidad de tr&aacute;fico &rho; = &lambda;/&mu;');
  table.addHeading('U','Factor de utilizaci&oacute;n U = &lambda;/(s&middot;&mu;)');
  table.addHeading('Po','Probabilidad de que el sistema est&eacute; vac&iacute;o');
  table.addHeading('Lq','N&uacute;mero promedio de clientes en la cola (clientes)');
  table.addHeading('L','N&uacute;mero promedio de clientes en el sistema (clientes)');
  table.addHeading('Wq','Tiempo promedio de espera en la cola (en la unidad de tiempo de &lambda; y &mu;: si &lambda; es por hora, en horas)');
  table.addHeading('W','Tiempo promedio en el sistema (en la unidad de tiempo de &lambda; y &mu;)');
  table.addHeading('Pw','Probabilidad de que el cliente tenga que esperar');
  table.addHeading('P(W&le;t)','Probabilidad de esperar como m&aacute;ximo t');
  const conCostos=(input[4]!=null && input[5]!=null && typeof(input[4])!='object' && typeof(input[5])!='object');
  if (conCostos) {
    table.addHeading('CT (con L)','Costo total CT = s&middot;Cs + L&middot;Cw (costo de espera de los clientes en el sistema)');
    table.addHeading('CT (con Lq)','Costo total CT = s&middot;Cs + Lq&middot;Cw (costo de espera solo de los clientes en la cola)');
  }
  const costos=[];

  table.calc(input,function(table,input) {
    const data=calcErlangC(ratesToTimes(input));
    table.addCol(1/data.EI);
    table.addCol(1/data.ES);
    table.addCol(data.c);
    table.addCol(data.t);
    table.addCol(estabilidad(1/data.EI,data.c/data.ES));
    table.addCol(data.a);
    table.addCol(data.rho);
    if (data.rho<1) {
      table.addCol(data.PNeq0);
      table.addCol(data.ENQ);
      table.addCol(data.EN);
      table.addCol(data.EW);
      table.addCol(data.EV);
      table.addCol(data.PWgt0);
      table.addCol(data.PWlet);
      if (conCostos) {
        const ctL=data.c*input[4]+data.EN*input[5];
        const ctLq=data.c*input[4]+data.ENQ*input[5];
        table.addCol(ctL);
        table.addCol(ctLq);
        costos.push({fila: table.rows.length, ctL: ctL, ctLq: ctLq, col: 14});
      }
    }
  });
  if (conCostos) marcarMinimos(table,costos);

  return table;
}

/* Individual values */

/**
 * Generates a string for a button to open a distribution viewer
 * @param {Object} data Object containing the Erlang C input parameters
 * @param {Number} display Selects what to display
 * @param {String} buttonTitle  Button title
 * @returns HTML code for the button as a string
 */
function distributionButton(data, display, buttonTitle) {
  const settings=[];
  settings.push("display="+display);
  settings.push("EI="+data.EI);
  settings.push("ES="+data.ES);
  settings.push("c="+data.c);
  return "<a class='btn btn-primary bi-graph-up me-3 mt-2' href='Dist_"+language.GUI.imageMode+".html?mode=ErlangC&"+settings.join('&')+"' target='_blank'> "+buttonTitle+"</a>";
}

/**
 * Callback for updating the individual values results.
 */
function updateErlangCValues() {
  const input=tilesErlangC.valuesValues;
  if (input==null) return;
  const data=calcErlangC(ratesToTimes(input));

  let result='';
  result+="<h4 class='h5'>"+language.statistics.headingInputParameters+"</h4>\n";
  result+="<p>\n";
  result+=language.statistics.arrivalRate+': <b>&lambda;='+(1/data.EI).toLocaleString()+"</b> <small>("+language.statistics.arrivalRateInfo+" E[I]="+data.EI.toLocaleString()+")</small><br>\n";
  result+=language.statistics.serviceRate+': <b>&mu;='+(1/data.ES).toLocaleString()+"</b> <small>("+language.statistics.serviceRateInfo+" E[S]="+data.ES.toLocaleString()+")</small><br>\n";
  result+=language.statistics.NumberOfOperators+': <b>c='+data.c+"</b>\n";
  result+="</p>\n";
  result+="<h4 class='h5'>"+language.statistics.headingDirectCalculableParameters+"</h4>\n";
  result+="<p>\n";
  result+=language.statistics.Workload+": <b>a="+data.a.toLocaleString()+" "+language.statistics.WorkloadErlang+"</b><br>\n";
  result+=language.statistics.Utilization+": <b>&rho;="+(data.rho*100).toLocaleString()+"%</b>\n";
  result+="</p>\n";
  result+="<h4 class='h5'>"+language.statistics.headingErlangCResults+"</h4>\n";
  result+="<p>\n";
  if (data.rho>=1) {
      result+=language.statistics.rhoError;
  } else {
      result+=language.statistics.P1+": <b>P<sub>1</sub>="+data.P1.toLocaleString()+"</b><br>\n";
      result+=language.statistics.averageWaitingTime+": <b>E[W]="+data.EW.toLocaleString()+"</b> <small>(Std[W]="+Math.sqrt(data.VarW).toLocaleString()+", CV[W]="+data.CVW.toLocaleString()+")</small><br>\n";
      result+=language.statistics.averageResidenceTime+": <b>E[V]="+data.EV.toLocaleString()+"</b> <small>(=E[W]+E[S])</small> <small>(Std[V]="+Math.sqrt(data.VarV).toLocaleString()+", CV[V]="+data.CVV.toLocaleString()+")</small><br>\n";
      result+=language.statistics.flowFactor+": <b>E[V]/E[S]="+(data.EV/data.ES).toLocaleString()+"</b><br>\n";
      const infoNQ=(data.c>1)?"":(" <small>(Std[NQ]="+Math.sqrt(data.VarNQ).toLocaleString()+", CV[NQ]="+data.CVNQ.toLocaleString()+")</small>");
      result+=language.statistics.averageNQ+": <b>E[N<sub>Q</sub>]="+data.ENQ.toLocaleString()+"</b>"+infoNQ+"<br>\n";
      result+=language.statistics.averageNS+": <b>E[N<sub>S</sub>]="+data.ENS.toLocaleString()+"</b><br>\n";
      const infoN=(data.c>1)?"":(" <small>(Std[N]="+Math.sqrt(data.VarN).toLocaleString()+", CV[N]="+data.CVN.toLocaleString()+")</small>");
      result+=language.statistics.averageN+": <b>E[N]="+data.EN.toLocaleString()+"</b> <small>(=E[N<sub>Q</sub>]+E[N<sub>S</sub>])</small>"+infoN+"<br>\n";
      result+=language.statistics.emptySystemProbability+": <b>P(N=0)="+(data.PNeq0*100).toLocaleString()+"%</b><br>\n";
      if (data.t!=null) {
          result+=language.statistics.serviceLevel+": <b>P(W&le;"+data.t.toLocaleString()+")="+(data.PWlet*100).toLocaleString()+"%</b> (<small>"+(data.PWlet*100).toLocaleString()+"% "+language.statistics.serviceLevelInfo1+" "+data.t.toLocaleString()+" "+language.statistics.serviceLevelInfo2+")</small><br>\n";
      }
      result+=language.statistics.waitingProbability+": <b>P(W&gt;0)=P(N&ge;c)="+(data.PWgt0*100).toLocaleString()+"%</b> (<small>"+(data.PWgt0*100).toLocaleString()+"% "+language.statistics.waitingProbabilityInfo+")</small><br>\n";
  }
  result+="</p>\n";

  /* Mejora: se muestran primero los resultados con la notacion del curso;
     los resultados originales (en ingles) ya no se muestran. */
  let botones="";
  if (data.rho<1) {
    botones+="<p>";
    botones+=distributionButton(data,0,language.WaitingTimeDist.button);
    botones+=distributionButton(data,1,language.WaitingTimeDistN.button);
    botones+=distributionButton(data,2,language.WaitingTimeDistNQ.button);
    botones+=distributionButton(data,3,language.WaitingTimeDistCBusy.button);
    botones+="</p>";
  }

  document.getElementById('ErlangCValues_results').innerHTML=notacionInge(data,'MMs',{Cs: input[4], Cw: input[5]})+botones;
}

/**
 * Callback for updating the individual values results (2).
 */
function updateErlangC2Values() {
  const input=tilesErlangC2.valuesValues;
  if (input==null) return;

  const temp={};
  temp.EI=1/input[0]; /* Mejora: se ingresan tasas lambda y mu */
  temp.ES=1/input[1];
  temp.t=input[2];
  temp.servicelevel=input[3];
  temp.minC=Math.ceil(temp.ES/temp.EI);
  if ((temp.ES/temp.EI)%1==0) temp.minC++;

  if (temp.t==0 && temp.servicelevel==1) {
    document.getElementById('ErlangC2Values_results').innerHTML=language.model.impossibleServiceLevel;
    return;
  }

  let data;
  let c=temp.minC-1;
  do {
    c++;
    const tempInput=[temp.EI, temp.ES, c, temp.t];
    data=calcErlangC(tempInput);
  } while (data.PWlet<temp.servicelevel);

  /* Mejora: resultados con la notacion del curso */
  let botones="";
  if (data.rho<1) {
    botones+="<p>";
    botones+=distributionButton(data,0,language.WaitingTimeDist.button);
    botones+=distributionButton(data,1,language.WaitingTimeDistN.button);
    botones+=distributionButton(data,2,language.WaitingTimeDistNQ.button);
    botones+=distributionButton(data,3,language.WaitingTimeDistCBusy.button);
    botones+="</p>";
  }
  let result="<p>N&uacute;mero m&iacute;nimo de servidores para que al menos el <b>"+(temp.servicelevel*100).toLocaleString(undefined,{maximumFractionDigits:2})+" %</b> de los clientes espere como m&aacute;ximo <b>t = "+data.t.toLocaleString()+"</b> unidades de tiempo: <b>s = "+data.c+"</b></p>\n";
  result+=notacionInge(data,'MMs2')+botones;

  document.getElementById('ErlangC2Values_results').innerHTML=result;
}

/* Table */

/**
 * Callback to notify the tiles system that a fix/range tab has changed (in table mode).
 * @param {Object} sender Tab which was changed
 */
function changeTabErlangCTable(sender) {
  tilesErlangC.updateTabs(sender,'Table');
  updateErlangCTable();
}

/**
 * Callback for updating the table results.
 */
function updateErlangCTable() {
  let table=calcErlangCTable('Table');
  if (table!=null) document.getElementById('ErlangCTable_results').innerHTML=table.html+table.buttons;
}

/* Diagram */

/**
 * Callback to notify the tiles system that a fix/range tab has changed (in diagram mode).
 * @param {Object} sender Tab which was changed
 */
function changeTabErlangCDiagram(sender) {
  tilesErlangC.updateTabs(sender,'Diagram');
  updateErlangCDiagram();
}

/**
 * Callback for updating the diagram results.
 */
function updateErlangCDiagram() {
  const table=calcErlangCTable('Diagram');
  if (table==null) return;

  let xAxisTitle='';
  switch (table.xValuesCol) {
    case 0: xAxisTitle='\u03BB (clientes por unidad de tiempo)'; break;
    case 1: xAxisTitle='\u03BC (clientes por unidad de tiempo)'; break;
    case 2: xAxisTitle='s (servidores)'; break;
    case 3: xAxisTitle='t (unidades de tiempo)'; break;
  }

  const ySetup=[
    {columnIndex: 10, color: 'red', mode: 'time'}, /* Wq */
    {columnIndex: 11, color: 'green', mode: 'time'}, /* W */
    {columnIndex: 8, color: 'orange', mode: 'number'}, /* Lq */
    {columnIndex: 9, color: 'blue', mode: 'number'}, /* L */
    {columnIndex: 6, color: 'gray', mode: 'percent'}, /* U */
    {columnIndex: 12, color: 'black', mode: 'percent'}, /* Pw */
    {columnIndex: 7, color: 'lightgray', mode: 'percent'} /* Po */
  ];

  table.diagram('ErlangCDiagram_results',table.xValuesCol,xAxisTitle,ySetup);
}

/* General setup */

window.updateErlangCValues=updateErlangCValues;
window.updateErlangC2Values=updateErlangC2Values;
window.updateErlangCTable=updateErlangCTable;
window.updateErlangCDiagram=updateErlangCDiagram;
window.changeTabErlangCTable=changeTabErlangCTable;
window.changeTabErlangCDiagram=changeTabErlangCDiagram;
