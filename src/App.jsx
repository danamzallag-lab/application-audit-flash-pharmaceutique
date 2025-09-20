import React, { useState, useEffect } from 'react';
import { 
  Check, X, Download, Printer, FileSpreadsheet, 
  TrendingUp, TrendingDown, AlertCircle, CheckCircle,
  Calendar, Target, BarChart3, Users, FileText,
  BookOpen, Calculator, ArrowUp, ArrowDown
} from 'lucide-react';

const AuditFlashApp = () => {
  const [activeTab, setActiveTab] = useState('saisie');
  const [auditData, setAuditData] = useState([
    {
      id: 'P001',
      theme: 'AVK',
      tac: true,
      jalons: true,
      codes: true,
      tph: false,
      fenetre: true,
      pieces: true,
      anomalies: 'TPH manquant'
    },
    {
      id: 'P002',
      theme: 'Asthme',
      tac: true,
      jalons: true,
      codes: false,
      tph: true,
      fenetre: false,
      pieces: true,
      anomalies: 'Codes, Fenêtre'
    },
    {
      id: 'P003',
      theme: 'Anticancéreux',
      tac: true,
      jalons: true,
      codes: true,
      tph: true,
      fenetre: true,
      pieces: true,
      anomalies: ''
    },
    {
      id: 'P004',
      theme: 'AOD',
      tac: true,
      jalons: false,
      codes: true,
      tph: true,
      fenetre: true,
      pieces: false,
      anomalies: 'Jalons, Pièces'
    },
    {
      id: 'P005',
      theme: 'BPM',
      tac: false,
      jalons: true,
      codes: true,
      tph: true,
      fenetre: true,
      pieces: true,
      anomalies: 'TAC manquant'
    }
  ]);

  // Génération automatique du plan d'action basé sur les anomalies
  const generateActionPlan = () => {
    const actions = [];
    const anomalies = {
      'TPH': auditData.filter(d => !d.tph).length,
      'Codes': auditData.filter(d => !d.codes).length,
      'Pièces': auditData.filter(d => !d.pieces).length,
      'Jalons': auditData.filter(d => !d.jalons).length,
      'TAC': auditData.filter(d => !d.tac).length,
      'Fenêtre': auditData.filter(d => !d.fenetre).length
    };

    // Actions prioritaires (30 jours) pour les anomalies les plus fréquentes
    if (anomalies.TPH > 0) {
      actions.push({
        echeance: '30 JOURS',
        action: `Former l'équipe sur le code TPH en télésoin (${anomalies.TPH} dossier${anomalies.TPH > 1 ? 's' : ''} concerné${anomalies.TPH > 1 ? 's' : ''})`,
        responsable: 'Dr. Martin',
        statut: 'À faire',
        avancement: 0,
        priorite: 'haute'
      });
    }

    if (anomalies.Codes > 0) {
      actions.push({
        echeance: '30 JOURS',
        action: `Afficher aide-mémoire codes près des postes (${anomalies.Codes} erreur${anomalies.Codes > 1 ? 's' : ''})`,
        responsable: 'Sophie',
        statut: 'À faire',
        avancement: 0,
        priorite: 'haute'
      });
    }

    if (anomalies.TAC > 0) {
      actions.push({
        echeance: '30 JOURS',
        action: `Révision procédure TAC à l'adhésion (${anomalies.TAC} manquant${anomalies.TAC > 1 ? 's' : ''})`,
        responsable: 'Pharmacien titulaire',
        statut: 'À faire',
        avancement: 0,
        priorite: 'haute'
      });
    }

    // Actions à moyen terme (60 jours)
    if (anomalies.Fenêtre > 0) {
      actions.push({
        echeance: '60 JOURS',
        action: `Automatiser les alertes fenêtre 12 mois (${anomalies.Fenêtre} non respectée${anomalies.Fenêtre > 1 ? 's' : ''})`,
        responsable: 'IT Support',
        statut: 'À faire',
        avancement: 0,
        priorite: 'moyenne'
      });
    }

    if (anomalies.Pièces > 0) {
      actions.push({
        echeance: '60 JOURS',
        action: `Créer pochettes pré-constituées par thème (${anomalies.Pièces} dossier${anomalies.Pièces > 1 ? 's' : ''} incomplet${anomalies.Pièces > 1 ? 's' : ''})`,
        responsable: 'Marc',
        statut: 'À faire',
        avancement: 0,
        priorite: 'moyenne'
      });
    }

    if (anomalies.Jalons > 0) {
      actions.push({
        echeance: '60 JOURS',
        action: `Formation sur la documentation des jalons (${anomalies.Jalons} manquant${anomalies.Jalons > 1 ? 's' : ''})`,
        responsable: 'Responsable qualité',
        statut: 'À faire',
        avancement: 0,
        priorite: 'moyenne'
      });
    }

    // Action de contrôle (90 jours)
    actions.push({
      echeance: '90 JOURS',
      action: 'Réaliser nouvel audit de contrôle',
      responsable: 'Dr. Martin',
      statut: 'À faire',
      avancement: 0,
      priorite: 'normale'
    });

    // Si aucune anomalie, ajouter des actions préventives
    if (Object.values(anomalies).every(v => v === 0)) {
      actions.length = 0; // Vider les actions
      actions.push(
        {
          echeance: '30 JOURS',
          action: 'Maintenir le niveau d\'excellence - Formation continue',
          responsable: 'Équipe',
          statut: 'À faire',
          avancement: 0,
          priorite: 'normale'
        },
        {
          echeance: '60 JOURS',
          action: 'Partager les bonnes pratiques avec autres officines',
          responsable: 'Dr. Martin',
          statut: 'À faire',
          avancement: 0,
          priorite: 'normale'
        },
        {
          echeance: '90 JOURS',
          action: 'Audit de maintien de la qualité',
          responsable: 'Responsable qualité',
          statut: 'À faire',
          avancement: 0,
          priorite: 'normale'
        }
      );
    }

    return actions;
  };

  const [actionPlan, setActionPlan] = useState(generateActionPlan());

  // Mettre à jour le plan d'action quand les données d'audit changent
  useEffect(() => {
    setActionPlan(generateActionPlan());
  }, [auditData]);

  const calculateScore = (dossier) => {
    const criteria = ['tac', 'jalons', 'codes', 'tph', 'fenetre', 'pieces'];
    const checkedCount = criteria.filter(c => dossier[c]).length;
    return Math.round((checkedCount / criteria.length) * 100);
  };

  const getStatus = (score) => {
    if (score >= 90) return 'Conforme';
    if (score >= 75) return 'À améliorer';
    return 'Prioritaire';
  };

  const calculateMetrics = () => {
    const scores = auditData.map(d => calculateScore(d));
    const avgScore = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
    const conformeCount = scores.filter(s => s >= 90).length;
    
    const anomalies = {
      'TPH manquant': auditData.filter(d => !d.tph).length,
      'Codes erronés': auditData.filter(d => !d.codes).length,
      'Pièces manquantes': auditData.filter(d => !d.pieces).length,
      'Jalons incomplets': auditData.filter(d => !d.jalons).length,
      'TAC absent': auditData.filter(d => !d.tac).length,
      'Fenêtre non respectée': auditData.filter(d => !d.fenetre).length
    };
    
    const criticalAnomalies = Object.values(anomalies).filter(v => v > 0).length;
    
    return {
      avgScore,
      conformeCount,
      criticalAnomalies,
      anomalies,
      tacConformity: Math.round((auditData.filter(d => d.tac).length / auditData.length) * 100)
    };
  };

  const metrics = calculateMetrics();

  const updateDossier = (index, field, value) => {
    const newData = [...auditData];
    newData[index] = { ...newData[index], [field]: value };
    
    // Mettre à jour automatiquement les anomalies
    const dossier = newData[index];
    const anomaliesList = [];
    if (!dossier.tac) anomaliesList.push('TAC');
    if (!dossier.jalons) anomaliesList.push('Jalons');
    if (!dossier.codes) anomaliesList.push('Codes');
    if (!dossier.tph) anomaliesList.push('TPH');
    if (!dossier.fenetre) anomaliesList.push('Fenêtre');
    if (!dossier.pieces) anomaliesList.push('Pièces');
    
    newData[index].anomalies = anomaliesList.join(', ');
    
    setAuditData(newData);
  };

  const updateAction = (index, field, value) => {
    const newPlan = [...actionPlan];
    newPlan[index] = { ...newPlan[index], [field]: value };
    setActionPlan(newPlan);
  };

  const exportToExcel = () => {
    const csvContent = [
      ['Dossier ID', 'Thème', 'TAC', 'Jalons', 'Codes', 'TPH', 'Fenêtre', 'Pièces', 'Score', 'Statut', 'Anomalies'],
      ...auditData.map(d => [
        d.id,
        d.theme,
        d.tac ? 'OUI' : 'NON',
        d.jalons ? 'OUI' : 'NON',
        d.codes ? 'OUI' : 'NON',
        d.tph ? 'OUI' : 'NON',
        d.fenetre ? 'OUI' : 'NON',
        d.pieces ? 'OUI' : 'NON',
        `${calculateScore(d)}%`,
        getStatus(calculateScore(d)),
        d.anomalies
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'audit-flash-pharmaceutique.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  const exportToGoogleSheets = () => {
    alert('📊 Export vers Google Sheets\n\n1. Téléchargez d\'abord le fichier CSV\n2. Ouvrez Google Sheets\n3. Fichier > Importer > Télécharger le CSV\n4. Les formules seront automatiquement appliquées');
    exportToExcel();
  };

  return (
    <div className="min-h-screen bg-white p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl shadow-lg p-6 mb-6 border border-blue-100">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
            🎯 Outil Audit Flash Pharmaceutique
          </h1>
          <p className="text-gray-600">Template Google Sheets prêt à l'emploi pour auditer 5 dossiers en 2 heures</p>
        </div>

        {/* Instructions */}
        <div className="bg-yellow-50 border-2 border-yellow-200 rounded-xl p-6 mb-6">
          <h3 className="text-xl font-bold text-yellow-900 mb-4 flex items-center gap-2">
            <FileText className="w-5 h-5" />
            Instructions d'utilisation
          </h3>
          <ol className="space-y-2 text-yellow-800">
            <li className="flex items-start gap-2">
              <span className="font-bold">1.</span>
              <span>Remplir l'onglet "Saisie Audit" avec vos 5 dossiers</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold">2.</span>
              <span>Les scores se calculent automatiquement</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold">3.</span>
              <span>Consulter l'onglet "Dashboard" pour la vue d'ensemble</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold">4.</span>
              <span className="text-green-800 font-semibold">Le Plan d'Actions se génère automatiquement selon les anomalies détectées</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold">5.</span>
              <span>Exporter vers Excel ou Google Sheets pour sauvegarder</span>
            </li>
          </ol>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
          {/* Tabs */}
          <div className="flex overflow-x-auto bg-gray-50 border-b-2 border-gray-200">
            {[
              { id: 'saisie', label: '1️⃣ Saisie Audit', icon: FileText },
              { id: 'dashboard', label: '2️⃣ Dashboard', icon: BarChart3 },
              { id: 'actions', label: '3️⃣ Plan d\'Actions', icon: Target },
              { id: 'references', label: '4️⃣ Références', icon: BookOpen },
              { id: 'formules', label: '5️⃣ Formules', icon: Calculator }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-3 font-semibold text-sm whitespace-nowrap transition-all flex items-center gap-2 ${
                  activeTab === tab.id
                    ? 'text-blue-600 bg-white border-b-2 border-blue-500'
                    : 'text-gray-600 hover:text-gray-800 hover:bg-gray-100'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>

          <div className="p-6">
            {activeTab === 'saisie' && (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gradient-to-r from-blue-500 to-indigo-600">
                      <th className="text-white px-4 py-3 text-left text-xs font-semibold uppercase">Dossier ID</th>
                      <th className="text-white px-4 py-3 text-left text-xs font-semibold uppercase">Thème</th>
                      <th className="text-white px-4 py-3 text-center text-xs font-semibold uppercase">TAC ✓</th>
                      <th className="text-white px-4 py-3 text-center text-xs font-semibold uppercase">Jalons ✓</th>
                      <th className="text-white px-4 py-3 text-center text-xs font-semibold uppercase">Codes ✓</th>
                      <th className="text-white px-4 py-3 text-center text-xs font-semibold uppercase">TPH ✓</th>
                      <th className="text-white px-4 py-3 text-center text-xs font-semibold uppercase">Fenêtre ✓</th>
                      <th className="text-white px-4 py-3 text-center text-xs font-semibold uppercase">Pièces ✓</th>
                      <th className="text-white px-4 py-3 text-center text-xs font-semibold uppercase">Score %</th>
                      <th className="text-white px-4 py-3 text-center text-xs font-semibold uppercase">Statut</th>
                      <th className="text-white px-4 py-3 text-left text-xs font-semibold uppercase">Anomalies</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {auditData.map((dossier, index) => {
                      const score = calculateScore(dossier);
                      const status = getStatus(score);
                      return (
                        <tr key={index} className="hover:bg-gray-50 transition-colors">
                          <td className="px-4 py-3">
                            <input
                              type="text"
                              value={dossier.id}
                              onChange={(e) => updateDossier(index, 'id', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                            />
                          </td>
                          <td className="px-4 py-3">
                            <select
                              value={dossier.theme}
                              onChange={(e) => updateDossier(index, 'theme', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                            >
                              <option>AVK</option>
                              <option>AOD</option>
                              <option>Asthme</option>
                              <option>Anticancéreux</option>
                              <option>BPM</option>
                            </select>
                          </td>
                          {['tac', 'jalons', 'codes', 'tph', 'fenetre', 'pieces'].map(field => (
                            <td key={field} className="px-4 py-3 text-center">
                              <button
                                onClick={() => updateDossier(index, field, !dossier[field])}
                                className={`w-6 h-6 rounded border-2 transition-all ${
                                  dossier[field]
                                    ? 'bg-blue-500 border-blue-600'
                                    : 'bg-white border-gray-300 hover:border-blue-400'
                                }`}
                                aria-label={field}
                              >
                                {dossier[field] && <Check className="w-4 h-4 text-white mx-auto" />}
                              </button>
                            </td>
                          ))}
                          <td className="px-4 py-3 text-center">
                            <span className={`text-xl font-bold ${
                              score >= 90 ? 'text-green-600' :
                              score >= 75 ? 'text-amber-600' : 'text-red-600'
                            }`}>
                              {score}%
                            </span>
                          </td>
                          <td className="px-4 py-3 text-center">
                            <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${
                              status === 'Conforme' ? 'bg-green-100 text-green-800' :
                              status === 'À améliorer' ? 'bg-amber-100 text-amber-800' :
                              'bg-red-100 text-red-800'
                            }`}>
                              {status}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <input
                              type="text"
                              value={dossier.anomalies}
                              readOnly
                              className="w-full px-3 py-2 border border-gray-200 rounded-lg bg-gray-50"
                              placeholder="Auto-généré"
                            />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 'dashboard' && (
              <div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200">
                    <div className="text-gray-600 text-sm font-semibold uppercase">Score Moyen Global</div>
                    <div className={`text-4xl font-bold mt-2 ${
                      metrics.avgScore >= 90 ? 'text-green-600' :
                      metrics.avgScore >= 75 ? 'text-amber-600' : 'text-red-600'
                    }`}>
                      {metrics.avgScore}%
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                      <ArrowUp className="w-4 h-4 text-green-600" />
                      <span className="text-sm text-green-600 font-medium">+15% vs dernier audit</span>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-xl p-6 border border-emerald-200">
                    <div className="text-gray-600 text-sm font-semibold uppercase">Dossiers Conformes</div>
                    <div className="text-4xl font-bold mt-2 text-gray-800">
                      {metrics.conformeCount}/5
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                      <ArrowDown className="w-4 h-4 text-red-600" />
                      <span className="text-sm text-red-600 font-medium">-1 vs objectif</span>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-red-50 to-pink-50 rounded-xl p-6 border border-red-200">
                    <div className="text-gray-600 text-sm font-semibold uppercase">Anomalies Critiques</div>
                    <div className="text-4xl font-bold mt-2 text-red-600">
                      {metrics.criticalAnomalies}
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-red-600" />
                      <span className="text-sm text-red-600 font-medium">Actions requises</span>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-200">
                    <div className="text-gray-600 text-sm font-semibold uppercase">Taux Conformité TAC</div>
                    <div className="text-4xl font-bold mt-2 text-green-600">
                      {metrics.tacConformity}%
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-sm text-green-600 font-medium">Bon niveau</span>
                    </div>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <BarChart3 className="w-6 h-6 text-blue-600" />
                  Analyse Pareto des Anomalies
                </h3>
                <p className="text-gray-600 mb-4">
                  L'analyse Pareto identifie les problèmes les plus fréquents pour prioriser les actions correctives.
                </p>
                <div className="bg-gray-50 rounded-xl p-6">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-gradient-to-r from-blue-500 to-indigo-600">
                        <th className="text-white px-4 py-3 text-left text-xs font-semibold uppercase">Type d'Anomalie</th>
                        <th className="text-white px-4 py-3 text-center text-xs font-semibold uppercase">Occurrences</th>
                        <th className="text-white px-4 py-3 text-center text-xs font-semibold uppercase">% du Total</th>
                        <th className="text-white px-4 py-3 text-center text-xs font-semibold uppercase">Priorité</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {Object.entries(metrics.anomalies)
                        .filter(([_, count]) => count > 0)
                        .sort((a, b) => b[1] - a[1])
                        .map(([anomaly, count], index) => {
                          const percentage = Math.round((count / auditData.length) * 100);
                          const priority = count >= 2 ? 'Haute' : 'Moyenne';
                          return (
                            <tr key={index} className="hover:bg-gray-50 transition-colors">
                              <td className="px-4 py-3 font-medium">{anomaly}</td>
                              <td className="px-4 py-3 text-center font-bold text-lg">{count}</td>
                              <td className="px-4 py-3 text-center">{percentage}%</td>
                              <td className="px-4 py-3 text-center">
                                <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${
                                  priority === 'Haute' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'
                                }`}>
                                  {priority}
                                </span>
                              </td>
                            </tr>
                          );
                        })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'actions' && (
              <div>
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                  <p className="text-green-800 text-sm">
                    <span className="font-semibold">✨ Plan généré automatiquement</span> - Les actions sont adaptées aux anomalies détectées dans l'audit
                  </p>
                </div>
                
                <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                  <Calendar className="w-6 h-6 text-blue-600" />
                  Plan d'Actions 30-60-90 Jours
                </h3>
                
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-gradient-to-r from-blue-500 to-indigo-600">
                        <th className="text-white px-4 py-3 text-left text-xs font-semibold uppercase">Échéance</th>
                        <th className="text-white px-4 py-3 text-left text-xs font-semibold uppercase">Action</th>
                        <th className="text-white px-4 py-3 text-left text-xs font-semibold uppercase">Responsable</th>
                        <th className="text-white px-4 py-3 text-center text-xs font-semibold uppercase">Statut</th>
                        <th className="text-white px-4 py-3 text-center text-xs font-semibold uppercase">Avancement</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-100">
                      {actionPlan.map((action, index) => (
                        <tr key={index} className="hover:bg-gray-50 transition-colors">
                          <td className="px-4 py-3">
                            <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${
                              action.echeance === '30 JOURS' ? 'bg-blue-100 text-blue-800' :
                              action.echeance === '60 JOURS' ? 'bg-indigo-100 text-indigo-800' :
                              'bg-purple-100 text-purple-800'
                            }`}>
                              {action.echeance}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <span className="font-medium">{action.action}</span>
                            {action.priorite === 'haute' && (
                              <span className="ml-2 inline-flex px-2 py-1 text-xs font-semibold rounded bg-red-100 text-red-700">
                                Prioritaire
                              </span>
                            )}
                          </td>
                          <td className="px-4 py-3">
                            <input
                              type="text"
                              value={action.responsable}
                              onChange={(e) => updateAction(index, 'responsable', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                            />
                          </td>
                          <td className="px-4 py-3">
                            <select
                              value={action.statut}
                              onChange={(e) => updateAction(index, 'statut', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                            >
                              <option>À faire</option>
                              <option>En cours</option>
                              <option>Terminé</option>
                            </select>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <div className="flex-1 bg-gray-200 rounded-full h-2 overflow-hidden">
                                <div 
                                  className={`h-full transition-all ${
                                    action.avancement === 100 ? 'bg-green-500' :
                                    action.avancement > 0 ? 'bg-blue-500' : 'bg-gray-300'
                                  }`}
                                  style={{ width: `${action.avancement}%` }}
                                />
                              </div>
                              <span className="text-sm font-semibold">{action.avancement}%</span>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'references' && (
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                  <BookOpen className="w-6 h-6 text-blue-600" />
                  Tableaux de Référence
                </h3>
                
                <div className="space-y-8">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-700 mb-4">Codes de Facturation</h4>
                    <div className="bg-gray-50 rounded-xl p-4">
                      <table className="w-full">
                        <thead>
                          <tr className="bg-gradient-to-r from-blue-500 to-indigo-600">
                            <th className="text-white px-4 py-2 text-left text-xs font-semibold uppercase">Thème</th>
                            <th className="text-white px-4 py-2 text-center text-xs font-semibold uppercase">Année 1</th>
                            <th className="text-white px-4 py-2 text-center text-xs font-semibold uppercase">Montant An 1</th>
                            <th className="text-white px-4 py-2 text-center text-xs font-semibold uppercase">Années Suiv.</th>
                            <th className="text-white px-4 py-2 text-center text-xs font-semibold uppercase">Montant Suiv.</th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          <tr className="hover:bg-gray-50">
                            <td className="px-4 py-3 font-medium">AVK/AOD/Asthme</td>
                            <td className="px-4 py-3 text-center font-mono">ASI</td>
                            <td className="px-4 py-3 text-center font-bold text-blue-600">50€</td>
                            <td className="px-4 py-3 text-center font-mono">ASS</td>
                            <td className="px-4 py-3 text-center font-bold text-blue-600">30€</td>
                          </tr>
                          <tr className="hover:bg-gray-50">
                            <td className="px-4 py-3 font-medium">Anticancéreux LC</td>
                            <td className="px-4 py-3 text-center font-mono">AC1</td>
                            <td className="px-4 py-3 text-center font-bold text-blue-600">60€</td>
                            <td className="px-4 py-3 text-center font-mono">AC3</td>
                            <td className="px-4 py-3 text-center font-bold text-blue-600">30€</td>
                          </tr>
                          <tr className="hover:bg-gray-50">
                            <td className="px-4 py-3 font-medium">Anticancéreux Autres</td>
                            <td className="px-4 py-3 text-center font-mono">AC2</td>
                            <td className="px-4 py-3 text-center font-bold text-blue-600">80€</td>
                            <td className="px-4 py-3 text-center font-mono">AC4</td>
                            <td className="px-4 py-3 text-center font-bold text-blue-600">30€</td>
                          </tr>
                          <tr className="hover:bg-gray-50">
                            <td className="px-4 py-3 font-medium">BPM</td>
                            <td className="px-4 py-3 text-center font-mono">BMI</td>
                            <td className="px-4 py-3 text-center font-bold text-blue-600">65€</td>
                            <td className="px-4 py-3 text-center font-mono">BMS</td>
                            <td className="px-4 py-3 text-center font-bold text-blue-600">30€</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-gray-700 mb-4">Critères de Scoring</h4>
                    <div className="bg-gray-50 rounded-xl p-4">
                      <table className="w-full">
                        <thead>
                          <tr className="bg-gradient-to-r from-blue-500 to-indigo-600">
                            <th className="text-white px-4 py-2 text-center text-xs font-semibold uppercase">Score</th>
                            <th className="text-white px-4 py-2 text-center text-xs font-semibold uppercase">Statut</th>
                            <th className="text-white px-4 py-2 text-left text-xs font-semibold uppercase">Action Requise</th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          <tr className="hover:bg-gray-50">
                            <td className="px-4 py-3 text-center font-bold">≥ 90%</td>
                            <td className="px-4 py-3 text-center">
                              <span className="inline-flex px-3 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                                Conforme
                              </span>
                            </td>
                            <td className="px-4 py-3">Maintenir le niveau</td>
                          </tr>
                          <tr className="hover:bg-gray-50">
                            <td className="px-4 py-3 text-center font-bold">75-89%</td>
                            <td className="px-4 py-3 text-center">
                              <span className="inline-flex px-3 py-1 text-xs font-semibold rounded-full bg-amber-100 text-amber-800">
                                À améliorer
                              </span>
                            </td>
                            <td className="px-4 py-3">Actions ciblées</td>
                          </tr>
                          <tr className="hover:bg-gray-50">
                            <td className="px-4 py-3 text-center font-bold">&lt; 75%</td>
                            <td className="px-4 py-3 text-center">
                              <span className="inline-flex px-3 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-800">
                                Prioritaire
                              </span>
                            </td>
                            <td className="px-4 py-3">Plan d'urgence</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'formules' && (
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                  <Calculator className="w-6 h-6 text-blue-600" />
                  Formules Google Sheets
                </h3>
                
                <p className="text-gray-600 mb-6">Copiez ces formules dans votre Google Sheets pour automatiser les calculs :</p>
                
                <div className="space-y-6">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-700 mb-3">Calcul du Score par Dossier (colonne I)</h4>
                    <div className="bg-blue-50 border-2 border-blue-300 rounded-lg p-4 font-mono text-sm text-blue-900">
                      {`=ROUND((COUNTIF(C2:H2,TRUE)/6)*100,0)&"%"`}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-gray-700 mb-3">Statut Automatique (colonne J)</h4>
                    <div className="bg-blue-50 border-2 border-blue-300 rounded-lg p-4 font-mono text-sm text-blue-900">
                      {`=IF(VALUE(SUBSTITUTE(I2,"%",""))>=90,"Conforme",IF(VALUE(SUBSTITUTE(I2,"%",""))>=75,"À améliorer","Prioritaire"))`}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-gray-700 mb-3">Score Moyen Global (Dashboard)</h4>
                    <div className="bg-blue-50 border-2 border-blue-300 rounded-lg p-4 font-mono text-sm text-blue-900">
                      {`=AVERAGE(VALUE(SUBSTITUTE(I2:I6,"%","")))&"%"`}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-4 mt-6">
          <button
            onClick={exportToGoogleSheets}
            className="flex items-center gap-2 px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-xl shadow-lg transition-all"
          >
            <FileSpreadsheet className="w-5 h-5" />
            Créer dans Google Sheets
          </button>
          <button
            onClick={exportToExcel}
            className="flex items-center gap-2 px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl transition-all"
          >
            <Download className="w-5 h-5" />
            Télécharger Excel/CSV
          </button>
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl transition-all"
          >
            <Printer className="w-5 h-5" />
            Imprimer la Grille
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuditFlashApp;