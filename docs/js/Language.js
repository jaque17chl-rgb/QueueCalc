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

export {language}

/**
 * Object containing the language strings for the GUI in the selected language.
 */
let lang;

/* German */

const languageDE={};

lang=languageDE;

lang.GUI={};
lang.GUI.imageMode="de";
lang.GUI.Name="Warteschlangenrechner";
lang.GUI.PrivacyTitle="Info";
lang.GUI.PrivacyInfo="Alle Berechnungen laufen vollständig im Browser ab.<br>Diese Webapp führt nach dem Laden des HTML- und Skriptcodes keine weitere Kommunikation mit dem Server durch.";
lang.GUI.OtherLanguage="An <a href=\"index.html\" onclick=\"localStorage.setItem('selectedLanguage','default')\"><b>English version</b></a> of this calculator is also available.";
lang.GUI.OtherLanguageApp="An <a href=\"index-app.html\" onclick=\"localStorage.setItem('selectedLanguage','default')\"><b>English version</b></a> of this calculator is also available.";
lang.GUI.modeValues="Einzelwerte";
lang.GUI.modeValuesOnly="Werte";
lang.GUI.modeTable="Tabelle";
lang.GUI.modeDiagram="Diagramm";
lang.GUI.modeValues2="Bedieneranzahl";
lang.GUI.modeRangeStart="Startwert";
lang.GUI.modeRangeStep="Schrittweite";
lang.GUI.modeRangeEnd="Endwert";
lang.GUI.modeMore="Mehr Informationen";
lang.GUI.formulaErlangB="Erlang-B-Formel";
lang.GUI.formulaErlangBLong="Erlang-B-Formel (M/M/c/c-Modell)";
lang.GUI.formulaErlangBInfo="Die Erlang-B-Formel ermöglicht die Berechnung der Kenngrößen eines <b>M/M/c/c</b>-Modells, d.h. eines Warteschlangenmodells ohne Warteraum mit exponentiell verteilten Zwischenankunfts- und Bedienzeiten und c&ge;1 Bedienern.";
lang.GUI.formulaErlangBLimitations="Grenzen der Erlang-B-Formel";
lang.GUI.formulaErlangC="Erlang-C-Formel";
lang.GUI.formulaErlangCLong="Erlang-C-Formel (M/M/c-Modell)";
lang.GUI.formulaErlangCInfo="Die Erlang-C-Formel ermöglicht die Berechnung der Kenngrößen eines <b>M/M/c</b>-Modells, d.h. eines Warteschlangenmodells mit exponentiell verteilten Zwischenankunfts- und Bedienzeiten und c&ge;1 Bedienern.";
lang.GUI.formulaErlangCLimitations="Grenzen der Erlang-C-Formel";
lang.GUI.formulaExtErlangC="Erweiterte Erlang-C-Formel";
lang.GUI.formulaExtErlangCLong="Erweiterte Erlang-C-Formel (M/M/c/K+M-Modell)";
lang.GUI.formulaExtErlangCInfo="Die erweiterte Erlang-C-Formel ermöglicht zusätzlich zu den Möglichkeiten der Erlang-C-Formel die Abbildung von <b>Warteabbrechern</b> sowie einer <b>Warteraumbegrenzung</b>, d.h. sie ermöglicht die Berechnung der Kenngrößen eines <b>M/M/c/K+M</b>-Modells.";
lang.GUI.formulaExtErlangCLimitations="Grenzen der erweiterten Erlang-C-Formel";
lang.GUI.formulaPC="Pollaczek-Chintschin-Formel";
lang.GUI.formulaPCLong="Pollaczek-Chintschin-Formel (M/G/1-Modell)";
lang.GUI.formulaPCInfo="Die Pollaczek-Chintschin-Formel setzt nicht mehr voraus, dass die Bediendauern exponentiell verteilt sind. Dafür aber können nur Modelle mit einem Bediener betrachtet werden (<b>M/G/1</b>-Modell).";
lang.GUI.formulaPCLimitations="Grenzen Pollaczek-Chintschin-Formel";
lang.GUI.formulaKingman="Kingman-Näherungsformel";
lang.GUI.formulaKingmanLong="Kingman-Näherungsformel (G/G/1-Modell)";
lang.GUI.formulaKingmanInfo="Die Kingman-Näherungsformel setzt nicht mehr voraus, dass die Zwischenankunfts- und die Bedienzeiten exponentiell verteilt sind (<b>G/G/1</b>-Modell). Dies ermöglicht insbesondere die Verwendung von <b>von 1 abweichenden Variationskoeffizienten</b>. Die Kingman-Näherungsformel ist wie die Pollaczek-Chintschin-Formel auf Systeme mit nur einem Bediener beschränkt.";
lang.GUI.formulaKingmanLimitations="Grenzen der Kingman-Näherungsformel";
lang.GUI.formulaAC="Allen-Cunneen-Näherungsformel";
lang.GUI.formulaACLong="Allen-Cunneen-Näherungsformel (G/G/c-Modell)";
lang.GUI.formulaACInfo="Die Allen-Cunneen-Näherungsformel setzt nicht mehr voraus, dass die Zwischenankunfts- und die Bedienzeiten exponentiell verteilt sind (<b>G/G/c</b>-Modell). Dies ermöglicht insbesondere die Verwendung von <b>von 1 abweichenden Variationskoeffizienten</b>.";
lang.GUI.formulaACLimitations="Grenzen der Allen-Cunneen-Näherungsformel";
lang.GUI.formulaExtAC="Erweiterte Allen-Cunneen-Näherungsformel";
lang.GUI.formulaExtACLong="Erweiterte Allen-Cunneen-Näherungsformel (G<sup>b<sub>I</sub></sup>/G<sup>b<sub>S</sub></sup>/c-Modell)";
lang.GUI.formulaExtACInfo="Die erweiterte Allen-Cunneen-Näherungsformel ermöglicht zusätzlich die Betrachtung von <b>Batch-Ankünften</b>, <b>Batch-Bedienungen</b> sowie <b>Ausfallzeiten</b> der Bediener (<b>G<sup>b<sub>I</sub></sup>/G<sup>b<sub>S</sub></sup>/c</b>-Modell).";
lang.GUI.formulaExtACLimitations="Grenzen der erweiterten Allen-Cunneen-Näherungsformel";
lang.GUI.formulaCompare="Design von Warteschlangensystemen";
lang.GUI.formulaCompareLong="Design von Warteschlangensystemen";
lang.GUI.formulaCompareInfo="Mit Hilfe der Formeln der Warteschlangentheorie lassen sich alltägliche Wartesituationen, in denen das System verschieden konfiguriert ist, untersuchen.";
lang.GUI.formulasCompareMoreInfo=`Interpretation der Ergebnisse`;
lang.GUI.formulaShortestQueue="Wahl der kürzesten Schlange";
lang.GUI.formulaShortestQueueLong="Wahl der kürzesten Schlange";
lang.GUI.formulaShortestQueueInfo="Die Wahl der kürzeren Warteschlange stellt zwar einen guten Schätzer dafür, in welcher Schlange man schneller zur Kasse gelangt, dar. Mit steigender Länge der beiden Schlangen wächst allerdings die Wahrscheinlichkeit, in der längeren Schlange schneller zum Ziel zu gelangen.";
lang.GUI.formulaShortestQueueA="Länge der längeren Warteschlange";
lang.GUI.formulaShortestQueueAWaitingTime="Wartezeit in der längeren Warteschlange";
lang.GUI.formulaShortestQueueB="Länge der kürzeren Warteschlange";
lang.GUI.formulaShortestQueueBWaitingTime="Wartezeit in der kürzeren Warteschlange";
lang.GUI.formulaShortestQueueAInfo1="Diese Warteschlange wird vom Kunden nicht gewählt, da vermutet wird, dass die Wartezeit hier länger ist als an der anderen Warteschlange.";
lang.GUI.formulaShortestQueueAInfo2="";
lang.GUI.formulaShortestQueueBInfo1="Die kürzere Warteschlange stellt die natürliche Wahl für neu eintreffende Kunden dar. Es wird angenommen, dass die Wartezeit an dieser kürzer ist als an der längeren Warteschlange.";
lang.GUI.formulaShortestQueueBInfo2="";
lang.GUI.formulaShortestQueueInfoAB="Wahrscheinlichkeit an der kürzeren Warteschlange länger warten zu müssen";
lang.GUI.formulaEconomyOfScale="Economy of Scale";
lang.GUI.formulaEconomyOfScaleLong="Economy of Scale (Positiver Skaleneffekt)";
lang.GUI.formulaEconomyOfScaleInfo="Die Economy of Scale beschreibt in Bezug auf stochastische Systeme den Effekt, dass die Wartezeiten bei insgesamt identischer Auslastung bei größeren Systemen kürzer ausfallen, als bei kleineren Systemen. Bei Warteschlangenmodellen mit mehr Bedienern können sich Schwankungen im Ankunftsstrom und bei den Bedienzeiten besser gegenseitig ausgleichen als bei kleineren Systemen.";
lang.GUI.formulaCallCenter="Callcenter-Planung";
lang.GUI.formulaCallCenterLong="Callcenter-Planung";
lang.GUI.formulaCallCenterInfo="In diesem Modell können die Auswirkungen des Hinzufügens oder Entfernens einzelner Bediener von der Bedienstation untersucht werden. Neben einem Diagramm, in dem die Kenngrößen in Abhängigkeit von der Anzahl an eingesetzten Agenten angezeigt werden, wird in Tabellenform ausgegeben, welche konkreten Auswirkungen einzelne Veränderungsschritte haben.";
lang.GUI.tabHome="Start";
lang.GUI.tabErlangB="Erlang-B-Formel";
lang.GUI.tabErlangBInfo="M/M/c/C";
lang.GUI.tabErlangC="Erlang-C-Formel";
lang.GUI.tabErlangCInfo="M/M/c";
lang.GUI.tabExtErlangC="Erweiterte Erlang-C-Formel";
lang.GUI.tabExtErlangCInfo="M/M/c/K+M";
lang.GUI.tabGeneralS="Allgemeine Bedienzeiten";
lang.GUI.tabPC="Pollaczek-Chintschin-Formel";
lang.GUI.tabPCInfo="M/G/1";
lang.GUI.tabKingman="Kingman-Näherungsformel";
lang.GUI.tabKingmanInfo="G/G/1";
lang.GUI.tabAC="Allen-Cunneen-Näherungsformel";
lang.GUI.tabACInfo="G/G/c";
lang.GUI.tabExtAC="Erweiterte Allen-Cunneen-Näherungsformel";
lang.GUI.tabExtACInfo="G<sup>b<sub>I</sub></sup>/G<sup>b<sub>S</sub></sup>/c"
lang.GUI.tabDesign="Systemdesign";
lang.GUI.tabCompare="Vergleich verschiedener Strategien";
lang.GUI.tabShortestQueue="Wahl der kürzesten Schlange";
lang.GUI.tabEconomyOfScale="Economy of Scale";
lang.GUI.tabCallCenter="Callcenter-Planung";
lang.GUI.tabSimulation='Simulation';
lang.GUI.tabSimulationInfo='Wenn die Möglichkeiten der (erweiterten) Erlang-C-Formel und der (erweiterten) Allen-Cunneen-Näherungsformel zur Modellierung eines Warteschlangensystems nicht mehr ausreichen, kann eines der hier angebotenen Opensource <b>Simulationswerkzeuge</b> eingesetzt werden.';
lang.GUI.tabHelp="Hilfe";
lang.GUI.tabHelpDoc="Warteschlangentheorie";
lang.GUI.tabHelpGlossary="Glossar";
lang.GUI.tabHelpTextbook="Lehrbuch<br>\"Simulation mit dem<br>Warteschlangensimulator\"";
lang.GUI.tabLanguageMode="Sprache";
lang.GUI.tabLanguageModeDe="Deutsch";
lang.GUI.tabLanguageModeEn="Englisch";
lang.GUI.tabColorMode="Farbmodus";
lang.GUI.tabColorModeLight="Hell";
lang.GUI.tabColorModeDark="Dunkel";
lang.GUI.tabColorModeSystemDefault="Systemvorgabe";
lang.GUI.diagramInfo="Werden nicht alle Graphen angezeigt, so kann dies daran liegen, dass diese deckungsgleich übereinander liegen.<br>Per Klick auf die Einträge in der <b>Legende</b> können die Graphen einzelner Datenreihen ein- und ausgeblendet werden.";
lang.GUI.copyTable="Tabelle kopieren";
lang.GUI.saveTable="Tabelle speichern";
lang.GUI.copyDiagram="Kopieren";
lang.GUI.saveDiagram="Speichern";
lang.GUI.copyDiagramTable="Diagrammdaten als Tabelle kopieren";
lang.GUI.saveDiagramTable="Diagrammdaten als Tabelle speichern";
lang.GUI.copyDiagramImage="Diagramm als Bild kopieren";
lang.GUI.copyDiagramImageError="Ihr Browser unterstützt das Kopieren von Bildern leider nicht.";
lang.GUI.saveDiagramImage="Diagramm als Bild speichern";
lang.GUI.results='Ergebnisse';
lang.GUI.nextSteps="Nächste Schritte";
lang.GUI.nextStepsErlangBTable="Mehrere Erlang-B Werte als Tabelle ausgeben";
lang.GUI.nextStepsErlangBDiagram="Mehrere Erlang-B Werte als Diagramm darstellen";
lang.GUI.nextStepsErlangCTable="Mehrere Erlang-C Werte als Tabelle ausgeben";
lang.GUI.nextStepsErlangCDiagram="Mehrere Erlang-C Werte als Diagramm darstellen";
lang.GUI.nextStepsExtErlangCTable="Mehrere erweiterte Erlang-C Werte als Tabelle ausgeben";
lang.GUI.nextStepsExtErlangCDiagram="Mehrere erweiterte Erlang-C Werte als Diagramm darstellen";
lang.GUI.nextStepsPCTable="Mehrere Pollaczek-Chintschin Werte als Tabelle ausgeben";
lang.GUI.nextStepsPCDiagram="Mehrere Pollaczek-Chintschin Werte als Diagramm darstellen";
lang.GUI.nextStepsKingmanTable="Mehrere Kingman Werte als Tabelle ausgeben";
lang.GUI.nextStepsKingmanDiagram="Mehrere Kingman Werte als Diagramm darstellen";
lang.GUI.nextStepsACTable="Mehrere Allen-Cunneen Werte als Tabelle ausgeben";
lang.GUI.nextStepsACDiagram="Mehrere Allen-Cunneen Werte als Diagramm darstellen";
lang.GUI.nextStepsExtACTable="Mehrere erweiterte Allen-Cunneen Werte als Tabelle ausgeben";
lang.GUI.nextStepsExtACDiagram="Mehrere erweiterte Allen-Cunneen Werte als Diagramm darstellen";
lang.GUI.tabDownloads="Downloads";
lang.GUI.tabDownloadAppInfo="Der Warteschlangenrechner kann als offline-ausführbare Anwendung heruntergeladen werden:";
lang.GUI.tabDownloadAppExe="Windows-Anwendung (exe)";
lang.GUI.tabDownloadAppZip="Linux- und MacOS-Anwendung (zip)";
lang.GUI.tabDownloadsInfo="Die in den Rechenroutinen auf dieser Seite hinterlegten Formeln stehen auch als Tabellenblätter und als Programmcode-Bibliotheken zum Download zur Verfügung:";
lang.GUI.tabDownloadsInfoDocs="Zu einigen Modellen stehen auch weitere Erklärungen als pdf-Dateien zur Verfügung:";
lang.GUI.tabDownloadsInfoDocsErlangC="Beweis der Erlang-C-Formel";
lang.GUI.tabDownloadsInfoDocsShorterQueue="Kürzere Warteschlange";
lang.GUI.tabDownloadsInfoDocsErlangCFile="BeweisDerErlangCFormel.pdf";
lang.GUI.tabDownloadsInfoDocsShorterQueueFile="KuerzereWarteschlange.pdf";
lang.GUI.tabDownloadsExcel="Excel Arbeitsmappe";
lang.GUI.tabDownloadsLibreOffice="OpenOffice/LibreOffice Arbeitsmappe";
lang.GUI.tabDownloadsJS="Javascript-Code";
lang.GUI.tabDownloadsPython="Python-Code";
lang.GUI.tabDownloadsPythonNB="Notebook zur Anwendung des Python-Codes";
lang.GUI.tabDownloadsR="R-Code";
lang.GUI.tabMathematicsInfo="Dokumente";
lang.GUI.tabMathematicsInfoPages="Allgemeine Informationen:";
lang.GUI.simulators="Simulatoren";
lang.GUI.homeURL="warteschlangensimulation.de";
lang.GUI.Imprint="Impressum";
lang.GUI.Privacy="Datenschutz";
lang.GUI.Permalink="Permalink zu diesen Einstellungen";
lang.GUI.ModelImage="Darstellung des Warteschlangenmodells";

lang.WaitingTimeDist={};
lang.WaitingTimeDist.button="Wartezeitverteilung anzeigen";
lang.WaitingTimeDist.heading="Wartezeitverteilung";
lang.WaitingTimeDist.closeWindow="Fenster schließen";
lang.WaitingTimeDist.closeWindowShort="Schließen";
lang.WaitingTimeDistN={};
lang.WaitingTimeDistN.button="Verteilung der Anzahl an Kunden im System anzeigen";
lang.WaitingTimeDistN.heading="Verteilung der Anzahl an Kunden im System";
lang.WaitingTimeDistNQ={};
lang.WaitingTimeDistNQ.button="Verteilung der Anzahl an Kunden in der Warteschlange anzeigen";
lang.WaitingTimeDistNQ.heading="Verteilung der Anzahl an Kunden in der Warteschlange";
lang.WaitingTimeDistCBusy={};
lang.WaitingTimeDistCBusy.button="Verteilung der Anzahl an belegten Bedienern anzeigen";
lang.WaitingTimeDistCBusy.heading="Verteilung der Anzahl an belegten Bedienern";
lang.WaitingTimeDistCBusy.yLabel="P(cBelegt=n)";

lang.model={};
lang.model.explanationsShow="Erklärungen einblenden";
lang.model.explanationsHide="Erklärungen ausblenden";
lang.model.formulaShow="Formeln einblenden";
lang.model.formulaHide="Formeln ausblenden";
lang.model.invalid="Die Eingabeparameter sind nicht gültig.";
lang.model.invalidNotNegativeInt="Es muss eine <b>nichtnegative Ganzzahl</b> angegeben werden.";
lang.model.invalidNotNegativeFloat="Es muss eine <b>nichtnegative Zahl</b> angegeben werden.";
lang.model.invalidPositiveInt="Es muss eine <b>positive Ganzzahl</b> angegeben werden.";
lang.model.invalidPositiveFloat="Es muss eine <b>positive Zahl</b> angegeben werden.";
lang.model.invalidPercent="Es muss eine <b>Wahrscheinlichkeit</b> angegeben werden (Wert zwischen 0 und 1).";
lang.model.noParameterChosen="Es wurde kein zu variierender Parameter gewählt.";
lang.model.inputInterArrivalTimeMean="Mittlere Zwischenankunftszeit";
lang.model.inputInterArrivalTimeMeanInfo1="Die mittlere Zwischenankunftszeit gibt die durchschnittliche Zeitspanne zwischen zwei unmittelbar aufeinander folgenden Kundenankünften an.";
lang.model.inputInterArrivalTimeMeanInfo2="In der Warteschlangentheorie wird statt der mittleren Zwischenankunftszeit E[I] auch häufig die <b>Ankunftsrate &lambda;</b> verwendet. Die Ankunftsrate ist der Kehrwert der mittleren Zwischenankunftszeit, d.h. es gilt &lambda;=1/E[I].";
lang.model.inputInterArrivalTimeCV="Variationskoeffizient der Zwischenankunftszeiten";
lang.model.inputInterArrivalTimeCVInfo1="Der Variationskoeffizient steuert die Streuung der Zwischenankunftszeiten an. Ein Variationskoeffizient von 0 bedeutet, dass die Kunden mit festen Abständen eintreffen. Ein Variationskoeffizient von 1 entspricht einer Streuung gemäß der Exponentialverteilung.";
lang.model.inputInterArrivalTimeCVInfo2="";
lang.model.inputInterArrivalBatchSize="Ankunfts-Batch-Größe";
lang.model.inputInterArrivalBatchSizeInfo1="Die Ankunfts-Batch-Größe gibt an, wie viele Kunden jeweils pro Ankunftsereignis gleichzeitig eintreffen. b(I)=1 bedeutet, dass die Kunden einzeln eintreffen.";
lang.model.inputInterArrivalBatchSizeInfo2="Eine Ankunfts-Batch-Größe von 2 und eine mittlere Zwischenankunftszeit (pro Ankunftsereignis) von 60 bedeutet, dass im Mittel alle 30 Zeiteinheiten ein Kunde eintrifft.";
lang.model.inputServiceTimeMean="Mittlere Bediendauer";
lang.model.inputServiceTimeMeanInfo1="";
lang.model.inputServiceTimeMeanInfo2="In der Warteschlangentheorie wird statt der mittleren Bediendauer E[S] auch häufig die <b>Bedienrate &mu;</b> verwendet. Die Bedienrate ist der Kehrwert der mittleren Bediendauer, d.h. es gilt &mu;=1/E[S].",
lang.model.inputArrivalRate="Ankunftsrate &lambda;";
lang.model.inputArrivalRateInfo1="Mittlere Anzahl an Kunden, die pro Zeiteinheit eintreffen (Ankunftsrate &lambda;).";
lang.model.inputArrivalRateInfo2="Die mittlere Zwischenankunftszeit wird intern als E[I]=1/&lambda; berechnet.";
lang.model.inputServiceRate="Bedienrate &mu;";
lang.model.inputServiceRateInfo1="Mittlere Anzahl an Kunden, die ein Bediener pro Zeiteinheit bedienen kann (Bedienrate &mu;).";
lang.model.inputServiceRateInfo2="Die mittlere Bediendauer wird intern als E[S]=1/&mu; berechnet.";
lang.model.inputServiceTimeCV="Variationskoeffizient der Bediendauern";
lang.model.inputServiceTimeCVInfo1="Der Variationskoeffizient steuert die Streuung der Bedienzeiten an. Ein Variationskoeffizient von 0 bedeutet, dass die Bediendauern alle dieselbe Länge aufweisen. Ein Variationskoeffizient von 1 entspricht einer Streuung gemäß der Exponentialverteilung.";
lang.model.inputServiceTimeCVInfo2="";
lang.model.inputServiceBatchSize="Bedien-Batch-Größe";
lang.model.inputServiceBatchSizeInfo1="Die Bedien-Batch-Größe gibt an, wie viele Kunden jeweils gleichzeitig durch einen Bediener bedient werden. b(S)=1 bedeutet, dass die Kunden einzeln bedient werden.";
lang.model.inputServiceBatchSizeInfo2="Eine Bedien-Batch-Größe von 2 und eine mittlere Bediendauer von 60 bedeutet, dass umgerechnet im Mittel 30 Zeiteinheiten zur Bedienung eines Kunden benötigt werden.";
lang.model.inputNumberOfOperators="Anzahl an Bedienern";
lang.model.inputNumberOfOperatorsInfo1="Die angegebene Anzahl an Bedienern arbeitet parallel an der Bedienstation.";
lang.model.inputNumberOfOperatorsInfo2="";
lang.model.inputServiceLevel="Service-Level";
lang.model.inputServiceLevelSeconds="Service-Level Sekundenwert";
lang.model.inputServiceLevelInfo1="Dieser Wert ist optional. Wird hier ein Wert &ge;0 angegeben, so wird zusätzlich zu den üblichen Kenngrößen berechnet, wie groß der Anteil der Kunden ist, der höchsten so lange wie hier angegeben warten musste (<b>P(W&le;t)</b>).";
lang.model.inputServiceLevelInfo2="";
lang.model.inputServiceLevelInfo3t="Dieser Wert gibt an, <strong>wie viele Sekunden</strong> ein bestimmter Anteil an Kunden maximal warten soll.";
lang.model.inputServiceLevelInfo3P="Dieser Wert gibt an, hoch der <strong>Anteil der Kunden</strong> der höchstens <strong>t</strong> Sekunden warten soll, maximal sein darf (<b>P(W&le;t)</b>).";
lang.model.inputSystemSize="Systemgröße";
lang.model.inputSystemSizeInfo1="Kunden, die eintreffen während alle Warteplätze belegt sind, werden abgewiesen.";
lang.model.inputSystemSizeInfo2="K ist die Summe aus Warte- und Bedienplätzen, d.h. K muss mindestens so groß wie c sein.";
lang.model.inputWaitingTimeToleranceMean="Mittlere Wartezeittoleranz";
lang.model.inputWaitingTimeToleranceMeanInfo1="";
lang.model.inputWaitingTimeToleranceMeanInfo2="In der Warteschlangentheorie wird statt der mittleren Wartezeittoleranz  E[WT] auch häufig die <b>Abbruchrate &nu;</b> verwendet. Die Abbruchrate ist der Kehrwert der mittleren Wartezeittoleranz, d.h. es gilt &nu;=1/E[WT].";
lang.model.inputAvailability="Verfügbarkeit";
lang.model.inputAvailabilityInfo1="Eine Verfügbarkeit von 1 bedeutet, dass die Bediener immer für die Bedienung von Kunden bereit stehen, eine Verfügbarkeit von 0,5, dass ein Bediener nur mit einer Wahrscheinlichkeit von 50% für eine Bedienung bereit ist usw.";
lang.model.inputAvailabilityInfo2="";
lang.model.inputDownTimeMean="Mittlere Ausfallzeit";
lang.model.inputDownTimeMeanInfo1="Wenn ein Bediener nicht immer verfügbar ist (d.h. <b>P(Up)&lt;1</b> ist), gibt E[Dt] die mittlere Ausfallzeit an.";
lang.model.inputDownTimeMeanInfo2="";
lang.model.inputDownTimeCV="Variationskoeffizient der Ausfallzeiten";
lang.model.inputDownTimeCVInfo1="Wenn ein Bediener nicht immer verfügbar ist (d.h. <b>P(Up)&lt;1</b> ist), gibt CV[Dt] den Variationskoeffizienten der Ausfallzeiten an.";
lang.model.inputDownTimeCVInfo2="";
lang.model.inputUtilization="Auslastung";
lang.model.inputUtilizationInfo1="Die Auslastung der Bediener kann zwischen &ge;0% und &lt;100% gewählt werden.";
lang.model.inputUtilizationInfo2="Normalerweise kann die Auslastung der Bediener nicht direkt vorgegeben werden. In diesem Modell wird werden die Zwischenankunftszeiten so gewählt, dass sich die eingestellte Auslastung ergibt: <b>E[I]=E[S]/c/rho</b>.";
lang.model.inputUtilizationInfo2c="Normalerweise kann die Auslastung der Bediener nicht direkt vorgegeben werden. In diesem Modell wird die Anzahl an Bedienern so gewählt, dass sich die eingestellte Auslastung ergibt.";
lang.model.inputPReject="Abweisungswahrscheinlichkeit";
lang.model.inputPRejectInfo1="Die Abweisungswahrscheinlichkeit kann zwischen &ge;0% und &lt;100% gewählt werden.";
lang.model.inputPRejectInfo2="Normalerweise kann die Abweisungswahrscheinlichkeit nicht direkt vorgegeben werden. In diesem Modell wird die Anzahl an Bedienern so gewählt, dass die eingestellte Abweisungswahrscheinlichkeit nicht überschritten wird.";
lang.model.impossibleServiceLevel="Das eingestellte Service-Level kann in einem stochastischen System nicht erreicht werden. Gefordert wird, dass nie irgendein Kunde jemals warten muss. Dies kann nicht garantiert werden.";

lang.statistics={};
lang.statistics.unitTime='Zeit';
lang.statistics.unitNumber='Anzahl';
lang.statistics.unitFraction='Anteil';
lang.statistics.conversion="Umrechnung";
lang.statistics.characteristicsModeInput="Eingang";
lang.statistics.characteristicsModeNet="netto";
lang.statistics.headingInputParameters="Eingestellte Parameter";
lang.statistics.headingDirectCalculableParameters="Direkt berechenbare Kenngrößen";
lang.statistics.headingErlangBResults="Erlang-B-Ergebnisse";
lang.statistics.headingErlangCResults="Erlang-C-Ergebnisse";
lang.statistics.headingPCResults="Pollaczek-Chintschin-Ergebnisse";
lang.statistics.headingKingmanResults="Kingman-Ergebnisse";
lang.statistics.headingACResults="Allen-Cunneen-Ergebnisse";
lang.statistics.headingACCorrectionFactors="Korrekturfaktoren";
lang.statistics.headingACCorrectionFactorsInfo1="Um die Abweichungen zwischen Näherungsformel und Realität zu verringern, existieren mehrere Korrekturfaktoransätze.";
lang.statistics.headingACCorrectionFactorsInfo2="Die Korrekturterme wirken bei Variationskoeffizienten ungleich 1 (Krämer, Langenbach-Belz, 1976) und bei Batch-Größen größer als 1 (Hanschke, 2006).";
lang.statistics.headingCompareResults="Vergleich der Modelle";
lang.statistics.headingCompareResultsRank="Platz";
lang.statistics.CorrectionFactorKLB="Krämer Langenbach-Belz Korrekturfaktor";
lang.statistics.CorrectionFactorH="Hanschke Korrekturterm";
lang.statistics.rhoError="Nur für &rho;&le;1 kann sich ein stationärer Zustand einstellen. Daher können für das aktuelle Modell keine Kenngrößen berechnet werden.";
lang.statistics.arrivalAnsServiceRate="Ankunfts- und Bedienrate";
lang.statistics.arrivalRate="Ankunftsrate";
lang.statistics.arrivalRateInfo="mittlere Zwischenankunftszeit";
lang.statistics.arrivalRateNet="Netto Ankunftsrate";
lang.statistics.serviceRate="Bedienrate";
lang.statistics.serviceRateInfo="mittlere Bediendauer";
lang.statistics.cancelationRate="Abbruchrate";
lang.statistics.cancelationRateInfo="mittlere Wartezeittoleranz";
lang.statistics.NumberOfOperators="Anzahl an Bedienern";
lang.statistics.SystemSize="Systemgröße";
lang.statistics.SystemSizeInfo="Summe aus Warte- und Bedienraum";
lang.statistics.SystemSizeError="Die Systemgröße (K) ist kleiner als die Anzahl an Bedienplätzen (c) gewählt. Da die Systemgröße die Summe aus Warte- und Bedienplätzen ist, stellt dies kein gültiges Modell dar.";
lang.statistics.Workload="Arbeitslast";
lang.statistics.WorkloadErlang="Erlang";
lang.statistics.Utilization="Auslastung";
lang.statistics.UtilizationNet="Netto Auslastung";
lang.statistics.UtilizationInputInfo="Es handelt sich hierbei um theoretische Werte bezogen auf die Ankunftsrate. Aufgrund von Warteabbrechern kann die reale Ankunftsrate bei den Bedienern niedriger ausfallen.";
lang.statistics.UtilizationErlangC="Zum Vergleich ohne Abweisungen";
lang.statistics.WaitingTimeDistribution="Wartezeitverteilung";
lang.statistics.WaitingTimeDistributionInfo="wobei <i>Q</i> die regularisierte unvollständige Gamma-Funktion sei";
lang.statistics.P1="Faktor für Wartezeitverteilung";
lang.statistics.averageWaitingTime="Mittlere Wartezeit";
lang.statistics.variationWaitingTime="Variation der Wartezeiten";
lang.statistics.averageResidenceTime="Mittlere Verweilzeit";
lang.statistics.variationResidenceTime="Variation der Verweilzeiten";
lang.statistics.flowFactor="Flussgrad";
lang.statistics.averageNQ="Mittlere Anzahl an Kunden in der Warteschlange";
lang.statistics.variationNQ="Variation der Anzahl an Kunden in der Warteschlange";
lang.statistics.averageNS="Mittlere Anzahl an Kunden in Bedienung";
lang.statistics.averageN="Mittlere Anzahl an Kunden im System";
lang.statistics.variationN="Variation der Anzahl an Kunden im System";
lang.statistics.serviceLevel="Service-Level";
lang.statistics.serviceLevelInfo1="der Kunden müssen";
lang.statistics.serviceLevelInfo2="Zeiteinheiten oder weniger warten";
lang.statistics.emptySystemProbability="Wahrscheinlichkeit, dass das System leer ist";
lang.statistics.waitingProbability="Wartewahrscheinlichkeit";
lang.statistics.waitingProbabilityInfo="der Kunden müssen warten bevor sie bedient werden";
lang.statistics.blockingProbability="Blockierwahrscheinlichkeit";
lang.statistics.waitingCancelationProbability="Warteabbruchwahrscheinlichkeit";
lang.statistics.ErlangCCompare1="Zum Vergleich ohne Warteabbrecher und ohne Warteraumrestriktion";
lang.statistics.ErlangCCompare2="Zum Vergleich Erlang-C";
lang.statistics.SuccessAndCanceled="erfolgreiche Kunden + Abbrecher";
lang.statistics.BatchArrivalInfo1="bezogene auf einzelne Kunden";
lang.statistics.BatchArrivalInfo2="Eintreffende Kunden pro Ankunftsereignis";
lang.statistics.BatchServiceInfo1="umgerechnet auf einen Kunden";
lang.statistics.BatchServiceInfo2="Jeweils von einem Bediener gleichzeitig bediente Kunden";
lang.statistics.AvailabilityProbability="Wahrscheinlichkeit für die Verfügbarkeit eines Bedieners";
lang.statistics.DownTimeMean="Mittlere Ausfallzeit";
lang.statistics.DownTimeCV="Variationskoeffizient der Ausfallzeiten";
lang.statistics.rejectionProbability="Abweisungswahrscheinlichkeit";
lang.statistics.auxiliaryFormula="Hilfsgröße";
lang.statistics.auxiliaryFormulas="Hilfsgrößen";
lang.statistics.for="für";
lang.statistics.SpecialCase="Spezialfall";
lang.statistics.valueSet="eingestellt";
lang.statistics.valueCalculated="berechnet";

lang.statistics.compere={};
lang.statistics.compere.common="Gemeinsame Warteschlange";
lang.statistics.compere.separate="Getrennte Warteschlangen";
lang.statistics.compere.batch="Batch-Bedienung";
lang.statistics.compere.fast="Schnellerer Bediener";
lang.statistics.compere.input="Eingabeparameter";
lang.statistics.compere.inputSingle="Eingabeparameter pro Teilsystem";
lang.statistics.compere.output="Ausgabegrößen";

lang.text={};
lang.text.start=`
<p>
Mit Hilfe von warteschlangentheoretischen Formeln lassen sich Kenngrößen wie die mittlere Wartezeit,
die mittlere Warteschlangenlänge, die mittlere Durchlaufzeit usw. einfacher Modelle berechnen.
Der Vorteil der Formeln liegt darin, dass sich die Ergebnisse (ohne eine zeitaufwendige Simulation)
direkt berechnen lassen. Dafür sind die Berechnungsmöglichkeiten jedoch auf verhältnismäßig
einfache Modelle beschränkt bzw. es müssen bewusst bestimmte Modelleigenschaften vernachlässigt
werden (und damit Modellierungsfehler in Kauf genommen werden), um die Formeln anwenden zu können.
</p>

<p>
Die beiden bekanntesten Formeln zur Berechnung der Kenngrößen einfacher Warteschlangenmodelle sind
die <b>Erlang-C-Formel</b> und die <b>Allen-Cunneen-Näherungsformel</b>. Die Erlang-C-Formel geht
von <b>exponentiell</b> verteilten Zwischenankunftszeiten und Bedienzeiten aus. Ist diese Annahme
nicht erfüllt (was inbesondere in Bezug auf die Bedienzeiten sehr häufig der Fall ist), entstehen
Abweichungen zwischen Formelergebnissen und realem Modell. Die Kingman- und die Allen-Cunneen-Näherungsformeln kann
prinzipiell <b>beliebige Wahrscheinlichkeitsverteilungen</b> für Zwischenankunftszeiten und Bedienzeiten
berücksichtigen; die Zeitdauern werden hier durch Mittelwerte und Variationskoeffizieten charakterisiert.
Dafür handelt es sich bei der Allen-Cunneen-Formel jedoch generell nur noch um eine Näherungsformel, d.h. es ist
grundsätzlich mit (leichten) Abweichungen zwischen Formelergebnissen und den realen Kenngrößen zu rechnen.
Für beide Modelle existieren Erweiterungen: Das Erlang-C-Modell kann noch um ungeduldige Kunden und eine
Begrenzung der Warteraumgröße erweitert werden; das Allen-Cunneen-Modell kann um Batch-Ankünfte
und -Bedienungen sowie um Ausfallzeiten der Bediener ergänzt werden.
</p>

<p>
Weitere Erklärungen zu den Grundbegriffen der Warteschlangentheorie sowie zu den betrachteten analystischen Modellen können auf der Seite
<button class="btn btn-link" onclick="showTab('QueueingTheory');">Warteschlangentheorie</button>
nachgelesen werden.
</p>

<p>
Sollen komplexere Modelle und insbesondere Warteschlangennetze, d.h. Modelle mit mehreren, in Reihe und/oder parallel
verschalteten Bedienstationen oder z.B. verschiedenen Kundentypen mit verschiedenen Eigenschaften usw. betrachtet werden,
so ist dies per <button class="btn btn-link" onclick="showTab('Simulation');">Simulation</button>
möglich.
</p>
`;

lang.text.ErlangBValues=`
<p>
Die Erlang-B-Formel wurde Anfang des 20. Jahrhunderts von dem dänischen Mathematiker <a href="http://de.wikipedia.org/wiki/Agner_Krarup_Erlang" target="_blank">Agner Krarup Erlang</a> aufgestellt,
um die Leistungsbemessung der damals noch manuell erfolgenden Telefonvermittlung zu optimieren.
</p>
<p>
In dem Erlang-Modell wird angenommen, dass die Zwischenankunftszeiten der Kunden, die Bedienzeiten und auch die Wartezeittoleranzen der Kunden exponential verteilt sind.
Außerdem wird angenommen, dass sich das System im stationären Zustand befindet.
Das Modell besitzt <b>keinen Warteraum</b>. Kunden, die eintreffen während alle Bediener belegt sind, <b>werden abgewiesen</b>.
</p>
<p>
Zur Berechnung der Kenngrößen des Warteschlangensystems müssen lediglich die Ankunftsrate, die Bedienrate und die Anzahl an parallelen Bedienern angegeben werden.
Die Ausgabe wird bei Veränderung der Parameter jeweils automatisch aktualisiert.
</p>
`;

lang.text.ErlangBValues2=`
<p>
Die Erlang-B-Formel wurde Anfang des 20. Jahrhunderts von dem dänischen Mathematiker <a href="http://de.wikipedia.org/wiki/Agner_Krarup_Erlang" target="_blank">Agner Krarup Erlang</a> aufgestellt,
um die Leistungsbemessung der damals noch manuell erfolgenden Telefonvermittlung zu optimieren.
</p>
<p>
In dem Erlang-Modell wird angenommen, dass die Zwischenankunftszeiten der Kunden, die Bedienzeiten und auch die Wartezeittoleranzen der Kunden exponential verteilt sind.
Außerdem wird angenommen, dass sich das System im stationären Zustand befindet.
Das Modell besitzt <b>keinen Warteraum</b>. Kunden, die eintreffen während alle Bediener belegt sind, <b>werden abgewiesen</b>.
</p>
<p>
Basierend auf einer Ankunftsrate und einer Bedienrate kann auf dieser Seite berechnet werden, wie viele Bediener mindestens benötigt werden, damit eine vorgegebene Abbruchwahrscheinlichkeit nicht überschritten wird.
Die Ausgabe wird bei Veränderung der Parameter jeweils automatisch aktualisiert.
</p>
`;

lang.text.ErlangBValuesLimitations=`
<p class="card-text">
Folgende häufig wichtige Eigenschaften können durch die Erlang-B-Formel nicht abgebildet werden:
<ul>
    <li>Andere Zwischenankunfts- und Bedienzeitverteilungen statt der Exponentialverteilung (&rarr; Allen-Cunneen-Näherungsformel)</li>
    <li>Wiederholer nach einer Abweisung (&rarr; Simulation)</li>
    <li>Weiterleitungen nach einer Bedienung (&rarr; Simulation)</li>
    <li>Verschiedene Kunden- und/oder Bedienertypen (&rarr; Simulation)</li>
    <li>Warteschlangennetzwerke (&rarr; Simulation)</li>
</ul>
</p>
`;

lang.text.ErlangBTable=`
<p>
Wählen Sie für einen Parameter den Modus "<b>Variabel</b>" aus. Dieser wird dann in einem vorgegebenen Bereich variiert.
Die Kenngrößen des M/M/c/c-Modells für die jeweiligen Parameter werden als Tabelle ausgegeben. Eine Erklärungen der Bedeutung der Eingabeparameter
finden Sie auf der Seite <button class="btn btn-link" onclick="showTab('ErlangBValues');">Erlang-B-Formel Einzelwerte</button>.
</p>
`;

lang.text.ErlangBDiagram=`
<p>
Wählen Sie für einen Parameter den Modus "<b>Variabel</b>" aus. Dieser wird dann in einem vorgegebenen Bereich variiert.
Die Kenngrößen des M/M/c/c-Modells für die jeweiligen Parameter werden als Diagramm dargestellt. Eine Erklärungen der Bedeutung der Eingabeparameter
finden Sie auf der Seite <button class="btn btn-link" onclick="showTab('ErlangBValues');">Erlang-B-Formel Einzelwerte</button>.
</p>
`;

lang.text.ErlangCValues=`
<p>
Die Erlang-C-Formel wurde Anfang des 20. Jahrhunderts von dem dänischen Mathematiker <a href="http://de.wikipedia.org/wiki/Agner_Krarup_Erlang" target="_blank">Agner Krarup Erlang</a> aufgestellt,
um die Leistungsbemessung der damals noch manuell erfolgenden Telefonvermittlung zu optimieren.
</p>
<p>
In dem Erlang-Modell wird angenommen, dass die Zwischenankunftszeiten der Kunden, die Bedienzeiten und auch die Wartezeittoleranzen der Kunden exponential verteilt sind.
Außerdem wird angenommen, dass sich das System im stationären Zustand befindet.
</p>
<p>
Zur Berechnung der Kenngrößen des Warteschlangensystems müssen lediglich die Ankunftsrate, die Bedienrate und die Anzahl an parallelen Bedienern angegeben werden.
Die Ausgabe wird bei Veränderung der Parameter jeweils automatisch aktualisiert.
</p>
<p>
(Der <a href="./info/BeweisDerErlangCFormel.pdf" target="_blank">Beweis der Erlang-C-Formel (pdf)</a> steht auch als eigenständiges Dokument zur Verfügung.)
`;

lang.text.ErlangCValues2=`
<p>
Die Erlang-C-Formel wurde Anfang des 20. Jahrhunderts von dem dänischen Mathematiker <a href="http://de.wikipedia.org/wiki/Agner_Krarup_Erlang" target="_blank">Agner Krarup Erlang</a> aufgestellt,
um die Leistungsbemessung der damals noch manuell erfolgenden Telefonvermittlung zu optimieren.
</p>
<p>
In dem Erlang-Modell wird angenommen, dass die Zwischenankunftszeiten der Kunden, die Bedienzeiten und auch die Wartezeittoleranzen der Kunden exponential verteilt sind.
Außerdem wird angenommen, dass sich das System im stationären Zustand befindet.
</p>
<p>
<p>
Basierend auf einer Ankunftsrate und einer Bedienrate kann auf dieser Seite berechnet werden, wie viele Bediener mindestens benötigt werden, damit ein vorgegebenes Service-Level erreicht wird.
Die Ausgabe wird bei Veränderung der Parameter jeweils automatisch aktualisiert.
</p>`;

lang.text.ErlangCValuesLimitations=`
<p class="card-text">
Folgende häufig wichtige Eigenschaften können durch die Erlang-C-Formel nicht abgebildet werden:
<ul>
    <li>Andere Zwischenankunfts- und Bedienzeitverteilungen statt der Exponentialverteilung (&rarr; Allen-Cunneen-Näherungsformel)</li>
    <li>Ungeduld der Kunden (&rarr; erweiterte Erlang-C-Formel)</li>
    <li>Wiederholer nach einem Warteabbruch (&rarr; Simulation)</li>
    <li>Weiterleitungen nach einer Bedienung (&rarr; Simulation)</li>
    <li>Verschiedene Kunden- und/oder Bedienertypen (&rarr; Simulation)</li>
    <li>Warteschlangennetzwerke (&rarr; Simulation)</li>
</ul>
</p>
`;

lang.text.ErlangCTable=`
<p>
Wählen Sie für einen Parameter den Modus "<b>Variabel</b>" aus. Dieser wird dann in einem vorgegebenen Bereich variiert.
Die Kenngrößen des M/M/c-Modells für die jeweiligen Parameter werden als Tabelle ausgegeben. Eine Erklärungen der Bedeutung der Eingabeparameter
finden Sie auf der Seite <button class="btn btn-link" onclick="showTab('ErlangCValues');">Erlang-C-Formel Einzelwerte</button>.
</p>
`;

lang.text.ErlangCDiagram=`
<p>
Wählen Sie für einen Parameter den Modus "<b>Variabel</b>" aus. Dieser wird dann in einem vorgegebenen Bereich variiert.
Die Kenngrößen des M/M/c-Modells für die jeweiligen Parameter werden als Diagramm dargestellt. Eine Erklärungen der Bedeutung der Eingabeparameter
finden Sie auf der Seite <button class="btn btn-link" onclick="showTab('ErlangCValues');">Erlang-C-Formel Einzelwerte</button>.
</p>
`;

lang.text.ExtErlangCValues=`
<p>
Die erweiterte Erlang-C-Formel ergänzt das für die <button class="btn btn-link" onclick="showTab('ErlangCValues');">Erlang-C-Formel</button>
betrachtete Modell um eine begrenzte <b>Wartezeittoleranz</b> der Kunden sowie um eine Begrenzung der <b>Größe des Warteraums</b>. Treffen Kunden ein, während
alle Warte- und Bedienplätze belegt sind, so werden diese abgewiesen.
</p>

<p>
Die generelle Einschränkung der Erlang-Modelle, dass alls Zufallsgrößen gemäß der Exponentialverteilung verteilt sein müssen, beleibt weiter bestehen. Sollen beliebige
Wahrscheinlichkeitsverteilungen (die nur noch über ihre Kenngrößen charakterisiert werden), so muss auf die
<button class="btn btn-link" onclick="showTab('ACValues');">Allen-Cunneen-Näherungsformel</button> zurückgegriffen werden.
</p>
`;

lang.text.ExtErlangCValuesLimitations=`
<p class="card-text">
Folgende häufig wichtige Eigenschaften können auch durch die erweiterte Erlang-C-Formel nicht abgebildet werden:
<ul>
    <li>Andere Zwischenankunfts- und Bedienzeitverteilungen statt der Exponentialverteilung (&rarr; Allen-Cunneen-Näherungsformel)</li>
    <li>Wiederholer nach einem Warteabbruch (&rarr; Simulation)</li>
    <li>Weiterleitungen nach einer Bedienung (&rarr; Simulation)</li>
    <li>Verschiedene Kunden- und/oder Bedienertypen (&rarr; Simulation)</li>
    <li>Warteschlangennetzwerke (&rarr; Simulation)</li>
</ul>
</p>
`;

lang.text.ExtErlangCTable=`
<p>
Wählen Sie für einen Parameter den Modus "<b>Variabel</b>" aus. Dieser wird dann in einem vorgegebenen Bereich variiert.
Die Kenngrößen des M/M/c/K+M-Modells für die jeweiligen Parameter werden als Tabelle ausgegeben. Eine Erklärungen der Bedeutung der Eingabeparameter
finden Sie auf der Seite <button class="btn btn-link" onclick="showTab('ExtErlangCValues');">erweiterte Erlang-C-Formel Einzelwerte</button>.
</p>
`;

lang.text.ExtErlangCDiagram=`
<p>
Wählen Sie für einen Parameter den Modus "<b>Variabel</b>" aus. Dieser wird dann in einem vorgegebenen Bereich variiert.
Die Kenngrößen des M/M/c/K+M-Modells für die jeweiligen Parameter werden als Diagramm dargestellt. Eine Erklärungen der Bedeutung der Eingabeparameter
finden Sie auf der Seite <button class="btn btn-link" onclick="showTab('ExtErlangCValues');">erweiterte Erlang-C-Formel Einzelwerte</button>.
</p>
`;

lang.text.PCValues=`
<p>
Bei der Verwendung der <button class="btn btn-link" onclick="showTab('ErlangCValues');">Erlang-C-Formel</button> ist die Exponentialverteilung für die Zwischenankunfts- und Bedienzeiten automatisch festgelegt.
Bei der Exponentialverteilung kann lediglich der Erwartungswert eingestellt werden. Der Variationskoeffizient beträgt stets 1. Bei der Pollaczek-Chintschin-Formel ist für die Bediendauern keine konkrete Verteilung
vorgegeben. Es müssen jediglich der <b>Erwartungswert</b> und der <b>Variationskoeffizient</b> eingestellt werden, d.h. die
Pollaczek-Chintschin-Formel bietet hier mehr Freiheiten. Der Nachteil besteht jedoch darin, die Formel nur für <b>c=1</b> Bediener gilt. Sollen allgemeine Bediendauern
und Bedieneranzahlen &gt;1 betrachtet werden, so muss stattdessen zur <button class="btn btn-link" onclick="showTab('ACValues');">Allen-Cunneen-Näherungsformel</button>
übergegangen werden, die jedoch keine exakten Ergebnisse, sondern nur Näherungswerte liefert.
</p>
`;

lang.text.PCValuesLimitations=`
<p class="card-text">
Folgende häufig wichtige Eigenschaften können durch die Pollaczek-Chintschin-Formel nicht abgebildet werden:
<ul>
    <li>Andere Zwischenankunftszeitverteilungen statt der Exponentialverteilung (&rarr; Allen-Cunneen-Näherungsformel)</li>
    <li>Bedieneranzahlen größer als 1 (&rarr; Allen-Cunneen-Näherungsformel)</li>
    <li>Wiederholer nach einem Warteabbruch (&rarr; Simulation)</li>
    <li>Weiterleitungen nach einer Bedienung (&rarr; Simulation)</li>
    <li>Verschiedene Kunden- und/oder Bedienertypen (&rarr; Simulation)</li>
    <li>Warteschlangennetzwerke (&rarr; Simulation)</li>
</ul>
</p>
`;

lang.text.PCTable=`
<p>
Wählen Sie für einen Parameter den Modus "<b>Variabel</b>" aus. Dieser wird dann in einem vorgegebenen Bereich variiert.
Die Kenngrößen des M/G/1-Modells für die jeweiligen Parameter werden als Tabelle ausgegeben. Eine Erklärungen der Bedeutung der Eingabeparameter
finden Sie auf der Seite <button class="btn btn-link" onclick="showTab('PCValues');">Pollaczek-Chintschin-Formel Einzelwerte</button>.
</p>
`;

lang.text.PCDiagram=`
<p>
Wählen Sie für einen Parameter den Modus "<b>Variabel</b>" aus. Dieser wird dann in einem vorgegebenen Bereich variiert.
Die Kenngrößen des M/G/1-Modells für die jeweiligen Parameter werden als Diagramm dargestellt. Eine Erklärungen der Bedeutung der Eingabeparameter
finden Sie auf der Seite <button class="btn btn-link" onclick="showTab('PCValues');">Pollaczek-Chintschin-Formel Einzelwerte</button>.
</p>
`;

lang.text.KingmanValues=`
<p>
Bei der Verwendung der <button class="btn btn-link" onclick="showTab('ErlangCValues');">Erlang-C-Formel</button> ist die Exponentialverteilung für die Zwischenankunfts- und Bedienzeiten automatisch festgelegt. Bei der Exponentialverteilung kann
lediglich der Erwartungswert eingestellt werden. Der Variationskoeffizient beträgt stets 1. Bei der Kingman-Näherungsformel ist keine konkrete Verteilung mehr für
die Zwischenankunfts- und Bedienzeiten vorgegeben. Es müssen jediglich der <b>Erwartungswert</b> und der <b>Variationskoeffizient</b> eingestellt werden, d.h. die
Kingman-Näherungsformel bietet hier mehr Freiheiten. Der Nachteil besteht jedoch darin, dass die Ergebnisse nur noch Näherungen sind und keine exakte Übereinstimmung
mit den realen Werten in dem Modell erwartet werden kann. Außerdem können nur die Kenngrößen bestimmt werden. Eine Verteilungsfunktion der Wartezeiten (P(W&le;t)) lässt
sich nicht bestimmen.
</p>
`;

lang.text.KingmanValuesLimitations=`
<p class="card-text">
Folgende häufig wichtige Eigenschaften können auch durch die Allen-Cunneen-Näherungsformel nicht abgebildet werden:
<ul>
    <li>Bedieneranzahlen größer als 1 (&rarr; Allen-Cunneen-Näherungsformel)</li>
    <li>Ungeduld der Kunden (&rarr; erweiterte Erlang-C-Formel)</li>
    <li>Wiederholer nach einem Warteabbruch (&rarr; Simulation)</li>
    <li>Weiterleitungen nach einer Bedienung (&rarr; Simulation)</li>
    <li>Verschiedene Kunden- und/oder Bedienertypen (&rarr; Simulation)</li>
    <li>Warteschlangennetzwerke (&rarr; Simulation)</li>
</ul>
</p>
`;

lang.text.KingmanTable=`
<p>
Wählen Sie für einen Parameter den Modus "<b>Variabel</b>" aus. Dieser wird dann in einem vorgegebenen Bereich variiert.
Die Kenngrößen des G/G/1-Modells für die jeweiligen Parameter werden als Tabelle ausgegeben. Eine Erklärungen der Bedeutung der Eingabeparameter
finden Sie auf der Seite <button class="btn btn-link" onclick="showTab('KingmanValues');">Kingman-Näherungsformel Einzelwerte</button>.
</p>
`;

lang.text.KingmanDiagram=`
<p>
Wählen Sie für einen Parameter den Modus "<b>Variabel</b>" aus. Dieser wird dann in einem vorgegebenen Bereich variiert.
Die Kenngrößen des G/G/1-Modells für die jeweiligen Parameter werden als Diagramm dargestellt. Eine Erklärungen der Bedeutung der Eingabeparameter
finden Sie auf der Seite <button class="btn btn-link" onclick="showTab('KingmanValues');">Kingman-Näherungsformel Einzelwerte</button>.
</p>
`;

lang.text.ACValues=`
<p>
Bei der Verwendung der <button class="btn btn-link" onclick="showTab('ErlangCValues');">Erlang-C-Formel</button> ist die Exponentialverteilung für die Zwischenankunfts- und Bedienzeiten automatisch festgelegt. Bei der Exponentialverteilung kann
lediglich der Erwartungswert eingestellt werden. Der Variationskoeffizient beträgt stets 1. Bei der Allen-Cunneen-Näherungsformel ist keine konkrete Verteilung mehr für
die Zwischenankunfts- und Bedienzeiten vorgegeben. Es müssen jediglich der <b>Erwartungswert</b> und der <b>Variationskoeffizient</b> eingestellt werden, d.h. die
Allen-Cunneen-Näherungsformel bietet hier mehr Freiheiten. Der Nachteil besteht jedoch darin, dass die Ergebnisse nur noch Näherungen sind und keine exakte Übereinstimmung
mit den realen Werten in dem Modell erwartet werden kann. Außerdem können nur die Kenngrößen bestimmt werden. Eine Verteilungsfunktion der Wartezeiten (P(W&le;t)) lässt
sich nicht bestimmen.
</p>
`;

lang.text.ACValuesLimitations=`
<p class="card-text">
Folgende häufig wichtige Eigenschaften können auch durch die Allen-Cunneen-Näherungsformel nicht abgebildet werden:
<ul>
    <li>Ungeduld der Kunden (&rarr; erweiterte Erlang-C-Formel)</li>
    <li>Wiederholer nach einem Warteabbruch (&rarr; Simulation)</li>
    <li>Weiterleitungen nach einer Bedienung (&rarr; Simulation)</li>
    <li>Verschiedene Kunden- und/oder Bedienertypen (&rarr; Simulation)</li>
    <li>Warteschlangennetzwerke (&rarr; Simulation)</li>
</ul>
</p>
`;

lang.text.ACTable=`
<p>
Wählen Sie für einen Parameter den Modus "<b>Variabel</b>" aus. Dieser wird dann in einem vorgegebenen Bereich variiert.
Die Kenngrößen des G/G/c-Modells für die jeweiligen Parameter werden als Tabelle ausgegeben. Eine Erklärungen der Bedeutung der Eingabeparameter
finden Sie auf der Seite <button class="btn btn-link" onclick="showTab('ACValues');">Allen-Cunneen-Formel Einzelwerte</button>.
</p>
`;

lang.text.ACDiagram=`
<p>
Wählen Sie für einen Parameter den Modus "<b>Variabel</b>" aus. Dieser wird dann in einem vorgegebenen Bereich variiert.
Die Kenngrößen des G/G/c-Modells für die jeweiligen Parameter werden als Diagramm dargestellt. Eine Erklärungen der Bedeutung der Eingabeparameter
finden Sie auf der Seite <button class="btn btn-link" onclick="showTab('ACValues');">Allen-Cunneen-Formel Einzelwerte</button>.
</p>
`;

lang.text.ExtACValues=`
<p>
Die erweiterte Allen-Cunneen-Näherungsformel ergänzt die Modellierungsmöglichkeiten der
<button class="btn btn-link" onclick="showTab('ACValues');">Allen-Cunneen-Näherungsformel</button>
um <b>Ankunfts- und Bedien-Batches</b> sowie um eine <b>begrenzte Verfügbarkeit</b> der Bediener.
</p>
<p>
<b>Ankunfts-Batche</b> bedeuten, dass pro Ankunftsereignis nicht jeweils ein Kunde, sondern stets eine bestimmte Anzahl größer als 1 an Kunden
eintrifft. Die Zwischenankunftszeiten beschreiben weiterhin die Abstände zwischen den Ankunftsereignissen, d.h. beträgt die mittlere Zwischenankunftszeit
in einem Modell 60 Sekunden und ist die Ankunfts-Batch-Größe auf 2 gestellt, so trifft umgerechnet im Mittel alle 30 Sekunden ein Kunde ein.
</p>
<p>
<b>Bedien-Batche</b> bedeuten, dass ein einzelner Bediener jeweils mehrere Kunden gleichzeitig bedienen kann. Die mittlere Bediendauer bezieht sich bei der
Verwendung von Bedien-Batchen dann nicht mehr auf einzelne Kunden, sondern auf einen ganzen Batch. Dauert die Bedienung eines Batches z.B. im Mittel eine Minute
und bestehen die Bedien-Batches aus zwei Kunden, so benötigt ein Bediener umgerechnet im Mittel 30 Sekunden zu Bedienung eines Kunden.
Während eine Erhöhung der Ankunfts-Batch-Größe (bei Beibehaltung aller weiteren Parameter) bedeutet, dass die Auslastung des Systems steigt,
verringert eine Erhöhung der Bedien-Batch-Größe die Last. Bedien-Batche bergen ein ansonsten nicht auftretendes Potential für zusätzliche Wartezeiten: Sollen
stets drei Kunden gleichzeitig in einem Batch bedient werden, warten jedoch nur zwei Kunden in der Warteschlange während ein Bediener verfügbar wird, so startet
kein Bedienvorgang (bis nicht ein dritter Kunde eingetroffen ist). In diesem Fall müssen also Kunden warten, obwohl ein freier Bediener verfügbar wäre.
</p>
`;

lang.text.ExtACValuesLimitations=`
<p class="card-text">
Folgende häufig wichtige Eigenschaften können auch durch die erweiterte Allen-Cunneen-Näherungsformel nicht abgebildet werden:
<ul>
    <li>Ungeduld der Kunden (&rarr; erweiterte Erlang-C-Formel)</li>
    <li>Wiederholer nach einem Warteabbruch (&rarr; Simulation)</li>
    <li>Weiterleitungen nach einer Bedienung (&rarr; Simulation)</li>
    <li>Verschiedene Kunden- und/oder Bedienertypen (&rarr; Simulation)</li>
    <li>Warteschlangennetzwerke (&rarr; Simulation)</li>
</ul>
</p>
`;

lang.text.ExtACTable=`
<p>
Wählen Sie für einen Parameter den Modus "<b>Variabel</b>" aus. Dieser wird dann in einem vorgegebenen Bereich variiert.
Die Kenngrößen des G/G/c-Modells für die jeweiligen Parameter werden als Tabelle ausgegeben. Eine Erklärungen der Bedeutung der Eingabeparameter
finden Sie auf der Seite <button class="btn btn-link" onclick="showTab('ExtACValues');">erweiterte Allen-Cunneen-Näherungsformel Einzelwerte</button>.
</p>
`;

lang.text.ExtACDiagram=`
<p>
Wählen Sie für einen Parameter den Modus "<b>Variabel</b>" aus. Dieser wird dann in einem vorgegebenen Bereich variiert.
Die Kenngrößen des G/G/c-Modells für die jeweiligen Parameter werden als Diagramm dargestellt. Eine Erklärungen der Bedeutung der Eingabeparameter
finden Sie auf der Seite <button class="btn btn-link" onclick="showTab('ExtACValues');">erweiterte Allen-Cunneen-Näherungsformel Einzelwerte</button>.
</p>
`;

lang.text.CompareValues=`
<p>
Mit Hilfe der Formeln der Warteschlangentheorie lassen sich alltägliche Wartesituationen untersuchen. Exemplarisch sollen die folgenden 4 Modelle betrachtet werden:
</p>
<ul>
  <li>Es stehen zwei Bediener zur Verfügung. Die ankommenden Kunden werden von einem sogenannten Dispatcher dem jeweils freiwerdenden Schalter zugewiesen. Nach diesem Prinzip werden z.B. beim Check-In auf dem Flughafen die Warteschlangen abgearbeitet.</li>
  <li>Auch hier stehen zwei parallele Bediener zur Verfügung. Allerdings werden die Kunden bereits bei ihrer Ankunft gleichmäßig (d.h. zu je 50%) auf die beiden Warteschlangen verteilt.</li>
  <li>Es gibt nur einen Bediener und eine Warteschlange. Der Bediener kann jedoch zwei Kunden gleichzeitig bedienen.</li>
  <li>Es gibt nur einen Bediener und eine Warteschlange. Der Bediener arbeitet jedoch mit doppelter Geschwindigkeit.</li>
</ul>`;

lang.text.formulasCompareMoreInfo=`
<p>
Am schlechtesten schneidet das System mit den <b>getrennten Warteschlangen</b> ab. Da Kunden sich beim Betreten des Systems zufällig für eine der beiden Teilwarteschlangen entscheiden, kann hier der Effekt auftreten, dass eine der beiden Warteschlangen leer läuft, während an der anderen Schlange Kunden warten müssen.
</p>
<p>
Bei der <b>Batch-Bedienung</b> kann dieses Problem nicht auftreten, da es hier nur eine Warteschlange gibt. Jedoch kann bei einem System mit Batch-Bedienungen ein anderer nachteilhafter Effekt auftreten: Es kann der Fall eintreten, dass sich der Bediener im Leerlauf befindet und dennoch ein eintreffender Kunde warten muss. Da Batch-System kann immer nur zwei Kunden gleichzeitig bedienen. Befindet sich nur ein Kunde in der Warteschlange, so muss dieser warten (obwohl der Bediener im Leerlauf ist).
</p>
<p>
Bei den Systemen mit der <b>gemeinsamen Warteschlange</b> und mit dem <b>doppelt so schnellen Bediener</b> können die oben genannten negativen Effekte nicht auftreten: Es existiert nur eine Warteschlange und eintreffende Kunden können stets (ohne Batch-Bildungs-Effekte) sofort bedient werden. Welches dieser beiden System letztendlich "besser" ist, hängt von der Betrachungsweise ab: Treffen bei dem System mit der gemeinsamen Warteschlange (und zwei Bedienernn) zwei Kunden in kurzem Abstand nacheinander ein, so können beide sofort bedient werden. Im Fall des doppelt so schnellen Bedieners müsste der zweite Kunde hingegen zunächst (kurz) warten. D.h. in Bezug auf die Wartezeiten ist die gemeinsame Warteschlange von Vorteil. Betrachtet man jedoch die Durchlaufzeiten, so ist der doppelt so schnelle Bediener besser: Hier entstehen zwar (geringfügig) mehr Wartezeiten. Diese werden jedoch meist durch die wesentlich kürzere Bediendauer überkompensiert.
</p>`;

lang.text.ShortestQueueValues=`
<p>
Stehen wie im Supermarkt mehrere Kassen zur Auswahl, so neigt man dazu, sich bei der Kasse mit der kürzesten Warteschlange anzustellen, um die eigene Wartezeit zu minimieren.
</p>
<p>
Doch offensichtlich garantiert diese Strategie nicht, dass man auch schneller abgefertigt wird. Da die Bediendauern der einzelnen Kunden zufällig schwanken (der eine hat mehr im Einkaufskorb, der andere weniger), kann es vorkommen, dass in der langen Warteschlange zufällig viele kleine Aufträge aufeinander folgen, während in der kürzeren Schlange große Aufträge vorherrschen. In diesem Fall muss man in der kürzeren Schlange möglicherweise länger warten als in der längeren Schlange.
</p>
<p>
Mathematisch lässt sich nachweisen, dass diese Situation umso häufiger eintritt, je unregelmäßiger die Arbeitsaufträge der einzelnen Kunden sind. (Sind umgekehrt alle Arbeitsaufträge etwa gleich groß, d.h. haben alle Kunden etwa gleichviele Gegenstände in ihrem Einkaufskorb, so wird man an der Kasse mit der kürzeren Warteschlange sicherlich auch schneller abgefertigt werden.)
</p>
<p>
(Zu diesem Sachverhalt steht auch eine <a href="./info/KuerzereWarteschlange.pdf" target="_blank">ausführliche Erklärung (pdf)</a> zur Verfügung.)
</p>`;

lang.text.ShortestQueueTable=`
<p>
Stehen wie im Supermarkt mehrere Kassen zur Auswahl, so neigt man dazu, sich bei der Kasse mit der kürzesten Warteschlange anzustellen, um die eigene Wartezeit zu minimieren.
</p>
<p>
Doch offensichtlich garantiert diese Strategie nicht, dass man auch schneller abgefertigt wird. Da die Bediendauern der einzelnen Kunden zufällig schwanken (der eine hat mehr im Einkaufskorb, der andere weniger), kann es vorkommen, dass in der langen Warteschlange zufällig viele kleine Aufträge aufeinander folgen, während in der kürzeren Schlange große Aufträge vorherrschen. In diesem Fall muss man in der kürzeren Schlange möglicherweise länger warten als in der längeren Schlange.
</p>
<p>
Mathematisch lässt sich nachweisen, dass diese Situation umso häufiger eintritt, je unregelmäßiger die Arbeitsaufträge der einzelnen Kunden sind. (Sind umgekehrt alle Arbeitsaufträge etwa gleich groß, d.h. haben alle Kunden etwa gleichviele Gegenstände in ihrem Einkaufskorb, so wird man an der Kasse mit der kürzeren Warteschlange sicherlich auch schneller abgefertigt werden.)
</p>
<p>
(Zu diesem Sachverhalt steht auch eine <a href="./info/KuerzereWarteschlange.pdf" target="_blank">ausführliche Erklärung (pdf)</a> zur Verfügung.)
</p>`;

lang.text.ShortestQueueDiagram=`
<p>
Stehen wie im Supermarkt mehrere Kassen zur Auswahl, so neigt man dazu, sich bei der Kasse mit der kürzesten Warteschlange anzustellen, um die eigene Wartezeit zu minimieren.
</p>
<p>
Doch offensichtlich garantiert diese Strategie nicht, dass man auch schneller abgefertigt wird. Da die Bediendauern der einzelnen Kunden zufällig schwanken (der eine hat mehr im Einkaufskorb, der andere weniger), kann es vorkommen, dass in der langen Warteschlange zufällig viele kleine Aufträge aufeinander folgen, während in der kürzeren Schlange große Aufträge vorherrschen. In diesem Fall muss man in der kürzeren Schlange möglicherweise länger warten als in der längeren Schlange.
</p>
<p>
Mathematisch lässt sich nachweisen, dass diese Situation umso häufiger eintritt, je unregelmäßiger die Arbeitsaufträge der einzelnen Kunden sind. (Sind umgekehrt alle Arbeitsaufträge etwa gleich groß, d.h. haben alle Kunden etwa gleichviele Gegenstände in ihrem Einkaufskorb, so wird man an der Kasse mit der kürzeren Warteschlange sicherlich auch schneller abgefertigt werden.)
</p>
<p>
(Zu diesem Sachverhalt steht auch eine <a href="./info/KuerzereWarteschlange.pdf" target="_blank">ausführliche Erklärung (pdf)</a> zur Verfügung.)
</p>`;

lang.text.EconomyOfScaleTable=`
<p>
Die <a href="https://de.wikipedia.org/wiki/Skaleneffekt" target="_blank">Economy of Scale</a> (oder auf Deutsch der positive Skaleneffekt) beschreibt die Tatsache, dass größere (Produktions-)Systeme häufig wirtschaftlicher arbeiten können als kleinere. Dies kann verschiedenste Gründe haben. So kann der Einkauf größerer Mengen an Rohstoffen pro Stück kostengünstiger sein, als der Einkauf kleinerer Mengen oder aber für die doppelte Menge an zu produzierenden und zu verkaufenden Produkten werden in der Verwaltung (Buchhaltung, Vertrieb, ...) nicht doppelt so viele Mitarbeiter benötigt.
</p>
<p>
Im Kontext der Warteschlangentheorie ist jedoch besonders der Effekt, dass sich bei größeren Systemen die Schwankungen im Kundenankunftsstrom und im Bedienprozess besser gegenseitig ausgleichen können, von Bedeutung.
</p>
<p>
In dem Rechenmodell kann die mittlere Auslastung (&rho;) der Bediener fest vorgegeben werden. Wird nun die Anzahl an Bedienern (c) verändert, so ändert sich automatisch auch die Zwischenankunftszeit (E[I]), so dass insgesamt die Auslastung (&rho;=E[S]/E[I]/c) konstant bleibt. Auf diese Weise können über die Variation der Anzahl an Bedienern verschieden große Systeme jeweils bei exakt derselben Auslastung verglichen werden.
</p>`;

lang.text.EconomyOfScaleDiagram=`
<p>
Die <a href="https://de.wikipedia.org/wiki/Skaleneffekt" target="_blank">Economy of Scale</a> (oder auf Deutsch der positive Skaleneffekt) beschreibt die Tatsache, dass größere (Produktions-)Systeme häufig wirtschaftlicher arbeiten können als kleinere. Dies kann verschiedenste Gründe haben. So kann der Einkauf größerer Mengen an Rohstoffen pro Stück kostengünstiger sein, als der Einkauf kleinerer Mengen oder aber für die doppelte Menge an zu produzierenden und zu verkaufenden Produkten werden in der Verwaltung (Buchhaltung, Vertrieb, ...) nicht doppelt so viele Mitarbeiter benötigt.
</p>
<p>
Im Kontext der Warteschlangentheorie ist jedoch besonders der Effekt, dass sich bei größeren Systemen die Schwankungen im Kundenankunftsstrom und im Bedienprozess besser gegenseitig ausgleichen können, von Bedeutung.
</p>
<p>
In dem Rechenmodell kann die mittlere Auslastung (&rho;) der Bediener fest vorgegeben werden. Wird nun die Anzahl an Bedienern (c) verändert, so ändert sich automatisch auch die Zwischenankunftszeit (E[I]), so dass insgesamt die Auslastung (&rho;=E[S]/E[I]/c) konstant bleibt. Auf diese Weise können über die Variation der Anzahl an Bedienern verschieden große Systeme jeweils bei exakt derselben Auslastung verglichen werden.
</p>`;

lang.text.CallCenterDiagram=`
<p>
Sofern Anrufwiederholungen nicht abgebildet werden müssen, können Callcenter über die <button class="btn btn-link" onclick="showTab('ExtErlangCValues');">erweiterte Erlang-C-Formel</button> abgebildet werden.
Während Anrufsraten und Bediendauern meist nicht beeinflussbar sind, ist die Anzahl an eingesetzten Agenten die Stellgröße, über die Betriebskosten und Leistungskenngrößen des Systems optimiert werden können.
Je mehr Agenten eingesetzt werden, desto besser fallen die Kenngrößen aus, aber auch desto mehr Lohnkosten fallen an.
</p>
<p>
Auf diese Seite kann die Anzahl an Agenten für vorgegebene Rahmenparameter variiert werden. Die Auswirkungen der verschiedenen Anzahlen an Agenten werden nicht nur in grafischer Form dargestellt, sondern auch
als Tabelle inkl. Zusatzzeilen zur Angabe der jeweiligen Veränderungen von Schritt zu Schritt.
</p>`;

/* English */

const languageEN={};

lang=languageEN;

lang.GUI={};
lang.GUI.imageMode="en";
lang.GUI.Name="Calculadora de colas";
lang.GUI.PrivacyTitle="Informaci&oacute;n";
lang.GUI.PrivacyInfo="Todos los c&aacute;lculos se hacen en el navegador.<br>La aplicaci&oacute;n no env&iacute;a datos al servidor despu&eacute;s de cargar la p&aacute;gina.";
lang.GUI.OtherLanguage="Eine <a href=\"index_de.html\" onclick=\"localStorage.setItem('selectedLanguage','de')\"><b>deutsche Version</b></a> dieses Rechners steht ebenfalls zur Verfügung.";
lang.GUI.OtherLanguageApp="Eine <a href=\"index-app_de.html\" onclick=\"localStorage.setItem('selectedLanguage','de')\"><b>deutsche Version</b></a> dieses Rechners steht ebenfalls zur Verfügung.";
lang.GUI.modeValues="Valores individuales";
lang.GUI.modeValuesOnly="Valores";
lang.GUI.modeTable="Tabla";
lang.GUI.modeDiagram="Gr&aacute;fico";
lang.GUI.modeValues2="N&uacute;mero de servidores";
lang.GUI.modeRangeStart="Desde";
lang.GUI.modeRangeStep="Paso";
lang.GUI.modeRangeEnd="Hasta";
lang.GUI.modeMore="M&aacute;s informaci&oacute;n";
lang.GUI.formulaErlangB="F&oacute;rmula de Erlang-B";
lang.GUI.formulaErlangBLong="F&oacute;rmula de Erlang-B (modelo M/M/c/c)";
lang.GUI.formulaErlangBInfo="The Erlang B formula allows the computation of the performance indicators of an <b>M/M/c/c</b> model, i.e., a queueing model without waiting room with exponentially distributed inter-arrival and service times and c&ge;1 operators.";
lang.GUI.formulaErlangBLimitations="Limitations of the Erlang-B formula";
lang.GUI.formulaErlangC="F&oacute;rmula de Erlang-C";
lang.GUI.formulaErlangCLong="F&oacute;rmula de Erlang-C (modelos M/M/1 y M/M/s)";
lang.GUI.formulaErlangCInfo="La f&oacute;rmula de Erlang-C calcula las medidas de rendimiento de un modelo <b>M/M/s</b>: llegadas Poisson (tiempos entre llegadas exponenciales), tiempos de servicio exponenciales y s &ge; 1 servidores. Con s = 1 es el modelo <b>M/M/1</b>.";
lang.GUI.formulaErlangCLimitations="Limitaciones de la f&oacute;rmula de Erlang-C";
lang.GUI.formulaExtErlangC="F&oacute;rmula de Erlang-C extendida";
lang.GUI.formulaExtErlangCLong="F&oacute;rmula de Erlang-C extendida (modelo M/M/c/K+M)";
lang.GUI.formulaExtErlangCInfo="In addition to the possibilities of the Erlang C formula, the extended Erlang C formula allows to map <b>>waiting cancelations</b> as well as a <b>limited waiting room size</b>, i.e. it allows the computation of the performance indicators of an <b>M/M/c/K+M</b> model.";
lang.GUI.formulaExtErlangCLimitations="Limitations of the extended Erlang-C formula";
lang.GUI.formulaPC="F&oacute;rmula de Pollaczek-Khinchine";
lang.GUI.formulaPCLong="F&oacute;rmula de Pollaczek-Khinchine (modelos M/G/1 y M/D/1)";
lang.GUI.formulaPCInfo="La f&oacute;rmula de Pollaczek-Khinchine ya no exige que los tiempos de servicio sean exponenciales; basta con la media y el coeficiente de variaci&oacute;n. Solo sirve para <b>un servidor</b> (modelo <b>M/G/1</b>). Con CV = 0 (servicio constante) es el modelo <b>M/D/1</b>.";
lang.GUI.formulaPCLimitations="Limitaciones de la f&oacute;rmula de Pollaczek-Khinchine";
lang.GUI.formulaKingman="Aproximaci&oacute;n de Kingman";
lang.GUI.formulaKingmanLong="Aproximaci&oacute;n de Kingman (modelo G/G/1)";
lang.GUI.formulaKingmanInfo="The Kingman approximation formula no longer requires that the inter-arrival and service times are distributed exponentially  (<b>G/G/1</b>-Modell). In particular, this allows the use of <b>coefficients of variation</b> different from 1. The Kingman approximation formula is just like the Pollaczek-Chintschin formula limited to models with only one operator.";
lang.GUI.formulaKingmanLimitations="Limitations of the Kingman approximation formula";
lang.GUI.formulaAC="Aproximaci&oacute;n de Allen-Cunneen";
lang.GUI.formulaACLong="Aproximaci&oacute;n de Allen-Cunneen (modelo G/G/c)";
lang.GUI.formulaACInfo="The Allen-Cunneen approximation formula no longer requires that the inter-arrival and service times are distributed exponentially  (<b>G/G/c</b>-Modell). In particular, this allows the use of <b>coefficients of variation</b> different from 1.";
lang.GUI.formulaACLimitations="Limitations of the Allen-Cunneen approximation formula";
lang.GUI.formulaExtAC="Aproximaci&oacute;n de Allen-Cunneen extendida";
lang.GUI.formulaExtACLong="Extended Allen-Cunneen approximation formula (G<sup>b<sub>I</sub></sup>/G<sup>b<sub>S</sub></sup>/c model)";
lang.GUI.formulaExtACInfo="The extended Allen-Cunneen approximation formula additionally allows to map <b>batch arrivals</b>, <b>batch service</b> as well as <b>operator downtimes</b> (<b>G<sup>b<sub>I</sub></sup>/G<sup>b<sub>S</sub></sup>/c</b>-Modell).";
lang.GUI.formulaExtACLimitations="Limitations of the extended Allen-Cunneen approximation formula";
lang.GUI.formulaCompare="Dise&ntilde;o de sistemas de colas";
lang.GUI.formulaCompareLong="Dise&ntilde;o de sistemas de colas";
lang.GUI.formulaCompareInfo="The formulas of queueing theory can be used to study everyday queueing situations in which the system is configured differently.";
lang.GUI.formulasCompareMoreInfo=`Interpretation of the results`;
lang.GUI.formulaShortestQueue="Elecci&oacute;n de la cola m&aacute;s corta";
lang.GUI.formulaShortestQueueLong="Elecci&oacute;n de la cola m&aacute;s corta";
lang.GUI.formulaShortestQueueInfo="The choice of the shorter queue is a good estimator of which queue will get you to the checkout faster. However, as the length of the two queues increases, the probability of getting to the checkout faster in the longer queue increases.";
lang.GUI.formulaShortestQueueA="Length of the longer queue";
lang.GUI.formulaShortestQueueAWaitingTime="Waiting time in the longer queue";
lang.GUI.formulaShortestQueueB="Length of the shorter queue";
lang.GUI.formulaShortestQueueBWaitingTime="Waiting time in the shorter queue";
lang.GUI.formulaShortestQueueAInfo1="This queue is not selected by arriving customers because it is assumed that the waiting time here is longer than at the other queue.";
lang.GUI.formulaShortestQueueAInfo2="";
lang.GUI.formulaShortestQueueBInfo1="The shorter queue represents the natural choice for newly arriving customers. It is assumed that the waiting time at this queue is shorter than at the longer queue.";
lang.GUI.formulaShortestQueueBInfo2="";
lang.GUI.formulaShortestQueueInfoAB="Probability of having to wait longer in the shorter queue";
lang.GUI.formulaEconomyOfScale="Econom&iacute;a de escala";
lang.GUI.formulaEconomyOfScaleLong="Econom&iacute;a de escala";
lang.GUI.formulaEconomyOfScaleInfo="In terms of stochastic systems, the economy of scale describes the effect that waiting times are shorter in larger systems than in smaller systems, with an overall identical workload. In queueing models with more operators, fluctuations in the arrival stream and in the service times can balance each other out better than in smaller systems.";
lang.GUI.formulaCallCenter="Planificaci&oacute;n de call center";
lang.GUI.formulaCallCenterLong="Planificaci&oacute;n de call center";
lang.GUI.formulaCallCenterInfo="This model can be used to examine the effects of adding or removing individual operators from the process station. In addition to a diagram in which the results are displayed as a function of the number of agents used, the specific effects of individual change steps are shown in tabular form.";
lang.GUI.tabHome="Inicio";
lang.GUI.tabErlangB="F&oacute;rmula de Erlang-B";
lang.GUI.tabErlangBInfo="M/M/c/C";
lang.GUI.tabErlangC="F&oacute;rmula de Erlang-C (M/M/1 y M/M/s)";
lang.GUI.tabErlangCInfo="M/M/s";
lang.GUI.tabExtErlangC="F&oacute;rmula de Erlang-C extendida";
lang.GUI.tabExtErlangCInfo="M/M/c/K+M";
lang.GUI.tabGeneralS="Tiempos de servicio generales";
lang.GUI.tabPC="F&oacute;rmula de Pollaczek-Khinchine (M/G/1 y M/D/1)";
lang.GUI.tabPCInfo="M/G/1";
lang.GUI.tabKingman="Aproximaci&oacute;n de Kingman";
lang.GUI.tabKingmanInfo="G/G/1";
lang.GUI.tabAC="Aproximaci&oacute;n de Allen-Cunneen";
lang.GUI.tabACInfo="G/G/c";
lang.GUI.tabExtAC="Aproximaci&oacute;n de Allen-Cunneen extendida";
lang.GUI.tabExtACInfo="G<sup>b<sub>I</sub></sup>/G<sup>b<sub>S</sub></sup>/c";
lang.GUI.tabDesign="Dise&ntilde;o del sistema";
lang.GUI.tabCompare="Comparaci&oacute;n de estrategias";
lang.GUI.tabShortestQueue="Elecci&oacute;n de la cola m&aacute;s corta";
lang.GUI.tabEconomyOfScale="Econom&iacute;a de escala";
lang.GUI.tabCallCenter="Planificaci&oacute;n de call center";
lang.GUI.tabSimulation="Simulaci&oacute;n";
lang.GUI.tabSimulationInfo='If the capabilities of the (extended) Erlang-C formula and the (extended) Allen-Cunneen approximation formula are not sufficient anymore to model a queueing system, one of the open source <b>simulation tools</b> offered here can be used.';
lang.GUI.tabHelp="Ayuda";
lang.GUI.tabHelpDoc="Teor&iacute;a de colas";
lang.GUI.tabHelpGlossary="Glosario";
lang.GUI.tabHelpTextbook="Textbook<br>\"Simulation mit dem<br>Warteschlangensimulator\"<br>(German)";
lang.GUI.tabLanguageMode="Idioma";
lang.GUI.tabLanguageModeDe="Alem&aacute;n";
lang.GUI.tabLanguageModeEn="Espa&ntilde;ol";
lang.GUI.tabColorMode="Colores";
lang.GUI.tabColorModeLight="Claro";
lang.GUI.tabColorModeDark="Oscuro";
lang.GUI.tabColorModeSystemDefault="Seg&uacute;n el sistema";
lang.GUI.diagramInfo="Si no se ven todas las curvas, puede ser porque est&aacute;n una encima de otra.<br>Haciendo clic en los nombres de la <b>leyenda</b> se puede mostrar u ocultar cada curva.";
lang.GUI.copyTable="Copiar tabla";
lang.GUI.saveTable="Guardar tabla";
lang.GUI.copyDiagram="Copiar";
lang.GUI.saveDiagram="Guardar";
lang.GUI.copyDiagramTable="Copiar datos del gr&aacute;fico como tabla";
lang.GUI.saveDiagramTable="Guardar datos del gr&aacute;fico como tabla";
lang.GUI.copyDiagramImage="Copiar imagen del gr&aacute;fico";
lang.GUI.copyDiagramImageError="Tu navegador no permite copiar im&aacute;genes al portapapeles.";
lang.GUI.saveDiagramImage="Guardar imagen del gr&aacute;fico";
lang.GUI.results="Resultados";
lang.GUI.nextSteps="Siguientes pasos";
lang.GUI.nextStepsErlangBTable="Output multiple Erlang-B values as a table";
lang.GUI.nextStepsErlangBDiagram="Display multiple Erlang-B values as a diagram";
lang.GUI.nextStepsErlangCTable="Ver varios valores de Erlang-C en una tabla";
lang.GUI.nextStepsErlangCDiagram="Ver varios valores de Erlang-C en un gr&aacute;fico";
lang.GUI.nextStepsExtErlangCTable="Output multiple extended Erlang-C values as a table";
lang.GUI.nextStepsExtErlangCDiagram="Display multiple extended Erlang-C values as a diagram";
lang.GUI.nextStepsPCTable="Ver varios valores de Pollaczek-Khinchine en una tabla";
lang.GUI.nextStepsPCDiagram="Ver varios valores de Pollaczek-Khinchine en un gr&aacute;fico";
lang.GUI.nextStepsKingmanTable="Output multiple Kingman values as a table";
lang.GUI.nextStepsKingmanDiagram="Display multiple Kingman values as a diagram";
lang.GUI.nextStepsACTable="Output multiple Allen-Cunneen values as a table";
lang.GUI.nextStepsACDiagram="Display multiple Allen-Cunneen values as a diagram";
lang.GUI.nextStepsExtACTable="Output multiple extended Allen-Cunneen values as a table";
lang.GUI.nextStepsExtACDiagram="Display multiple extended Allen-Cunneen values as a diagram";
lang.GUI.tabDownloads="Descargas";
lang.GUI.tabDownloadAppInfo="La calculadora se puede descargar como aplicaci&oacute;n sin conexi&oacute;n:";
lang.GUI.tabDownloadAppExe="Aplicaci&oacute;n para Windows (exe)";
lang.GUI.tabDownloadAppZip="Aplicaci&oacute;n para Linux y MacOS (zip)";
lang.GUI.tabDownloadsInfo="Las f&oacute;rmulas de esta p&aacute;gina tambi&eacute;n se pueden descargar como hojas de c&aacute;lculo y como c&oacute;digo:";
lang.GUI.tabDownloadsInfoDocs="Algunos modelos tienen explicaciones adicionales en PDF:";
lang.GUI.tabDownloadsInfoDocsErlangC="Demostraci&oacute;n de la f&oacute;rmula de Erlang-C";
lang.GUI.tabDownloadsInfoDocsShorterQueue="Cola m&aacute;s corta";
lang.GUI.tabDownloadsInfoDocsErlangCFile="ProofOfTheErlangCFormula.pdf";
lang.GUI.tabDownloadsInfoDocsShorterQueueFile="ShorterQueue.pdf";
lang.GUI.tabDownloadsExcel="Libro de Excel";
lang.GUI.tabDownloadsLibreOffice="Libro de OpenOffice/LibreOffice";
lang.GUI.tabDownloadsJS="C&oacute;digo Javascript";
lang.GUI.tabDownloadsPython="C&oacute;digo Python";
lang.GUI.tabDownloadsPythonNB="Notebook con el c&oacute;digo Python";
lang.GUI.tabDownloadsR="C&oacute;digo R";
lang.GUI.tabMathematicsInfo="Documentos";
lang.GUI.tabMathematicsInfoPages="Informaci&oacute;n general:";
lang.GUI.simulators="Simuladores";
lang.GUI.homeURL="queueingsimulation.de";
lang.GUI.Imprint="Aviso legal";
lang.GUI.Privacy="Privacidad";
lang.GUI.Permalink="Enlace permanente a estos datos";
lang.GUI.ModelImage="Ilustraci&oacute;n del modelo de colas";

lang.WaitingTimeDist={};
lang.WaitingTimeDist.button="Ver distribuci&oacute;n del tiempo de espera";
lang.WaitingTimeDist.heading="Distribuci&oacute;n del tiempo de espera";
lang.WaitingTimeDist.closeWindow="Cerrar ventana";
lang.WaitingTimeDist.closeWindowShort="Cerrar";
lang.WaitingTimeDistN={};
lang.WaitingTimeDistN.button="Ver probabilidades Pn (clientes en el sistema)";
lang.WaitingTimeDistN.heading="Probabilidad de que haya n clientes en el sistema";
lang.WaitingTimeDistNQ={};
lang.WaitingTimeDistNQ.button="Ver probabilidades de clientes en la cola";
lang.WaitingTimeDistNQ.heading="Probabilidad de que haya n clientes en la cola";
lang.WaitingTimeDistCBusy={};
lang.WaitingTimeDistCBusy.button="Ver probabilidades de servidores ocupados";
lang.WaitingTimeDistCBusy.heading="Probabilidad de que haya n servidores ocupados";
lang.WaitingTimeDistCBusy.yLabel="P(ocupados=n)";

lang.model={};
lang.model.explanationsShow="Mostrar explicaciones";
lang.model.explanationsHide="Ocultar explicaciones";
lang.model.formulaShow="Mostrar f&oacute;rmulas";
lang.model.formulaHide="Ocultar f&oacute;rmulas";
lang.model.invalid="Los datos ingresados no son v&aacute;lidos.";
lang.model.invalidNotNegativeInt="Hay que ingresar un <b>n&uacute;mero entero no negativo</b>.";
lang.model.invalidNotNegativeFloat="Hay que ingresar un <b>n&uacute;mero no negativo</b>.";
lang.model.invalidPositiveInt="Hay que ingresar un <b>n&uacute;mero entero positivo</b>.";
lang.model.invalidPositiveFloat="Hay que ingresar un <b>n&uacute;mero positivo</b>.";
lang.model.invalidPercent="Hay que ingresar una <b>probabilidad</b> (valor entre 0 y 1).";
lang.model.noParameterChosen="No elegiste ning&uacute;n dato como <b>Variable</b>. En el modo Tabla o Gr&aacute;fico, un dato tiene que estar en la pesta&ntilde;a &quot;Variable&quot; (con Desde, Paso y Hasta).";
lang.model.inputInterArrivalTimeMean="Mean inter-arrival time";
lang.model.inputInterArrivalTimeMeanInfo1="The mean inter-arrival time specifies the average time span between two immediately consecutive customer arrivals.";
lang.model.inputInterArrivalTimeMeanInfo2="In queueing theory, instead of the mean inter-arrival time E[I], the <b>arrival rate &lambda;</b> is also frequently used. The arrival rate is the reciprocal of the mean inter-arrival time, i.e. &lambda;=1/E[I].";
lang.model.inputInterArrivalTimeCV="Coefficient of variation of the inter-arrival times";
lang.model.inputInterArrivalTimeCVInfo1="The coefficient of variation controls the variation of the inter-arrival times. A coefficient of variation of 0 means that the customers arrive at fixed intervals. A coefficient of variation of 1 corresponds to a variation according to the exponential distribution.";
lang.model.inputInterArrivalTimeCVInfo2="";
lang.model.inputInterArrivalBatchSize="Arrival batch size";
lang.model.inputInterArrivalBatchSizeInfo1="The arrival batch size indicates how many customers arrive at the same time per arrival event. b(I)=1 means that the customers arrive one at a time.";
lang.model.inputInterArrivalBatchSizeInfo2="An arrival batch size of 2 and a mean inter-arrival time (per arrival event) of 60 means that, on average, a customer arrives every 30 time units.";
lang.model.inputServiceTimeMean="Mean service time";
lang.model.inputServiceTimeMeanInfo1="";
lang.model.inputServiceTimeMeanInfo2="In queueing theory, instead of the mean service time E[S], the <b>service rate &mu;</b> is also frequently used. The service rate is the reciprocal of the mean service time, i.e. &mu;=1/E[S].",
lang.model.inputArrivalRate="Tasa de llegada &lambda;";
lang.model.inputArrivalRateInfo1="N&uacute;mero promedio de clientes que llegan por unidad de tiempo (tasa de llegada &lambda;). Tambi&eacute;n se pueden escribir fracciones, por ejemplo 2/24.";
lang.model.inputArrivalRateInfo2="Internamente se usa el tiempo medio entre llegadas E[I] = 1/&lambda;.";
lang.model.inputServiceRate="Tasa de servicio &mu;";
lang.model.inputServiceRateInfo1="N&uacute;mero promedio de clientes que puede atender un servidor por unidad de tiempo (tasa de servicio &mu;). Si el dato es un tiempo de servicio, &mu; = 1/tiempo (por ejemplo 15 min &rarr; &mu; = 60/15 = 4 por hora).";
lang.model.inputServiceRateInfo2="Internamente se usa el tiempo medio de servicio E[S] = 1/&mu;.";
lang.model.inputServiceTimeCV="Coeficiente de variaci&oacute;n del servicio (CV = &sigma; / media)";
lang.model.inputServiceTimeCVInfo1="CV = desviaci&oacute;n est&aacute;ndar del servicio / tiempo medio de servicio (se puede escribir como fracci&oacute;n, por ejemplo 2/5). <b>CV = 0</b>: servicio constante (M/D/1). <b>CV = 1</b>: servicio exponencial (igual que M/M/1).";
lang.model.inputServiceTimeCVInfo2="";
lang.model.inputServiceBatchSize="Service batch size";
lang.model.inputServiceBatchSizeInfo1="The service batch size indicates how many customers are served simultaneously by one operator. b(S)=1 means that the customers are served individually.";
lang.model.inputServiceBatchSizeInfo2="A service batch size of 2 and an average service time of 60 means that, on average, 30 time units are required to serve one customer.";
lang.model.inputNumberOfOperators="N&uacute;mero de servidores (s)";
lang.model.inputNumberOfOperatorsInfo1="Cantidad de servidores que atienden en paralelo. Con 1 servidor es el modelo M/M/1.";
lang.model.inputNumberOfOperatorsInfo2="";
lang.model.inputServiceLevel="Nivel de servicio (opcional)";
lang.model.inputServiceLevelSeconds="Tiempo l&iacute;mite t";
lang.model.inputServiceLevelInfo1="Opcional; se puede dejar vac&iacute;o. Si se escribe un tiempo t, se calcula tambi&eacute;n el porcentaje de clientes que espera como m&aacute;ximo t (<b>P(W&le;t)</b>), en la misma unidad de tiempo que &lambda; y &mu;.";
lang.model.inputServiceLevelInfo2="";
lang.model.inputServiceLevelInfo3t="Tiempo m&aacute;ximo de espera t (en la misma unidad de tiempo que &lambda; y &mu;).";
lang.model.inputServiceLevelInfo3P="Proporci&oacute;n m&iacute;nima de clientes que debe esperar como m&aacute;ximo t (<b>P(W&le;t)</b>), por ejemplo 0,8 = 80 %.";
lang.model.inputSystemSize="System size";
lang.model.inputSystemSizeInfo1="Customers arriving while all waiting spaces are occupied will be turned away.";
lang.model.inputSystemSizeInfo2="K is the sum of waiting and serving places, i.e. K must be at least as large as c.";
lang.model.inputWaitingTimeToleranceMean="Mean waiting time tolerance";
lang.model.inputWaitingTimeToleranceMeanInfo1="";
lang.model.inputWaitingTimeToleranceMeanInfo2="In queueing theory, instead of the mean waiting time tolerance E[WT], the <b>cancelation rate &nu;</b> is also frequently used. The cancelation rate is the reciprocal of the mean waiting time tolerance, i.e. &nu;=1/E[WT] applies.";
lang.model.inputAvailability="Availability";
lang.model.inputAvailabilityInfo1="An availability of 1 means that operators are always ready to serve customers, an availability of 0.5 means that an operator is only ready to serve with a probability of 50%, and so on.";
lang.model.inputAvailabilityInfo2="";
lang.model.inputDownTimeMean="Mean downtime";
lang.model.inputDownTimeMeanInfo1="If an operator is not always available (i.e., <b>P(Up)&lt;1</b>), E[Dt] indicates the mean downtime.";
lang.model.inputDownTimeMeanInfo2="";
lang.model.inputDownTimeCV="Coefficient of variation of the downtimes";
lang.model.inputDownTimeCVInfo1="If an operator is not always available (i.e., <b>P(Up)&lt;1</b>), CV[Dt] gives the coefficient of variation of the downtimes.";
lang.model.inputDownTimeCVInfo2="";
lang.model.inputUtilization="Utilization";
lang.model.inputUtilizationInfo1="The utilization of the operators can be selected between &ge;0% and &lt;100%.";
lang.model.inputUtilizationInfo2="Normally, the utilization of the operators cannot be specified directly. In this model, the inter-arrival times are adjusted so that the set utilization results: <b>E[I]=E[S]/c/rho</b>.";
lang.model.inputUtilizationInfo2c="Normally, the utilization of the operators cannot be specified directly. In this model, the number of operators is adjusted so that the set utilization results.";
lang.model.inputPReject="Rejection probability";
lang.model.inputPRejectInfo1="The rejection probability can be selected between &ge;0% and &lt;100%.";
lang.model.inputPRejectInfo2="Normally, the rejection probability cannot be specified directly. In this model, the number of operators is adjusted so that the set rejection probability is not exceeded.";
lang.model.impossibleServiceLevel="Ese nivel de servicio no se puede lograr: pedir que ning&uacute;n cliente espere nunca es imposible en un sistema aleatorio.";

lang.statistics={};
lang.statistics.unitTime='Tiempo (unidad de λ y μ)';
lang.statistics.unitNumber='Clientes';
lang.statistics.unitFraction='Probabilidad / Utilización';
lang.statistics.conversion="Conversi&oacute;n";
lang.statistics.characteristicsModeInput="Input";
lang.statistics.characteristicsModeNet="net";
lang.statistics.headingInputParameters="Datos de entrada";
lang.statistics.headingDirectCalculableParameters="Par&aacute;metros calculados directamente";
lang.statistics.headingErlangBResults="Erlang-B results";
lang.statistics.headingErlangCResults="Resultados de Erlang-C";
lang.statistics.headingPCResults="Resultados de Pollaczek-Khinchine";
lang.statistics.headingKingmanResults="Kingman results";
lang.statistics.headingACResults="Allen-Cunneen results";
lang.statistics.headingACCorrectionFactors="Correction factors";
lang.statistics.headingACCorrectionFactorsInfo1="In order to reduce the deviations between approximate formula and reality, several correction factor approaches exist.";
lang.statistics.headingACCorrectionFactorsInfo2="The correction terms are effective for coefficients of variation not equal to 1 (Krämer, Langenbach-Belz, 1976) and for batch sizes larger than 1 (Hanschke, 2006).";
lang.statistics.headingCompareResults="Comparison of the models";
lang.statistics.headingCompareResultsRank="place";
lang.statistics.CorrectionFactorKLB="Krämer Langenbach-Belz correction factor";
lang.statistics.CorrectionFactorH="Hanschke correction term";
lang.statistics.rhoError="Solo hay estado estable si &rho; &lt; 1 (&lambda; &lt; s&middot;&mu;). Con estos datos el sistema no es estable y no se pueden calcular las medidas.";
lang.statistics.arrivalAnsServiceRate="Arrival and service rate";
lang.statistics.arrivalRate="Tasa de llegada";
lang.statistics.arrivalRateInfo="tiempo medio entre llegadas";
lang.statistics.arrivalRateNet="Net arrival rate";
lang.statistics.serviceRate="Tasa de servicio";
lang.statistics.serviceRateInfo="tiempo medio de servicio";
lang.statistics.cancelationRate="Cancelation rate";
lang.statistics.cancelationRateInfo="average waiting time tolerance";
lang.statistics.NumberOfOperators="N&uacute;mero de servidores";
lang.statistics.SystemSize="System size";
lang.statistics.SystemSizeInfo="Sum of waiting and service room";
lang.statistics.SystemSizeError="The system size (K) is chosen to be smaller than the number of operators (c). Since the system size is the sum of waiting and services places, this is not a valid model.";
lang.statistics.Workload="Intensidad de tr&aacute;fico";
lang.statistics.WorkloadErlang="Erlang";
lang.statistics.Utilization="Factor de utilizaci&oacute;n";
lang.statistics.UtilizationNet="Net Utilization";
lang.statistics.UtilizationInputInfo="These are theoretical values related to the arrival rate. Due to waiting cancellations, the real arrival rate at the operators may be lower.";
lang.statistics.UtilizationErlangC="For comparison without rejections";
lang.statistics.WaitingTimeDistribution="Waiting time distribution";
lang.statistics.WaitingTimeDistributionInfo="where <i>Q</i> is the regularized incomplete Gamma function";
lang.statistics.P1="Factor de la distribuci&oacute;n del tiempo de espera";
lang.statistics.averageWaitingTime="Tiempo promedio de espera en la cola";
lang.statistics.variationWaitingTime="Variation of the waiting times";
lang.statistics.averageResidenceTime="Tiempo promedio en el sistema";
lang.statistics.variationResidenceTime="Variation of the residence times";
lang.statistics.flowFactor="Factor de flujo";
lang.statistics.averageNQ="N&uacute;mero promedio de clientes en la cola";
lang.statistics.variationNQ="Variation of the number of clients in the queue";
lang.statistics.averageNS="N&uacute;mero promedio de clientes en servicio";
lang.statistics.averageN="N&uacute;mero promedio de clientes en el sistema";
lang.statistics.variationN="Variation of the number of clients in the system";
lang.statistics.serviceLevel="Nivel de servicio";
lang.statistics.serviceLevelInfo1="de los clientes espera como m&aacute;ximo";
lang.statistics.serviceLevelInfo2="unidades de tiempo";
lang.statistics.emptySystemProbability="Probabilidad de sistema vac&iacute;o";
lang.statistics.waitingProbability="Probabilidad de esperar";
lang.statistics.waitingProbabilityInfo="de los clientes tiene que esperar antes de ser atendido";
lang.statistics.blockingProbability="Blocking probability";
lang.statistics.waitingCancelationProbability="Waiting cancelation probability";
lang.statistics.ErlangCCompare1="For comparison without waiting cancelation and without waiting room restriction";
lang.statistics.ErlangCCompare2="For comparison  Erlang-C";
lang.statistics.SuccessAndCanceled="successful and canceled customers";
lang.statistics.BatchArrivalInfo1="based on individual customers";
lang.statistics.BatchArrivalInfo2="Arriving customers per arrival event";
lang.statistics.BatchServiceInfo1="converted to one customer";
lang.statistics.BatchServiceInfo2="Customers served by one operator at a time";
lang.statistics.AvailabilityProbability="Probability for the availability of an operator";
lang.statistics.DownTimeMean="Average downtime";
lang.statistics.DownTimeCV="Coefficient of variation of the down times";
lang.statistics.rejectionProbability="Rejection probability";
lang.statistics.auxiliaryFormula="Auxiliary formula";
lang.statistics.auxiliaryFormulas="Auxiliary formulas";
lang.statistics.for="for";
lang.statistics.SpecialCase="Special case";
lang.statistics.valueSet="set";
lang.statistics.valueCalculated="calculated";

lang.statistics.compere={};
lang.statistics.compere.common="Common queue";
lang.statistics.compere.separate="Separate queues";
lang.statistics.compere.batch="Batch service";
lang.statistics.compere.fast="Faster operator";
lang.statistics.compere.input="Input parameters";
lang.statistics.compere.inputSingle="Input parameters per partial system";
lang.statistics.compere.output="Characteristics";

lang.text={};

lang.text.start=`
<p>
Esta calculadora usa las f&oacute;rmulas de la <b>teor&iacute;a de colas</b> para obtener directamente las medidas de rendimiento de modelos sencillos:
tiempo promedio de espera, longitud promedio de la cola, tiempo en el sistema, probabilidad de esperar, etc.
</p>
<p>
<b>Modelos del curso:</b>
</p>
<ul>
<li><b>M/M/1 y M/M/s</b> &rarr; <button class="btn btn-link p-0 align-baseline" onclick="showTab('ErlangCValues');">F&oacute;rmula de Erlang-C</button> (con s = 1 es M/M/1).</li>
<li><b>M/G/1 y M/D/1</b> &rarr; <button class="btn btn-link p-0 align-baseline" onclick="showTab('PCValues');">F&oacute;rmula de Pollaczek-Khinchine</button> (con CV = 0 es M/D/1).</li>
</ul>
<p>
En todos se ingresan directamente la <b>tasa de llegada &lambda;</b> y la <b>tasa de servicio &mu;</b> del enunciado. El bot&oacute;n <b>Resultados</b> muestra Po, Lq, L, Wq, W, Pw y U con unidades,
verifica la estabilidad (&lambda; &lt; s&middot;&mu;) y, si se ingresan Cs y Cw, calcula el costo total.
</p>
<p>
Los dem&aacute;s modelos del men&uacute; (Erlang-B, Erlang-C extendida, Kingman, Allen-Cunneen) se mantienen como en la versi&oacute;n original.
</p>
`;

lang.text.ErlangBValues=`
<p>
The Erlang-B formula was established in the early 20th century by the Danish mathematician <a href="https://en.wikipedia.org/wiki/Agner_Krarup_Erlang" target="_blank">Agner Krarup Erlang</a>,
to optimize the performance measurement of telephone switching, which was still done manually at the time.
</p>
<p>
In the Erlang model, it is assumed that the inter-arrival times of the customers, the service times and also the waiting time tolerances of the customers are exponentially distributed.
It is also assumed that the system is in steady state.
The model does <b>not</b> have any waiting space. Customers arriving while all operators are busy <b>will be rejected</b>.

</p>
<p>
To calculate the performance indicators of the queueing system, only the arrival rate, the service rate and the number of parallel operators have to be specified.
The output is updated automatically when the parameters are changed.
</p>
`;

lang.text.ErlangBValues2=`
<p>
The Erlang-B formula was established in the early 20th century by the Danish mathematician <a href="https://en.wikipedia.org/wiki/Agner_Krarup_Erlang" target="_blank">Agner Krarup Erlang</a>,
to optimize the performance measurement of telephone switching, which was still done manually at the time.
</p>
<p>
In the Erlang model, it is assumed that the inter-arrival times of the customers, the service times and also the waiting time tolerances of the customers are exponentially distributed.
It is also assumed that the system is in steady state.
The model does <b>not</b> have any waiting space. Customers arriving while all operators are busy <b>will be rejected</b>.

</p>
<p>
Based on an arrival rate and an service rate, this page can be used to calculate the minimum number of operators required to ensure that a specified rejection probability is not exceeded.
The output is updated automatically when the parameters are changed.
</p>
`;

lang.text.ErlangBValuesLimitations=`
<p class="card-text">
The following frequently important properties cannot be mapped by the Erlang-B formula:
<ul>
    <li>Other inter-arrival and service time distributions instead of the exponential distribution. (&rarr; Allen-Cunneen approximation formula)</li>
    <li>Retry after being rejected to enter the system (&rarr; Simulation)</li>
    <li>Forwarding after a service process (&rarr; Simulation)</li>
    <li>Different customer and/or operator types (&rarr; Simulation)</li>
    <li>Queueing networks (&rarr; Simulation)</li>
</ul>
</p>
`;

lang.text.ErlangBTable=`
<p>
Select the "<b>Variable</b>" mode for a parameter. This is then varied within a specified range.
The performance indicators of the M/M/c/c model for the respective parameters are output as a table. An explanation of the meaning of the input parameters can be found on the page
<button class="btn btn-link" onclick="showTab('ErlangBValues');">Erlang-B formula individual values</button>.
</p>
`;

lang.text.ErlangCDiagram=`
<p>
Elige la pesta&ntilde;a "<b>Variable</b>" en <b>un</b> dato e indica <b>Desde</b>, <b>Paso</b> y <b>Hasta</b>. La app dibuja c&oacute;mo cambian Wq, W, Lq, L, U, Pw y Po del modelo M/M/s.
</p>
`;

lang.text.ErlangCValues=`
<p>
La f&oacute;rmula de Erlang-C fue desarrollada a inicios del siglo XX por el matem&aacute;tico dan&eacute;s <a href="https://es.wikipedia.org/wiki/Agner_Krarup_Erlang" target="_blank">Agner Krarup Erlang</a>
para dimensionar centrales telef&oacute;nicas.
</p>
<p>
El modelo supone llegadas Poisson (tiempos entre llegadas exponenciales), tiempos de servicio exponenciales, una sola fila, disciplina FIFO, poblaci&oacute;n y cola infinitas, y sistema en estado estable.
Con <b>s = 1</b> servidor es el modelo <b>M/M/1</b>; con <b>s &gt; 1</b> es el modelo <b>M/M/s</b>.
</p>
<p>
Solo hay que ingresar la <b>tasa de llegada &lambda;</b>, la <b>tasa de servicio &mu;</b> y el <b>n&uacute;mero de servidores s</b>. Opcionalmente, los costos <b>Cs</b> y <b>Cw</b> para calcular el costo total.
Los resultados se actualizan solos al cambiar un dato. Presiona el bot&oacute;n <b>Resultados</b> para verlos.
</p>
`;

lang.text.ErlangCValues2=`
<p>
Con la tasa de llegada &lambda; y la tasa de servicio &mu;, esta p&aacute;gina calcula el <b>n&uacute;mero m&iacute;nimo de servidores</b> necesario para que una proporci&oacute;n dada de clientes espere como m&aacute;ximo un tiempo t (nivel de servicio).
Los resultados se actualizan solos al cambiar un dato.
</p>
`;

lang.text.ErlangCValuesLimitations=`
<p class="card-text">
La f&oacute;rmula de Erlang-C no puede representar:
<ul>
    <li>Tiempos entre llegadas o de servicio no exponenciales (&rarr; Pollaczek-Khinchine para 1 servidor, o Allen-Cunneen)</li>
    <li>Clientes impacientes o sala de espera limitada (&rarr; Erlang-C extendida)</li>
    <li>Poblaci&oacute;n finita de clientes</li>
    <li>Distintos tipos de clientes o servidores, prioridades o redes de colas (&rarr; Simulaci&oacute;n)</li>
</ul>
</p>
`;

lang.text.ErlangCTable=`
<p>
Elige la pesta&ntilde;a "<b>Variable</b>" en <b>un</b> dato e indica <b>Desde</b>, <b>Paso</b> y <b>Hasta</b>. La app calcula las medidas del modelo M/M/s para cada valor y las muestra en una tabla
(con la columna &iquest;Estable? y, si llenas Cs y Cw, el costo total con el m&iacute;nimo marcado).
</p>
`;

lang.text.ErlangCDiagram=`
<p>
Elige la pesta&ntilde;a "<b>Variable</b>" en <b>un</b> dato e indica <b>Desde</b>, <b>Paso</b> y <b>Hasta</b>. La app dibuja c&oacute;mo cambian Wq, W, Lq, L, U, Pw y Po del modelo M/M/s.
</p>
`;

lang.text.ExtErlangCValues=`
<p>
The extended Erlang C formula adds a limited <b>waiting time tolerance</b> of the customers as well as a <b>limitation of the size of the waiting room</b>
to the model considered for the <button class="btn btn-link" onclick="showTab('ErlangCValues');">Erlang C formula</button>.
If customers arrive while all waiting and service stations are occupied, they are rejected to enter the queue.
</p>

<p>
The general restriction of the Erlang models that all random variables must be distributed according to the exponential distribution remains.
If arbitrary probability distributions (which are characterized only by their parameters) are to be used,
the <button class="btn btn-link" onclick="showTab('ACValues');">Allen-Cunneen approximation formula</button> must be applied.
</p>
`;

lang.text.ExtErlangCValuesLimitations=`
<p class="card-text">
The following frequently important properties cannot be mapped by the extended Erlang-C formula:
<ul>
    <li>Other inter-arrival and service time distributions instead of the exponential distribution. (&rarr; Allen-Cunneen approximation formula)</li>
    <li>Retry after a waiting cancelation (&rarr; Simulation)</li>
    <li>Forwarding after a service process (&rarr; Simulation)</li>
    <li>Different customer and/or operator types (&rarr; Simulation)</li>
    <li>Queueing networks (&rarr; Simulation)</li>
</ul>
</p>
`;

lang.text.ExtErlangCTable=`
<p>
Select the "<b>Variable</b>" mode for a parameter. This is then varied within a specified range.
The performance indicators of the M/M/c/K+M model for the respective parameters are output as a table.
An explanation of the meaning of the input parameters can be found on the page
<button class="btn btn-link" onclick="showTab('ExtErlangCValues');">extended Erlang-C formula individual values</button>.
</p>
`;

lang.text.ExtErlangCDiagram=`
<p>
Select the "<b>Variable</b>" mode for a parameter. This is then varied within a specified range.
The performance indicators of the M/M/c/K+M model for the respective parameters are output as a diagram.
An explanation of the meaning of the input parameters can be found on the page
<button class="btn btn-link" onclick="showTab('ExtErlangCValues');">extended Erlang-C formula individual values</button>.
</p>
`;

lang.text.PCValues=`
<p>
La f&oacute;rmula de Pollaczek-Khinchine sirve para <b>un servidor</b> con llegadas Poisson y <b>cualquier distribuci&oacute;n del tiempo de servicio</b>; solo se necesitan la media y el coeficiente de variaci&oacute;n CV = &sigma; / media.
</p>
<p>
<b>M/G/1</b>: se ingresa el CV del enunciado (por ejemplo &sigma; = 2 min y media = 5 min &rarr; CV = 2/5).
<b>M/D/1</b>: servicio constante &rarr; <b>CV = 0</b>. Con CV = 1 se obtiene el mismo resultado que M/M/1.
</p>
<p>
Lq = (&lambda;&sup2;&sigma;&sup2; + &rho;&sup2;) / (2(1 &minus; &rho;)). Para m&aacute;s de un servidor hay que usar Erlang-C (si es exponencial) o la aproximaci&oacute;n de Allen-Cunneen.
</p>
`;

lang.text.PCValuesLimitations=`
<p class="card-text">
La f&oacute;rmula de Pollaczek-Khinchine no puede representar:
<ul>
    <li>Llegadas no Poisson (&rarr; aproximaci&oacute;n de Kingman)</li>
    <li>M&aacute;s de un servidor (&rarr; aproximaci&oacute;n de Allen-Cunneen)</li>
    <li>Poblaci&oacute;n finita, prioridades o redes de colas (&rarr; Simulaci&oacute;n)</li>
</ul>
</p>
`;

lang.text.PCTable=`
<p>
Elige la pesta&ntilde;a "<b>Variable</b>" en <b>un</b> dato e indica <b>Desde</b>, <b>Paso</b> y <b>Hasta</b>. La app calcula las medidas del modelo M/G/1 (o M/D/1 con CV = 0) para cada valor.
Sirve tambi&eacute;n para <b>buscar</b> una inc&oacute;gnita: por ejemplo, variar &mu; hasta que Lq cumpla la meta.
</p>
`;

lang.text.PCDiagram=`
<p>
Elige la pesta&ntilde;a "<b>Variable</b>" en <b>un</b> dato e indica <b>Desde</b>, <b>Paso</b> y <b>Hasta</b>. La app dibuja c&oacute;mo cambian Wq, W, Lq, L, U y Po del modelo M/G/1.
</p>
`;

lang.text.KingmanValues=`
<p>
When using the <button class="btn btn-link" onclick="showTab('ErlangCValues');">Erlang C formula</button>, the exponential distribution is automatically set for the inter-arrival and service times.
With the exponential distribution, only the expected value can be set. The coefficient of variation is always 1.
In the Kingman approximation formula, a specific distribution is no longer specified for the inter-arrival and service times.
Only the <b>expected value</b> and the <b>coefficient of variation</b> have to be set, i.e. the Kingman approximation formula offers more freedom here.
However, the disadvantage is that the results are only approximations and no exact match with the real values in the model can be expected.
In addition, only the performance indicators can be determined. A distribution function of the waiting times (P(W&le;t)) cannot be determined.
</p>
`;

lang.text.KingmanValuesLimitations=`
<p class="card-text">
The following frequently important properties cannot be mapped by the Kingman approximation formula:
<ul>
    <li>Operator count values larger than 1 (&rarr; Allen-Cunneen approximation formula)</li>
    <li>Impatience of the customers (&rarr; extended Erlang-C formula)</li>
    <li>Retry after a waiting cancelation (&rarr; Simulation)</li>
    <li>Forwarding after a service process (&rarr; Simulation)</li>
    <li>Different customer and/or operator types (&rarr; Simulation)</li>
    <li>Queueing networks (&rarr; Simulation)</li>
</ul>
</p>
`;

lang.text.KingmanTable=`
<p>
Select the "<b>Variable</b>" mode for a parameter. This is then varied within a specified range.
The performance indicators of the G/G/1 model for the respective parameters are output as a table. An explanation of the meaning of the input parameters can be found on the page
<button class="btn btn-link" onclick="showTab('KingmanValues');">Kingman approximation formula individual values</button>.
</p>
`;

lang.text.KingmanDiagram=`
<p>
Select the "<b>Variable</b>" mode for a parameter. This is then varied within a specified range.
The performance indicators of the G/G/1 model for the respective parameters are output as a diagram. An explanation of the meaning of the input parameters can be found on the page
<button class="btn btn-link" onclick="showTab('KingmanValues');">Kingman approximation formula individual values</button>.
</p>
`;

lang.text.ACValues=`
<p>
When using the <button class="btn btn-link" onclick="showTab('ErlangCValues');">Erlang C formula</button>, the exponential distribution is automatically set for the inter-arrival and service times.
With the exponential distribution, only the expected value can be set. The coefficient of variation is always 1.
In the Allen-Cunneen approximation formula, a specific distribution is no longer specified for the inter-arrival and service times.
Only the <b>expected value</b> and the <b>coefficient of variation</b> have to be set, i.e. the Allen-Cunneen approximation formula offers more freedom here.
However, the disadvantage is that the results are only approximations and no exact match with the real values in the model can be expected.
In addition, only the performance indicators can be determined. A distribution function of the waiting times (P(W&le;t)) cannot be determined.
</p>
`;

lang.text.ACValuesLimitations=`
<p class="card-text">
The following frequently important properties cannot be mapped by the Allen-Cunneen approximation formula:
<ul>
    <li>Impatience of the customers (&rarr; extended Erlang-C formula)</li>
    <li>Retry after a waiting cancelation (&rarr; Simulation)</li>
    <li>Forwarding after a service process (&rarr; Simulation)</li>
    <li>Different customer and/or operator types (&rarr; Simulation)</li>
    <li>Queueing networks (&rarr; Simulation)</li>
</ul>
</p>
`;

lang.text.ACTable=`
<p>
Select the "<b>Variable</b>" mode for a parameter. This is then varied within a specified range.
The performance indicators of the G/G/c model for the respective parameters are output as a table. An explanation of the meaning of the input parameters can be found on the page
<button class="btn btn-link" onclick="showTab('ACValues');">Allen-Cunneen approximation formula individual values</button>.
</p>
`;

lang.text.ACDiagram=`
<p>
Select the "<b>Variable</b>" mode for a parameter. This is then varied within a specified range.
The performance indicators of the G/G/c model for the respective parameters are output as a diagram. An explanation of the meaning of the input parameters can be found on the page
<button class="btn btn-link" onclick="showTab('ACValues');">Allen-Cunneen approximation formula individual values</button>.
</p>
`;

lang.text.ExtACValues=`
<p>
The extended Allen-Cunneen approximation formula adds <b>arrival and service batches</b> and <b>limited operator availability</b>
to the modeling capabilities of the <button class="btn btn-link" onclick="showTab('ACValues');">Allen-Cunneen approximation formula</button>.
</p>
<p>
<b>Arrival batches</b> mean that not one customer arrives per arrival event, but always a certain number of customers greater than 1.
The inter-arrival times also describe the intervals between the arrival events, i.e. if the average inter-arrival time in a model is
60 seconds and the arrival batch size is set to 2, then on average a customer arrives every 30 seconds.
</p>
<p>
<b>Service batches</b> mean that a single operator can serve several customers at the same time. When using service batches,
the average operating time no longer refers to individual customers, but to an entire batch. If, for example, the service
of a batch takes an average of one minute and the service batches consist of two customers, then an operator needs an average
of 30 seconds to service a customer. While increasing the arrival batch size (while keeping all other parameters unchanged)
means that the load on the system increases, increasing the queueing batch size reduces the load. Serving batches hold a
potential for additional waiting times that would not otherwise occur: If three customers are always to be served simultaneously
in a batch, but only two customers are waiting in the queue while an operator becomes available, no serving process will start
(until a third customer has arrived). In this case, customers have to wait even though a free operator would be available.
</p>
`;

lang.text.ExtACValuesLimitations=`
<p class="card-text">
The following frequently important properties cannot be mapped by the extended Allen-Cunneen approximation formula:
<ul>
    <li>Impatience of the customers (&rarr; extended Erlang-C formula)</li>
    <li>Retry after a waiting cancelation (&rarr; Simulation)</li>
    <li>Forwarding after a service process (&rarr; Simulation)</li>
    <li>Different customer and/or operator types (&rarr; Simulation)</li>
    <li>Queueing networks (&rarr; Simulation)</li>
</ul>
</p>
`;

lang.text.ExtACTable=`
<p>
Select the "<b>Variable</b>" mode for a parameter. This is then varied within a specified range.
The performance indicators of the G/G/c model for the respective parameters are output as a table. An explanation of the meaning of the input parameters can be found on the page
<button class="btn btn-link" onclick="showTab('ExtACValues');">extended Allen-Cunneen approximation formula individual values</button>.
</p>
`;

lang.text.ExtACDiagram=`
<p>
Select the "<b>Variable</b>" mode for a parameter. This is then varied within a specified range.
The performance indicators of the G/G/c model for the respective parameters are output as a diagram. An explanation of the meaning of the input parameters can be found on the page
<button class="btn btn-link" onclick="showTab('ExtACValues');">extended Allen-Cunneen approximation formula individual values</button>.
</p>
`;

lang.text.CompareValues=`
<p>
Using the formulas of queuing theory everyday waiting situations can be examined. Exemplary the following 4 models are considered:
</p>
<ul>
  <li>There are two operators available. The arriving customers are assigned by a so-called dispatcher to the next available operator. This principle is used at the check-in at the airport for example.</li>
  <li>Here are two parallel servers available, too. But the clients are divided 50%/50% to the two queues at the time of arrival.</li>
  <li>There is only one operator and one queue. But the operator can serve two customers simultaneously.</li>
  <li>There is only one operator and one queue. But the operator works at double speed.</li>
</ul>`;

lang.text.formulasCompareMoreInfo=`
<p>
The system with the <b>separate queues</b> performs worst. Since clients randomly choose one of the two partial queues when entering the system, the effect can occur here that one of the two queues runs empty while clients have to wait at the other queue.
</p>
<p>
With <b>batch service</b> this problem cannot occur, since there is only one queue. However, in a system with batch service, another disadvantageous effect can occur: It may be the case that the operator is idle and yet an arriving client has to wait. Since the batch system can serve only two clients at a time. If there is only one client in the queue, this client will have to wait (although the operator is idle).
</p>
<p>
In the systems with the <b>common queue</b> and with the <b>twice as fast operator</b>, the negative effects mentioned above cannot occur: Only one queue exists and incoming clients can always be served immediately (without batch formation effects).

Which of these two systems is ultimately "better" depends on how to look at it: In the case of the system with the common queue (and two operators), if two clients arrive in quick succession, both can be served immediately. In the case of the twice as fast operator, on the other hand, the second client would have to wait (briefly) first. I.e. in terms of waiting times, the common queue is advantageous. However, if looking at the residence times, the twice as fast operator is better: Here, there are indeed (slightly) more waiting times. However, these are usually overcompensated by the much shorter service life.
</p>`;

lang.text.ShortestQueueValues=`
<p>
If there are several checkouts to choose from, as in a supermarket, people tend to line up at the checkout with the shortest queue in order to minimize their own waiting time.
</p>
<p>
But obviously this strategy does not guarantee that one will also be processed faster. Since the waiting times of individual customers vary randomly (one has more in his basket, the other less), it may happen that in the long queue many small orders follow each other randomly, while in the shorter queue large orders predominate. In this case, one may have to wait longer in the shorter queue than in the longer queue.
</p>
<p>
Mathematically, it can be shown that the more irregular the work orders of the individual customers are, the more frequently this situation occurs. (Conversely, if all work orders are roughly the same size, i.e. all customers have roughly the same number of items in their shopping baskets, the checkout with the shorter queue will certainly also be processed more quickly).
</p>
<p>
(A <a href="./info/ShorterQueue.pdf" target="_blank">detailed explanation (pdf)</a> is also available on this subject.)
</p>`;

lang.text.ShortestQueueTable=`
<p>
If there are several checkouts to choose from, as in a supermarket, people tend to line up at the checkout with the shortest queue in order to minimize their own waiting time.
</p>
<p>
But obviously this strategy does not guarantee that one will also be processed faster. Since the waiting times of individual customers vary randomly (one has more in his basket, the other less), it may happen that in the long queue many small orders follow each other randomly, while in the shorter queue large orders predominate. In this case, one may have to wait longer in the shorter queue than in the longer queue.
</p>
<p>
Mathematically, it can be shown that the more irregular the work orders of the individual customers are, the more frequently this situation occurs. (Conversely, if all work orders are roughly the same size, i.e. all customers have roughly the same number of items in their shopping baskets, the checkout with the shorter queue will certainly also be processed more quickly).
</p>
<p>
(A <a href="./info/ShorterQueue.pdf" target="_blank">detailed explanation (pdf)</a> is also available on this subject.)
</p>`;

lang.text.ShortestQueueDiagram=`
<p>
If there are several checkouts to choose from, as in a supermarket, people tend to line up at the checkout with the shortest queue in order to minimize their own waiting time.
</p>
<p>
But obviously this strategy does not guarantee that one will also be processed faster. Since the waiting times of individual customers vary randomly (one has more in his basket, the other less), it may happen that in the long queue many small orders follow each other randomly, while in the shorter queue large orders predominate. In this case, one may have to wait longer in the shorter queue than in the longer queue.
</p>
<p>
Mathematically, it can be shown that the more irregular the work orders of the individual customers are, the more frequently this situation occurs. (Conversely, if all work orders are roughly the same size, i.e. all customers have roughly the same number of items in their shopping baskets, the checkout with the shorter queue will certainly also be processed more quickly).
</p>
<p>
(A <a href="./info/ShorterQueue.pdf" target="_blank">detailed explanation (pdf)</a> is also available on this subject.)
</p>`;

lang.text.EconomyOfScaleTable=`
<p>
The <a href="https://en.wikipedia.org/wiki/Economies_of_scale" target="_blank">economy of scale</a> describes the fact that larger (production) systems can often operate more economically than smaller ones. This can have a wide variety of reasons. For example, purchasing larger quantities of raw materials can be more cost-effective than purchasing smaller quantities, or twice the number of products to be produced and sold does not require twice as many employees in administration (accounting, sales, etc.).
</p>
<p>
In the context of queueing theory, the effect that in larger systems the fluctuations in the client arrival stream and in the service process can better balance each other out is, however, of particular importance.
</p>
<p>
In the calculation model, the average utilization (&rho;) of the operators can be fixed. If the number of operators (c) is now changed, the inter-arrival time (E[I]) also changes automatically, so that the overall utilization (&rho;=E[S]/E[I]/c) remains constant. In this way, by varying the number of operators, systems of different sizes can each be compared at exactly the same workload.
</p>`;

lang.text.EconomyOfScaleDiagram=`
<p>
The <a href="https://en.wikipedia.org/wiki/Economies_of_scale" target="_blank">economy of scale</a> describes the fact that larger (production) systems can often operate more economically than smaller ones. This can have a wide variety of reasons. For example, purchasing larger quantities of raw materials can be more cost-effective than purchasing smaller quantities, or twice the number of products to be produced and sold does not require twice as many employees in administration (accounting, sales, etc.).
</p>
<p>
In the context of queueing theory, the effect that in larger systems the fluctuations in the client arrival stream and in the service process can better balance each other out is, however, of particular importance.
</p>
<p>
In the calculation model, the average utilization (&rho;) of the operators can be fixed. If the number of operators (c) is now changed, the inter-arrival time (E[I]) also changes automatically, so that the overall utilization (&rho;=E[S]/E[I]/c) remains constant. In this way, by varying the number of operators, systems of different sizes can each be compared at exactly the same workload.
</p>`;

lang.text.CallCenterDiagram=`
<p>
If retry is not needed to be mapped, call centers can be mapped using the <button class="btn btn-link" onclick="showTab('ExtErlangCValues');">extended Erlang C formula</button>.
While arrival rates and service times cannot usually be influenced, the number of agents deployed is the control variable that can be used to optimize the operating costs and performance parameters of the system.
The more agents deployed, the better the performance indicators, but also the higher the labor costs.
</p>
<p>
On this page, the number of agents can be varied for specified framework parameters. The effects of the different numbers of agents are not only displayed in graphical form,
but also as a table including additional lines to indicate the respective changes from step to step.
</p>`;

/* Activate language */

const language=(document.documentElement.lang=='de')?languageDE:languageEN;