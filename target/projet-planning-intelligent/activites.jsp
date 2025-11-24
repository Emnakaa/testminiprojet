<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<!doctype html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1"/>
    <title>Activités</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="<%= request.getContextPath() %>/css/style.css?v=<%= request.getSession().getCreationTime() %>">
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
                <h1>Mes Activités</h1>
                <p class="subtitle">Gérez vos activités et planifiez votre semaine</p>
            </div>
            <div class="user-info">
                <span class="user-badge">Utilisateur: <strong id="username">Jean Dupont</strong></span>
                <a class="btn" href="planning.jsp">Voir le planning</a>
            </div>
        </div>
        
        <div class="panel" style="margin-bottom:24px"><div class="panel-body">
            <h2 class="section-title">Nouvelle activité</h2>
            <form id="activity-form" class="stack">
                <div class="grid-2">
                    <input type="hidden" id="id" />
                    <div>
                        <label>Titre *</label>
                        <input type="text" id="titre" placeholder="Ex: Réunion d'équipe" required />
                    </div>
                    <div>
                        <label>Catégorie</label>
                        <input type="number" id="categorieId" placeholder="1=Travail, 2=Personnel, 3=Sport..." />
                    </div>
                </div>
                <div>
                    <label>Description</label>
                    <textarea id="description" placeholder="Détails supplémentaires..."></textarea>
                </div>
                <div class="grid-3">
                    <div>
                        <label>Début *</label>
                        <input type="datetime-local" id="debut" required />
                    </div>
                    <div>
                        <label>Fin *</label>
                        <input type="datetime-local" id="fin" required />
                    </div>
                    <div>
                        <label>Priorité</label>
                        <select id="priorite">
                            <option value="BASSE">Basse</option>
                            <option value="NORMALE" selected>Normale</option>
                            <option value="HAUTE">Haute</option>
                            <option value="URGENTE">Urgente</option>
                        </select>
                    </div>
                </div>
                <div class="form-actions">
                    <button class="btn" type="submit">Enregistrer</button>
                    <button class="btn secondary" type="button" id="reset">Réinitialiser</button>
                </div>
            </form>
        </div></div>

        <div class="panel"><div class="panel-body">
            <h2 class="section-title">Liste des activités</h2>
            <div id="activites" class="stack"></div>
        </div></div>
    </main>

    <footer class="app-footer">Gérez vos activités et catégories</footer>
    <script src="<%= request.getContextPath() %>/js/api.js?v=<%= request.getSession().getCreationTime() %>"></script>
</body>
</html>