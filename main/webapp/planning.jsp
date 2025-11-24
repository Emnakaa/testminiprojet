<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<!doctype html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1"/>
    <title>Planning</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="<%= request.getContextPath() %>/css/style.css?v=<%= request.getSession().getCreationTime() %>">
    <link rel="stylesheet" href="<%= request.getContextPath() %>/css/calendar.css?v=<%= request.getSession().getCreationTime() %>">
</head>
<body>
    <header class="app-header">
        <div class="container nav">
            <div class="brand">Planning Intelligent</div>
            <nav class="nav-links">
                <a href="<%= request.getContextPath() %>/index.jsp">Accueil</a>
                <a href="<%= request.getContextPath() %>/dashboard.jsp">Dashboard</a>
                <a href="<%= request.getContextPath() %>/planning.jsp">Planning</a>
                <a href="<%= request.getContextPath() %>/activites.jsp">Activités</a>
                <a class="btn btn-sm" href="<%= request.getContextPath() %>/login.jsp">Connexion</a>
            </nav>
        </div>
    </header>

    <main class="container">
        <div class="page-header">
            <div>
                <h1>Mon Planning Hebdomadaire</h1>
                <p class="subtitle">Visualisez et gérez votre emploi du temps</p>
            </div>
            <div class="user-info">
                <span class="user-badge">Utilisateur: <strong id="username">Jean Dupont</strong></span>
            </div>
        </div>
        
        <div class="planning-layout">
            <div class="planning-main">
                <div class="panel"><div class="panel-body">
                    <div class="calendar-toolbar">
                        <div class="form-actions">
                            <button class="btn secondary" type="button" id="prev">Précédent</button>
                            <button class="btn" type="button" id="today">Aujourd'hui</button>
                            <button class="btn secondary" type="button" id="next">Suivant</button>
                        </div>
                        <span class="chip">Vue hebdomadaire</span>
                    </div>
                    <div id="calendar"></div>
                </div></div>
            </div>
            
            <div class="planning-sidebar">
                <div class="panel" style="margin-bottom:16px"><div class="panel-body">
                    <h3 class="section-title-sm">Contraintes horaires</h3>
                    <p class="muted" style="font-size:12px;margin-bottom:14px">Plages récurrentes hebdomadaires</p>
                    <form id="form-horaire" class="stack">
                        <div>
                            <label>Jour</label>
                            <select id="jour">
                                <option>LUNDI</option><option>MARDI</option><option>MERCREDI</option>
                                <option>JEUDI</option><option>VENDREDI</option><option>SAMEDI</option><option>DIMANCHE</option>
                            </select>
                        </div>
                        <div class="grid-2">
                            <div>
                                <label>Début</label>
                                <input type="time" id="hdebut" required />
                            </div>
                            <div>
                                <label>Fin</label>
                                <input type="time" id="hfin" required />
                            </div>
                        </div>
                        <div>
                            <label>Type</label>
                            <select id="htype">
                                <option value="INDISPONIBLE" selected>Indisponible</option>
                                <option value="DISPONIBLE">Disponible</option>
                            </select>
                        </div>
                        <button class="btn" type="submit" style="width:100%">Ajouter</button>
                    </form>
                </div></div>

                <div class="panel"><div class="panel-body">
                    <h3 class="section-title-sm">Contraintes personnelles</h3>
                    <p class="muted" style="font-size:12px;margin-bottom:14px">Périodes spécifiques ponctuelles</p>
                    <form id="form-personnelle" class="stack">
                        <div>
                            <label>Date début</label>
                            <input type="datetime-local" id="pdebut" required />
                        </div>
                        <div>
                            <label>Date fin</label>
                            <input type="datetime-local" id="pfin" required />
                        </div>
                        <div>
                            <label>Type</label>
                            <select id="ptype">
                                <option value="CONGE">Congé</option>
                                <option value="REUNION">Réunion</option>
                                <option value="AUTRE" selected>Autre</option>
                            </select>
                        </div>
                        <div>
                            <label>Motif</label>
                            <input type="text" id="pmotif" placeholder="Ex: Vacances" />
                        </div>
                        <button class="btn" type="submit" style="width:100%">Ajouter</button>
                    </form>
                </div></div>
            </div>
        </div>
    </main>

    <footer class="app-footer">Planifiez efficacement vos journées</footer>
    <script src="<%= request.getContextPath() %>/js/api.js?v=<%= new java.util.Date().getTime() %>"></script>
    <script src="<%= request.getContextPath() %>/js/calendrier.js?v=<%= new java.util.Date().getTime() %>"></script>
</body>
</html>