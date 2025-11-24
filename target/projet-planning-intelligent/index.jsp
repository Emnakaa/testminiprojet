<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<!doctype html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1"/>
    <title>Accueil - Planning Intelligent</title>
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
        <div class="panel">
            <div class="panel-body">
                <h1>Bienvenue 👋</h1>
                <p class="muted">Organisez vos activités, résolvez les conflits et visualisez votre planning avec une interface moderne et fluide.</p>
                <div class="form-actions" style="margin-top:8px">
                    <a class="btn" href="<%= request.getContextPath() %>/dashboard.jsp">Entrer dans l'application</a>
                    <a class="btn secondary" href="<%= request.getContextPath() %>/planning.jsp">Voir le planning</a>
                </div>
            </div>
        </div>
        <div class="grid cols-3" style="margin-top:16px">
            <div class="panel"><div class="panel-body"><h2>Planification</h2><p class="muted">Créez et ajustez vos activités en quelques clics.</p></div></div>
            <div class="panel"><div class="panel-body"><h2>Optimisation</h2><p class="muted">Détectez automatiquement les conflits et optimisez le timing.</p></div></div>
            <div class="panel"><div class="panel-body"><h2>Statistiques</h2><p class="muted">Suivez vos métriques clés avec des visualisations claires.</p></div></div>
        </div>
    </main>

    <footer class="app-footer">© <%= java.time.Year.now() %> Planning Intelligent</footer>
 </body>
</html>